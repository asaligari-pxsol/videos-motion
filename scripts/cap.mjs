// Captura estados reales del PMS (`11 Navegador PMS.dc.html`) manejándolo con clics de verdad
// por el protocolo de DevTools de Chrome. Sale un PNG a 2x (3840×2160) por estado y un JSON con
// los rectángulos (en px de UI, 1920×1080) de cada elemento que se nombró: con eso el cursor del
// video va exactamente adonde está el botón, sin medir a ojo.
//
// Uso: node scripts/cap.mjs <escenario>   (los escenarios están en scripts/escenarios.mjs)
// Requiere las pantallas servidas en http://127.0.0.1:8766 — desde la carpeta `pantallas/` del
// sistema de diseño: `python -m http.server 8766 --bind 127.0.0.1`

import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { ESCENARIOS as BASE_ESC } from "./escenarios.mjs";

// Escenarios por producto (30/09): cada archivo de scripts/escenarios/ exporta ESCENARIOS.
const ESCENARIOS = { ...BASE_ESC };
for (const f of readdirSync(join(process.cwd(), "scripts", "escenarios")).filter((f) => f.endsWith(".mjs")))
  Object.assign(ESCENARIOS, (await import(pathToFileURL(join(process.cwd(), "scripts", "escenarios", f)).href)).ESCENARIOS);

// Chrome instalado. En otra máquina: variable de entorno CHROME con la ruta al ejecutable.
const CHROME = process.env.CHROME || (process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  : "C:/Program Files/Google/Chrome/Application/chrome.exe");
const BASE = "http://127.0.0.1:8766/";
const PORT = 9333 + Math.floor(Math.random() * 500);
// CAP_DPR (densidad) y CAP_OUT (carpeta, relativa a public/) para capturas más grandes que 2x.
const DPR = Number(process.env.CAP_DPR || 2);
const OUT = join(process.cwd(), "public", process.env.CAP_OUT || "cap");
const nombre = process.argv[2];
const esc = ESCENARIOS[nombre];
if (!esc) throw new Error(`No existe el escenario «${nombre}». Hay: ${Object.keys(ESCENARIOS).join(", ")}`);

const prof = join(process.env.TEMP || "/tmp", `cap-prof-${PORT}`);
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${prof}`, "--window-size=1920,1080", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let targets;
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (targets.length) break; } catch {}
  await sleep(200);
}
const page = targets.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0;
const pending = new Map();
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
// Parches del .dc al vuelo (scripts/recreadas/parches.mjs): el original en disco no se toca.
let parchesActivos = [];
ws.addEventListener("message", async (ev) => {
  const m = JSON.parse(ev.data);
  if (m.method !== "Fetch.requestPaused") return;
  const { requestId, request } = m.params;
  try {
    const { aplicar } = await import("./recreadas/parches.mjs");
    const orig = await (await fetch(request.url)).text();
    const body = Buffer.from(aplicar(orig, parchesActivos), "utf8").toString("base64");
    send("Fetch.fulfillRequest", { requestId, responseCode: 200, responseHeaders: [{ name: "Content-Type", value: "text/html; charset=utf-8" }], body });
  } catch (e) { console.error("parche:", e.message); send("Fetch.continueRequest", { requestId }); }
});
const send = (method, params = {}) => new Promise((res, rej) => {
  const id = ++seq;
  pending.set(id, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || "eval");
  return r.result.value;
};

await send("Page.enable");
await send("Runtime.enable");
await send("Fetch.enable", { patterns: [{ urlPattern: "*Navegador*", requestStage: "Response" }] });
await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: DPR, mobile: false });

// Busca un elemento: {text} exacto (el más chico que lo contiene entero), {contains}, o {sel}.
// `nth` elige entre varios, `within` limita a un contenedor que tenga ese texto.
const FIND = `(q) => {
  const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.left < innerWidth; };
  let all;
  if (q.sel) all = [...document.querySelectorAll(q.sel)];
  else {
    const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
    all = [...document.querySelectorAll('body *')].filter((el) => {
      const t = norm(el.innerText);
      return q.text != null ? t === q.text : t.includes(q.contains);
    });
    all.sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return ra.width * ra.height - rb.width * rb.height; });
    // quedarse con los más internos: descartar los que contienen a otro candidato
    all = all.filter((el) => !all.some((o) => o !== el && el.contains(o)));
  }
  all = all.filter(vis);
  if (q.minX != null) all = all.filter((el) => el.getBoundingClientRect().left >= q.minX);
  if (q.maxX != null) all = all.filter((el) => el.getBoundingClientRect().left <= q.maxX);
  if (q.minY != null) all = all.filter((el) => el.getBoundingClientRect().top >= q.minY);
  all.sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return ra.top - rb.top || ra.left - rb.left; });
  const el = all[q.nth || 0];
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
}`;
const rectOf = async (q) => {
  const r = await evaluate(`(${FIND})(${JSON.stringify(q)})`);
  if (!r) throw new Error(`No encontré ${JSON.stringify(q)}`);
  return r;
};
const mouse = (type, x, y, extra = {}) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1, ...extra });

mkdirSync(OUT, { recursive: true });
const meta = { escenario: nombre, shots: [], rects: {} };

const cargar = async (url) => {
  await send("Page.navigate", { url: BASE + url });
  for (let i = 0; i < 100; i++) {
    await sleep(150);
    const ok = await evaluate(`document.readyState === 'complete' && !!document.querySelector('[data-icon] svg, svg')`).catch(() => false);
    if (ok) break;
  }
  await sleep(1800);
};

for (const paso of esc) {
  const [op, arg, arg2] = paso;
  if (op === "abrir") { parchesActivos = arg2 || []; await cargar(arg); }
  else if (op === "estado") {
    // Arranca la app con un estado inicial distinto, en una copia en memoria del .dc.
    await cargar(arg.url || "11%20Navegador%20PMS.dc.html");
  } else if (op === "rect") meta.rects[arg] = await rectOf(arg2);
  else if (op === "hover") {
    const r = await rectOf(arg); const x = r.x + r.w / 2, y = r.y + r.h / 2;
    await mouse("mouseMoved", x, y); await sleep(500);
    if (arg.as) meta.rects[arg.as] = r;
  } else if (op === "click") {
    const r = await rectOf(arg); const x = r.x + (arg.dx ?? r.w / 2), y = r.y + (arg.dy ?? r.h / 2);
    await mouse("mouseMoved", x, y); await sleep(120);
    await mouse("mousePressed", x, y); await mouse("mouseReleased", x, y);
    await sleep(arg.wait ?? 900);
    if (arg.as) meta.rects[arg.as] = r;
  } else if (op === "clickAt") {
    const [x, y] = arg;
    await mouse("mouseMoved", x, y); await sleep(120);
    await mouse("mousePressed", x, y); await mouse("mouseReleased", x, y);
    await sleep(arg2?.wait ?? 900);
    if (arg2?.as) meta.rects[arg2.as] = { x: x - 4, y: y - 4, w: 8, h: 8 };
  } else if (op === "hoverAt") {
    await mouse("mouseMoved", arg[0], arg[1]); await sleep(600);
  } else if (op === "file") {
    const { root } = await send("DOM.getDocument", { depth: -1 });
    const { nodeId } = await send("DOM.querySelector", { nodeId: root.nodeId, selector: arg });
    await send("DOM.setFileInputFiles", { nodeId, files: [arg2] }); await sleep(1200);
  } else if (op === "wheel") {
    await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: arg[0], y: arg[1], deltaX: 0, deltaY: arg[2] }); await sleep(700);
  } else if (op === "type") {
    await send("Input.insertText", { text: arg }); await sleep(250);
  } else if (op === "key") {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: arg, code: arg, windowsVirtualKeyCode: arg === "Escape" ? 27 : 13 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: arg, code: arg }); await sleep(600);
  } else if (op === "eval") {
    await evaluate(arg); await sleep(arg2 ?? 700);
  } else if (op === "inyectar") {
    // Pantallas recreadas (ver scripts/recreadas/pantallas.mjs): contenido dentro del cromo real.
    const P = await import("./recreadas/pantallas.mjs");
    await evaluate(P.INYECTAR(P[arg])); await sleep(600);
  } else if (op === "modal") {
    const M = { ...(await import("./recreadas/modales.mjs")), ...(await import("./recreadas/fichaReserva.mjs")) };
    if (arg) await evaluate(M.MODAL(M[arg])); else await evaluate(`document.getElementById('modal-recreado')?.remove()`);
    await sleep(500);
  } else if (op === "detalle") {
    // Detalles recreados de los Jams del 24/09 (scripts/recreadas/detalles.mjs): menús y paneles
    // que en el .dc no abren nada. Cada uno es JS que arma su DOM sobre la pantalla real.
    const D = await import("./recreadas/detalles.mjs");
    if (!D[arg]) throw new Error(`No existe el detalle «${arg}»`);
    await evaluate(D[arg](arg2)); await sleep(600);
  } else if (op === "js") {
    // Recreadas por producto (30/09): ["js", "<modulo>.mjs", "<export>", arg]. El export es una
    // función que devuelve JS a evaluar, o un string de HTML que va al panel de contenido.
    const [, mod, exp, a] = paso;
    const M = await import(pathToFileURL(join(process.cwd(), "scripts", "recreadas", mod)).href);
    if (M[exp] == null) throw new Error(`No existe ${mod}:${exp}`);
    if (typeof M[exp] === "function") await evaluate(M[exp](a));
    else { const P = await import("./recreadas/pantallas.mjs"); await evaluate(P.INYECTAR(M[exp])); }
    await sleep(700);
  } else if (op === "dump") {
    writeFileSync(join(OUT, `${nombre}-${arg}.txt`), String(await evaluate(arg2)));
  } else if (op === "wait") await sleep(arg);
  else if (op === "shot") {
    // Modo Figma (20/10): FIGMA_CAP='{"<shot>":"<captureId>"}' manda ese estado a Figma como capas
    // editables (generate_figma_design) en vez de sacar el PNG.
    const fig = process.env.FIGMA_CAP ? JSON.parse(process.env.FIGMA_CAP) : null;
    if (fig) {
      if (fig[arg]) {
        const id = fig[arg];
        await evaluate(`new Promise((res, rej) => { if (window.figma?.captureForDesign) return res(); const s = document.createElement('script'); s.src = 'https://mcp.figma.com/mcp/html-to-design/capture.js'; s.onload = res; s.onerror = () => rej(new Error('capture.js')); document.head.appendChild(s); })`);
        await sleep(600);
        const r = await evaluate(`window.figma.captureForDesign({ captureId: '${id}', endpoint: 'https://mcp.figma.com/mcp/capture/${id}/submit?bindVariables=true', selector: 'body' }).then((x) => JSON.stringify(x ?? 'ok')).catch((e) => 'ERR ' + e.message), new Promise((r) => setTimeout(() => r('timeout 45s'), 45000))`.replace(/^window/, "Promise.race([window") + "])");
        console.log("  → Figma", arg, r);
      }
      continue;
    }
    const { data } = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(OUT, `${nombre}-${arg}.png`), Buffer.from(data, "base64"));
    meta.shots.push(arg);
    console.log("  ✓", `${nombre}-${arg}.png`);
  } else throw new Error(`Paso desconocido: ${op}`);
}

if (!process.env.FIGMA_CAP) writeFileSync(join(OUT, `${nombre}.json`), JSON.stringify(meta, null, 1));
ws.close(); chrome.kill();
await sleep(400);
try { rmSync(prof, { recursive: true, force: true }); } catch {}
console.log(`listo: ${meta.shots.length} capturas, ${Object.keys(meta.rects).length} rects`);

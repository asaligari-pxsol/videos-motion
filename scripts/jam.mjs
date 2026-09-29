// Baja un Jam (jam.dev) con Chrome headless por CDP: el HTML es una SPA, así que se abre la
// página y se anotan las URLs que pide — el video sale del manifest .m3u8 de cloudflarestream y
// los Jams de captura de cdn-jam-screenshots. Deja jams/<id>/{urls.txt,titulo.txt,pagina.png}.
// Uso: node scripts/jam.mjs <url-del-jam>   (después: ffmpeg -i <m3u8> -c copy jams/<id>/video.mp4)
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.argv[2];
const id = url.split("/").filter(Boolean).pop();
const OUT = join(process.cwd(), "jams", id);
mkdirSync(OUT, { recursive: true });
const PORT = 9400 + Math.floor(Math.random() * 400);
const prof = join(process.env.TEMP || "/tmp", `jam-prof-${PORT}`);
const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "--window-size=1600,1000", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (targets.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0; const pending = new Map(); const urls = new Set();
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === "Network.requestWillBeSent") urls.add(m.params.request.url);
});
const send = (method, params = {}) => new Promise((res) => { const i = ++seq; pending.set(i, (m) => res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Network.enable"); await send("Page.enable"); await send("Runtime.enable");
await send("Page.navigate", { url });
await sleep(15000);
const txt = await send("Runtime.evaluate", { expression: "document.title + '\n' + document.body.innerText", returnByValue: true });
writeFileSync(join(OUT, "titulo.txt"), txt.result.value || "");
const { data } = await send("Page.captureScreenshot", { format: "png" });
writeFileSync(join(OUT, "pagina.png"), Buffer.from(data, "base64"));
const interes = [...urls].filter((u) => /m3u8|cloudflarestream|screenshot|\.mp4|\.webm|\.png|\.jpe?g/i.test(u));
writeFileSync(join(OUT, "urls.txt"), interes.join("\n"));
console.log(id, interes.length, "urls"); interes.forEach((u) => console.log(" ", u.slice(0, 160)));
ws.close(); chrome.kill(); await sleep(400); try { rmSync(prof, { recursive: true, force: true }); } catch {}

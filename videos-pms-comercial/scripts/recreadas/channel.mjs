// ⚠️ CHANNEL MANAGER RECREADO — transcrito de la grabación de pantalla del PMS real que pasó
// Diseño el 30/09/2026 (`Grabación de pantalla 2026-09-30 094706.mp4`, cuadros en
// jams/grab-094706/). Recrear lo que falta con la misma estética está autorizado
// (30/09: «con la información que ya tenés podés recrear todo lo que falta»).
//   - Canales de venta: el del PMS real (Rendimiento + lista de OTAs), no el simplificado del `11`.
//   - Nueva conexión (modal), Edición múltiple (modal de Tarifas y Disponibilidad), Aplicar
//     escenario, Acuerdos de venta y Nuevo acuerdo.
// Estructura, textos y orden: los de la grabación. Los datos NO: montos, IDs de propiedad,
// acuerdos y agencias son ficticios y coherentes con el hotel demo del `11` (Hotel Internacional,
// lunes 21/09/2026, Doble Superior a 214–304 USD). Sin badges «INT», sin avatar real.
// Las fotos de las tarjetas son recortes sin personas de las fotos del proyecto (public/fotos).

import { readFileSync } from "node:fs";
import { ic } from "./iconos.mjs";

export const INK = "#0A0A0A", GRIS = "#55555C", GRIS2 = "#8A8A93", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F4F4F5", ROJO = "#D20A11", ROJO_OSC = "#B3090F";

const dir = new URL("./img/", import.meta.url);
const uri = (f) => {
  const ext = f.split(".").pop();
  const mime = ext === "svg" ? "image/svg+xml" : ext === "jpg" ? "image/jpeg" : "image/png";
  return `data:${mime};base64,${readFileSync(new URL(f, dir)).toString("base64")}`;
};
export const IMG = Object.fromEntries(["booking.png", "airbnb.png", "despegar.png", "expedia.png", "hotelbeds.png", "tripadvisor.png", "trivago.png", "agoda.svg", "almundo.svg", "hyperguest.svg", "hab-superior.jpg", "hab-suite.jpg", "hab-clasica.jpg", "lobby.jpg"].map((f) => [f.split(".")[0], uri(f)]));

const G = `<svg width="30" height="30" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>`;
const img = (k, w = 40, h = 40, fit = "contain") => `<img src="${IMG[k]}" style="width:${w}px;height:${h}px;object-fit:${fit};display:block;">`;
const letra = (t, bg, fg) => `<span style="width:40px;height:40px;border-radius:9px;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;">${t}</span>`;
export const LOGO = {
  booking: img("booking"), airbnb: img("airbnb"), despegar: `<span style="border-radius:9px;overflow:hidden;display:block;">${img("despegar")}</span>`,
  expedia: `<span style="width:40px;height:40px;border-radius:9px;background:#191E3B;display:flex;align-items:center;justify-content:center;">${ic("Plane", 22, "#FFC72C")}</span>`,
  google: `<span style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;">${G}</span>`,
  tripadvisor: letra("T", "#34E0A1", "#000"), trivago: letra("t", "#FFF1E6", "#E07B00"), hotelbeds: letra("hb", "#E6F4FB", "#00A0DF"), agoda: img("agoda"), almundo: img("almundo"), hyperguest: letra("HG", "#E8F7EC", "#1E9E4A"),
  hoteles: letra("H", "#D32F2F", "#fff"), mercadhotel: letra("MH", "#FFF1D6", "#A34100"), roomfares: letra("RF", "#EFE7FB", "#6B35C9"), motor: letra("PX", "#FDE3E4", ROJO),
};

// ── Piezas comunes ──────────────────────────────────────────────────────────
export const pill = (t, bg, fg, extra = "") => `<span style="display:inline-flex;align-items:center;gap:6px;background:${bg};color:${fg};font-size:15px;padding:5px 12px;border-radius:100px;white-space:nowrap;${extra}">${t}</span>`;
export const ACTIVO = (t = "Activo") => pill(t, "#E4F4EC", "#176A46");
export const boton = (t, icono, { rojo = true, oscuro = false } = {}) => `<span style="display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 20px;border-radius:7px;font-size:17px;font-weight:600;white-space:nowrap;${rojo ? `background:${oscuro ? ROJO_OSC : ROJO};color:#fff;` : `background:#fff;color:${INK};border:1px solid ${BORDE};`}">${icono ? ic(icono, 18, rojo ? "#fff" : INK) : ""}${t}</span>`;
export const check = (on, color = ROJO) => `<span style="width:22px;height:22px;border-radius:4px;flex:none;display:inline-flex;align-items:center;justify-content:center;${on ? `background:${color};` : `border:2px solid #9A9AA3;box-sizing:border-box;`}">${on ? ic("Check", 16, "#fff", 3) : ""}</span>`;
export const toggle = (on) => `<span style="position:relative;display:inline-block;width:52px;height:30px;border-radius:100px;flex:none;background:${on ? "#1F8A5B" : "#D4D4D8"};"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:24px;height:24px;border-radius:100px;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.25);"></span></span>`;
export const campo = (valor, { sel = false, cal = false, ph = false, foco = false, w = "100%" } = {}) => `
  <span style="display:flex;align-items:center;justify-content:space-between;gap:10px;width:${w};box-sizing:border-box;font-size:17px;color:${ph ? GRIS2 : INK};background:#fff;border:${foco ? `2px solid ${ROJO}` : `1px solid #D4D4D8`};border-radius:6px;padding:0 16px;height:52px;">
    <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${valor}</span>${sel ? ic("ChevronDown", 19, GRIS) : cal ? ic("CalendarDays", 19, GRIS2) : ""}
  </span>`;
const sombra = "box-shadow:0 2px 6px rgba(0,0,23,.10),0 18px 48px rgba(0,0,23,.18);";

/** Cabecera de cajón del PMS real: X (ESC), recargar con PX, título y bajada. */
export const cabeceraCajon = (titulo, sub = "", derecha = "") => `
  <div style="flex:none;display:flex;align-items:center;gap:22px;height:96px;padding:0 34px;border-bottom:1px solid ${LINEA};">
    ${ic("X", 26, INK)}
    <span style="position:relative;display:inline-flex;">${ic("RotateCw", 24, INK)}<span style="position:absolute;top:-12px;right:-16px;font-size:10px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 6px;">PX</span></span>
    <div style="display:flex;flex-direction:column;gap:3px;"><span style="font-size:27px;color:${INK};">${titulo}</span>${sub ? `<span style="font-size:17px;color:${GRIS};">${sub}</span>` : ""}</div>
    <span style="margin-left:auto;">${derecha}</span>
  </div>`;
/** Cajón que entra desde la derecha tapando el contenido (x desde `x` hasta 1920, debajo del header). */
export const cajon = (id, x, cabecera, cuerpo, pie = "") => `
<div id="${id}" class="det-capa" style="position:fixed;left:112px;top:88px;right:0;bottom:0;z-index:9000;font-family:var(--font-body);color:${INK};">
  <div style="position:absolute;inset:0;background:rgba(10,10,23,.40);"></div>
  <div style="position:absolute;left:${x - 112}px;top:0;right:0;bottom:0;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);border-top-left-radius:14px;">
    ${cabecera}
    <div style="flex:1;min-height:0;overflow:hidden;">${cuerpo}</div>
    ${pie ? `<div style="flex:none;display:flex;justify-content:flex-end;align-items:center;gap:22px;padding:22px 34px;border-top:1px solid ${LINEA};">${pie}</div>` : ""}
  </div>
</div>`;
/** Modal centrado con velo. */
export const modal = (id, { x, y, w, h }, html) => `
<div id="${id}" class="det-capa" style="position:fixed;inset:0;z-index:9000;font-family:var(--font-body);color:${INK};">
  <div style="position:absolute;left:112px;top:88px;right:0;bottom:0;background:rgba(10,10,23,.45);"></div>
  <div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fff;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;${sombra}">${html}</div>
</div>`;

/** Pone HTML en el body (borra lo recreado antes, salvo `conservar`). */
export const poner = (html, conservar = false) => `(() => {
  ${conservar ? "" : "document.querySelectorAll('.det-capa').forEach((e) => e.remove());"}
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)});
  return true;
})()`;
/** Reemplaza el panel de contenido del 11 (a la derecha del rail, debajo del header). */
export const panel = (html) => `(() => {
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const el = [...document.querySelectorAll('div')].find((d) => { const r = d.getBoundingClientRect(); return Math.abs(r.left - 112) < 6 && r.width > 1700 && r.top > 80 && r.top < 100 && r.height > 900; });
  if (!el) throw new Error('no encontré el panel de contenido');
  el.style.display = 'block'; el.style.position = 'relative'; el.style.overflow = 'hidden';
  el.innerHTML = ${JSON.stringify(html)};
  return true;
})()`;
/** Aviso (toast) abajo al centro, como los del PMS. */
export const toast = (t) => poner(`<div class="det-capa" style="position:fixed;left:50%;transform:translateX(-50%);bottom:44px;z-index:9500;display:flex;align-items:center;gap:14px;background:#0A0A0A;color:#fff;font-family:var(--font-body);font-size:18px;padding:18px 26px;border-radius:10px;${sombra}">${ic("CircleCheck", 22, "#4ADE80")}${t}</div>`, true);

// ─────────────────────────────────────────────────────────────────────────────
// CANALES DE VENTA (PMS real: Rendimiento a la izquierda, OTAs a la derecha)
// ─────────────────────────────────────────────────────────────────────────────
const DONUT = [["booking", "Booking.com", "$9,4 M", 38, "#0B3A82"], ["expedia", "Expedia", "$5,9 M", 24, "#2D6FD6"], ["despegar", "Despegar", "$3,7 M", 15, "#6E8FBF"], ["hoteles", "Hoteles.com", "$2,2 M", 9, "#9DB6DA"], [null, "Otros 5", "$3,5 M", 14, "#9A9AA3"]];
const donut = () => {
  const R = 104, C = 2 * Math.PI * R; let acc = 0;
  const arcos = DONUT.map(([, , , p, c]) => { const len = (p / 100) * C; const s = `<circle cx="150" cy="150" r="${R}" fill="none" stroke="${c}" stroke-width="28" stroke-dasharray="${len - 3} ${C - len + 3}" stroke-dashoffset="${-acc}" transform="rotate(-90 150 150)"/>`; acc += len; return s; }).join("");
  return `<svg width="270" height="270" viewBox="15 15 270 270">${arcos}<text x="150" y="136" text-anchor="middle" font-size="17" fill="${GRIS}" font-family="var(--font-body)">Total</text><text x="150" y="176" text-anchor="middle" font-size="38" font-weight="700" fill="${INK}" font-family="var(--font-body)">$24,8 M</text></svg>`;
};
const OTAS = [
  ["booking", "Booking.com", "Booking", "418392", "Channex"],
  ["expedia", "Expedia.com", "Expedia", "2217045", "Channex"],
  ["airbnb", "Airbnb", "Airbnb", "73910264", "Channex"],
  ["despegar", "Despegar", "Despegar", "—", "Automático"],
  ["google", "Google", "Google", "—", "Automático"],
  ["tripadvisor", "Tripadvisor", "TripAdvisor", "—", "Automático"],
  ["hyperguest", "Hyperguest", "Hyperguest", "61207", "Channex"],
  ["hotelbeds", "Hotelbeds", "Hotelbeds", "—", "Manual"],
  ["trivago", "trivago", "Trivago", "—", "Automático"],
];
const tarjeta = (html, extra = "") => `<div style="background:#fff;border:1px solid ${BORDE};border-radius:14px;${extra}">${html}</div>`;
const kpi = (t, v, sub = "") => `<div style="display:flex;flex-direction:column;gap:6px;"><span style="font-size:17px;color:${GRIS};">${t}</span><span style="font-size:27px;font-weight:700;">${v}</span>${sub ? `<span style="font-size:15px;color:${GRIS2};">${sub}</span>` : ""}</div>`;

export const canales = (conAgoda = false) => {
  const filas = (conAgoda ? [["agoda", "Agoda", "Agoda", "—", "Automático", true], ...OTAS] : OTAS);
  return panel(`
<div style="position:absolute;inset:0;padding:30px 40px 0 40px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;background:#fff;">
  <div style="display:flex;align-items:center;height:56px;">
    <span style="font-size:30px;">Canales de venta</span>
    <span style="margin-left:auto;" data-btn="agregar">${boton("Agregar canal", "Plus", { oscuro: true })}</span>
  </div>
  <div style="display:flex;gap:22px;margin-top:22px;height:900px;">
    ${tarjeta(`
      <div style="display:flex;align-items:center;"><span style="font-size:20px;font-weight:600;">Rendimiento</span><span style="margin-left:auto;display:flex;align-items:center;gap:8px;font-size:16px;color:${GRIS};">${ic("CalendarDays", 17, GRIS)}Últimos 30 días</span></div>
      <div style="margin-top:16px;font-size:17px;color:${GRIS};">Revenue total</div>
      <div style="font-size:44px;font-weight:700;letter-spacing:-.01em;margin-top:2px;">ARS 24.816.300</div>
      <div style="margin-top:10px;">${pill("+12,4 % vs. 30 días previos", "#E4F4EC", "#176A46")}</div>
      <div style="margin-top:18px;font-size:17px;color:${GRIS};">Tarifa promedio (ADR)</div>
      <div style="font-size:30px;font-weight:700;margin-top:2px;">ARS 98.700</div>
      <div style="font-size:15px;color:${GRIS2};margin-top:4px;">1.512 reservas · 4.186 noches vendidas</div>
      <div data-zona="distribucion" style="margin-top:20px;font-size:17px;font-weight:600;">Distribución de ventas por OTA</div>
      <div style="display:flex;align-items:center;gap:34px;margin-top:14px;">
        ${donut()}
        <div style="flex:1;display:flex;flex-direction:column;gap:22px;">
          ${DONUT.map(([k, n, v, p, c]) => `<div style="display:flex;align-items:center;gap:14px;font-size:18px;"><span style="width:30px;height:30px;display:flex;align-items:center;justify-content:center;">${k ? `<span style="transform:scale(.75);">${LOGO[k]}</span>` : `<span style="width:26px;height:26px;border-radius:50%;background:${c};"></span>`}</span><span style="flex:1;">${n}</span><span style="color:${GRIS};width:80px;text-align:right;">${v}</span><span style="font-weight:700;width:56px;text-align:right;">${p}%</span></div>`).join("")}
        </div>
      </div>
      <div style="height:1px;background:${LINEA};margin:18px 0 18px;"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;row-gap:16px;">${kpi("Noches vendidas", "4.186")}${kpi("Cancelaciones", "92")}${kpi("Estadía promedio", "2,8 noches")}${kpi("Anticipación promedio", "21 días")}</div>
    `, "width:676px;flex:none;padding:26px 28px;box-sizing:border-box;")}
    ${tarjeta(`
      <div style="display:flex;align-items:center;padding:20px 24px 12px;">
        <span style="display:flex;gap:4px;background:${FONDO};border-radius:9px;padding:5px;font-size:16px;">
          <span style="background:#fff;border-radius:6px;padding:8px 14px;box-shadow:0 1px 2px rgba(0,0,0,.08);">Todos</span><span style="padding:8px 14px;color:${GRIS};">Activos</span><span style="padding:8px 14px;color:${GRIS};">Atención requerida</span>
        </span>
        <span style="margin-left:auto;font-size:16px;color:${GRIS};display:flex;align-items:center;gap:16px;">${filas.length} de ${filas.length} canales ${ic("Search", 19, GRIS)}</span>
      </div>
      <div style="display:grid;grid-template-columns:2.2fr 1fr 1.1fr .9fr .7fr;padding:16px 28px;font-size:15px;color:${GRIS};letter-spacing:.03em;border-bottom:1px solid ${LINEA};"><span>OTA</span><span>ID PROP.</span><span>CONEXIÓN</span><span>ESTADO</span><span style="text-align:right;">ACCIONES</span></div>
      ${filas.map(([k, n, sub, id, con, nuevo]) => `
      <div ${nuevo ? 'data-fila="agoda"' : ""} style="display:grid;grid-template-columns:2.2fr 1fr 1.1fr .9fr .7fr;align-items:center;padding:0 28px;height:82px;border-bottom:1px solid ${LINEA};${nuevo ? "background:#FFFBEA;" : ""}">
        <span style="display:flex;align-items:center;gap:16px;"><span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;">${LOGO[k]}</span><span style="display:flex;flex-direction:column;gap:2px;"><span style="font-size:19px;font-weight:600;">${n}</span><span style="font-size:15px;color:${GRIS2};">${sub}</span></span></span>
        <span style="font-size:18px;color:${id === "—" ? GRIS2 : INK};">${id}</span>
        <span style="font-size:18px;">${con}</span>
        <span>${nuevo ? pill(`${ic("RefreshCw", 14, "#7A6600")}Conectando`, "rgba(241,194,0,.22)", "#7A6600") : ACTIVO()}</span>
        <span style="text-align:right;">${ic("EllipsisVertical", 20, GRIS)}</span>
      </div>`).join("")}
    `, "flex:1;overflow:hidden;")}
  </div>
</div>`);
};

// Modal «Nueva conexión» (lista de OTAs con buscador).
const CONEX = [["agoda", "Agoda", "Agoda", "Automático"], ["airbnb", "Airbnb", "Airbnb", "Automático"], ["almundo", "Almundo", "Almundo", "Manual"], ["booking", "Booking.com", "Booking", "Automático"], ["despegar", "Despegar", "Despegar", "Automático"], ["expedia", "Expedia", "Expedia", "Automático"], ["hotelbeds", "Hotelbeds", "Hotelbeds", "Manual"], ["mercadhotel", "MercadHotel", "MercadHotel", "Automático"]];
export const conexion = (sel = null) => poner(modal("ch-conexion", { x: 660, y: 230, w: 720, h: 690 }, `
  <div style="display:flex;align-items:center;padding:24px 28px;border-bottom:1px solid ${LINEA};"><span style="font-size:24px;font-weight:600;">Nueva conexión</span><span style="margin-left:auto;">${ic("X", 22, GRIS)}</span></div>
  <div style="padding:18px 28px 8px;">${campo(`<span style="display:flex;align-items:center;gap:12px;">${ic("Search", 19, GRIS2)}Buscar OTA...</span>`, { ph: true })}</div>
  <div style="flex:1;overflow:hidden;padding:4px 16px;">
    ${CONEX.map(([k, n, sub, t]) => `
    <div data-ota="${k}" style="display:flex;align-items:center;gap:16px;padding:0 14px;height:62px;border-radius:9px;${sel === k ? `background:#FDF1F1;outline:2px solid ${ROJO};outline-offset:-2px;` : ""}">
      <span style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;">${LOGO[k]}</span>
      <span style="display:flex;flex-direction:column;"><span style="font-size:18px;font-weight:600;">${n}</span><span style="font-size:14px;color:${GRIS2};">${sub}</span></span>
      <span style="margin-left:auto;">${sel === k ? ic("CircleCheck", 22, ROJO) : pill(t, FONDO, GRIS, "font-size:14px;border-radius:6px;")}</span>
    </div>`).join("")}
  </div>
  <div style="padding:18px 28px 24px;"><span data-btn="conectar" style="display:flex;align-items:center;justify-content:center;gap:10px;height:54px;border-radius:8px;font-size:18px;font-weight:600;color:#fff;background:${sel ? ROJO : "#E58A8E"};">${ic("Plug", 19, "#fff")}Conectar</span></div>
`));

// ─────────────────────────────────────────────────────────────────────────────
// TARIFAS Y DISPONIBILIDAD · Edición múltiple (modal del PMS real)
// ─────────────────────────────────────────────────────────────────────────────
const cabModal = `
  <div style="display:flex;align-items:center;gap:22px;padding:18px 30px;border-bottom:1px solid ${LINEA};">
    <span style="font-size:25px;">Edición múltiple</span>
    <span style="margin-left:auto;width:390px;">${campo("Cargar una edición multiple", { sel: true, ph: true })}</span>
    ${ic("Save", 24, ROJO)}${ic("RotateCcw", 24, INK)}${ic("X", 26, INK)}
  </div>`;
const fila2 = (label, html, top = 0) => `<div style="display:grid;grid-template-columns:230px 1fr;gap:26px;align-items:start;padding-top:${top}px;"><span style="font-size:21px;text-align:right;padding-top:12px;">${label}</span><div>${html}</div></div>`;
const DIAS = ["dom.", "lun.", "mar.", "mié.", "jue.", "vie.", "sáb."];
const tarif = (t, on) => `<div style="display:flex;align-items:center;gap:14px;height:46px;font-size:18px;">${check(on)}<span>${t}</span><span style="color:#2A8BD8;">USD NETO</span></div>`;
const acordeon = (icono, t, abierto, cuerpo = "") => `<div style="border:1px solid ${BORDE};border-radius:8px;margin-bottom:12px;overflow:hidden;"><div style="display:flex;align-items:center;gap:24px;height:66px;padding:0 22px;${abierto ? `background:#FAFAFB;border-bottom:1px solid ${LINEA};` : ""}">${ic(icono, 22, GRIS)}<span style="font-size:17px;">${t}</span><span style="margin-left:auto;">${ic(abierto ? "ChevronUp" : "ChevronDown", 20, INK)}</span></div>${cuerpo}</div>`;

/** paso 1: fechas y tarifarios · paso 2: cambios a realizar (tarifa +15 % y mínimo 2 noches). */
export const edicion = (paso) => poner(modal("ch-edicion", { x: 400, y: 104, w: 1120, h: 944 }, cabModal + `
  <div style="flex:1;overflow:hidden;padding:26px 44px 0 30px;display:flex;flex-direction:column;gap:22px;">
  ${paso === 1 ? `
    ${fila2("Fechas afectadas", `
      <div style="display:flex;align-items:center;justify-content:center;gap:16px;height:60px;background:#F2F2F4;border-radius:6px;font-size:22px;font-weight:600;">${ic("CalendarDays", 20, GRIS)}25/09/2026 ${ic("ChevronRight", 18, GRIS2)} 27/09/2026</div>
      <div style="display:flex;gap:26px;margin-top:16px;font-size:18px;">${DIAS.map((d) => `<span style="display:flex;align-items:center;gap:8px;">${check(true)}${d}</span>`).join("")}</div>
      <div style="margin-top:18px;display:flex;justify-content:center;gap:10px;font-size:16px;font-weight:600;color:${ROJO};letter-spacing:.03em;">${ic("Plus", 18, ROJO)}AGREGAR RANGO DE FECHAS</div>`)}
    ${fila2("Tarifarios afectados", `
      ${campo(`Buscar tarifarios, habitaciones o promociones`, { ph: true })}
      <div style="display:flex;gap:38px;margin:16px 0;font-size:16px;font-weight:600;color:${ROJO};letter-spacing:.03em;"><span style="display:flex;gap:10px;align-items:center;">${ic("SquarePlus", 19, ROJO)}SELECCIONAR TODO</span><span style="display:flex;gap:10px;align-items:center;">${ic("Copy", 19, ROJO)}DESELECCIONAR TODO</span><span style="display:flex;gap:10px;align-items:center;">${ic("List", 19, ROJO)}MOSTRAR TODOS</span></div>
      <div style="border:1px solid ${BORDE};border-radius:6px;padding:14px 24px;">
        <div style="display:flex;align-items:center;gap:14px;height:48px;font-size:19px;">${check(true)}${ic("BedDouble", 20, "#2A8BD8")}<span>Doble Superior</span></div>
        <div style="padding-left:34px;">${tarif("Flexible", true)}${tarif("No Reembolsable", true)}${tarif("Flexible - Sin Desayuno", true)}${tarif("Flexible Channel", true)}</div>
        <div style="display:flex;align-items:center;gap:14px;height:48px;font-size:19px;">${check(false)}${ic("BedDouble", 20, "#2A8BD8")}<span>Suite</span></div>
      </div>`)}` : `
    ${fila2("Cambios a realizar", `
      ${acordeon("BedDouble", "Inventario y Estado", false)}
      ${acordeon("CircleDollarSign", "Tarifas", true, `
        <div style="padding:20px 22px;display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;align-items:center;gap:16px;font-size:17px;">${check(true)}<span style="width:170px;">Modificar tarifa</span>${campo("Aumentar", { sel: true, w: "190px" })}${campo("Porcentaje", { sel: true, w: "190px" })}${campo("15 %", { foco: true, w: "130px" })}</div>
          <div style="display:flex;align-items:center;gap:12px;font-size:16px;color:#176A46;background:#E4F4EC;border-radius:6px;padding:12px 16px;">${ic("Info", 18, "#176A46")}Doble Superior · Flexible: 268,00 → 308,20 US$ el viernes 25</div>
        </div>`)}
      ${acordeon("Lock", "Restricciones", true, `
        <div style="display:flex;flex-direction:column;">
          ${[["Cerrada para Llegada", false, "t"], ["Cerrada para Salida", false, "t"], ["Duración mín. de estadía", true, "2"], ["Duración máx. de estadía", false, "0"]].map(([t, on, v]) => `<div style="display:flex;align-items:center;gap:16px;height:62px;padding:0 22px;border-top:1px solid ${LINEA};font-size:17px;">${check(on)}<span>${t}</span><span style="margin-left:auto;display:flex;align-items:center;gap:14px;">${v === "t" ? `<span style="color:${GRIS};">Inactiva</span>${toggle(false)}` : campo(v, { w: "120px", foco: on })}</span></div>`).join("")}
        </div>`)}
      ${acordeon("Share2", "Calcular y difundir cambios", false)}`)}`}
  </div>
  <div style="display:flex;justify-content:flex-end;padding:20px 34px;border-top:1px solid ${LINEA};"><span data-btn="revisar" style="display:flex;align-items:center;gap:10px;font-size:17px;font-weight:600;letter-spacing:.03em;${paso === 2 ? `color:#fff;background:${ROJO};border-radius:7px;padding:14px 20px;` : `color:#B8B8C0;padding:14px 0;`}">REVISAR CAMBIOS ${ic("ArrowRight", 19, paso === 2 ? "#fff" : "#B8B8C0")}</span></div>
`));

/** Aplica +15 % a la tarifa doble del 25 al 27/09 en la grilla real del 11 y resalta esas celdas. */
export const tarifasAplicadas = () => `(() => {
  const nuevos = { '268,00 US$': '308,20 US$', '304,00 US$': '349,60 US$', '298,00 US$': '342,70 US$' };
  let n = 0;
  for (const e of document.querySelectorAll('body *')) {
    if (e.children.length === 0 && nuevos[e.textContent.trim()]) {
      e.textContent = nuevos[e.textContent.trim()]; n++;
      let c = e; for (let i = 0; i < 2 && c.parentElement; i++) c = c.parentElement;
      e.style.background = '#FFF1BF'; e.style.borderRadius = '6px'; e.style.padding = '4px 8px'; e.style.color = '#0A0A0A';
    }
  }
  if (n < 3) throw new Error('no encontré las tarifas del 25 al 27 (' + n + ')');
  return true;
})()`;

// ─────────────────────────────────────────────────────────────────────────────
// ESCENARIOS · Aplicar escenario (modal)
// ─────────────────────────────────────────────────────────────────────────────
const lbl = (t) => `<span style="font-size:16px;font-weight:600;color:${GRIS};">${t}</span>`;
export const aplicarEscenario = () => poner(modal("ch-aplicar", { x: 610, y: 250, w: 760, h: 600 }, `
  <div style="display:flex;align-items:center;padding:26px 30px 18px;"><span style="font-size:24px;font-weight:600;">Aplicar escenario</span><span style="margin-left:auto;">${ic("X", 22, GRIS)}</span></div>
  <div style="flex:1;padding:6px 30px;display:flex;flex-direction:column;gap:22px;">
    <div style="display:flex;flex-direction:column;gap:8px;">${lbl("Tarifario")}${campo("Doble Superior · Flexible (USD)", { sel: true })}</div>
    <div style="display:flex;flex-direction:column;gap:8px;">${lbl("Escenario")}${campo("TEMPORADA ALTA (+20%)", { sel: true, foco: true })}</div>
    <div style="display:flex;flex-direction:column;gap:8px;">${lbl("Rango de fechas")}<div style="display:flex;align-items:center;gap:14px;">${campo("09/10/2026 → 12/10/2026", { cal: true, w: "440px" })}<span style="display:flex;align-items:center;gap:8px;font-size:16px;font-weight:600;color:${ROJO};">${ic("Plus", 17, ROJO)}Agregar fecha</span></div></div>
    <div style="display:flex;align-items:center;gap:12px;font-size:16px;color:#113D83;background:#E8F2FF;border-radius:8px;padding:14px 16px;">${ic("Info", 18, "#113D83")}Fin de semana largo de octubre: la tarifa sube un 20 % sobre el rack.</div>
  </div>
  <div style="display:flex;justify-content:flex-end;gap:22px;align-items:center;padding:20px 30px;border-top:1px solid ${LINEA};"><span style="font-size:17px;color:${GRIS};">Volver</span><span data-btn="aplicar">${boton("Aplicar escenario", "Check")}</span></div>
`));
/** Suma la fila aplicada arriba de la tabla real de escenarios. */
export const escenarioAplicado = () => `(() => {
  const celda = [...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && e.textContent.trim() === 'RACK - BAJA (-10%)');
  if (!celda) throw new Error('no encontré la tabla');
  let fila = celda; while (fila.parentElement && fila.getBoundingClientRect().width < 1500) fila = fila.parentElement;
  const nueva = fila.cloneNode(true);
  const w = document.createTreeWalker(nueva, NodeFilter.SHOW_TEXT); const ts = []; while (w.nextNode()) ts.push(w.currentNode);
  let k = 0;
  for (const t of ts) {
    const s = t.textContent.trim();
    if (/^\\d+\\/\\d+\\/2026$/.test(s)) { t.textContent = t.textContent.replace(s, k++ === 0 ? '9/10/2026' : '12/10/2026'); }
    else if (s === 'RACK - BAJA (-10%)') t.textContent = 'TEMPORADA ALTA (+20%)';
  }
  nueva.style.background = '#FFFBEA';
  fila.parentElement.appendChild(nueva);
  nueva.setAttribute('data-fila', 'nueva');
  return true;
})()`;

// ─────────────────────────────────────────────────────────────────────────────
// ACUERDOS DE VENTA (PMS real) + Nuevo acuerdo
// ─────────────────────────────────────────────────────────────────────────────
const ACUERDOS = [
  ["Motor de reservas", "Venta directa · sitio web", "motor", "General (A1)", "0 %", "Directa", ["Flexible", "No Reembolsable"], "hab-superior"],
  ["Booking.com", "OTA internacional", "booking", "OTA (A2)", "15 %", "OTA", ["Flexible Channel", "No Reembolsable Channel"], "hab-suite"],
  ["Viajes del Sur", "Agencia · Córdoba, Argentina", null, "Agencia (A3)", "10 %", "Agencias", ["B2B ARS", "B2B USD"], "lobby"],
];
const cardAcuerdo = ([n, sub, logo, tipo, com, et, planes, foto], nuevo = false) => `
  <div ${nuevo ? 'data-card="nuevo"' : ""} style="width:548px;flex:none;border:1px solid ${nuevo ? "#F1C200" : BORDE};border-radius:14px;overflow:hidden;background:#fff;${nuevo ? "box-shadow:0 0 0 3px rgba(241,194,0,.35);" : ""}">
    <div style="position:relative;height:120px;background:url('${IMG[foto]}') center/cover;">
      <span style="position:absolute;left:24px;bottom:-30px;width:60px;height:60px;border-radius:50%;background:#fff;border:1px solid ${BORDE};display:flex;align-items:center;justify-content:center;overflow:hidden;">${logo ? `<span style="transform:scale(.8);">${LOGO[logo]}</span>` : `<span style="font-weight:700;color:${GRIS};font-size:20px;">${n.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>`}</span>
    </div>
    <div style="padding:44px 24px 22px;display:flex;flex-direction:column;gap:18px;">
      <div><div style="font-size:21px;font-weight:600;">${n}</div><div style="display:flex;align-items:center;gap:6px;font-size:15px;color:${GRIS};margin-top:4px;">${ic("MapPin", 15, GRIS)}${sub}</div></div>
      <div><div style="display:flex;align-items:center;gap:8px;font-size:13px;color:${GRIS};letter-spacing:.05em;">${ic("Network", 15, GRIS)}CONEXIÓN</div><div style="display:flex;align-items:center;gap:10px;font-size:17px;margin-top:6px;">Hotel Internacional ${ic("ArrowRight", 16, GRIS)} ${n}</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;row-gap:16px;">
        <div><div style="font-size:13px;color:${GRIS};letter-spacing:.05em;">TIPO DE ACUERDO</div><div style="font-size:17px;margin-top:4px;">${tipo}</div></div>
        <div><div style="font-size:13px;color:${GRIS};letter-spacing:.05em;">% COMISIÓN</div><div style="font-size:17px;margin-top:4px;">${com}</div></div>
        <div><div style="font-size:13px;color:${GRIS};letter-spacing:.05em;">ETIQUETA</div><div style="font-size:17px;margin-top:4px;">${et}</div></div>
        <div><div style="font-size:13px;color:${GRIS};letter-spacing:.05em;">PLANES</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">${planes.map((p) => pill(p, FONDO, INK, "font-size:13px;border-radius:5px;padding:3px 8px;")).join("")}</div></div>
      </div>
      <div>${nuevo ? pill(`${ic("Check", 14, "#176A46")}Conectado · recién creado`, "#E4F4EC", "#176A46") : pill(`${ic("Check", 14, "#176A46")}Conectado`, "#E4F4EC", "#176A46")}</div>
    </div>
  </div>`;
export const acuerdos = (conNuevo = false) => panel(`
<div style="position:absolute;inset:0;padding:34px 40px 0 40px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;background:#fff;">
  <div style="display:flex;align-items:flex-start;">
    <div><div style="font-size:30px;">Acuerdos de venta</div><div style="font-size:18px;color:${GRIS};margin-top:6px;">Aquí se listan los acuerdos correspondientes a tus canales, agencias y puntos de venta.</div></div>
    <span style="margin-left:auto;" data-btn="nuevo">${boton("Nuevo acuerdo", "Plus", { oscuro: true })}</span>
  </div>
  <div style="display:flex;align-items:center;gap:14px;margin-top:26px;">
    <span style="width:440px;">${campo(`<span style="display:flex;align-items:center;gap:12px;">${ic("Search", 19, GRIS2)}Buscar acuerdo</span>`, { ph: true })}</span>
    ${campo("Todos los tipos", { sel: true, w: "220px" })}${campo("Todas las etiquetas", { sel: true, w: "240px" })}
  </div>
  <div style="display:flex;gap:26px;margin-top:28px;">
    ${conNuevo ? cardAcuerdo(["Andes Travel", "Agencia · Mendoza, Argentina", null, "Agencia (A3)", "12 %", "Agencias", ["Flexible", "B2B USD"], "hab-clasica"], true) : ""}
    ${ACUERDOS.slice(0, conNuevo ? 2 : 3).map((a) => cardAcuerdo(a)).join("")}
  </div>
</div>`);

const filaForm = (t, sub, html) => `<div style="display:grid;grid-template-columns:420px 1fr;gap:30px;align-items:start;padding:24px 0;border-bottom:1px solid ${LINEA};"><div><div style="font-size:19px;">${t}</div>${sub ? `<div style="font-size:15px;color:${GRIS};margin-top:6px;line-height:1.4;">${sub}</div>` : ""}</div><div>${html}</div></div>`;
const plan = (t, on) => `<div style="display:flex;align-items:center;gap:14px;height:56px;padding:0 18px;border:1px solid ${on ? "#F3B7B9" : BORDE};border-radius:6px;font-size:18px;${on ? "background:#FFF7F7;" : ""}">${check(on)}<span>${t} <span style="color:${GRIS2};">(pxsol)</span></span></div>`;
export const nuevoAcuerdo = () => poner(cajon("ch-acuerdo", 620, cabeceraCajon("Nuevo acuerdo", "Andes Travel"), `
  <div style="padding:10px 44px 0 44px;">
    ${filaForm("Punto de venta", "", campo("Andes Travel"))}
    ${filaForm("Equipo", "", campo("Reservas", { sel: true }))}
    ${filaForm("Tipo de acuerdo", "Define a qué usuarios les aplica este acuerdo.", campo("Agencia (A3)", { sel: true }))}
    ${filaForm("Comisión", "Porcentaje que se descuenta del total de cada reserva.", campo("12 %", { foco: true, w: "200px" }))}
    ${filaForm("Planes tarifarios", "Qué planes tarifarios se conectan a este canal de venta.", `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">${plan("Flexible", true)}${plan("No Reembolsable", false)}${plan("Flexible - Sin Desayuno", false)}${plan("Flexible Channel", false)}${plan("B2B ARS", false)}${plan("B2B USD", true)}</div>`)}
  </div>`, `<span style="font-size:18px;">Cancelar</span><span data-btn="crear">${boton("Crear acuerdo", null, { oscuro: true })}</span>`));

export const limpiarCapas = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;
export const toastTarifas = () => toast("Cambios guardados · enviados a Booking.com, Expedia, Airbnb y 7 canales más");
export const toastEscenario = () => toast("Escenario aplicado del 9 al 12 de octubre");

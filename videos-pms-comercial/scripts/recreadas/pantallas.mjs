// ⚠️ PANTALLAS RECREADAS — no existen en el `.dc` de Claude Design.
//
// Web Check-in (el ítem del menú abre un placeholder) y Ajustes automáticos de reservas (no
// aparece en ningún lado) se recrearon a pedido (23/09/2026): «lo que te falta podés
// imaginarlo con toda la data que hay». Se inyectan DENTRO del PMS real —el cromo, el rail y la
// barra superior son los de la captura— y el contenido sigue los patrones de las pantallas
// reales (Cuentas Recaudadoras, Estado de habitaciones, MyLinks): mismos títulos, pills, tablas
// y toggles, con los huéspedes y reservas ficticios que ya usa el resto del PMS.
// **Las reglas y columnas son supuestas: hay que confirmarlas con producto.**

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", LINEA = "#ECECF1", FONDO = "#F4F4F5", ROJO = "#D20A11";
const pill = (t, bg, fg) => `<span style="display:inline-flex;align-items:center;gap:6px;background:${bg};color:${fg};font-size:15px;padding:6px 14px;border-radius:100px;">${t}</span>`;
const OK = (t) => pill(t, "#DDF5E6", "#176A46");
const PEND = (t) => pill(t, "rgba(241,194,0,.18)", "#7A6600");
const NEUTRO = (t) => pill(t, FONDO, GRIS);

const encabezado = (titulo, derecha) => `
  <div style="display:flex;align-items:center;gap:16px;height:52px;">
    <div style="position:relative;width:50px;height:50px;border-radius:100px;background:${FONDO};display:flex;align-items:center;justify-content:center;color:${INK};">
      ${ic("RefreshCw", 20)}
      <span style="position:absolute;top:-7px;right:-9px;background:${ROJO};color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:100px;">PX</span>
    </div>
    <span style="font-size:32px;color:${INK};">${titulo}</span>
    <div style="flex:1"></div>
    ${derecha}
  </div>`;

const buscador = (t) => `<div style="display:flex;align-items:center;gap:12px;width:300px;height:48px;border-radius:100px;background:${FONDO};padding:0 20px;box-sizing:border-box;color:#8A8A93;font-size:16px;">${ic("Search", 18, "#55555C")}${t}</div>`;
const botonRojo = (t, icono) => `<div style="display:flex;align-items:center;gap:10px;height:48px;border-radius:100px;background:${ROJO};color:#fff;font-size:16px;font-weight:600;padding:0 24px;letter-spacing:.02em;">${t}${icono ? ic(icono, 18, "#fff") : ""}</div>`;

// ── Web Check-in ────────────────────────────────────────────────────────────
const LLEGADAS = [
  ["11952310", "Sosa Martina", "105 · Clásica", "22/09/2026", "24/09/2026", "Email", OK(`${ic("Check", 15, "#176A46")}Completado`)],
  ["11940001", "Ferreyra Camila", "101 · Superior", "22/09/2026", "25/09/2026", "WhatsApp", OK(`${ic("Check", 15, "#176A46")}Completado`)],
  ["11919661", "Ovalle Renata", "104 · Suite", "22/09/2026", "24/09/2026", "Email", OK(`${ic("Check", 15, "#176A46")}Completado`)],
  ["11825036", "Bidegain Tomás", "106 · Clásica", "22/09/2026", "26/09/2026", "WhatsApp", PEND(`${ic("Clock", 15, "#7A6600")}Pendiente`)],
  ["11572897", "Peralta Ignacio", "203 · Clásica", "22/09/2026", "23/09/2026", "Email", PEND(`${ic("Clock", 15, "#7A6600")}Pendiente`)],
  ["11822150", "Saavedra Bruno", "206 · Suite", "22/09/2026", "27/09/2026", "—", NEUTRO("Sin enviar")],
];

const tarjetaDato = (n, t) => `<div style="flex:1;border:1px solid #E4E4E7;border-radius:16px;padding:18px 22px;"><div style="font-size:34px;color:${INK};font-weight:600;">${n}</div><div style="font-size:16px;color:${GRIS};margin-top:2px;">${t}</div></div>`;

export const webcheckin = `
<div style="position:absolute;inset:0;padding:14px 24px 0 24px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;">
  ${encabezado("Web Check-In", buscador("Buscar reserva o huésped") + botonRojo("ENVIAR LINK", "Send"))}
  <div style="display:flex;gap:18px;margin:28px 0 26px 0;">
    ${tarjetaDato("6", "Llegadas de hoy")}${tarjetaDato("3", "Check-in online completado")}${tarjetaDato("2", "Pendientes")}${tarjetaDato("1", "Link sin enviar")}
  </div>
  <table style="width:100%;border-collapse:collapse;font-size:16px;">
    <thead><tr style="text-align:left;">
      ${["Reserva", "Huésped", "Habitación", "Check in", "Check out", "Link enviado por", "Estado", "Acciones"].map((h) => `<th style="font-weight:600;padding:14px 12px;border-bottom:1px solid #E4E4E7;">${h}</th>`).join("")}
    </tr></thead>
    <tbody>
      ${LLEGADAS.map((r) => `<tr>${r.map((c, i) => `<td style="padding:15px 12px;border-bottom:1px solid ${LINEA};color:${i === 0 ? ROJO : i === 1 ? INK : "#2B2B33"};">${c}</td>`).join("")}<td style="padding:15px 12px;border-bottom:1px solid ${LINEA};color:${ROJO};font-weight:600;font-size:15px;">VER ${ic("ChevronDown", 15, ROJO)}</td></tr>`).join("")}
    </tbody>
  </table>
</div>`;

// ── Ajustes automáticos de reservas ────────────────────────────────────────
const toggle = (on) => `<span style="position:relative;display:inline-block;width:54px;height:30px;border-radius:100px;background:${on ? "#1F8A5B" : "#D4D4D8"};"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:24px;height:24px;border-radius:100px;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.25);"></span></span>`;

const REGLAS = [
  ["UserX", "No-show automático", "Marca como no-show las reservas que no hicieron check-in al cierre del día.", "Al cierre", true],
  ["LogOut", "Check-out automático", "Cierra las estadías a la hora de salida configurada.", "11:00", true],
  ["CalendarX", "Cancelación de reservas sin garantía", "Cancela las reservas no garantizadas pasado el plazo definido.", "48 h", false],
  ["BedDouble", "Asignación automática de habitación", "Asigna una habitación libre de la categoría al confirmar la reserva.", "Al confirmar", true],
];

const ajustes = (cancelacionOn) => `
<div style="position:absolute;inset:0;padding:14px 24px 0 24px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;">
  ${encabezado("Ajustes automáticos de reservas", "")}
  <div style="font-size:18px;color:${GRIS};margin:14px 0 28px 66px;">Reglas que el PMS aplica solo sobre tus reservas, sin cargas manuales.</div>
  <div style="display:flex;flex-direction:column;gap:16px;max-width:1500px;">
    ${REGLAS.map(([icono, t, d, det, on], i) => {
      const activo = i === 2 ? cancelacionOn : on;
      return `<div style="display:flex;align-items:center;gap:22px;border:1px solid #E4E4E7;border-radius:18px;padding:22px 28px;">
        <div style="width:56px;height:56px;border-radius:14px;background:${FONDO};display:flex;align-items:center;justify-content:center;">${ic(icono, 26, INK, 1.8)}</div>
        <div style="flex:1;"><div style="font-size:21px;font-weight:600;">${t}</div><div style="font-size:17px;color:${GRIS};margin-top:4px;">${d}</div></div>
        ${NEUTRO(det)}
        <span style="width:110px;text-align:right;font-size:15px;color:${activo ? "#176A46" : GRIS};">${activo ? "Activo" : "Inactivo"}</span>
        ${toggle(activo)}
      </div>`;
    }).join("")}
  </div>
</div>`;

export const ajustesOff = ajustes(false);
export const ajustesOn = ajustes(true);

// El panel blanco de contenido del PMS: a la derecha del rail, debajo de la barra superior.
export const INYECTAR = (html) => `(() => {
  const el = [...document.querySelectorAll('div')].find((d) => {
    const r = d.getBoundingClientRect();
    return Math.abs(r.left - 112) < 6 && r.width > 1700 && r.top > 80 && r.top < 100 && r.height > 900;
  });
  if (!el) throw new Error('no encontré el panel de contenido');
  el.style.display = 'block'; el.style.position = 'relative';
  el.innerHTML = ${JSON.stringify(html)};
  return true;
})()`;

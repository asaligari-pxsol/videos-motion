// ⚠️ TARIFAS Y DISPONIBILIDAD v2 RECREADA — sale del prototipo de Producto en Claude Design
// (`Downloads/Tarifas y Disponibilidad v2/Tarifas y Disponibilidad.dc.html`, 20/10/2026) y de su PRD
// (v2.1). El prototipo es el desarrollo de la interfaz, no el diseño final: Se autorizó
// (20/10) corregirlo a la estética del PMS. Qué se corrigió respecto del prototipo:
//   - «EDITAR» → «Edición masiva» (lo pide el PRD §8.2) y «Mas acciones» → «Más acciones».
//   - Fila unificada por tarifa (PRD): nombre + moneda + tipo de carga en una línea, ícono de
//     vínculo en la misma línea; nombres largos abreviados.
//   - Tipografía en la escala del PMS (Inter 13–30 px, 400/600), sin etiquetas de 9–10 px.
//   - La grilla ocupa todo el ancho (en el prototipo quedaba vacía la derecha).
//   - Día de evento en amarillo (PRD) en vez de rosa; fines de semana sombreados.
//   - Precio vacío = celda con borde rojo (PRD), no «—».
//   - Sin «Volver a la versión anterior» (es transitorio).
// Mobile: el paradigma del PRD §8.3 (carrusel de fechas + tarjetas por habitación + «Ver tarifas»).
// Datos: los del prototipo (ficticios). Se declara al entregar para que Producto lo confirme.

import { readFileSync } from "node:fs";
import { ic } from "./iconos.mjs";
import { INK, GRIS, GRIS2, LINEA, BORDE, FONDO, ROJO, panel, poner } from "./channel.mjs";

const VERDE = "#1F8A5B", VERDE_BARRA = "rgba(31,138,91,.38)", NARANJA = "#E8892B", EVENTO = "#FDF4D3", FINDE = "#F7F7F9", HOY = "#EAF1FD";

const DIAS = [["LUN", 27, "jul"], ["MAR", 28], ["MIÉ", 29], ["JUE", 30], ["VIE", 31], ["SÁB", 1, "ago"], ["DOM", 2], ["LUN", 3], ["MAR", 4], ["MIÉ", 5], ["JUE", 6], ["VIE", 7], ["SÁB", 8], ["DOM", 9]];
const HOYI = 2, EVI = 9; // miércoles 29 = hoy · miércoles 5 = evento
const finde = (i) => DIAS[i][0] === "SÁB" || DIAS[i][0] === "DOM";
const fondoDia = (i) => (i === EVI ? EVENTO : i === HOYI ? HOY : finde(i) ? FINDE : "#fff");

// Habitaciones y planes del prototipo de Producto (precios ficticios).
const HAB = [
  { id: "2041", nombre: "Doble Estándar", inv: [8, 8, 7, 6, 5, 5, 4, 8, 8, 7, 6, 5, 5, 4], planes: [
    { n: "Tarifa Flex", id: "10482", meta: "ARS · Final", p: [18500, 19200, 19900, 18500, null, 20600, 19200, 19200, 19900, 18500, 19200, 19900, 19200, 19900], restr: [5, 6] },
    { n: "No Reembolsable", id: "10483", meta: "ARS · Final", vinc: true, p: [16650, 17280, 17910, 16650, null, 18540, 17280, 17280, 17910, 16650, 17280, 17910, 17280, 17910] },
    { n: "Flexible + Pensión completa", id: "10484", meta: "USD · Neto", p: [95, 99, 103, 95, 99, 107, 99, 99, 103, 95, 99, 103, 99, 103] },
  ] },
  { id: "2042", nombre: "Doble Superior", inv: [5, 5, 4, 4, 3, 3, 4, 5, 5, 4, 4, 3, 3, 4], planes: [
    { n: "Tarifa Flex", id: "10510", meta: "ARS · Final · 2 personas", p: [22000, 22900, 23800, 22000, 22900, 24700, 22900, 22900, 23800, 22000, 22900, 23800, 22900, 23800] },
    { n: "No Reembolsable", id: "10511", meta: "ARS · Final · 2 personas", vinc: true, p: [19800, 20610, 21420, 19800, 20610, 22230, 20610, 20610, 21420, 19800, 20610, 21420, 20610, 21420] },
  ] },
  { id: "2043", nombre: "Suite Vista al Mar", inv: [3, 3, 2, 2, 3, 0, 3, 3, 3, 2, 2, 3, 4, 3], planes: [
    { n: "Tarifa Flex", id: "10627", meta: "USD · Neto", p: [145, 151, 157, 145, 151, 163, 151, 151, 157, 145, 151, 157, 151, 157], restr: [2] },
  ] },
];
const fmt = (v) => (v >= 1000 ? v.toLocaleString("es-AR") : String(v));

// ── Escritorio (panel de contenido del 11: 1808 × 990) ──────────────────────────────────────────
const NAME_W = 360, PAD = 40, DAY_W = (1808 - PAD * 2 - NAME_W) / DIAS.length;
const ghost = (t, icono, extra = "") => `<span style="display:inline-flex;align-items:center;gap:9px;height:46px;padding:0 16px;border-radius:7px;font-size:17px;color:${INK};${extra}">${ic(icono, 19, INK, 1.8)}${t}</span>`;
const filtro = (t, icono) => `<span style="display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px;border:1px solid ${BORDE};border-radius:100px;font-size:17px;color:${INK};background:#fff;">${ic(icono, 19, INK, 1.8)}${t}${ic("ChevronDown", 18, GRIS2, 2)}</span>`;
const ref = (muestra, t) => `<span style="display:inline-flex;align-items:center;gap:8px;font-size:15px;color:${GRIS};">${muestra}${t}</span>`;
const punto = (c) => `<span style="width:12px;height:12px;border-radius:4px;background:${c};"></span>`;
const tri = `<span style="position:absolute;top:0;right:0;width:0;height:0;border-top:13px solid #E2B100;border-left:13px solid transparent;"></span>`;

const cabecera = () => {
  let h = `<div style="display:flex;border-bottom:1px solid ${BORDE};position:sticky;top:0;background:#fff;z-index:2;"><div style="flex:0 0 ${NAME_W}px;display:flex;align-items:flex-end;padding:0 0 14px 28px;font-size:14px;font-weight:600;letter-spacing:.06em;color:${GRIS2};">HABITACIÓN / PLAN</div>`;
  DIAS.forEach(([d, n, mes], i) => {
    h += `<div style="flex:0 0 ${DAY_W}px;height:78px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:${fondoDia(i)};border-left:1px solid ${LINEA};${i === HOYI ? `box-shadow:inset 0 -3px 0 #2D6FD6;` : ""}">
      <span style="font-size:13px;font-weight:600;letter-spacing:.05em;color:${finde(i) ? INK : GRIS2};">${d}</span>
      <span style="font-size:22px;font-weight:600;color:${INK};line-height:1.1;">${n}</span>
      <span style="font-size:13px;color:${GRIS2};height:16px;">${mes || (i === EVI ? "Evento" : "")}</span></div>`;
  });
  return h + `</div>`;
};
const barra = (c) => `<span style="position:absolute;left:10px;right:10px;top:9px;height:5px;border-radius:100px;background:${c};"></span>`;
const filaCat = (hb, abierta) => {
  let h = `<div style="display:flex;background:${FONDO};border-bottom:1px solid ${BORDE};"><div style="flex:0 0 ${NAME_W}px;height:70px;display:flex;align-items:center;gap:12px;padding-left:20px;">
    ${ic(abierta ? "ChevronDown" : "ChevronRight", 20, GRIS, 2)}<span style="display:flex;flex-direction:column;gap:3px;"><span style="font-size:18px;font-weight:600;color:${INK};">${hb.nombre} <span style="font-weight:400;color:${GRIS2};">${hb.id}</span></span><span style="font-size:14px;color:${GRIS};">Inventario · ${hb.planes.length} ${hb.planes.length === 1 ? "plan" : "planes"}</span></span></div>`;
  hb.inv.forEach((v, i) => {
    h += `<div style="flex:0 0 ${DAY_W}px;position:relative;display:flex;align-items:center;justify-content:center;padding-top:8px;border-left:1px solid ${LINEA};font-size:18px;color:${v === 0 ? ROJO : GRIS};font-weight:${v === 0 ? 600 : 400};">${barra(v === 0 ? "rgba(232,137,43,.55)" : VERDE_BARRA)}${v}</div>`;
  });
  return h + `</div>`;
};
const filaPlan = (pl, { editar = null, escribiendo = "", inv = [] } = {}) => {
  let h = `<div style="display:flex;border-bottom:1px solid ${LINEA};"><div style="flex:0 0 ${NAME_W}px;height:60px;display:flex;flex-direction:column;justify-content:center;gap:3px;padding-left:52px;">
    <span style="display:flex;align-items:center;gap:8px;font-size:17px;color:${INK};white-space:nowrap;">${pl.n}${pl.vinc ? ic("Link2", 17, GRIS2, 2) : ""}</span>
    <span style="font-size:14px;color:${GRIS2};">${pl.meta} · ${pl.id}</span></div>`;
  pl.p.forEach((v, i) => {
    const vacia = v == null, ed = editar === i;
    const bg = pl.vinc ? "#F4F4F6" : fondoDia(i);
    const contenido = ed
      ? `<span style="position:absolute;inset:16px 8px 8px;border:2px solid ${INK};border-radius:6px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:600;color:${INK};">${escribiendo}<span style="width:2px;height:20px;background:${INK};margin-left:2px;"></span></span>`
      : vacia ? `<span style="position:absolute;inset:16px 8px 8px;border:1.5px solid ${ROJO};border-radius:6px;background:#fff;"></span>` : `${fmt(v)}`;
    h += `<div style="flex:0 0 ${DAY_W}px;position:relative;display:flex;align-items:center;justify-content:center;padding-top:8px;background:${bg};border-left:1px solid ${LINEA};font-size:17px;color:${pl.vinc ? GRIS2 : INK};">${barra(vacia || inv[i] === 0 ? "rgba(232,137,43,.55)" : VERDE_BARRA)}${contenido}${pl.restr && pl.restr.includes(i) ? tri : ""}</div>`;
  });
  return h + `</div>`;
};

/** La pantalla. `estado`: "grilla" | "tooltip" (sobre Edición masiva) | "editando" | "aplicado". */
export const tyd = (estado = "grilla") => {
  const editando = estado === "editando" || estado === "aplicado";
  // Se carga el precio que faltaba (Tarifa Flex, vie 31): al aplicarlo, la vinculada (−10 %) se completa sola.
  const cargado = { "10482": 18900, "10483": 17010 };
  const filas = HAB.map((hb) => filaCat(hb, true) + hb.planes.map((pl) => {
    const p = estado === "aplicado" && cargado[pl.id] ? pl.p.map((v, i) => (i === 4 ? cargado[pl.id] : v)) : pl.p;
    return filaPlan({ ...pl, p }, { inv: hb.inv, ...(estado === "editando" && pl.id === "10482" ? { editar: 4, escribiendo: "18.900" } : {}) });
  }).join("")).join("");
  const tooltip = estado === "tooltip" ? `<div style="position:absolute;right:${PAD}px;top:92px;width:400px;background:${INK};color:#fff;border-radius:10px;padding:16px 18px;font-size:16px;line-height:1.45;box-shadow:0 12px 30px rgba(0,0,23,.25);z-index:5;"><span style="position:absolute;right:70px;top:-7px;width:14px;height:14px;background:${INK};transform:rotate(45deg);"></span>Cambiá precio, disponibilidad y restricciones de varias fechas y planes a la vez.</div>` : "";
  const aviso = estado === "aplicado" ? `<div style="position:absolute;left:${PAD}px;bottom:28px;display:flex;align-items:center;gap:12px;background:#fff;border:1px solid ${BORDE};border-left:4px solid ${VERDE};border-radius:10px;padding:14px 20px;font-size:17px;color:${INK};box-shadow:0 10px 28px rgba(0,0,23,.12);z-index:5;">${ic("CircleCheck", 21, VERDE, 2)}Cambio aplicado · se sincronizó con tus canales</div>` : "";
  const html = `<div data-tyd2 style="position:absolute;inset:0;background:#fff;font-family:var(--font-body);color:${INK};">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:30px ${PAD}px 0;">
      <div style="display:flex;align-items:center;gap:14px;"><span style="font-size:30px;font-weight:600;">Tarifas y Disponibilidad</span><span style="display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border:1px solid ${BORDE};border-radius:100px;font-size:14px;color:${GRIS};">${ic("PlayCircle", 16, GRIS, 1.8)}Tutorial</span></div>
      <div style="display:flex;align-items:center;gap:8px;">${ghost("Actualizar", "RefreshCw")}${ghost("Más acciones", "Ellipsis")}
        <span data-btn="masiva" style="display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 20px;border-radius:7px;font-size:17px;font-weight:600;background:${ROJO};color:#fff;">${ic("PencilLine", 18, "#fff", 2)}Edición masiva</span></div>
    </div>
    ${tooltip}
    <div style="display:flex;align-items:center;justify-content:space-between;padding:24px ${PAD}px 0;">
      <div style="display:flex;gap:12px;">${filtro("Categorías", "BedDouble")}${filtro("Planes tarifarios", "SlidersHorizontal")}${filtro("Restricciones", "TriangleAlert")}</div>
      ${filtro("27 jul – 9 ago 2026", "CalendarDays")}
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:20px ${PAD}px 16px;">
      <div style="display:flex;align-items:center;gap:22px;">${ref(punto(VERDE), "Abierta")}${ref(punto(ROJO), "Cerrada")}${ref(punto(NARANJA), "Falta precio o inventario")}${ref(ic("Link2", 16, GRIS2, 2), "Vinculada")}${ref(punto("#F2D46A"), "Evento")}${ref(`<span style="width:0;height:0;border-top:12px solid #E2B100;border-left:12px solid transparent;"></span>`, "Restricción")}</div>
      <span style="display:inline-flex;align-items:center;gap:8px;font-size:15px;color:${GRIS};">${ic("CalendarCheck", 16, GRIS, 1.8)}Tarifas cargadas hasta el 31 dic 2026</span>
    </div>
    <div style="margin:0 ${PAD}px;border:1px solid ${BORDE};border-radius:14px;overflow:hidden;height:${990 - 244}px;">${cabecera()}${filas}</div>
    ${aviso}
  </div>`;
  return panel(html);
};

// ── Celular (390 × 844 @3x), PRD §8.3 ───────────────────────────────────────────────────────────
const LOGO = readFileSync(new URL("../../../pxsol-design-system/marca/logos/pxsol-logo-white.svg", import.meta.url), "utf8").replace(/<\?xml[^>]*>/, "");
export const mobileHTML = ({ dia = 2, abierta = "2041" } = {}) => {
  const chips = DIAS.slice(0, 7).map(([d, n], i) => `<div style="flex:0 0 52px;height:68px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;${i === dia ? `background:${INK};color:#fff;` : `background:#fff;border:1px solid ${BORDE};color:${INK};`}"><span style="font-size:11px;font-weight:600;letter-spacing:.05em;${i === dia ? "" : `color:${GRIS2};`}">${d}</span><span style="font-size:19px;font-weight:600;">${n}</span></div>`).join("");
  const tarjetas = HAB.map((hb) => {
    const ab = hb.id === abierta, inv = hb.inv[dia];
    const planes = ab ? `<div style="margin-top:14px;border-top:1px solid ${LINEA};">${hb.planes.map((pl) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:13px 0;border-bottom:1px solid ${LINEA};">
        <span style="display:flex;flex-direction:column;gap:2px;"><span style="display:flex;align-items:center;gap:6px;font-size:15px;color:${INK};">${pl.n}${pl.vinc ? ic("Link2", 14, GRIS2, 2) : ""}</span><span style="font-size:12px;color:${GRIS2};">${pl.meta.split(" · ").slice(0, 2).join(" · ")}</span></span>
        <span style="min-width:96px;height:40px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;${pl.vinc ? `background:#F4F4F6;color:${GRIS2};` : `background:#EAF6EF;color:#176A46;`}">${pl.meta.startsWith("USD") ? "US$ " : "$ "}${fmt(pl.p[dia])}</span></div>`).join("")}</div>` : "";
    return `<div style="background:#fff;border:1px solid ${BORDE};border-radius:16px;padding:16px 16px ${ab ? 6 : 16}px;box-shadow:0 4px 14px rgba(0,0,23,.05);">
      <div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:16px;font-weight:600;color:${INK};">${hb.nombre}</span><span style="width:10px;height:10px;border-radius:100px;background:${inv ? VERDE : NARANJA};"></span></div>
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:8px;"><span style="display:flex;align-items:baseline;gap:6px;"><span style="font-size:34px;font-weight:600;color:${INK};line-height:1;">${inv}</span><span style="font-size:15px;color:${GRIS};">disponibles</span></span>
        <span style="display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px;border:1px solid ${BORDE};border-radius:100px;font-size:14px;color:${INK};">${ab ? "Ocultar tarifas" : "Ver tarifas"}${ic(ab ? "ChevronUp" : "ChevronDown", 16, GRIS, 2)}</span></div>${planes}</div>`;
  }).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=390">
  <style>@font-face{font-family:Inter;src:local("Inter");}*{box-sizing:border-box;margin:0}body{width:390px;height:844px;overflow:hidden;background:${FONDO};font-family:Inter,"Work Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}</style></head><body>
  <div style="height:58px;background:#0A0A0A;display:flex;align-items:center;justify-content:space-between;padding:0 18px;"><span style="display:block;width:86px;">${LOGO.replace("<svg", '<svg style="width:86px;height:auto;display:block"')}</span>${ic("Menu", 24, "#fff", 2)}</div>
  <div style="padding:18px 16px 0;"><div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:22px;font-weight:600;color:${INK};">Tarifas y Disponibilidad</span>${ic("SlidersHorizontal", 22, INK, 1.8)}</div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;"><span style="font-size:15px;font-weight:600;color:${INK};">julio 2026</span><span style="display:flex;gap:14px;">${ic("ChevronLeft", 20, GRIS, 2)}${ic("ChevronRight", 20, GRIS, 2)}</span></div>
    <div style="display:flex;gap:6px;margin-top:10px;overflow:hidden;">${chips}</div></div>
  <div style="display:flex;flex-direction:column;gap:12px;padding:16px;">${tarjetas}</div>
  <div style="position:absolute;left:16px;right:16px;bottom:22px;height:54px;border-radius:12px;background:${ROJO};color:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:17px;font-weight:600;box-shadow:0 10px 24px rgba(210,10,17,.28);">${ic("PencilLine", 19, "#fff", 2)}Edición masiva</div>
  </body></html>`;
};

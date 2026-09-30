// Piezas para recrear interacciones sobre las pantallas «plantilla de módulo» del `11` (RMS,
// Huésped+…), 30/09/2026. Cajones con el mismo cromo que los de detalles.mjs (Editar
// Comprobante, aprobados en la serie del PMS), filas nuevas clonadas de las filas reales y avisos.
// Todo se arma en la página, encima de la pantalla real; el `.dc` en disco no se toca.
import { ic } from "./iconos.mjs";

export const INK = "#0A0A0A", GRIS = "#55555C", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F2F2F4", ROJO = "#D20A11", VERDE = "#176A46";

const circulo = (html) => `<span style="position:relative;width:50px;height:50px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;">${html}</span>`;
const cabecera = (titulo) => `
  <div style="flex:none;display:flex;align-items:center;gap:12px;height:78px;padding:0 26px;border-bottom:1px solid ${LINEA};">
    ${circulo(`${ic("X", 21, INK)}<span style="position:absolute;bottom:-6px;right:-4px;font-size:9px;font-weight:700;color:#fff;background:${INK};border-radius:100px;padding:1px 5px;">ESC</span>`)}
    ${circulo(`${ic("RefreshCcw", 20, INK)}<span style="position:absolute;top:-6px;right:-12px;font-size:11px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 6px;">PX</span>`)}
    <span style="font-size:28px;color:${INK};margin-left:8px;">${titulo}</span>
    <span style="margin-left:auto;">${circulo(ic("BookOpen", 21, INK))}</span>
  </div>`;

/** Cajón lateral derecho. `pie` = botones de abajo (html). */
export const cajon = (id, ancho, titulo, cuerpo, pie = "") => `
<div id="${id}" class="det-capa" style="position:fixed;inset:0;z-index:9000;display:flex;font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="flex:1;background:rgba(10,10,23,.42);"></div>
  <div style="width:${ancho}px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    ${cabecera(titulo)}
    <div style="flex:1;min-height:0;overflow:hidden;padding:26px 26px 30px;display:flex;flex-direction:column;gap:22px;">${cuerpo}</div>
    ${pie ? `<div style="flex:none;display:flex;justify-content:flex-end;gap:14px;padding:18px 26px;border-top:1px solid ${LINEA};">${pie}</div>` : ""}
  </div>
</div>`;

export const tarjeta = (html) => `<div style="border:1px solid ${BORDE};border-radius:12px;padding:22px 24px 24px;display:flex;flex-direction:column;gap:20px;">${html}</div>`;
export const titulos = (t, sub, n) => `
  <div style="display:flex;align-items:center;gap:22px;">
    ${n ? `<span style="width:58px;height:58px;border-radius:50%;border:1px solid ${BORDE};display:flex;align-items:center;justify-content:center;font-size:28px;flex:none;box-shadow:0 1px 3px rgba(0,0,23,.08);">${n}</span>` : ""}
    <div style="display:flex;flex-direction:column;gap:8px;">
      <span style="font-size:23px;font-weight:700;">${t}</span>
      ${sub ? `<span style="font-size:18px;color:${GRIS};">${sub}</span>` : ""}
    </div>
  </div>`;
export const req = `<span style="color:${ROJO};"> *</span>`;
export const campo = (valor, { sel = false, cal = false, area = false, ph = false, foco = false, dato } = {}) => `
  <span ${dato ? `data-campo="${dato}"` : ""} style="display:flex;align-items:${area ? "flex-start" : "center"};justify-content:space-between;gap:12px;font-size:18px;color:${ph ? "#8A8A93" : INK};background:#fff;border:${foco ? "2px solid #3C8DE0" : "1px solid #C4C4CC"};border-radius:4px;padding:${area ? "16px 18px 30px" : "16px 18px"};line-height:1.45;">
    <span>${valor}</span>${sel ? ic("ChevronDown", 20, INK) : cal ? ic("CalendarDays", 20, "#8A8A93") : ""}
  </span>`;
export const grilla = (filas, col = 360) => `
  <div style="display:grid;grid-template-columns:${col}px 1fr;align-items:center;row-gap:16px;column-gap:18px;">
    ${filas.map(([k, v]) => `<span style="font-size:18px;font-weight:700;color:${GRIS};">${k}</span>${v}`).join("")}
  </div>`;
export const toggle = (on) => `<span style="position:relative;display:inline-block;width:54px;height:30px;border-radius:100px;background:${on ? "#1F8A5B" : "#D4D4D8"};flex:none;"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:24px;height:24px;border-radius:100px;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.25);"></span></span>`;
export const opcion = (t, d, on, dato) => `
  <span ${dato ? `data-op="${dato}"` : ""} style="flex:1;display:flex;gap:14px;align-items:flex-start;border:${on ? `2px solid ${ROJO}` : `1px solid ${BORDE}`};background:${on ? "#FFF5F5" : "#fff"};border-radius:10px;padding:${on ? "17px" : "18px"};">
    <span style="width:22px;height:22px;border-radius:50%;border:2px solid ${on ? ROJO : "#C4C4CC"};display:flex;align-items:center;justify-content:center;flex:none;margin-top:2px;">${on ? `<span style="width:10px;height:10px;border-radius:50%;background:${ROJO};"></span>` : ""}</span>
    <span style="display:flex;flex-direction:column;gap:5px;"><span style="font-size:18px;font-weight:600;">${t}</span><span style="font-size:16px;color:${GRIS};line-height:1.4;">${d}</span></span>
  </span>`;
export const aviso = (html, icono = "Info") => `<div style="display:flex;gap:14px;align-items:flex-start;background:#E8F2FF;color:#113D83;border-radius:10px;padding:16px 18px;font-size:17px;line-height:1.45;">${ic(icono, 20, "#113D83")}<span>${html}</span></div>`;
export const botonRojo = (t, dato = "guardar") => `<span data-btn="${dato}" style="font-size:18px;font-weight:700;color:#fff;border-radius:6px;padding:14px 20px;background:${ROJO};">${t}</span>`;
export const botonGris = (t) => `<span style="font-size:18px;font-weight:600;color:${INK};border-radius:6px;padding:13px 20px;border:1px solid #C4C4CC;background:#fff;">${t}</span>`;

/** Pone html en el body (borrando lo recreado antes, salvo `conservar`). */
export const poner = (html, conservar = false) => `(() => {
  ${conservar ? "" : "document.querySelectorAll('.det-capa').forEach((e) => e.remove());"}
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)});
  return true;
})()`;
export const limpiar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

/** Aviso arriba a la derecha (lejos del subtítulo), estilo tarjeta con check verde. */
export const toast = (t, d) => `
<div class="det-capa" style="position:fixed;top:106px;right:30px;z-index:9500;display:flex;gap:14px;align-items:flex-start;background:#fff;border:1px solid ${BORDE};border-radius:12px;padding:18px 22px;min-width:420px;box-shadow:0 2px 6px rgba(0,0,23,.12),0 14px 36px rgba(0,0,23,.16);font-family:var(--font-body);">
  <span style="width:34px;height:34px;border-radius:50%;background:#E4F4EC;display:flex;align-items:center;justify-content:center;flex:none;">${ic("Check", 19, VERDE, 2.6)}</span>
  <span style="display:flex;flex-direction:column;gap:4px;"><span style="font-size:18px;font-weight:600;color:${INK};">${t}</span>${d ? `<span style="font-size:16px;color:${GRIS};">${d}</span>` : ""}</span>
</div>`;

// ── Operaciones sobre el DOM real (se inyectan como texto) ─────────────────────────────
/** Helpers en la página: hoja(t) = el elemento más interno con ese texto; fila(t) = la fila de
 *  grilla (ancho > 900) que lo contiene; textos(el) = los .sc-interp en orden. */
export const H = String.raw`
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const hoja = (t, minX = 112) => { let c = [...document.querySelectorAll('body *')].filter((e) => norm(e.innerText) === t && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().left >= minX); c = c.filter((e) => !c.some((o) => o !== e && e.contains(o))); if (!c[0]) throw new Error('no encontré ' + t); return c[0]; };
  const fila = (t) => { let e = hoja(t); while (e && e.getBoundingClientRect().width < 900) e = e.parentElement; if (!e) throw new Error('sin fila ' + t); return e; };
  const textos = (el) => [...el.querySelectorAll('.sc-interp')];
  const cambiar = (el, de, a) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.textContent.trim() === de) { w.currentNode.textContent = w.currentNode.textContent.replace(de, a); return true; } throw new Error('no cambié ' + de); };
`;

/** Clona la fila que contiene `modelo`, le pone `valores` (en el orden de sus textos) y la
 *  inserta arriba de todo (o debajo del modelo). `pill` = [texto, fondo, color] para el último. */
export const filaNueva = (modelo, valores, { arriba = true, marca = true, pillDe } = {}) => `(() => {
  ${H}
  document.querySelectorAll('[data-fila-nueva]').forEach((e) => e.remove());
  const m = fila(${JSON.stringify(modelo)});
  const n = m.cloneNode(true); n.setAttribute('data-fila-nueva', '1');
  const vs = ${JSON.stringify(valores)};
  textos(n).forEach((s, i) => { if (vs[i] != null) s.textContent = vs[i]; });
  ${pillDe ? `{ const src = textos(fila(${JSON.stringify(pillDe)})).at(-1).parentElement; const dst = textos(n).at(-1).parentElement; dst.setAttribute('style', src.getAttribute('style')); }` : ""}
  ${marca ? "n.style.background = '#FFFBEA';" : ""}
  const primera = [...m.parentElement.children].find((c) => c.getBoundingClientRect().width > 900 && c !== m && /border-top/.test(c.getAttribute('style') || '')) || m;
  if (${arriba}) { const filas = [...m.parentElement.children].filter((c) => /border-top/.test(c.getAttribute('style') || '')); (filas[0] || m).before(n); } else m.after(n);
  return true;
})()`;

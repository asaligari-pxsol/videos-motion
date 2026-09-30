// ⚠️ EMAIL MARKETING RECREADO — transcrito del Jam ee6e7a09 (29/09/2026) del PMS real.
//
// En el `.dc` el ítem «Email Marketing» del menú CRM cae en un placeholder. Se reconstruye la
// pantalla del producto real dentro del cromo del `11` (autorización, 29 y 30/09):
// pestañas Email Marketing · Plantillas · Automatizaciones · Segmentos · Analytics ·
// Configuración, con su bienvenida, Dominios, Reputación, Segmentos (+ cajón Crear nuevo
// segmento), Plantillas (+ banner de la galería) y Automatizaciones (+ cajón Nueva automatización).
//
// Textos, orden y estilo: los del Jam (medidas ×1,29 a UI de 1920×1080). Los datos NO: la
// cuenta del Jam es de prueba (métricas en 0, un segmento «demo», un dominio pendiente), así que
// se usan los datos ficticios fijos de docs/GUION-CRM.md. Quedan afuera a propósito: las
// automatizaciones «Próximamente», el badge «INT», el nombre de los proveedores internos de
// envío (el subtítulo y el panel de estado los nombraban) y la foto del avatar.
//
// Los exports string van al panel de contenido (op «js» de cap.mjs → INYECTAR); los que son
// función devuelven JS que agrega un cajón encima.

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", GRIS2 = "#8A8A93", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F2F2F4", ROJO = "#D20A11";
const VERDE = "#176A46", VERDE_BG = "#DDF5E6";
const DOMINIO = "hoteldemo.com.ar", REMITENTE = "novedades@hoteldemo.com.ar";

// ── Piezas ────────────────────────────────────────────────────────────────────
const pill = (t, bg, fg, extra = "") => `<span style="display:inline-flex;align-items:center;gap:6px;background:${bg};color:${fg};font-size:15px;font-weight:600;padding:5px 12px;border-radius:100px;white-space:nowrap;${extra}">${t}</span>`;
const pillGris = (t) => pill(t, FONDO, "#2B2B33", "font-weight:500;");
const pillOk = (t) => pill(`${ic("CircleCheck", 15, VERDE)}${t}`, VERDE_BG, VERDE);

const btn = (t, icono, { rojo = false, chico = false } = {}) => `<span style="display:inline-flex;align-items:center;gap:10px;height:${chico ? 42 : 48}px;padding:0 ${chico ? 16 : 20}px;border-radius:7px;font-size:${chico ? 17 : 19}px;white-space:nowrap;box-sizing:border-box;${rojo ? `background:${ROJO};color:#fff;` : `background:#fff;color:${INK};border:1px solid ${BORDE};`}">${icono ? ic(icono, chico ? 18 : 20, rojo ? "#fff" : INK) : ""}${t}</span>`;

const TABS = [["Mail", "Email Marketing"], ["LayoutTemplate", "Plantillas"], ["Workflow", "Automatizaciones"], ["Users", "Segmentos"], ["ChartColumn", "Analytics"], ["SlidersHorizontal", "Configuración"]];
const pestanas = (activa) => `
  <div style="display:flex;align-items:center;gap:6px;padding:0 20px 14px 20px;border-bottom:1px solid ${LINEA};">
    ${TABS.map(([i, t]) => {
      const on = t === activa;
      return `<span style="display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 16px;border-radius:100px;font-size:16.5px;${on ? `background:${INK};color:#fff;font-weight:600;` : `color:${GRIS};`}">${ic(i, 17, on ? "#fff" : GRIS)}${t}</span>`;
    }).join("")}
  </div>`;

const encabezado = (titulo, sub, derecha = "") => `
  <div style="display:flex;align-items:flex-start;gap:20px;padding:22px 20px 0 20px;">
    <div style="flex:1;min-width:0;">
      <div style="font-size:25px;font-weight:600;color:${INK};letter-spacing:-.01em;">${titulo}</div>
      ${sub ? `<div style="font-size:18px;color:${GRIS};margin-top:8px;">${sub}</div>` : ""}
    </div>
    <div style="display:flex;gap:10px;flex:none;">${derecha}</div>
  </div>`;

const pagina = (tab, cuerpo) => `
<div style="position:absolute;inset:0;padding:40px 44px 0 44px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;background:#fff;overflow:hidden;">
  ${pestanas(tab)}
  ${cuerpo}
</div>`;

const segmentado = (items, activo, { grande = true } = {}) => `
  <div style="display:inline-flex;gap:4px;padding:5px;border-radius:9px;background:${FONDO};">
    ${items.map(([i, t]) => {
      const on = t === activo;
      return `<span style="display:inline-flex;align-items:center;gap:10px;height:${grande ? 40 : 38}px;padding:0 14px;border-radius:7px;font-size:${grande ? 18.5 : 17.5}px;${on ? `background:#fff;color:${INK};box-shadow:0 1px 3px rgba(0,0,23,.10);` : `color:${GRIS};`}">${i ? ic(i, 19, on ? INK : GRIS) : ""}${t}</span>`;
    }).join("")}
  </div>`;

const caja = (html, extra = "") => `<div style="border:1px solid ${BORDE};border-radius:12px;background:#fff;${extra}">${html}</div>`;
const icCuadro = (i, bg = FONDO, fg = GRIS, t = 34) => `<span style="width:${t}px;height:${t}px;border-radius:8px;background:${bg};display:inline-flex;align-items:center;justify-content:center;flex:none;">${ic(i, Math.round(t * 0.53), fg)}</span>`;
const toggle = (on = true) => `<span style="position:relative;display:inline-block;width:56px;height:30px;border-radius:100px;background:${on ? "#1F7A4D" : "#D4D4D8"};flex:none;"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:24px;height:24px;border-radius:100px;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.25);"></span></span>`;

// ── 1 · Email Marketing · bienvenida (las dos etapas listas) ──────────────────
const paso = (n, ok, t, d = "", extra = "") => `
  <div style="display:flex;gap:18px;">
    <div style="display:flex;flex-direction:column;align-items:center;">
      <span style="width:40px;height:40px;border-radius:100px;display:flex;align-items:center;justify-content:center;flex:none;${ok ? `background:${ROJO};` : `border:1.5px solid ${ROJO};color:${ROJO};font-size:18px;`}">${ok ? ic("Check", 21, "#fff", 2.4) : n}</span>
    </div>
    <div style="padding-top:8px;">
      <div style="font-size:18.5px;color:${INK};font-weight:500;">${t}</div>
      ${d ? `<div style="font-size:18.5px;color:${GRIS};margin-top:8px;line-height:1.4;">${d}</div>` : ""}
      ${extra}
    </div>
  </div>`;

export const bienvenida = pagina("Email Marketing", `
  ${encabezado("Email Marketing", "Creá, programá y analizá las campañas de email que enviás a tus huéspedes y contactos. Centralizá la performance de entrega con datos en vivo.",
    btn("Plantillas", "LayoutTemplate") + btn("Analytics", "ChartColumn") + btn("Costos", "DollarSign"))}
  <div style="display:flex;justify-content:center;padding-top:78px;">
    <div id="em-bienvenida" style="width:720px;box-sizing:border-box;border:1px solid ${BORDE};border-radius:12px;padding:40px 40px 42px 40px;">
      <div style="display:flex;gap:18px;align-items:flex-start;">
        ${icCuadro("Send", "#FCE2E3", ROJO, 50)}
        <div>
          <div style="font-size:23px;font-weight:600;">Configurá tu email marketing</div>
          <div style="font-size:18.5px;color:${GRIS};margin-top:10px;line-height:1.4;">Antes de enviar tu primera campaña, dejá lista tu cuenta de envío y verificá un dominio propio.</div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:30px;margin-top:34px;position:relative;">
        <span style="position:absolute;left:19.5px;top:42px;height:32px;border-left:1.5px solid #E4C3C4;"></span>
        ${paso(1, true, "Cuenta de envío lista")}
        ${paso(2, true, "Agregá y verificá un dominio de envío", "Verificá un dominio propio (DKIM) para enviar desde tu marca y mejorar la entrega.",
          `<div style="display:flex;align-items:center;gap:8px;font-size:18px;color:${VERDE};margin-top:14px;">${ic("CircleCheck", 19, VERDE)}<span><b style="font-weight:600;">${DOMINIO}</b> verificado. Ya podés enviar campañas.</span></div>`)}
      </div>
    </div>
  </div>`);

// ── 2 · Configuración › Dominios / Reputación ─────────────────────────────────
const CONFIG_SEG = [["Globe", "Dominios"], ["UserX", "Supresiones"], ["Activity", "Reputación"]];
const configuracion = (sub, cuerpo) => pagina("Configuración", `
  ${encabezado("Configuración", "Dominios de envío y supresiones de contactos.")}
  <div style="padding:26px 20px 0 20px;">${segmentado(CONFIG_SEG, sub)}</div>
  <div style="padding:20px 20px 0 20px;">${cuerpo}</div>`);

const th = (t, extra = "") => `<th style="font-weight:500;font-size:18px;color:#2B2B33;text-align:left;padding:0 20px;height:62px;border-bottom:1px solid ${BORDE};${extra}">${t}</th>`;

export const dominios = configuracion("Dominios", `
  <div style="display:flex;align-items:flex-end;justify-content:space-between;">
    <div>
      <div style="font-size:19px;font-weight:500;">Dominios de envío (DKIM)</div>
      <div style="font-size:16px;color:${GRIS};margin-top:6px;">Verificá tu dominio para enviar emails desde tu propia dirección con autenticación DKIM.</div>
    </div>
    ${btn("Agregar dominio", "Plus", { rojo: true })}
  </div>
  ${caja(`<table style="width:100%;border-collapse:collapse;">
    <thead><tr>${th("Dominio", "width:38%;")}${th("Estado DKIM", "width:28%;")}${th("Verificado")}${th("Acciones", "text-align:right;")}</tr></thead>
    <tbody><tr id="em-fila-dominio">
      <td style="padding:0 20px;height:86px;font-size:19px;"><span style="display:inline-flex;align-items:center;gap:12px;">${ic("Globe", 18, GRIS)}${DOMINIO}</span></td>
      <td style="padding:0 20px;"><span id="em-dkim">${pillOk("Verificado")}</span></td>
      <td style="padding:0 20px;font-size:18px;color:#2B2B33;">18/09/2026</td>
      <td style="padding:0 20px;text-align:right;"><span style="display:inline-flex;align-items:center;gap:26px;font-size:18.5px;">${`<span style="display:inline-flex;align-items:center;gap:8px;">${ic("RefreshCw", 18, INK)}Verificar</span>`}${ic("Trash2", 19, GRIS)}</span></td>
    </tr></tbody>
  </table>`, "margin-top:20px;")}`);

const kpi = (icono, t, n, pie = "", fg = GRIS, bg = FONDO) => caja(`
  <div style="display:flex;align-items:center;gap:12px;">${icCuadro(icono, bg, fg, 34)}<span style="font-size:16px;color:#2B2B33;">${t}</span></div>
  <div style="font-size:30px;color:${INK};margin-top:12px;font-weight:500;">${n}</div>
  ${pie ? `<div style="font-size:15.5px;color:${GRIS};margin-top:10px;">${pie}</div>` : ""}`, "flex:1;padding:22px 20px;min-height:148px;box-sizing:border-box;");
const renglon = (icono, t, der) => caja(`<div style="display:flex;align-items:center;gap:12px;font-size:19px;">${icono ? ic(icono, 19, GRIS) : ""}<span style="${icono ? "font-weight:500;" : `color:${GRIS};`}">${t}</span><span style="margin-left:auto;">${der}</span></div>`, "flex:1;padding:0 20px;height:56px;display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;");

export const reputacion = configuracion("Reputación", `
  <div id="em-kpis" style="display:flex;gap:16px;">
    ${kpi("Send", "Enviados", "4.820", "Ventana: 07/09/2026 – 21/09/2026")}
    ${kpi("CircleCheck", "Entregados", "4.771", "", VERDE, VERDE_BG)}
    ${kpi("Undo2", "Rebotes", "38")}
    ${kpi("ShieldAlert", "Quejas", "2")}
  </div>
  <div style="display:flex;gap:16px;margin-top:16px;">
    ${renglon("Gauge", "Cuenta de envío", pill(`${ic("CircleCheck", 14, VERDE)}activa`, VERDE_BG, VERDE, "font-size:14px;"))}
    ${renglon("ShieldCheck", "DKIM", pill(`${ic("CircleCheck", 14, VERDE)}verificado`, VERDE_BG, VERDE, "font-size:14px;"))}
  </div>
  <div style="display:flex;gap:16px;margin-top:16px;">
    ${renglon("", "Tasa de rebote (14 d)", `<b style="font-weight:600;color:${VERDE};">0,8 %</b>`)}
    ${renglon("", "Tasa de queja (14 d)", `<b style="font-weight:600;color:${VERDE};">0,04 %</b>`)}
  </div>
  <div style="font-size:15.5px;color:${GRIS};margin-top:30px;">Métricas calculadas sobre la ventana de 14 días: 07/09/2026 – 21/09/2026.</div>`);

// ── 3 · Segmentos ─────────────────────────────────────────────────────────────
const COLORES = { rojo: "#D20A11", amarillo: "#EAB308", naranja: "#F59E0B", verde: "#16A34A", celeste: "#0EA5E9", violeta: "#A855F7", rosa: "#EC4899", gris: "#64748B" };
const TINTE = { rojo: "#FCE2E3", amarillo: "#FEF6D6", naranja: "#FEF0DC", verde: "#DCF5E4", celeste: "#DDF2FC", violeta: "#F3E6FE", rosa: "#FDE4F1", gris: "#E8ECF1" };
const SEGMENTOS = [
  { n: "Huéspedes frecuentes", d: "Más de 3 estadías", modo: "Dinámico", i: "Crown", c: "amarillo", m: ["312", "46 %", "+18"] },
  { n: "Reservas directas 2026", d: "Reservaron por la web del hotel", modo: "Dinámico", i: "Star", c: "rojo", m: ["1.184", "38 %", "+96"] },
  { n: "Familias con niños", d: "Reservas con menores", modo: "Dinámico", i: "Heart", c: "naranja", m: ["427", "41 %", "+22"] },
  { n: "Congreso de Turismo", d: "Lista del evento, cargada por CSV", modo: "Estático", i: "Briefcase", c: "gris", m: ["96", "52 %", "—"] },
];
const tarjetaSeg = (s) => `<div data-seg="${s.n}">` + caja(`
  <div style="display:flex;align-items:flex-start;justify-content:space-between;">
    ${icCuadro(s.i, TINTE[s.c], COLORES[s.c], 46)}
    ${pillGris(s.modo)}
  </div>
  <div style="font-size:20px;font-weight:600;margin-top:18px;">${s.n}</div>
  <div style="font-size:16px;color:${GRIS};margin-top:6px;">${s.d}</div>
  <div style="display:flex;gap:8px;margin-top:18px;">
    ${[["CONTACTOS", s.m[0]], ["APERTURA", s.m[1]], ["30 DÍAS", s.m[2]]].map(([k, v]) => `<div style="flex:1;border-radius:8px;background:#F7F7F9;padding:10px 12px;"><div style="font-size:19px;font-weight:600;">${v}</div><div style="font-size:12.5px;color:${GRIS2};margin-top:3px;letter-spacing:.04em;">${k}</div></div>`).join("")}
  </div>
  <div style="display:flex;align-items:center;gap:22px;margin-top:18px;">
    ${btn("Enviar campaña", "Send", { chico: true })}${ic("Pencil", 20, INK)}${ic("Copy", 20, INK)}${ic("Ellipsis", 20, INK)}
  </div>`, "padding:20px 20px 20px 20px;box-sizing:border-box;") + "</div>";

// Antes de crear «Huéspedes frecuentes» hay 3 segmentos; después, los 4 del guion.
const segmentos = (filtro, conNuevo) => {
  const base = conNuevo ? SEGMENTOS : SEGMENTOS.slice(1);
  const lista = filtro === "Dinámicos" ? base.filter((s) => s.modo === "Dinámico") : base;
  const nD = base.filter((s) => s.modo === "Dinámico").length, nE = base.length - nD;
  const todos = `Todos (${base.length})`, din = `Dinámicos (${nD})`;
  const seg = [["", todos], ["", din], ["", `Estáticos (${nE})`], ["Archive", "Archivados (0)"]];
  const activo = filtro === "Dinámicos" ? din : todos;
  return pagina("Segmentos", `
  ${encabezado("Segmentos", "Agrupá contactos según comportamiento, reservas y atributos. Después usalos para enviar campañas más relevantes y aumentar la tasa de conversión.",
    btn("Importar CSV", "Upload") + `<span id="em-btn-nuevo-seg">${btn("Nuevo segmento", "Plus", { rojo: true })}</span>`)}
  <div style="display:flex;align-items:center;gap:18px;padding:20px 20px 0 20px;">
    <span style="display:flex;align-items:center;gap:12px;width:400px;height:50px;border:1px solid ${BORDE};border-radius:7px;padding:0 16px;box-sizing:border-box;color:${GRIS2};font-size:18px;">${ic("Search", 18, GRIS)}Buscar segmento...</span>
    <span id="em-seg-tabs">${segmentado(seg, activo, { grande: false })}</span>
  </div>
  <div style="display:flex;gap:16px;padding:22px 20px 0 20px;">
    ${kpi("Users", "Segmentos activos", String(base.length), "en uso este mes")}
    ${kpi("RefreshCw", "Dinámicos", String(nD), "Se recalcula cada vez que se evalúa. Los nuevos contactos que cumplan los criterios se suman solos.", VERDE, VERDE_BG)}
    ${kpi("Snowflake", "Estáticos", String(nE), "Snapshot fijo del momento de creación. No se agrega ni se quita nadie automáticamente.", "#1D6FD8", "#E4EFFD")}
    ${kpi("Archive", "Archivados", "0", "segmentos archivados")}
  </div>
  <div id="em-seg-grilla" style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:16px 20px 0 20px;">
    ${lista.map(tarjetaSeg).join("")}
    ${lista.length < 4 ? `<div id="em-seg-crear">${caja(`<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">${ic("CirclePlus", 28, GRIS)}<div style="font-size:18px;font-weight:600;">Crear nuevo segmento</div><div style="font-size:15.5px;color:${GRIS};">Definí los criterios y empezá a enviar</div></div>`, "border-style:dashed;height:100%;box-sizing:border-box;")}</div>` : ""}
  </div>`);
};
export const segAntes = segmentos("Todos", false);
export const segDinamicos = segmentos("Dinámicos", false);
export const segDespues = segmentos("Todos", true);

// ── Cajones (sobre el panel de contenido, como en el PMS real) ────────────────
const cajon = (id, ancho, titulo, cuerpo, pie) => `
<div id="${id}" class="det-capa" style="position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;font-family:var(--font-body);color:${INK};text-align:left;pointer-events:none;">
  <div class="em-velo" style="position:absolute;background:rgba(10,10,23,.40);border-top-left-radius:14px;"></div>
  <div class="em-panel" style="position:absolute;right:0;bottom:0;width:${ancho}px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.16);">
    <div style="flex:none;display:flex;align-items:center;gap:22px;height:104px;padding:0 44px;border-bottom:1px solid ${LINEA};">
      ${ic("X", 25, GRIS)}
      <span style="position:relative;display:inline-flex;">${ic("RefreshCw", 22, GRIS)}<span style="position:absolute;top:-12px;right:-14px;font-size:10px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:1px 5px;">PX</span></span>
      <span style="font-size:24px;font-weight:500;">${titulo}</span>
    </div>
    <div style="flex:1;min-height:0;overflow:hidden;">${cuerpo}</div>
    <div style="flex:none;display:flex;align-items:center;gap:18px;height:90px;padding:0 30px 0 50px;border-top:1px solid ${LINEA};">${pie}</div>
  </div>
</div>`;
// Mide el panel de contenido del PMS y ubica el velo y el cajón debajo de la barra superior.
const poner = (html) => `(() => {
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const p = [...document.querySelectorAll('div')].find((d) => { const r = d.getBoundingClientRect(); return Math.abs(r.left - 112) < 6 && r.width > 1700 && r.top > 80 && r.top < 100 && r.height > 900; });
  const r = p ? p.getBoundingClientRect() : { left: 112, top: 88 };
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)});
  const c = document.body.lastElementChild;
  const v = c.querySelector('.em-velo'); v.style.left = r.left + 'px'; v.style.top = r.top + 'px'; v.style.right = '0'; v.style.bottom = '0';
  c.querySelector('.em-panel').style.top = r.top + 'px';
  return true;
})()`;
export const limpiar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

const etiqueta = (t, opc = "") => `<div style="font-size:18.5px;font-weight:500;margin-bottom:10px;">${t}${opc ? ` <span style="color:${GRIS};font-weight:400;">${opc}</span>` : ""}</div>`;
const input = (valor, ph, { foco = false, alto = 52, area = false, sel = false } = {}) => `<div style="display:flex;align-items:${area ? "flex-start" : "center"};justify-content:space-between;min-height:${alto}px;box-sizing:border-box;padding:${area ? "14px" : "0"} 16px;border-radius:7px;border:${foco ? `2px solid ${ROJO}` : `1px solid ${BORDE}`};font-size:18px;color:${valor ? INK : GRIS2};background:#fff;">${valor || ph}${sel ? ic("ChevronDown", 20, GRIS) : ""}</div>`;
const ayuda = (t) => `<div style="font-size:15px;color:${GRIS};margin-top:8px;">${t}</div>`;

// ── Cajón · Crear nuevo segmento (vacío / lleno) ──────────────────────────────
const ICONOS = ["Users", "Crown", "Star", "Heart", "Briefcase", "Cake", "Plane", "Sparkles", "RotateCcw", "Tag"];
const modo = (on, i, t, d) => `<div style="flex:1;border-radius:9px;padding:16px 16px 18px 16px;${on ? `border:2px solid ${INK};background:#F6F6F8;` : `border:1px solid ${BORDE};`}"><div style="display:flex;align-items:center;gap:10px;font-size:18.5px;font-weight:600;">${ic(i, 18, INK)}${t}</div><div style="font-size:16px;color:${GRIS};margin-top:10px;line-height:1.45;">${d}</div></div>`;

const cajonSegmento = (lleno) => {
  const icono = lleno ? "Crown" : "Users", color = lleno ? "amarillo" : "rojo";
  const cuerpo = `
  <div style="display:flex;align-items:center;gap:16px;padding:26px 44px 20px 30px;">
    ${icCuadro("Users", FONDO, GRIS, 46)}
    <div><div style="font-size:15px;color:${GRIS};">Nuevo segmento</div><div style="font-size:20px;font-weight:600;margin-top:2px;">Crear nuevo segmento</div></div>
  </div>
  <div style="display:flex;gap:30px;padding:0 44px 0 30px;">
    ${caja(`
      <div style="font-size:20.5px;font-weight:500;margin-bottom:22px;">Información básica</div>
      ${etiqueta("Nombre del segmento")}
      <div id="em-seg-nombre">${input(lleno ? "Huéspedes frecuentes" : "", "Ej: VIP — más de 3 estadías", { foco: !lleno })}</div>
      ${ayuda("Solo para uso interno. Elegí un nombre claro.")}
      <div style="height:22px;"></div>
      ${etiqueta("Descripción", "(opcional)")}
      ${input(lleno ? "Más de 3 estadías" : "", "¿Qué describe a este grupo? ¿En qué campañas lo vas a usar?", { area: true, alto: 98 })}
      <div style="height:22px;"></div>
      ${etiqueta("Modo de actualización")}
      <div style="display:flex;gap:14px;">
        ${modo(true, "RefreshCw", "Dinámico", "Se recalcula cada vez que se evalúa. Los nuevos contactos que cumplan los criterios se suman solos.")}
        ${modo(false, "Snowflake", "Estático", "Snapshot fijo del momento de creación. No se agrega ni se quita nadie automáticamente.")}
      </div>`, "flex:1.45;padding:26px 20px 22px 20px;")}
    ${caja(`
      <div style="font-size:20.5px;font-weight:500;margin-bottom:22px;">Identidad visual</div>
      ${etiqueta("Icono")}
      <div id="em-iconos" style="display:flex;flex-wrap:wrap;gap:12px;">
        ${ICONOS.map((i) => `<span data-icono="${i}" style="width:46px;height:46px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;${i === icono ? `background:${TINTE[color]};border:1.5px solid ${COLORES[color]};` : `border:1px solid ${BORDE};`}">${ic(i, 21, i === icono ? COLORES[color] : "#2B2B33")}</span>`).join("")}
      </div>
      <div style="height:26px;"></div>
      ${etiqueta("Color")}
      <div id="em-colores" style="display:flex;gap:12px;">
        ${Object.entries(COLORES).map(([k, c]) => `<span data-color="${k}" style="width:42px;height:42px;border-radius:8px;background:${c};box-sizing:border-box;${k === color ? `outline:2.5px solid ${c};outline-offset:3px;` : ""}"></span>`).join("")}
      </div>
      <div id="em-seg-preview" style="display:flex;align-items:center;gap:16px;border:1px solid ${BORDE};border-radius:10px;padding:18px 18px;margin-top:30px;">
        ${icCuadro(icono, TINTE[color], COLORES[color], 50)}
        <div><div style="font-size:19px;font-weight:500;">${lleno ? "Huéspedes frecuentes" : "Nombre del segmento"}</div><div style="font-size:15px;color:${GRIS};margin-top:4px;">Así se verá en tu lista de segmentos.</div></div>
      </div>`, "flex:1;padding:26px 20px 22px 20px;")}
  </div>`;
  const pie = `<span style="font-size:19px;">Cancelar</span><span style="margin-left:auto;font-size:17px;color:${GRIS};">Paso 1 de 3</span>
    <span id="em-seg-siguiente" style="display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 20px;border-radius:7px;font-size:19px;font-weight:600;color:#fff;background:${lleno ? ROJO : "#EB8A8E"};">Siguiente ${ic("ChevronRight", 20, "#fff")}</span>`;
  return poner(cajon("em-cajon-seg", 1430, "Crear nuevo segmento", cuerpo, pie));
};
export const cajonSegVacio = () => cajonSegmento(false);
export const cajonSegLleno = () => cajonSegmento(true);

// ── 4 · Plantillas ────────────────────────────────────────────────────────────
const PLANTILLAS = [
  ["Bienvenida antes del arribo", "18/09/2026, 10:32"],
  ["Recordatorio de Web Check-in", "17/09/2026, 16:05"],
  ["Gracias por tu estadía", "15/09/2026, 09:48"],
  ["Novedades de temporada", "14/09/2026, 12:20"],
  ["Escapada de fin de semana", "10/09/2026, 18:11"],
  ["Feliz cumpleaños", "07/09/2026, 11:37"],
];
const thP = (t, sort = true, filt = true) => `<th style="text-align:left;padding:0 12px;height:60px;border-bottom:1px solid ${BORDE};font-size:18px;font-weight:600;white-space:nowrap;"><span style="display:inline-flex;align-items:center;gap:8px;">${ic("GripVertical", 15, GRIS2)}${t}${sort ? ic("ArrowUpDown", 15, INK) : ""}${filt ? `<span style="margin-left:18px;display:inline-flex;">${ic("Funnel", 17, INK)}</span>` : ""}</span></th>`;
export const plantillas = pagina("Plantillas", `
  ${encabezado("Plantillas", "Gestioná tus plantillas", btn("Importar desde Meta", "CloudDownload") + btn("Crear plantilla", "CirclePlus", { rojo: true }))}
  <div style="padding:18px 20px 0 20px;">${segmentado([["", "Mis plantillas"], ["", "Galería"]], "Mis plantillas")}</div>
  <div style="padding:16px 20px 0 20px;">
    <div id="em-banner" style="position:relative;display:flex;align-items:center;gap:18px;padding:18px 22px;border-radius:12px;border:1px solid #F4C7C9;background:linear-gradient(90deg,#FBDDDF 0%,#FDF0F1 55%,#FFF8F8 100%);">
      <span style="width:56px;height:56px;border-radius:10px;background:#F9CDD0;display:inline-flex;align-items:center;justify-content:center;flex:none;">${ic("Sparkles", 26, ROJO)}</span>
      <div style="flex:1;"><div style="font-size:20px;font-weight:600;">¿Sin ideas? Empezá con una plantilla</div><div style="font-size:17.5px;color:${GRIS};margin-top:5px;">20 diseños listos para usar. Cloná uno y editalo a tu gusto en minutos.</div></div>
      <span id="em-ver-galeria" style="display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px;border-radius:7px;background:#B5070D;color:#fff;font-size:18.5px;font-weight:600;margin-right:34px;">${ic("Sparkles", 18, "#fff")}Ver galería ${ic("ArrowRight", 18, "#fff")}</span>
      <span style="position:absolute;top:16px;right:18px;">${ic("X", 19, GRIS)}</span>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:18px 20px 0 20px;">
    <span style="display:flex;align-items:center;gap:12px;width:400px;height:44px;border-radius:7px;background:#F4F4F6;padding:0 16px;box-sizing:border-box;color:${GRIS2};font-size:17.5px;">${ic("Search", 17, GRIS)}Buscar plantillas...</span>
    <span style="display:inline-flex;align-items:center;gap:10px;height:42px;padding:0 16px;border-radius:7px;background:#F4F4F6;font-size:16.5px;font-weight:600;">${ic("Columns3", 18, INK)}Columnas <span style="color:${GRIS};font-weight:400;">(7)</span></span>
  </div>
  <div style="padding:16px 20px 0 20px;">
    ${caja(`<table style="width:100%;border-collapse:collapse;">
      <thead><tr><th style="width:46px;border-bottom:1px solid ${BORDE};"></th>${thP("Tipo")}${thP("Nombre")}${thP("Idioma", false)}${thP("Uso")}${thP("Estado")}${thP("Última actualización")}${thP("Canal")}<th style="border-bottom:1px solid ${BORDE};"></th></tr></thead>
      <tbody>${PLANTILLAS.map(([n, f]) => `<tr>
        <td style="height:62px;border-bottom:1px solid ${LINEA};text-align:center;">${ic("GripVertical", 16, "#B4B4BC")}</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};">${pill(`${ic("Mail", 15, ROJO)}Email`, "#FCE2E3", ROJO, "font-size:15px;font-weight:500;border-radius:6px;")}</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};font-size:18px;white-space:nowrap;">${n}</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};"><span style="font-size:15px;border:1px solid ${BORDE};border-radius:100px;padding:4px 12px;font-weight:500;">Español</span></td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};font-size:18px;color:${GRIS};white-space:nowrap;">Marketing Email</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};">${toggle(true)}</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};font-size:18px;color:${GRIS};white-space:nowrap;">${f}</td>
        <td style="padding:0 12px;border-bottom:1px solid ${LINEA};font-size:17px;white-space:nowrap;">${REMITENTE}</td>
        <td style="padding:0 16px;border-bottom:1px solid ${LINEA};">${ic("Ellipsis", 20, INK)}</td>
      </tr>`).join("")}</tbody>
    </table>
    <div style="display:flex;align-items:center;gap:14px;height:64px;padding:0 16px;font-size:18px;color:#2B2B33;">Mostrar <span style="display:inline-flex;align-items:center;gap:30px;border:1px solid ${BORDE};border-radius:7px;padding:8px 14px;">100 ${ic("ChevronDown", 16, GRIS)}</span> por página &nbsp;1-6 de 6 plantillas</div>`)}
  </div>`);

// ── 5 · Automatizaciones (sólo «Campaña recurrente»: el resto es «Próximamente») ─
const automatizaciones = (creada) => pagina("Automatizaciones", `
  ${encabezado("Automatizaciones", "Reglas que el sistema aplica sobre los envíos. Se configuran una vez y corren solas en cada campaña.")}
  <div style="padding:26px 20px 0 20px;">${segmentado([["", "Todas"], ["", "Activas"], ["", "Pausadas"]], "Todas")}</div>
  <div style="padding:22px 20px 0 20px;">
    ${caja(`
      <div id="em-auto-card" style="display:flex;align-items:flex-start;gap:20px;padding:24px 24px 24px 24px;">
        ${icCuadro("Repeat", "#E4EFFD", "#1D6FD8", 50)}
        <div style="flex:1;">
          <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:20px;font-weight:600;">Campaña recurrente</span>${creada ? pill("Activa", VERDE_BG, VERDE, "font-size:14.5px;") : pillGris("Pausada")}${pillGris("Se define por campaña")}</div>
          <div style="font-size:18.5px;color:${GRIS};margin-top:10px;line-height:1.4;">La misma campaña se vuelve a enviar sola cada semana o cada mes, al segmento actualizado en cada corrida.</div>
        </div>
        <span id="em-btn-nueva-auto">${btn("Nueva automatización", "Plus", { rojo: true })}</span>
      </div>
      <div style="border-top:1px solid ${LINEA};padding:${creada ? "0" : "22px 26px"};">
        ${creada ? `<div id="em-auto-fila" style="display:flex;align-items:center;gap:22px;padding:22px 26px;">
            ${icCuadro("Mail", FONDO, INK, 42)}
            <div style="flex:1;"><div style="font-size:19px;font-weight:600;">Newsletter mensual</div><div style="font-size:16.5px;color:${GRIS};margin-top:5px;">Campaña «Novedades de temporada» · Segmento Reservas directas 2026</div></div>
            <div style="display:flex;align-items:center;gap:9px;font-size:17px;color:#2B2B33;">${ic("CalendarClock", 18, GRIS)}Cada mes · primer martes · 09:00</div>
            <div style="font-size:16px;color:${GRIS};">Próxima corrida: 06/10/2026</div>
            ${toggle(true)}${ic("Pencil", 19, INK)}
          </div>` : `<div style="font-size:18.5px;color:${GRIS};">Todavía no creaste ninguna. Elegí una campaña y con qué frecuencia se repite.</div>`}
      </div>`)}
  </div>`);
export const autos = automatizaciones(false);
export const autosCreada = automatizaciones(true);

// ── Cajón · Nueva automatización (completo) ───────────────────────────────────
const check = (on, t) => `<div style="display:flex;align-items:center;gap:14px;font-size:18px;padding:6px 0;"><span style="width:22px;height:22px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;${on ? `background:${ROJO};` : `border:1.5px solid #C4C4CC;`}">${on ? ic("Check", 15, "#fff", 3) : ""}</span>${t}</div>`;
export const cajonAuto = () => poner(cajon("em-cajon-auto", 902, "Nueva automatización", `
  <div style="display:flex;align-items:center;gap:16px;padding:16px 44px 14px 30px;border-bottom:1px solid ${LINEA};">
    ${icCuadro("Workflow", FONDO, GRIS, 46)}
    <div><div style="font-size:15.5px;color:${GRIS};">Enviá emails automáticos basados en comportamiento y eventos del huésped.</div><div style="font-size:20px;font-weight:600;margin-top:3px;">Nueva automatización</div></div>
  </div>
  <div style="padding:16px 44px 0 30px;">
    ${etiqueta("Nombre de la automatización")}${input("Newsletter mensual", "Ej: Newsletter mensual")}
    <div style="height:13px;"></div>
    ${etiqueta("Campaña a repetir")}<div id="em-auto-campana">${input("Novedades de temporada", "Buscar", { sel: true })}</div>
    ${ayuda("Se usa como plantilla: cada corrida crea una copia nueva y envía esa, así las métricas quedan separadas por envío.")}
    <div style="height:13px;"></div>
    ${etiqueta("Segmentos")}
    <div style="border:1px solid ${BORDE};border-radius:7px;padding:3px 18px;">
      ${check(false, "Huéspedes frecuentes")}${check(true, "Reservas directas 2026")}${check(false, "Familias con niños")}${check(false, "Congreso de Turismo")}
    </div>
    ${ayuda("Con un segmento dinámico, cada corrida le llega a quien califica ese día. Podés elegir más de uno.")}
    <div style="height:13px;"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:20px;row-gap:12px;">
      <div>${etiqueta("Frecuencia")}${input("Cada mes", "", { sel: true })}</div>
      <div>${etiqueta("Día de envío")}${input("Primer martes del mes", "", { sel: true })}</div>
      <div>${etiqueta("Hora de envío")}${input(`<span style="display:inline-flex;align-items:center;gap:10px;">${ic("Clock", 18, GRIS)}09:00</span>`, "")}</div>
      <div>${etiqueta("Zona horaria del hotel")}${input("America/Buenos_Aires (GMT-03:00)", "", { sel: true })}</div>
    </div>
  </div>`, `<span style="margin-left:auto;display:inline-flex;align-items:center;height:52px;padding:0 22px;border-radius:7px;border:1px solid ${BORDE};font-size:19px;">Cancelar</span>
    <span id="em-crear-auto" style="display:inline-flex;align-items:center;height:52px;padding:0 22px;border-radius:7px;font-size:19px;font-weight:600;color:#fff;background:${ROJO};">Crear automatización</span>`));

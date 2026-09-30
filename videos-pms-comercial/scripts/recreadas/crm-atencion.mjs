// ⚠️ CRM · ATENCIÓN RECREADA — Consultas, Registro de consulta, Contactos, Bases de
// Conocimientos y Widget web. En el `.dc` estos ítems del menú CRM caen en un placeholder: se
// transcriben de los Jams del PMS real que se pasó el 30/09/2026 (d8025ac4 y 5e85dbbb),
// dentro del cromo real del `11`. Autorizado: «con la información que ya tenés podés
// recrear todo lo que falta con la misma estética». Se declara al entregar.
//
// Estructura, textos, orden y estilo: los del Jam. Los datos NO: en los Jams se leen agencias,
// CUIT, mails y teléfonos reales, un dominio real y la foto de una persona. Acá todo es ficticio
// (los huéspedes del `11`, agencias inventadas, CUIT 30-XXXXXXXX-X, mails @example.com y
// teléfonos 555). Sin badges internos «INT» ni el logo del hotel real (en su lugar, «HI»).
//
// Todo se escribe en px del Jam (1488×720 de la app real) y se amplía con `zoom:1.29` a la UI
// de 1920×1080: así se copian las medidas directamente del cuadro.

import { ic } from "./iconos.mjs";

const Z = 1.29;
const INK = "#0A0A0A", G2 = "#3F3F46", GRIS = "#6B6B73", G4 = "#9A9AA2", LINEA = "#ECECF1", BORDE = "#E4E4E7";
const FONDO = "#F4F4F5", ROJO = "var(--pxs-red, #D20A11)", ROJO_OSC = "#B00B14", VERDE = "#1F8A4C";
const TXT = `font-family:var(--font-body);color:${INK};text-align:left;`;

// ── Montaje ────────────────────────────────────────────────────────────────────────────────
// Panel de contenido del `11` (x 112, y 88 en UI) → px del Jam 1401×769.
const pagina = (html) => `(() => {
  document.querySelectorAll('.ca-capa').forEach((e) => e.remove());
  const el = [...document.querySelectorAll('div')].find((d) => {
    const r = d.getBoundingClientRect();
    return Math.abs(r.left - 112) < 6 && r.width > 1700 && r.top > 80 && r.top < 100 && r.height > 900;
  });
  if (!el) throw new Error('no encontré el panel de contenido');
  el.style.display = 'block'; el.style.position = 'relative'; el.style.overflow = 'hidden';
  el.innerHTML = ${JSON.stringify(`<div style="zoom:${Z};position:absolute;left:0;top:0;width:1401px;height:769px;${TXT}overflow:hidden;">${html}</div>`)};
  return true;
})()`;
// Capa por encima de todo (cajones), en px del Jam de la ventana entera (1488×837).
const capa = (html) => `(() => {
  document.querySelectorAll('.ca-capa').forEach((e) => e.remove());
  const d = document.createElement('div');
  d.className = 'ca-capa';
  d.style.cssText = 'position:fixed;left:0;top:0;z-index:9000;';
  d.innerHTML = ${JSON.stringify(`<div style="zoom:${Z};position:relative;width:1488px;height:837px;${TXT}">${html}</div>`)};
  document.body.appendChild(d);
  return true;
})()`;
const ambos = (fondo, arriba) => `${pagina(fondo)};${capa(arriba)}`;

// ── Piezas ────────────────────────────────────────────────────────────────────────────────
const chk = (on = false) => `<span style="display:block;width:15px;height:15px;border:1.5px solid ${on ? ROJO : "#52525B"};border-radius:3px;background:${on ? ROJO : "#fff"};flex:none;box-sizing:border-box;"></span>`;
const btn = (t, icono, { rojo = false, h = 34, pad = "0 14px", fs = 13, r = 5, ancho } = {}) =>
  `<span style="display:inline-flex;align-items:center;justify-content:center;gap:7px;height:${h}px;padding:${pad};${ancho ? `width:${ancho}px;box-sizing:border-box;` : ""}border-radius:${r}px;font-size:${fs}px;font-weight:500;white-space:nowrap;${rojo ? `background:${ROJO_OSC};color:#fff;` : `background:#fff;color:${INK};border:1px solid ${BORDE};`}">${icono ? ic(icono, fs + 2, rojo ? "#fff" : INK) : ""}${t}</span>`;
const toggle = (on, w = 38, h = 22) => `<span style="position:relative;display:inline-block;width:${w}px;height:${h}px;border-radius:100px;background:${on ? VERDE : "#E4E4E7"};flex:none;"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:${h - 6}px;height:${h - 6}px;border-radius:100px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);"></span></span>`;
const pag = (txt) => `
  <div style="position:absolute;left:43px;right:43px;bottom:22px;display:flex;align-items:center;gap:10px;font-size:13px;color:${G2};">
    Mostrar <span style="display:inline-flex;align-items:center;justify-content:space-between;width:84px;height:32px;padding:0 10px;box-sizing:border-box;border:1px solid ${BORDE};border-radius:5px;">${txt[0]}${ic("ChevronDown", 13, GRIS)}</span> por página&nbsp; ${txt[1]}
    <span style="margin-left:auto;display:flex;gap:6px;">
      ${["ChevronsLeft", "ChevronLeft"].map((i) => `<span style="width:30px;height:30px;border:1px solid ${BORDE};border-radius:5px;display:flex;align-items:center;justify-content:center;">${ic(i, 13, G4)}</span>`).join("")}
      <span style="height:30px;padding:0 10px;border:1px solid ${BORDE};border-radius:5px;display:flex;align-items:center;">${txt[2]}</span>
      ${["ChevronRight", "ChevronsRight"].map((i) => `<span style="width:30px;height:30px;border:1px solid ${BORDE};border-radius:5px;display:flex;align-items:center;justify-content:center;">${ic(i, 13, txt[2] === "1/1" ? G4 : INK)}</span>`).join("")}
    </span>
  </div>`;
const campo = (valor, { ph = true, sel = false, h = 38, lupa = false, cal = false, fs = 13, foco = false, bg = "#fff", borde = BORDE } = {}) =>
  `<span data-campo style="display:flex;align-items:center;gap:8px;height:${h}px;padding:0 12px;box-sizing:border-box;border:${foco ? `1.5px solid ${ROJO}` : `1px solid ${borde}`};border-radius:5px;background:${bg};font-size:${fs}px;color:${ph ? GRIS : INK};">${cal ? ic("CalendarDays", 14, GRIS) : ""}<span style="flex:1;white-space:nowrap;overflow:hidden;">${valor}</span>${sel ? ic("ChevronDown", 14, GRIS) : lupa ? ic("Search", 16, G2) : ""}</span>`;
const rot = (t, req = false) => `<div style="font-size:13px;font-weight:500;color:${INK};margin:0 0 8px;">${t}${req ? `<span style="color:${ROJO};"> *</span>` : ""}</div>`;

// Cabecera de cajón «Nuevo …» (estilo Contactos / Consultas / Widget): X, recargar, título.
const cabNuevo = (titulo, sub) => `
  <div style="flex:none;height:79px;display:flex;align-items:center;gap:14px;padding:0 30px 0 34px;border-bottom:1px solid ${LINEA};">
    ${ic("X", 19, G2)}<span style="margin-left:18px;">${ic("RotateCw", 16, G2)}</span>
    <div style="display:flex;flex-direction:column;gap:4px;margin-left:4px;"><span style="font-size:17px;font-weight:500;">${titulo}</span>${sub ? `<span style="font-size:13px;color:${GRIS};">${sub}</span>` : ""}</div>
  </div>`;
// Cabecera de cajón PX (Bases / Registro): círculo X con ESC, círculo recargar con PX, libro.
const circ = (html, extra = "") => `<span style="position:relative;width:38px;height:38px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;${extra}">${html}</span>`;
const cabPX = (titulo) => `
  <div style="flex:none;height:62px;display:flex;align-items:center;gap:10px;padding:0 24px 0 22px;">
    ${circ(`${ic("X", 17, INK)}<span style="position:absolute;bottom:-5px;right:-2px;font-size:7px;font-weight:700;color:#fff;background:${INK};border-radius:100px;padding:1px 4px;">ESC</span>`)}
    ${circ(`${ic("RefreshCcw", 16, INK)}<span style="position:absolute;top:-8px;right:-10px;font-size:9px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 5px;">PX</span>`)}
    <span style="font-size:19px;color:${INK};margin-left:8px;">${titulo}</span>
    <span style="margin-left:auto;">${circ(ic("BookOpen", 17, INK))}</span>
  </div>`;
// Oscurece el panel de contenido (cajones que no tapan la barra superior).
const velo = `<div style="position:absolute;left:87px;top:68px;right:0;bottom:0;background:rgba(10,10,23,.42);border-top-left-radius:14px;"></div>`;
const veloTodo = `<div style="position:absolute;inset:0;background:rgba(10,10,23,.42);"></div>`;

// ══════════════════════════════════════════════════════════════════════════════════════════
// CONTACTOS
// ══════════════════════════════════════════════════════════════════════════════════════════
const AGENCIAS = [
  ["18331396", "Andes Travel", "ANDES TRAVEL S.R.L.", "+54 11 5555-4312", "reservas@andes.example.com", "CUIT : 30-71548320-4"],
  ["18195849", "Viajes del Sur", "VIAJES DEL SUR S.A.", "+54 261 555-7719", "ventas@viajesdelsur.example.com", "CUIT : 30-70984215-9"],
  ["18190989", "Cuyo Destinos", "CUYO DESTINOS TURISMO", "+54 261 555-3302", "hola@cuyo.example.com", "CUIT : 30-71233610-2"],
  ["18104123", "Ruta 40 Viajes", "RUTA 40 VIAJES S.R.L.", "—", "ventas@ruta40.example.com", "CUIT : 30-71066457-8"],
  ["18078776", "Turismo del Norte", "TURISMO DEL NORTE S.A.", "+54 387 555-2290", "reservas@turnorte.example.com", "CUIT : 30-70715392-1"],
  ["18021014", "Patagonia Tours", "PATAGONIA TOURS EVT", "+54 294 555-1147", "info@patagonia.example.com", "CUIT : 30-71410825-6"],
  ["18016726", "Viñedos & Rutas", "VIÑEDOS Y RUTAS S.R.L.", "+54 261 555-6643", "grupos@vinedos.example.com", "CUIT : 30-71302764-3"],
  ["17998410", "Aconcagua Travel", "ACONCAGUA TRAVEL S.A.", "+54 11 5555-8801", "ventas@aconcagua.example.com", "CUIT : 30-71177093-5"],
  ["17982265", "Mundo Andino", "MUNDO ANDINO TURISMO", "—", "hola@mundoandino.example.com", "CUIT : 30-70866124-7"],
  ["17964031", "Sol y Montaña", "SOL Y MONTAÑA VIAJES S.A.", "+54 261 555-0925", "reservas@solymontana.example.com", "CUIT : 30-71520388-0"],
];
const COLS_C = [["ID", 124, true], ["Nombre de Fantasía", 232, true], ["Nombre Comercial", 262, true], ["Teléfono", 184, true], ["Email", 268, false], ["Número de documento", 210, false]];
const thC = (t, w, filtro, i) => `<span style="flex:none;width:${w}px;display:flex;align-items:center;gap:6px;padding-left:${i === 0 ? 0 : 12}px;box-sizing:border-box;font-size:13.5px;font-weight:500;white-space:nowrap;">${ic("GripVertical", 13, G4)}${t} ${i < 4 ? ic("ArrowUpDown", 12, G2) : ""}<span style="margin-left:auto;margin-right:14px;">${filtro || i === 0 ? ic("Filter", 13, G2) : ""}</span></span>`;
const contactosLista = (n = "48", filas = 9) => `
  <div style="position:absolute;left:31px;top:30px;font-size:19px;font-weight:500;">Contactos</div>
  <div style="position:absolute;left:31px;top:57px;font-size:13px;color:${GRIS};">${n} contactos</div>
  <div style="position:absolute;right:30px;top:33px;display:flex;gap:8px;">
    ${btn("Exportar", "Download")}${btn("Importar", "Upload")}${btn("Nuevo", "Plus", { rojo: true })}
  </div>
  <div style="position:absolute;left:31px;top:85px;display:flex;align-items:center;gap:8px;">
    <span style="display:flex;gap:2px;background:${FONDO};border-radius:6px;padding:3px;font-size:12.5px;color:${GRIS};">
      <span style="display:flex;align-items:center;gap:6px;padding:6px 12px;">${ic("User", 13, GRIS)}Personas</span>
      <span style="display:flex;align-items:center;gap:6px;padding:6px 12px;">${ic("Building", 13, GRIS)}Empresas</span>
      <span data-t="tabAgencias" style="display:flex;align-items:center;gap:6px;padding:6px 12px;background:#fff;border-radius:5px;color:${INK};box-shadow:0 1px 2px rgba(0,0,0,.08);">${ic("Landmark", 13, INK)}Agencias</span>
    </span>
    <span style="display:flex;align-items:center;gap:8px;width:308px;height:32px;padding:0 10px;box-sizing:border-box;background:${FONDO};border-radius:5px;font-size:13px;color:${GRIS};">${ic("Search", 14, GRIS)}Buscar por nombre, email, teléfono, do</span>
    <span data-t="btnFiltros" style="display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 11px;border:1px solid ${BORDE};border-radius:5px;font-size:12.5px;font-weight:500;">${ic("Filter", 13, INK)}Filtros ${ic("ChevronDown", 12, INK)}</span>
  </div>
  <div style="position:absolute;right:30px;top:85px;">${btn("Columnas <span style='color:${GRIS};font-weight:400;'>(11)</span>", "Columns3", { h: 32 })}</div>
  <div style="position:absolute;left:31px;right:30px;top:141px;border-radius:6px;overflow:hidden;">
    <div style="height:47px;background:${FONDO};display:flex;align-items:center;padding-left:16px;">
      <span style="width:38px;flex:none;display:flex;">${chk()}</span>${COLS_C.map(([t, w, f], i) => thC(t, w, f, i)).join("")}
    </div>
    ${AGENCIAS.slice(0, filas).map((r) => `<div style="height:55px;display:flex;align-items:center;padding-left:16px;border-bottom:1px solid ${LINEA};font-size:13.5px;">
      <span style="width:38px;flex:none;display:flex;">${chk()}</span>
      ${r.map((c, i) => `<span style="flex:none;width:${COLS_C[i][1]}px;padding-left:${i === 0 ? 8 : 26}px;box-sizing:border-box;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${i === 0 ? `font-family:ui-monospace,Consolas,monospace;font-size:12.5px;color:${GRIS};` : i >= 3 ? `color:${c === "—" ? G4 : G2};` : ""}">${c}</span>`).join("")}
      <span style="margin-left:auto;margin-right:22px;display:flex;">${ic("EllipsisVertical", 15, INK)}</span>
    </div>`).join("")}
  </div>
  ${pag(["20", `1-20 de ${n} contactos`, "1/3"])}`;

const FILTROS = [["ID", "Nombre de Fantasía"], ["Nombre Comercial", "Teléfono"], ["Email", "Número de Documento"], ["País", "Lista negra"], ["Registrado", "Fecha de Creación"], ["Etiquetas", "Dirección"], ["Ciudad", "Estado"], ["Código Postal", "Inicio de Actividad"], ["Condición fiscal", "Sitio Web"], ["Observaciones", "Razón de lista negra"]];
const panelFiltros = `
  <div style="position:absolute;left:660px;top:124px;width:503px;background:#fff;border:1px solid ${BORDE};border-radius:8px;box-shadow:0 10px 30px rgba(0,0,23,.12);padding:14px 12px 16px;box-sizing:border-box;">
    <div style="font-size:13.5px;font-weight:500;margin:6px 5px 18px;">Filtros</div>
    <div style="margin:0 0 12px;">${campo("Buscar", { h: 36, foco: true, lupa: false })}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:20px;">
      ${FILTROS.flat().map((t) => `<span style="display:flex;align-items:center;gap:8px;height:39px;padding:0 10px;font-size:12.5px;">${ic("Filter", 13, G2)}${t}<span style="margin-left:auto;">${ic("ChevronDown", 12, G2)}</span></span>`).join("")}
    </div>
    <div style="display:flex;align-items:center;gap:6px;margin:12px 10px 0;font-size:12px;color:${G4};">${ic("RotateCcw", 12, G4)}Restablecer</div>
  </div>`;

// Cajón «Nuevo contacto» (x 788 del Jam, debajo de la barra).
const SECC = [["IdCard", "Identidad"], ["Phone", "Contacto"], ["MapPin", "Ubicación"], ["Sparkles", "Preferencias y acceso"], ["Handshake", "Acuerdos y control"]];
const cajonContacto = ({ nombre = "", fantasia = "", activa = 0, pct = 0, cambios = 0, cuerpo } = {}) => `
  ${velo}
  <div style="position:absolute;left:788px;top:65px;right:0;bottom:0;background:#fff;display:flex;flex-direction:column;box-shadow:-14px 0 40px rgba(0,0,23,.16);">
    ${cabNuevo("Nuevo contacto", "Agencias")}
    <div style="flex:none;height:78px;display:flex;align-items:center;gap:12px;padding:0 26px 0 20px;border-bottom:1px solid ${LINEA};">
      <span style="width:38px;height:38px;border-radius:7px;background:${nombre ? "#FDE7E8" : FONDO};display:flex;align-items:center;justify-content:center;font-size:${nombre ? 13 : 14}px;font-weight:600;color:${nombre ? ROJO_OSC : GRIS};">${nombre ? "MV" : "?"}</span>
      <div style="display:flex;flex-direction:column;gap:4px;"><span style="font-size:13.5px;font-weight:600;">${fantasia || "Contacto sin nombre"}</span><span style="display:flex;align-items:center;gap:5px;font-size:12px;color:${GRIS};">${ic("Landmark", 12, GRIS)}Agencia</span></div>
      <span style="margin-left:auto;display:flex;align-items:center;gap:6px;font-size:12px;color:${cambios ? G2 : G4};">${ic("RotateCcw", 12, cambios ? G2 : G4)}Descartar cambios</span>
    </div>
    <div style="flex:1;min-height:0;display:flex;">
      <div style="flex:none;width:170px;padding:10px 10px 0 8px;border-right:1px solid ${LINEA};position:relative;">
        ${SECC.map(([i, t], k) => `<div ${k === 4 ? 'data-t="secAcuerdos"' : ""} style="display:flex;align-items:${t.length > 14 ? "flex-start" : "center"};gap:12px;padding:9px 12px 9px 12px;margin-bottom:2px;border-radius:5px;font-size:13.5px;line-height:1.45;${k === activa ? `background:${FONDO};box-shadow:inset 3px 0 0 ${ROJO_OSC};color:${INK};` : `color:${G2};`}">${ic(i, 15, G2)}<span style="${t.length > 14 ? "width:90px;" : ""}">${t}</span></div>`).join("")}
        <div style="position:absolute;left:18px;right:16px;bottom:22px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;color:${G2};margin-bottom:6px;"><span>Ficha completa</span><span style="font-weight:500;">${pct}%</span></div>
          <div style="height:4px;border-radius:4px;background:${LINEA};"><div style="width:${pct}%;height:4px;border-radius:4px;background:${VERDE};"></div></div>
        </div>
      </div>
      <div style="flex:1;min-width:0;padding:18px 28px 0 20px;overflow:hidden;">${cuerpo}</div>
    </div>
    <div style="flex:none;height:66px;border-top:1px solid ${LINEA};display:flex;align-items:center;gap:8px;padding:0 20px;">
      <span style="font-size:12.5px;color:${cambios ? G2 : GRIS};">${cambios ? `${cambios} cambios sin guardar` : "Sin cambios"}</span>
      <span style="margin-left:auto;">${btn("Cancelar", null, { h: 36, fs: 13.5 })}</span>
      <span data-t="btnCrearContacto">${btn("Crear contacto", null, { rojo: true, h: 36, fs: 13.5 })}</span>
    </div>
  </div>`;
const secTit = (t, sub) => `<div style="display:flex;justify-content:space-between;"><div><div style="font-size:13.5px;font-weight:600;">${t}</div><div style="font-size:12px;color:${GRIS};margin-top:4px;">${sub}</div></div><span style="display:flex;align-items:center;gap:5px;font-size:12px;color:${G4};height:18px;">${ic("RotateCcw", 12, G4)}Restablecer</span></div>`;
const tarjeta = (html) => `<div style="margin-top:14px;border:1px solid ${LINEA};border-radius:8px;padding:18px 20px 20px;">${html}</div>`;
const identidad = (rs, nf) => `
  ${secTit("Identidad", "Cómo se identifica al contacto en la ficha y en la reserva.")}
  ${tarjeta(`
    <div style="font-size:12.5px;color:${G2};margin-bottom:10px;">Logo</div>
    <div style="display:flex;align-items:center;gap:10px;"><span style="width:46px;height:46px;border-radius:7px;background:${FONDO};display:flex;align-items:center;justify-content:center;">${ic("Image", 18, G2)}</span>${btn("Seleccionar imagen", "ImagePlus", { h: 32, fs: 12.5 })}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:22px;">
      <div><div style="font-size:12.5px;color:${G2};margin-bottom:8px;">Razón social<span style="color:${ROJO};"> *</span></div>${campo(rs || "Ej.: Servicios del Sur S.A.", { ph: !rs, h: 42, fs: 15.5, foco: !!rs && !nf, borde: "#D4D4D8" })}</div>
      <div data-t="inFantasia"><div style="font-size:12.5px;color:${G2};margin-bottom:8px;">Nombre de fantasía<span style="color:${ROJO};"> *</span></div>${campo(nf || "Ej.: Viajes del Sur", { ph: !nf, h: 42, fs: 15.5, foco: !!nf, borde: "#D4D4D8" })}</div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:26px;"><span style="font-size:12.5px;color:${G2};">Documentación</span><span style="display:flex;align-items:center;gap:6px;font-size:12.5px;">${ic("Plus", 13, INK)}Agregar</span></div>
    <div style="margin-top:10px;border:1px dashed ${BORDE};border-radius:6px;padding:12px;font-size:12px;color:${GRIS};">Sin documentos cargados.</div>
    <div style="font-size:13.5px;font-weight:600;margin-top:28px;">Datos fiscales y actividad</div>
    <div style="font-size:12.5px;color:${G2};margin:14px 0 8px;">Inicio de actividades</div>
    ${campo("Seleccioná una fecha", { cal: true, h: 42, fs: 14, borde: "#D4D4D8" })}`)}`;
const acuerdos = `
  ${secTit("Acuerdos y control", "Acuerdos comerciales, lista negra, origen del negocio e ID de organización.")}
  ${tarjeta(`
    <div style="font-size:13.5px;font-weight:600;">Acuerdos comerciales</div>
    <div style="display:flex;gap:10px;margin-top:12px;background:#EAF2FE;border:1px solid #CFE0FA;border-radius:7px;padding:12px 14px;">
      ${ic("Info", 15, "#2A6FDB")}<div style="font-size:12px;line-height:1.5;color:#1E3A8A;"><b>Sin efecto hasta que se registre</b><br>Los acuerdos solo tienen efecto con usuarios registrados. Podés seleccionarlos igual: se aplicarán cuando el contacto se registre.</div>
    </div>
    <div style="margin-top:14px;">${btn("Importar de otro contacto", "Users", { h: 30, fs: 12 })}</div>
    <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">${campo("Nombre, hotel, etiqueta, plan o ID…", { lupa: false, h: 36, fs: 13 })}${toggle(false, 34, 20)}<span style="font-size:13px;white-space:nowrap;">Solo activos (0)</span></div>
    <div style="display:flex;justify-content:space-between;margin-top:16px;">
      <div style="font-size:12px;line-height:1.9;color:${GRIS};"><div style="font-size:13.5px;color:${INK};">B2B</div>Hotel: Hotel Internacional<br>Comisión: <b style="color:${INK};font-weight:500;">0%</b></div>
      <span data-t="btnActivar">${btn("Activar acuerdo", "Plus", { h: 32, fs: 12 })}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12px;color:${GRIS};">Planes tarifarios ${["B2B ARS", "B2B USD"].map((p) => `<span style="background:${FONDO};border-radius:100px;padding:3px 9px;font-size:11px;color:${G2};">${p}</span>`).join("")}</div>
    <div style="border-top:1px solid ${LINEA};margin-top:18px;padding-top:16px;display:flex;justify-content:space-between;align-items:center;">
      <div><div style="font-size:13.5px;">Lista negra</div><div style="font-size:12px;color:${GRIS};margin-top:4px;">Bloquea nuevas reservas y avisa en el buscador de contactos.</div></div>${toggle(false, 34, 20)}
    </div>
    <div style="border-top:1px solid ${LINEA};margin-top:16px;padding-top:16px;font-size:13.5px;font-weight:600;">Trazabilidad</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:12px;">
      <div><div style="font-size:12px;color:${G2};margin-bottom:8px;">Origen del negocio</div>${campo("Ej.: Recomendación de un cliente", { h: 40, fs: 14, borde: "#D4D4D8" })}</div>
      <div><div style="font-size:12px;color:${G2};margin-bottom:8px;">ID de organización</div>${campo("ID de la organización en tu CRM", { h: 40, fs: 14, borde: "#D4D4D8" })}</div>
    </div>`)}`;

export const contactos = (e = "lista") => {
  if (e === "lista") return pagina(contactosLista());
  if (e === "filtros") return pagina(contactosLista() + panelFiltros);
  if (e === "nuevo") return ambos(contactosLista(), cajonContacto({ cuerpo: identidad() }));
  if (e === "nuevoLleno") return ambos(contactosLista(), cajonContacto({ nombre: 1, fantasia: "Montaña Viajes", pct: 20, cambios: 2, cuerpo: identidad("Montaña Viajes S.R.L.", "Montaña Viajes") }));
  if (e === "acuerdos") return ambos(contactosLista(), cajonContacto({ nombre: 1, fantasia: "Montaña Viajes", activa: 4, pct: 40, cambios: 2, cuerpo: acuerdos }));
  if (e === "creado") return pagina(contactosLista("49", 8).replace(`<div style="height:55px;`, `<div style="height:55px;display:flex;align-items:center;padding-left:16px;border-bottom:1px solid ${LINEA};font-size:13.5px;background:#FFFBEA;"><span style="width:38px;flex:none;display:flex;">${chk()}</span>${["18342207", "Montaña Viajes", "MONTAÑA VIAJES S.R.L.", "—", "—", "—"].map((c, i) => `<span style="flex:none;width:${COLS_C[i][1]}px;padding-left:${i === 0 ? 8 : 26}px;box-sizing:border-box;white-space:nowrap;${i === 0 ? `font-family:ui-monospace,Consolas,monospace;font-size:12.5px;color:${GRIS};` : i >= 3 ? `color:${G4};` : ""}">${c}</span>`).join("")}<span style="margin-left:auto;margin-right:22px;display:flex;">${ic("EllipsisVertical", 15, INK)}</span></div><div style="height:55px;`));
  throw new Error(`contactos: estado ${e}`);
};

// ══════════════════════════════════════════════════════════════════════════════════════════
// CONSULTAS
// ══════════════════════════════════════════════════════════════════════════════════════════
const CONSULTAS = [
  ["11991939", "m", "No definido", "Camila", "Ferreyra", "15/10/2026", "18/10/2026"],
  ["11991093", "m", "No definido", "Tomás", "Bidegain", "04/10/2026", "08/10/2026"],
  ["11990321", "m", "Andes Travel", "Renata", "Ovalle", "30/09/2026", "03/10/2026"],
  ["11988887", "m", "No definido", "Ignacio", "Peralta", "15/10/2026", "22/10/2026"],
  ["11988814", "m", "No definido", "Martina", "Sosa", "08/11/2026", "11/11/2026"],
  ["11986661", "m", "Viajes del Sur", "Bruno", "Saavedra", "30/09/2026", "01/10/2026"],
  ["11978349", "r", "No definido", "Lucía", "Acosta", "Fecha no definida", "Fecha no definida"],
  ["11971202", "m", "No definido", "Julieta", "Arce", "20/12/2026", "27/12/2026"],
  ["11968450", "m", "No definido", "Sofía", "Gutiérrez", "12/10/2026", "14/10/2026"],
  ["11962117", "r", "No definido", "Malena", "Ruiz Díaz", "23/10/2026", "25/10/2026"],
];
const COLS_Q = [["Consulta", 160, "up"], ["Razon social", 156, 1], ["Nombre", 250, "sort"], ["Apellido", 230, "sort"], ["Fecha de Arribos (Check-in)", 250, "sort"], ["Fecha de Salidas (Check-out)", 200, 0]];
const TABS_Q = [["Todas", "19"], ["Nuevas", "12"], ["En Seguimiento", "2"], ["Lista de Espera", "0"], ["Perdidas", "5"]];
const consultasLista = (tab = 0) => `
  <div style="position:absolute;left:51px;top:40px;font-size:19px;font-weight:500;">Consultas</div>
  <div style="position:absolute;left:51px;top:67px;font-size:13.5px;color:${GRIS};">Gestiona las consultas de tu hotel.</div>
  <div style="position:absolute;right:57px;top:39px;display:flex;align-items:center;gap:12px;">
    ${ic("RotateCw", 15, G2)}<span style="width:32px;height:32px;border:1px solid ${BORDE};border-radius:5px;display:flex;align-items:center;justify-content:center;">${ic("BookOpen", 15, G2)}</span>
    <span data-t="btnCrearConsulta">${btn("Crear Consulta", "CirclePlus", { rojo: true, h: 39, fs: 13.5, pad: "0 16px" })}</span>
  </div>
  <div style="position:absolute;left:35px;right:34px;top:95px;height:40px;background:${FONDO};border-radius:6px;display:flex;align-items:center;gap:4px;padding:0 4px;box-sizing:border-box;font-size:13px;">
    ${TABS_Q.map(([t, n], i) => `<span style="display:flex;align-items:center;gap:8px;padding:7px 11px;border-radius:5px;${i === tab ? "background:#fff;color:" + INK + ";box-shadow:0 1px 2px rgba(0,0,0,.06);" : "color:" + G2 + ";"}">${t}<span style="font-size:10px;${i === tab ? `background:${ROJO_OSC};color:#fff;border-radius:4px;padding:1px 5px;` : `color:${GRIS};`}">${n}</span></span>`).join("")}
  </div>
  <div style="position:absolute;left:35px;right:34px;top:136px;">
    <div style="height:47px;display:flex;align-items:center;padding-left:15px;border-bottom:1px solid ${LINEA};font-size:13.5px;font-weight:500;white-space:nowrap;">
      <span style="width:40px;flex:none;display:flex;">${chk()}</span>
      ${COLS_Q.map(([t, w, k]) => `<span style="flex:none;width:${w}px;display:flex;align-items:center;gap:6px;">${ic("GripVertical", 13, G4)}${t}${k === "up" ? ic("ArrowUp", 12, G2) : k === "sort" ? ic("ArrowUpDown", 12, G2) : ""}${k === "up" || k === 1 ? ic("Filter", 13, G2) : ""}${k === "sort" && t !== "Fecha de Arribos (Check-in)" ? `<span style="margin-left:auto;margin-right:24px;">${ic("Filter", 13, G2)}</span>` : k === "sort" ? ic("Filter", 13, G2) : ""}</span>`).join("")}
      <span style="margin-left:auto;margin-right:24px;">${ic("Columns2", 15, G2)}</span>
    </div>
    ${CONSULTAS.slice(0, 9).map((r) => `<div style="height:55px;display:flex;align-items:center;padding-left:15px;border-bottom:1px solid ${LINEA};font-size:13.5px;">
      <span style="width:40px;flex:none;display:flex;">${chk()}</span>
      <span style="flex:none;width:${COLS_Q[0][1]}px;display:flex;align-items:center;gap:6px;">${r[0]}${r[1] === "m" ? ic("Mail", 13, ROJO_OSC) : ic("Clock", 13, ROJO_OSC)}</span>
      ${r.slice(2).map((c, i) => `<span style="flex:none;width:${COLS_Q[i + 1][1]}px;${c === "No definido" || c === "Fecha no definida" ? `color:${GRIS};` : ""}${i >= 3 && c !== "Fecha no definida" ? "font-weight:500;" : ""}">${c}</span>`).join("")}
      <span style="margin-left:auto;margin-right:26px;display:flex;">${ic("Ellipsis", 16, INK)}</span>
    </div>`).join("")}
  </div>
  ${pag(["40", "1-19 de 19 consultas", "1/1"])}`;

const toggleRot = (t, on = false) => `<div style="display:flex;align-items:center;gap:12px;margin:14px 0 0;font-size:13.5px;">${toggle(on, 42, 22)}${t}</div>`;
const nuevaConsulta = (v = {}) => `
  ${velo}
  <div style="position:absolute;left:788px;top:65px;right:0;bottom:0;background:#fff;display:flex;flex-direction:column;box-shadow:-14px 0 40px rgba(0,0,23,.16);">
    ${cabNuevo("Nueva Consulta")}
    <div style="flex:1;min-height:0;overflow:hidden;padding:26px 50px 0 24px;">
      ${campo(v.cliente || "Buscar Cliente", { ph: !v.cliente, lupa: true })}
      <div style="height:16px"></div>${rot("Establecimiento", true)}${campo(v.est || "", { ph: false, sel: true })}
      <div style="height:16px"></div>${rot("Punto de venta", true)}${campo(v.est || "", { ph: false, sel: true })}
      <div style="height:16px"></div>${rot("Nombre", true)}<div data-t="inNombreQ">${campo(v.nombre || "Escribir Nombre", { ph: !v.nombre })}</div>
      <div style="height:16px"></div>${rot("Apellido", true)}${campo(v.apellido || "Escribir Apellido", { ph: !v.apellido })}
      <div style="height:16px"></div>${rot("Email", true)}${campo(v.email || "----@mail.com", { ph: !v.email })}
      <div style="height:16px"></div>${rot("Teléfono", true)}${campo(v.tel || "549 351 567-8903", { ph: !v.tel })}
      <div style="height:16px"></div>${rot("Fecha de Check-In y Check-Out", true)}
      <div style="display:flex;gap:8px;"><span style="flex:1;">${campo(v.fechas || "Seleccionar Fecha", { ph: !v.fechas, cal: true })}</span><span style="display:flex;align-items:center;height:38px;padding:0 16px;border-radius:100px;background:${FONDO};font-size:12px;font-weight:500;color:${v.noches ? INK : G2};">${v.noches || "0 noches"}</span></div>
      ${toggleRot("Late Check Out")}${toggleRot("Reserva de grupo")}
    </div>
    <div style="flex:none;height:62px;display:flex;align-items:center;justify-content:flex-end;padding:0 50px;border-top:1px solid ${LINEA};">
      <span data-t="btnCrearCerrar">${btn("Crear y cerrar", null, { rojo: true, h: 36, fs: 13.5, pad: "0 18px" })}</span>
    </div>
  </div>`;
const LLENA = { cliente: "", est: "Hotel Internacional", nombre: "Camila", apellido: "Ferreyra", email: "camila.ferreyra@example.com", tel: "+54 9 11 5555-0142", fechas: "15/10/2026 → 18/10/2026", noches: "3 noches" };

// «Registro de consulta» (cajón PX de toda la altura, desde el menú Registro de Consultas).
const filaR = (k, v, { bold = false, h = 58 } = {}) => `<div style="display:flex;align-items:center;min-height:${h}px;border-bottom:1px solid ${LINEA};padding:0 10px;"><span style="flex:none;width:287px;font-size:13.5px;${bold ? "font-weight:600;" : ""}color:${INK};">${k}</span><span style="flex:1;">${v}</span></div>`;
const gris = (t, { ph = true, icono, sel = false } = {}) => `<span style="display:flex;align-items:center;height:36px;padding:0 14px;border-radius:6px;background:#F1F1F3;font-size:14px;color:${ph ? GRIS : INK};">${t}<span style="margin-left:auto;">${icono ? ic(icono, 16, GRIS) : sel ? `<span style="display:inline-block;border:6px solid transparent;border-top:7px solid ${GRIS};margin-top:6px;"></span>` : ""}</span></span>`;
const registro = (v = {}) => `
  ${veloTodo}
  <div style="position:absolute;left:616px;top:0;right:0;bottom:0;background:#F4F5F7;display:flex;flex-direction:column;box-shadow:-14px 0 40px rgba(0,0,23,.16);">
    ${cabPX("Registro de consulta")}
    <div style="flex:1;min-height:0;overflow:hidden;padding:18px 30px 0 22px;">
      <div style="background:#fff;border-radius:4px;display:flex;align-items:center;padding:10px 10px 10px 12px;margin-bottom:10px;">
        <span style="flex:none;width:200px;display:flex;align-items:center;gap:8px;font-size:13.5px;">${ic("Search", 15, INK)}Buscar Clientes</span>
        <span style="flex:1;display:flex;align-items:center;gap:10px;height:42px;padding:0 12px;background:#fff;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,23,.14);font-size:18px;color:${v.nombre ? INK : G4};">${ic("Search", 17, INK)}${v.buscar || "Empieza a escribir para buscar"}</span>
      </div>
      <div style="background:#fff;border-radius:4px;">
        ${filaR("Email", gris(v.email || "Ej: usuario@dominio.com", { ph: !v.email }), { bold: true })}
        ${filaR("Fecha Ingreso", gris(v.in || "Selecciona una fecha", { ph: !v.in, icono: "CalendarDays" }))}
        ${filaR("Fecha Egreso", gris(v.out || "Selecciona una fecha", { ph: !v.out, icono: "CalendarDays" }))}
        ${filaR("Moneda", gris("ARS", { ph: false, sel: true }), { h: 66 })}
        ${filaR("Idioma", gris(v.idioma || "Elige un idioma", { ph: false, sel: true }), { h: 66 })}
        ${filaR("Noches", `<span style="font-size:14px;">${v.noches || "0"}</span>`, { h: 40 })}
        ${filaR("Distribucion", gris("Doble", { ph: false, icono: "Users" }))}
        ${filaR("Late Checkout", toggle(false, 48, 26), { h: 54 })}
        ${filaR(`Reserva de grupo <span style="display:inline-flex;vertical-align:middle;">${ic("CircleHelp", 12, "#2A6FDB")}</span>`, toggle(false, 48, 26), { h: 54 })}
        ${filaR("Nombre", gris(v.nombre || "Ej: Juan", { ph: !v.nombre }))}
        ${filaR("Apellido", gris(v.apellido || "Ej: Pérez", { ph: !v.apellido }))}
        ${filaR("Teléfono", gris(v.tel || "Ej: +54912345678", { ph: !v.tel }))}
        ${filaR("País", gris("Argentina", { ph: false, sel: true }))}
      </div>
    </div>
  </div>`;
const REG = { buscar: "Tomás Bidegain", email: "tomas.bidegain@example.com", in: "04/10/2026", out: "08/10/2026", idioma: "Español", noches: "4", nombre: "Tomás", apellido: "Bidegain", tel: "+54 9 261 555-0187" };

export const consultas = (e = "lista") => {
  if (e === "lista") return pagina(consultasLista());
  if (e === "nueva") return ambos(consultasLista(), nuevaConsulta());
  if (e === "nuevaLlena") return ambos(consultasLista(), nuevaConsulta(LLENA));
  if (e === "registro") return ambos(consultasLista(), registro());
  if (e === "registroLleno") return ambos(consultasLista(), registro(REG));
  if (e === "nuevas") return pagina(consultasLista(1));
  throw new Error(`consultas: estado ${e}`);
};

// ══════════════════════════════════════════════════════════════════════════════════════════
// BASES DE CONOCIMIENTOS
// ══════════════════════════════════════════════════════════════════════════════════════════
const BASES = [
  ["Estacionamiento", [
    ["¿Tienen estacionamiento o cochera?", "Sí, contamos con cochera cubierta dentro del hotel, con acceso las 24 horas. Se reserva al hacer la reserva."],
    ["¿La cochera tiene costo?", "La cochera no tiene cargo adicional para huéspedes. Es por orden de llegada, sujeta a disponibilidad."],
  ]],
  ["Desayuno", [
    ["¿En qué horario es el desayuno y qué incluye?", "De 7 a 10.30 servimos desayuno buffet con opciones dulces, saladas, frutas y jugos naturales en el restaurante."],
    ["¿Tienen opciones sin TACC?", "Sí, ofrecemos opciones sin TACC: panificados, tostadas y galletas. Avisanos al hacer el check-in."],
  ]],
  ["Horarios", [
    ["¿A qué hora es el check-in y el check-out?", "Check-in: a partir de las 14. Check-out: hasta las 10. Si necesitás un late check-out, consultanos disponibilidad."],
  ]],
  ["Traslados", [
    ["¿Tienen traslado desde el aeropuerto?", "Sí, coordinamos traslados desde y hacia el aeropuerto con reserva previa. Pedilo al confirmar tu estadía."],
  ]],
  ["Restaurante", [
    ["¿El hotel tiene restaurante?", "Sí, el restaurante del hotel abre para almuerzo y cena, con cocina regional y carta de vinos locales."],
    ["¿Se puede contratar media pensión?", "Sí, podés sumar media pensión al reservar o durante la estadía, desde la recepción."],
    ["¿Dónde veo la carta del restaurante?", "La carta está disponible en el QR de cada habitación y en la recepción del hotel."],
    ["¿Hay servicio a la habitación?", "Sí, el room service funciona de 12 a 23. Los pedidos se hacen desde el teléfono de la habitación."],
  ]],
];
const conocimientoLista = () => `
  <div style="position:absolute;left:20px;top:17px;">${circ(`${ic("RefreshCcw", 16, INK)}<span style="position:absolute;top:-8px;right:-10px;font-size:9px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 5px;">PX</span>`)}</div>
  <div style="position:absolute;left:64px;top:21px;font-size:19px;font-weight:500;">Bases de Conocimientos</div>
  <div style="position:absolute;right:23px;top:19px;display:flex;align-items:center;gap:10px;">
    <span style="display:flex;align-items:center;gap:10px;width:240px;height:34px;padding:0 12px;box-sizing:border-box;border-radius:100px;background:${FONDO};font-size:13.5px;color:${G4};">${ic("Search", 16, G2)}Buscar en Bases de Conocim</span>
    ${btn("NUEVA BASE DE CONOCIMIENTOS", "Plus", { rojo: true, h: 34, fs: 12.5, r: 100, pad: "0 14px" })}
    <span data-t="btnNodo">${btn("NUEVO NODO DE INFORMACIÓN", "Plus", { rojo: true, h: 34, fs: 12.5, r: 100, pad: "0 14px" })}</span>
    ${ic("BookOpenText", 19, INK)}
  </div>
  <div style="position:absolute;left:20px;right:52px;top:76px;font-size:12.5px;">
    <div style="height:43px;display:flex;align-items:center;border-bottom:1px solid ${LINEA};font-weight:600;font-size:12px;">
      <span style="width:300px;"></span><span style="width:461px;">Pregunta</span><span style="width:452px;">Respuesta</span><span style="border-left:1px solid ${LINEA};height:43px;display:flex;align-items:center;padding-left:9px;">Acciones</span>
    </div>
    ${BASES.map(([b, nodos]) => [
      `<div style="height:38px;display:flex;align-items:center;border-bottom:1px solid ${LINEA};"><span style="width:300px;display:flex;align-items:center;gap:10px;padding-left:12px;">${ic("ChevronDown", 14, G2)}<span style="margin-left:16px;">${ic("LibraryBig", 14, "#2A9BD8")}</span><b style="font-weight:600;">${b}</b><span style="color:${G2};">(${nodos.length})</span></span><span style="width:461px;color:${G4};">N/A</span><span style="width:452px;color:${G4};">N/A</span>${acc}</div>`,
      ...nodos.map(([p, r], i) => `<div style="height:38px;display:flex;align-items:center;border-bottom:1px solid ${LINEA};"><span style="width:300px;display:flex;align-items:center;gap:10px;padding-left:93px;">${ic("MessageCircle", 14, G4)}${i + 1}</span><span style="width:461px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:16px;box-sizing:border-box;">${p}</span><span style="width:452px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:12px;box-sizing:border-box;">${r}</span>${acc}</div>`),
    ].join("")).join("")}
  </div>
  <div style="position:absolute;right:16px;top:138px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:11px;color:${G2};">${ic("Grid3x3", 13, "#2A6FDB")}<span style="writing-mode:vertical-rl;">Columnas</span><span style="height:90px"></span>${ic("ListFilter", 13, G2)}<span style="writing-mode:vertical-rl;">Filtros</span></div>`;
const acc = `<span style="display:flex;align-items:center;gap:8px;padding-left:16px;font-weight:700;font-size:12.5px;color:${ROJO_OSC};">ACCIONES ${ic("ChevronDown", 13, ROJO_OSC)}</span>`;
const azul = (html) => `<div style="background:#E3F4F8;border-radius:8px;padding:18px 26px 20px 20px;margin-bottom:22px;display:flex;gap:10px;font-size:14.5px;line-height:1.5;color:#123B4A;">${ic("Info", 15, "#2A7FC0")}<div style="flex:1;">${html}</div></div>`;
const nodo = (v = {}) => `
  ${veloTodo}
  <div style="position:absolute;left:616px;top:0;right:0;bottom:0;background:#fff;display:flex;flex-direction:column;box-shadow:-14px 0 40px rgba(0,0,23,.16);">
    ${cabPX("Crear Nodo de Información")}
    <div style="flex:1;min-height:0;overflow:hidden;padding:${v.abajo ? 0 : 30}px 60px 0 50px;position:relative;">
      <div style="${v.abajo ? "margin-top:-345px;" : ""}">
      ${azul(`<b style="font-weight:600;">Instrucciones personalizadas del Agente</b> <span style="font-size:10px;font-weight:700;color:${ROJO};background:#FDE7E8;border-radius:3px;padding:1px 5px;vertical-align:middle;">NUEVO</span>
        <div style="margin-top:12px;"><b style="font-weight:600;">Instrucciones personalizadas por agente</b>: definilas desde Usuarios → Editar Agente. <b style="font-weight:600;">Qué permiten</b>: ajustar el estilo, limitar respuestas o establecer reglas que el agente intentará respetar en todas sus conversaciones. <b style="font-weight:600;">Instrucciones globales de sistema</b>: sirven como guía general independiente de la Base de Conocimientos (sección Estilo del Agente).</div>
        <div style="margin-top:12px;">${btn("Ir a Usuarios", "ArrowRight", { rojo: true, h: 34, fs: 13.5 }).replace(/(<svg[\s\S]*?<\/svg>)(Ir a Usuarios)/, "$2&nbsp;$1")}</div>`)}
      ${azul(`<b style="font-weight:600;">Sobre los Nodos de Información</b>
        <div style="margin-top:12px;">Los Nodos de Información son combinaciones de preguntas y respuestas que se interrelacionan y completan así la Base de Conocimientos de tu Establecimiento. Redacta una pregunta lo mas concisa y específica posible y una respuesta completa y abarcadora. Nuestro sistema se encargará de identificar las preguntas similares y temas aledaños al Nodo de Información de manera inteligente, y dará formato y contexto a la respuesta para adaptarla a las necesidades del usuario.</div>
        <div style="margin-top:18px;">Recomendamos que las respuestas sean detalladas y que expresen afirmaciones informativas. Es aconsejable que respondan la pregunta explícitamente.</div>
        <div style="margin-top:18px;">Por ejemplo, si la pregunta es: "¿El hotel tiene salones de fiesta?", la respuesta podría ser: "<b>Sí, el hotel cuenta con 3 salones de fiesta con capacidad para 100 personas cada uno.</b>"</div>
        <div style="margin-top:18px;">Es decir, es aconsejable evitar nodos de este tipo: Pregunta: "¿El hotel tiene salones de fiesta?" Respuesta: "Sí, tres", ya que esto tiene menos probabilidades de generar una respuesta satisfactoria de parte de los agentes.</div>`)}
      <div style="font-size:14px;font-weight:600;color:${G2};margin:34px 0 10px;">Base de Conocimientos</div>
      <div data-t="selBase" style="display:flex;align-items:center;height:46px;padding:0 16px;border:1.5px solid ${v.base ? "#3C8DE0" : "#3C8DE0"};border-radius:4px;font-size:14px;">${v.base || "Estacionamiento"}<span style="margin-left:auto;">${ic("ChevronDown", 17, INK)}</span></div>
      <div style="font-size:14px;font-weight:600;color:${G2};margin:30px 0 10px;">Pregunta</div>
      <div data-t="inPregunta" style="min-height:76px;padding:14px 16px;box-sizing:border-box;border:1px solid #C4C4CC;border-radius:4px;font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.35;color:${v.p ? INK : GRIS};">${v.p || "Ej: ¿El hotel ofrece actividades para niños?"}</div>
      <div style="font-size:14px;font-weight:600;color:${G2};margin:30px 0 10px;">Respuesta</div>
      <div style="min-height:76px;padding:14px 16px;box-sizing:border-box;border:1px solid #C4C4CC;border-radius:4px;font-family:ui-monospace,Consolas,monospace;font-size:13px;line-height:1.35;color:${v.r ? INK : GRIS};">${v.r || "Ej: Sí, el hotel ofrece varias actividades para niños: contamos con un club infantil y actividades especiales para niños durante los fines de semana y vacaciones."}</div>
      </div>
    </div>
    <div style="flex:none;height:70px;display:flex;align-items:center;justify-content:flex-end;padding:0 40px;">
      <span data-t="btnGuardarNodo">${btn("GUARDAR CAMBIOS", "ArrowRight", { rojo: true, h: 34, fs: 13.5, r: 100, pad: "0 16px" }).replace(/(<svg[\s\S]*?<\/svg>)(GUARDAR CAMBIOS)/, "$2 $1")}</span>
    </div>
  </div>`;
const NODO = { abajo: true, base: "Horarios", p: "¿Puedo dejar el equipaje antes del check-in?", r: "Sí, podés dejar tu equipaje en la recepción desde temprano, sin cargo, y retirarlo cuando tu habitación esté lista." };

export const conocimiento = (e = "lista") => {
  if (e === "lista") return pagina(conocimientoLista());
  if (e === "nodo") return ambos(conocimientoLista(), nodo());
  if (e === "nodoAbajo") return ambos(conocimientoLista(), nodo({ abajo: true }));
  if (e === "nodoLleno") return ambos(conocimientoLista(), nodo(NODO));
  if (e === "conNodo") {
    const B = BASES.map(([b, n]) => [b, b === "Horarios" ? [...n, [NODO.p, NODO.r]] : n]);
    const orig = BASES.slice(); BASES.splice(0, BASES.length, ...B);
    const js = pagina(conocimientoLista());
    BASES.splice(0, BASES.length, ...orig);
    return js;
  }
  throw new Error(`conocimiento: estado ${e}`);
};

// ══════════════════════════════════════════════════════════════════════════════════════════
// WIDGET WEB
// ══════════════════════════════════════════════════════════════════════════════════════════
const widgetLista = () => `
  <div style="position:absolute;left:51px;top:40px;font-size:19px;font-weight:500;">Widget web</div>
  <div style="position:absolute;left:51px;top:67px;font-size:13.5px;color:${G2};">Configura el widget de chat de tu sitio web. Las consultas llegan a Conversaciones.</div>
  <div style="position:absolute;left:51px;top:95px;display:flex;align-items:center;gap:8px;width:310px;height:31px;padding:0 10px;box-sizing:border-box;border:1px solid ${BORDE};border-radius:5px;font-size:12px;color:${G2};">${ic("Search", 13, G2)}Buscar un widget</div>
  <div style="position:absolute;right:50px;top:42px;" data-t="btnNuevoWidget">${btn("+ Nuevo widget", null, { rojo: true, h: 34, fs: 13.5, pad: "0 13px" })}</div>
  <div style="position:absolute;left:35px;right:34px;top:150px;border:1px solid ${LINEA};border-radius:6px;font-size:13.5px;">
    <div style="height:47px;display:flex;align-items:center;padding:0 16px;border-bottom:1px solid ${LINEA};background:#FCFCFD;">
      ${[["Estado", 93], ["Nombre", 244], ["Punto de venta", 211], ["Equipo", 126], ["Posición", 209], ["Dominios", 0]].map(([t, w]) => `<span style="${w ? `width:${w}px;` : "flex:1;"}">${t}</span>`).join("")}<span>Acciones</span>
    </div>
    <div style="height:54px;display:flex;align-items:center;padding:0 16px;">
      <span style="width:93px;">${toggle(true, 43, 24)}</span>
      <span style="width:244px;display:flex;align-items:center;gap:9px;"><span style="width:9px;height:9px;border-radius:50%;background:#585343;"></span>Hotel Internacional</span>
      <span style="width:211px;">Hotel Internacional</span><span style="width:126px;">Reservas</span>
      <span style="width:209px;color:${G2};">Abajo a la derecha</span>
      <span style="flex:1;color:${G2};">https://www.hoteldemo.com.ar</span>
      <span style="display:flex;gap:18px;margin-right:16px;">${ic("Pencil", 16, INK)}${ic("Trash2", 16, ROJO)}</span>
    </div>
  </div>`;

const AVATARES = ["recepcion", "reservas", "marketing", "revenue", "operaciones", "customer-experience"];
const avatar = (i, sel, d = 46) => {
  const img = i === 0
    ? `<span style="width:${d - 4}px;height:${d - 4}px;border-radius:50%;background:#585343;color:#fff;font-size:${d * 0.3}px;font-weight:600;display:flex;align-items:center;justify-content:center;letter-spacing:.02em;">HI</span>`
    : `<img src="assets/agentes/${AVATARES[i - 1]}.png" style="width:${d - 4}px;height:${d - 4}px;border-radius:50%;object-fit:cover;object-position:50% 18%;background:#F4F4F5;">`;
  return `<span style="position:relative;width:${d}px;height:${d}px;border-radius:50%;display:flex;align-items:center;justify-content:center;${sel ? `box-shadow:0 0 0 2px ${INK};` : ""}">${img}${sel ? `<span style="position:absolute;right:-3px;bottom:-3px;width:16px;height:16px;border-radius:50%;background:${INK};display:flex;align-items:center;justify-content:center;border:2px solid #fff;">${ic("Check", 10, "#fff", 3)}</span>` : ""}</span>`;
};
const chat = (v, movil = false) => {
  const col = v.color || "#585343";
  const b = (t, yo) => `<div style="align-self:${yo ? "flex-end" : "flex-start"};max-width:${movil ? 160 : 170}px;padding:7px 10px;border-radius:9px;font-size:12px;line-height:1.35;${yo ? `background:${col};color:#fff;` : "background:#fff;color:" + INK + ";box-shadow:0 1px 3px rgba(0,0,23,.12);"}">${t}</div>`;
  return `
    <div style="background:${col};color:#fff;display:flex;align-items:center;gap:10px;padding:10px 12px;${movil ? "" : "border-radius:10px 10px 0 0;"}">
      ${avatar(v.av ?? 0, false, 32)}
      <div><div style="font-size:${movil ? 12.5 : 14}px;font-weight:600;white-space:nowrap;">${v.nombre || "Sin nombre"}</div><div style="font-size:10.5px;display:flex;align-items:center;gap:4px;opacity:.9;"><span style="width:6px;height:6px;border-radius:50%;background:#fff;"></span>En línea</div></div>
    </div>
    <div style="flex:1;background:#F6F6F7;display:flex;flex-direction:column;gap:9px;padding:10px 10px;overflow:hidden;">
      ${b(`<b style="font-weight:600;">Bienvenido</b><br>¡Hola, bienvenido! ¿En qué puedo ayudarte?`, false)}
      ${b("Busco disponibilidad para el 22 de octubre, una noche.", true)}
      ${b("¿Cuántos huéspedes serían?", false)}
      ${b("¿Tienen traslado desde el aeropuerto?", true)}
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 11px;background:#fff;border-top:1px solid ${LINEA};font-size:11.5px;color:${GRIS};${movil ? "" : "border-radius:0 0 10px 10px;"}">Escribe un mensaje…${ic("Send", 14, G2)}</div>`;
};
const previa = (v) => v.movil ? `
  <div style="position:absolute;left:84px;top:44px;width:240px;height:462px;border:5px solid #111;border-radius:30px;background:#fff;overflow:hidden;box-sizing:border-box;">
    <div style="position:absolute;left:84px;top:10px;width:62px;height:16px;border-radius:10px;background:#111;"></div>
    <div style="position:absolute;left:10px;right:10px;top:34px;height:8px;display:flex;justify-content:space-between;"><span style="width:44px;background:#E4E4E7;border-radius:4px;"></span><span style="width:14px;background:#D4D4D8;border-radius:2px;"></span></div>
    <div style="position:absolute;left:10px;right:10px;top:48px;height:302px;display:flex;flex-direction:column;border-radius:10px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,23,.16);">${chat(v, true)}</div>
    <div style="position:absolute;right:8px;bottom:44px;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:50%;">${avatar(v.av ?? 0, false, 42)}</div>
  </div>` : `
  <div style="position:absolute;left:0;top:44px;width:408px;height:452px;border:1px solid ${BORDE};border-radius:8px;background:#FAFAFB;overflow:hidden;">
    <div style="height:34px;display:flex;align-items:center;gap:6px;padding:0 12px;background:#F1F1F3;"><span style="width:7px;height:7px;border-radius:50%;background:#D4D4D8;"></span><span style="width:7px;height:7px;border-radius:50%;background:#D4D4D8;"></span><span style="width:7px;height:7px;border-radius:50%;background:#D4D4D8;"></span><span style="flex:1;margin-left:14px;height:22px;border-radius:5px;background:#fff;font-size:11px;color:${G2};display:flex;align-items:center;justify-content:center;">tuhotel.com</span></div>
    <div style="padding:14px 15px;">
      <div style="display:flex;justify-content:space-between;"><span style="width:62px;height:9px;border-radius:5px;background:#52525B;"></span><span style="display:flex;gap:10px;"><span style="width:30px;height:6px;border-radius:4px;background:#E4E4E7;"></span><span style="width:30px;height:6px;border-radius:4px;background:#E4E4E7;"></span><span style="width:30px;height:6px;border-radius:4px;background:#E4E4E7;"></span><span style="width:46px;height:6px;border-radius:4px;background:#52525B;"></span></span></div>
      <div style="margin-top:18px;height:115px;border-radius:6px;background:#F1F1F3;"></div>
      <div style="margin-top:22px;width:150px;height:7px;border-radius:4px;background:#E4E4E7;"></div><div style="margin-top:8px;width:120px;height:7px;border-radius:4px;background:#E4E4E7;"></div>
      <div style="margin-top:26px;display:flex;gap:10px;"><span style="width:118px;height:64px;border-radius:6px;background:#F1F1F3;"></span><span style="width:118px;height:64px;border-radius:6px;background:#F1F1F3;"></span></div>
    </div>
    <div style="position:absolute;right:10px;top:98px;width:224px;height:290px;display:flex;flex-direction:column;box-shadow:0 6px 20px rgba(0,0,23,.18);border-radius:10px;">${chat(v)}</div>
    <div style="position:absolute;right:12px;bottom:10px;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:50%;">${avatar(v.av ?? 0, false, 46)}</div>
  </div>`;
const COLORES = ["#585343", "#1F3A5F", "#0F6E5A", "#8A2432", "#B8860B"];
const nuevoWidget = (v = {}) => `
  ${velo}
  <div style="position:absolute;left:175px;top:65px;right:0;bottom:0;background:#fff;display:flex;flex-direction:column;box-shadow:-14px 0 40px rgba(0,0,23,.16);">
    ${cabNuevo("Nuevo widget")}
    <div style="flex:1;min-height:0;display:flex;">
      <div style="flex:none;width:814px;display:flex;flex-direction:column;">
        <div style="flex:none;display:flex;margin:22px 0 0 24px;width:790px;">
          <div style="flex:1;display:flex;gap:12px;padding-bottom:12px;border-bottom:2px solid ${ROJO_OSC};"><span style="width:22px;height:22px;border-radius:50%;background:${ROJO_OSC};color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;">1</span><div><div style="font-size:14px;font-weight:500;">Apariencia</div><div style="font-size:12px;color:${GRIS};margin-top:3px;">Nombre, imagen, color y bienvenida</div></div></div>
          <div style="flex:1;display:flex;gap:12px;padding:0 0 12px 12px;border-bottom:1px solid ${LINEA};margin-left:12px;"><span style="width:22px;height:22px;border-radius:50%;background:${FONDO};color:${G2};font-size:12px;display:flex;align-items:center;justify-content:center;">2</span><div><div style="font-size:14px;font-weight:500;color:${G2};">Dónde se muestra</div><div style="font-size:12px;color:${GRIS};margin-top:3px;">Sitio, dominios y equipo</div></div></div>
        </div>
        <div style="flex:1;min-height:0;overflow:hidden;padding:0 160px 0 28px;">
          <div style="${v.abajo ? "margin-top:-300px;" : "margin-top:26px;"}">
            <div style="font-size:14px;font-weight:500;">Cómo se presenta</div>
            <div style="font-size:13.5px;color:${G2};margin-top:6px;">El nombre y la imagen que el visitante ve en la cabecera del chat.</div>
            <div style="display:flex;justify-content:space-between;margin:18px 0 8px;font-size:13.5px;font-weight:500;"><span>Nombre del widget</span><span style="font-size:12px;font-weight:400;color:${G2};">${(v.nombre || "").length}/30</span></div>
            <div data-t="inNombreW">${campo(v.nombre || "Ej: Recepción del Hotel Sol", { ph: !v.nombre, h: 39, fs: 13.5, foco: !!v.nombre && !v.abajo })}</div>
            <div style="font-size:11.5px;color:${G2};margin-top:8px;">Se muestra cuando el equipo no tiene un usuario de tipo bot.</div>
            <div style="font-size:13.5px;font-weight:500;margin:18px 0 10px;">Avatar</div>
            <div style="display:flex;gap:10px;">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<span ${i === 2 ? 'data-t="av2"' : ""}>${avatar(i, i === (v.av ?? 0))}</span>`).join("")}</div>
            <div style="border-top:1px solid ${LINEA};margin:24px 0 24px;"></div>
            <div style="font-size:14px;font-weight:500;">Color y ubicación</div>
            <div style="font-size:13.5px;color:${G2};margin-top:6px;">Cómo se ve el botón del chat y en qué esquina del sitio aparece.</div>
            <div style="font-size:13.5px;font-weight:500;margin:18px 0 8px;">Color principal</div>
            <div style="display:flex;align-items:center;gap:12px;"><span style="width:38px;height:38px;border-radius:4px;background:${v.color || "#585343"};"></span><span style="font-size:13px;">${(v.color || "#585343").toUpperCase()}</span></div>
            <div style="font-size:13.5px;font-weight:500;margin:18px 0 10px;">Ubicación en la pantalla</div>
            <div style="display:flex;gap:22px;">
              ${[["Abajo a la izquierda", 0], ["Abajo a la derecha", 1]].map(([t, d]) => `<div style="width:180px;padding:9px 10px 10px;border-radius:6px;${d ? `border:1px solid ${INK};` : `border:1px solid ${LINEA};`}"><div style="height:52px;border-radius:4px;background:#F1F1F3;position:relative;"><span style="position:absolute;bottom:8px;${d ? "right" : "left"}:8px;width:11px;height:11px;border-radius:50%;background:${d ? INK : "#71717A"};"></span></div><div style="font-size:13px;margin-top:10px;">${t}</div></div>`).join("")}
            </div>
            <div style="display:flex;align-items:center;gap:4px;font-size:13px;margin-top:16px;">${ic("SlidersHorizontal", 13, INK)}Ajustar distancias ${ic("ChevronDown", 12, INK)}</div>
            <div style="border-top:1px solid ${LINEA};margin:26px 0 24px;"></div>
            <div style="font-size:14px;font-weight:500;">Bienvenida</div>
            <div style="font-size:13.5px;color:${G2};margin-top:6px;">El saludo que aparece junto al botón antes de abrir el chat.</div>
            <div style="display:grid;grid-template-columns:254px 1fr;gap:16px;margin-top:16px;">
              <div><div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:500;margin-bottom:8px;"><span>Título de bienvenida</span><span style="font-size:12px;font-weight:400;color:${G2};">10/15</span></div>${campo("Bienvenido", { ph: false, h: 39, fs: 13.5 })}</div>
              <div><div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:500;margin-bottom:8px;"><span>Mensaje de bienvenida</span><span style="font-size:12px;font-weight:400;color:${G2};">42/50</span></div>${campo("¡Hola, bienvenido! ¿En qué puedo ayudarte?", { ph: false, h: 39, fs: 13.5 })}</div>
            </div>
          </div>
        </div>
        <div style="flex:none;height:66px;display:flex;align-items:center;justify-content:space-between;padding:0 0 0 40px;width:790px;">
          <span style="font-size:13.5px;">Cancelar</span>
          <span data-t="btnSiguiente">${btn("Siguiente →", null, { rojo: true, h: 38, fs: 13.5, pad: "0 16px" })}</span>
        </div>
      </div>
      <div style="flex:1;position:relative;padding:0 30px 0 38px;">
        <div style="position:relative;margin-top:22px;width:408px;height:560px;">
          <div style="display:flex;justify-content:space-between;align-items:center;height:32px;"><span style="font-size:13.5px;font-weight:500;">Vista previa</span>
            <span style="display:flex;background:${FONDO};border-radius:6px;padding:3px;font-size:12px;">
              <span style="display:flex;align-items:center;gap:6px;padding:4px 10px;border-radius:5px;${v.movil ? `color:${G2};` : "background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08);"}">${ic("Monitor", 12, INK)}Web</span>
              <span data-t="tabMovil" style="display:flex;align-items:center;gap:6px;padding:4px 10px;border-radius:5px;${v.movil ? "background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08);" : `color:${G2};`}">${ic("Smartphone", 12, INK)}Móvil</span>
            </span>
          </div>
          ${previa(v)}
        </div>
      </div>
    </div>
  </div>`;
const WLLENO = { nombre: "Asistente de Reservas", av: 2, color: "#1F3A5F" };

export const widget = (e = "lista") => {
  if (e === "lista") return pagina(widgetLista());
  if (e === "nuevo") return ambos(widgetLista(), nuevoWidget());
  if (e === "nuevoNombre") return ambos(widgetLista(), nuevoWidget({ nombre: "Asistente de Reservas" }));
  if (e === "nuevoLleno") return ambos(widgetLista(), nuevoWidget(WLLENO));
  if (e === "nuevoAbajo") return ambos(widgetLista(), nuevoWidget({ ...WLLENO, abajo: true }));
  if (e === "movil") return ambos(widgetLista(), nuevoWidget({ ...WLLENO, movil: true }));
  throw new Error(`widget: estado ${e}`);
};

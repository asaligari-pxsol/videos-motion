// ⚠️ MODALES RECREADOS del plano de ocupación, transcritos de capturas del PMS real que pasó
// Por Jam (23/09/2026): Configuración (pestañas General y Días festivos) y Editar
// habitación (el «pincelito» de cada fila). En el `.dc` la ruedita y el pincel no abren nada.
// Se superponen al plano real capturado. Textos, controles y orden: los de la captura.
// Lo único agregado es el contenido de ejemplo: el evento «Congreso Nacional de Turismo» y la
// observación de la 104.

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#6B6B75", LINEA = "#ECECF1", ROJO = "#D20A11", FONDO = "#F2F2F4";

const marco = (w, cuerpo, pie) => `
<div id="modal-recreado" style="position:fixed;inset:0;z-index:9999;background:rgba(0,0,23,.46);display:flex;align-items:center;justify-content:center;font-family:var(--font-body);">
  <div style="width:${w}px;max-height:${1080 - 120}px;background:#fff;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,23,.35);display:flex;flex-direction:column;overflow:hidden;color:${INK};">
    ${cuerpo}
    ${pie}
  </div>
</div>`;

const cerrarX = `<span style="width:40px;height:40px;border:1px solid #E4E4E7;border-radius:8px;display:flex;align-items:center;justify-content:center;">${ic("X", 20, INK)}</span>`;
const botonRojo = (t) => `<span style="background:${ROJO};color:#fff;font-size:16px;font-weight:600;padding:12px 18px;border-radius:8px;">${t}</span>`;
const pill = (t, icono) => `<span style="display:inline-flex;align-items:center;gap:8px;background:#E3EDFB;color:#1F4E9B;font-size:15px;font-weight:600;padding:5px 12px;border-radius:100px;">${ic(icono, 16, "#1F4E9B")}${t}</span>`;

const pestanas = (activa) => `
  <div style="display:flex;background:${FONDO};border-radius:8px;padding:5px;margin:0 22px;">
    ${["General", "Datos", "Detalles", "Días festivos"].map((t) => `<span style="flex:1;text-align:center;font-size:17px;padding:10px 0;border-radius:6px;${t === activa ? "background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.1);color:" + INK : "color:" + GRIS};">${t}</span>`).join("")}
  </div>`;

const cabeceraConfig = (activa) => `
  <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 22px 16px;border-bottom:1px solid ${LINEA};margin:0 0 20px;">
    <span style="font-size:22px;font-weight:500;">Configuración</span>${cerrarX}
  </div>
  ${pestanas(activa)}`;

// ── General: colores de cada instancia ──────────────────────────────────────
const COLORES = [
  ["#1E62D0", "Nueva"], ["#2ECC71", "Confirmada"], ["#00D4E8", "Arribos"], ["#E60000", "In House"],
  ["#FFEA00", "Salidas"], ["#808080", "Finalizada"], ["#000000", "No Shows"], ["#FFB26B", "Sin asignar"],
  ["#F29BE6", "Fines de semana"], ["#A9D4FB", "Hoy"],
];
const aa = `<span style="display:flex;gap:4px;border:1px solid #E4E4E7;border-radius:6px;padding:3px;"><span style="background:#333;color:#fff;font-size:14px;font-weight:600;padding:2px 7px;border-radius:4px;">Aa</span><span style="color:#999;font-size:14px;padding:2px 7px;">Aa</span></span>`;

export const configGeneral = marco(950, `
  ${cabeceraConfig("General")}
  <div style="padding:20px 22px 8px;">
    ${pill("Afecta a todo el hotel", "Building2")}
    <div style="font-size:17px;color:${GRIS};margin:16px 0 18px;">Colores de cada instancia y color del texto de la pastilla.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;column-gap:30px;">
      ${COLORES.map(([c, t], i) => `<div style="display:flex;align-items:center;gap:16px;padding:9px 0;border-top:1px solid ${LINEA};">
        <span style="width:34px;height:34px;border-radius:5px;background:${c};"></span>
        <span style="flex:1;font-size:18px;">${t}</span>${i < 8 ? aa : ""}</div>`).join("")}
    </div>
  </div>`, `<div style="display:flex;justify-content:flex-end;padding:18px 22px;border-top:1px solid ${LINEA};margin-top:14px;">${botonRojo("Guardar y cerrar")}</div>`);

// ── Días festivos ───────────────────────────────────────────────────────────
const FESTIVOS = [
  ["#FFD60A", "1 ene 2026", "Año Nuevo", "Nacional"],
  ["#FFD60A", "16 feb 2026", "Carnaval", "Nacional"],
  ["#FFD60A", "17 feb 2026", "Carnaval", "Nacional"],
  ["#FFD60A", "24 mar 2026", "Día Nacional de la Memoria por la Verdad y la Justicia", "Nacional"],
];
const EVENTO = ["#FFD60A", "30 sept – 1 oct 2026", "Congreso Nacional de Turismo", "Evento"];

const filaFestivo = ([c, f, n, t], nueva = false) => `
  <div style="display:grid;grid-template-columns:60px 150px 1fr 140px 70px;align-items:center;padding:16px 20px;border-top:1px solid ${LINEA};${nueva ? "background:#FFF9DB;" : ""}">
    <span></span>
    <span style="font-size:18px;display:flex;align-items:center;gap:16px;"><span style="width:28px;height:28px;border-radius:5px;background:${c};flex:none;margin-left:-44px;"></span>${f}</span>
    <span style="font-size:18px;padding-right:20px;">${n}</span>
    <span><span style="background:${FONDO};font-size:15px;padding:5px 12px;border-radius:6px;">${t}</span></span>
    <span style="justify-self:center;">${ic("Pencil", 19, INK)}</span>
  </div>`;

const festivos = (conEvento) => marco(950, `
  ${cabeceraConfig("Días festivos")}
  <div style="padding:20px 22px 8px;">
    ${pill("Afecta a todo el hotel", "Building2")}
    <div style="display:flex;align-items:center;gap:12px;margin:18px 0;">
      ${["2026", "Todos"].map((t) => `<span style="display:flex;align-items:center;gap:14px;border:1px solid #E4E4E7;border-radius:8px;padding:10px 14px;font-size:16px;">${t}${ic("ChevronDown", 16, INK)}</span>`).join("")}
      <span style="border:1px solid #E4E4E7;border-radius:8px;padding:10px 14px;font-size:16px;">Sincronizar año</span>
      <span style="flex:1"></span>${botonRojo("Agregar festivo")}
    </div>
    <div style="border:1px solid ${LINEA};border-radius:8px;overflow:hidden;">
      <div style="display:grid;grid-template-columns:60px 150px 1fr 140px 70px;padding:16px 20px;color:${GRIS};font-size:18px;">
        <span style="width:20px;height:20px;border:1.5px solid #C4C4CC;border-radius:4px;"></span><span>Fecha</span><span>Nombre</span><span>Tipo</span><span>Acciones</span>
      </div>
      ${conEvento ? filaFestivo(EVENTO, true) : ""}
      ${FESTIVOS.slice(0, conEvento ? 3 : 4).map((r) => filaFestivo(r)).join("")}
    </div>
  </div>`, `<div style="display:flex;justify-content:flex-end;padding:18px 22px;border-top:1px solid ${LINEA};margin-top:14px;">${botonRojo("Cerrar")}</div>`);

export const configFestivos = festivos(false);
export const configFestivosEvento = festivos(true);

// ── Editar habitación (el pincel de cada fila) ─────────────────────────────
const contador = (t) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;">
  <span style="font-size:18px;">${t}</span>
  <span style="display:flex;align-items:center;gap:18px;">
    <span style="width:34px;height:34px;border:1px solid #E4E4E7;border-radius:6px;display:flex;align-items:center;justify-content:center;">${ic("Minus", 16, "#999")}</span>
    <span style="font-size:18px;">0</span>
    <span style="width:34px;height:34px;border:1px solid #E4E4E7;border-radius:6px;display:flex;align-items:center;justify-content:center;">${ic("Plus", 16, INK)}</span>
  </span></div>`;

const editarHab = (limpia, obs, cuna = false) => marco(560, `
  <div style="position:relative;padding:28px 30px 10px;">
    <span style="position:absolute;top:22px;right:24px;">${ic("X", 20, "#555")}</span>
    <div style="font-size:22px;font-weight:500;">Editar habitación <span style="color:${GRIS};font-weight:400;">104</span></div>
    <div style="font-size:17px;color:${GRIS};margin-top:6px;letter-spacing:.03em;">SUITE</div>
    <div style="font-size:18px;margin:22px 0 8px;">Estado de housekeeping</div>
    <div style="display:flex;align-items:center;gap:12px;border:1px solid #D4D4D8;border-radius:8px;padding:10px 14px;">
      ${limpia
        ? `<span style="width:28px;height:28px;border-radius:6px;background:#1E3FE0;display:flex;align-items:center;justify-content:center;">${ic("CheckCheck", 17, "#fff")}</span><span style="flex:1;font-size:18px;">Limpia e inspeccionada</span>`
        : `<span style="width:28px;height:28px;border-radius:6px;background:#E5282E;display:flex;align-items:center;justify-content:center;">${ic("Paintbrush", 16, "#fff")}</span><span style="flex:1;font-size:18px;">Sucia</span>`}
      ${ic("ChevronDown", 18, "#555")}
    </div>
    <div style="border:1px solid ${LINEA};border-radius:8px;padding:16px;margin-top:20px;">
      <div style="font-size:17px;color:#555;">Cambio de sábanas pendiente: <span style="color:${ROJO};">Sí</span></div>
      <div style="display:flex;align-items:center;gap:12px;font-size:17px;margin-top:10px;"><span style="width:20px;height:20px;border:1.5px solid #C4C4CC;border-radius:4px;"></span>Se realizó el cambio de sábanas / blancos</div>
    </div>
    <div style="border:1px solid ${LINEA};border-radius:8px;padding:12px 16px;margin-top:18px;">
      <div style="display:flex;justify-content:space-between;font-size:17px;margin-bottom:4px;"><span>Distribución de camas configurada</span><span style="color:${GRIS};">Sin configurar</span></div>
      ${contador("Camas dobles")}${contador("Camas individuales")}
      <div id="fila-cuna" style="display:flex;align-items:center;gap:12px;font-size:18px;padding:10px 8px;margin:6px -8px 0;border-radius:6px;${cuna ? "background:#EEF1FD;" : ""}">
        <span id="check-cuna" style="width:22px;height:22px;border-radius:4px;display:flex;align-items:center;justify-content:center;${cuna ? "background:#1E3FE0;" : "border:1.5px solid #C4C4CC;"}">${cuna ? ic("Check", 15, "#fff", 3) : ""}</span>
        ${ic("Baby", 18, cuna ? "#1E3FE0" : "#555")}<span>Agregar una cuna</span>
      </div>
    </div>
    <div style="font-size:18px;margin:20px 0 8px;">Observaciones</div>
    <div style="border:1px solid #D4D4D8;border-radius:8px;padding:12px 14px;min-height:64px;font-size:18px;">${obs}</div>
  </div>`, `<div style="display:flex;justify-content:flex-end;gap:14px;padding:18px 30px 24px;">
    <span style="border:1px solid #D4D4D8;border-radius:8px;padding:12px 20px;font-size:17px;">Cancelar</span>
    <span style="background:${obs ? ROJO : "#EF9A9E"};color:#fff;border-radius:8px;padding:12px 20px;font-size:17px;font-weight:600;">Guardar</span></div>`);

export const editarSucia = editarHab(false, "");
export const editarLimpia = editarHab(true, "Revisar el aire acondicionado antes del ingreso", true);
// Pedido (24/09): el check «Agregar una cuna» debajo de las camas, con su propio paso.
export const editarCuna = editarHab(true, "");
export const editarCunaOn = editarHab(true, "", true);

/** Inyecta un modal sobre la página (reemplaza el anterior si había). */
export const MODAL = (html) => `(() => { document.getElementById('modal-recreado')?.remove(); document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)}); return true; })()`;

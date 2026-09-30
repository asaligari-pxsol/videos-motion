// ⚠️ INTERACCIONES RECREADAS DE HUÉSPED+ (30/09/2026) — autorizadas («con la
// información que ya tenés podés recrear todo lo que falta con la misma estética»). Las
// pantallas son las reales del `11` (directory, mensajes, hptareas, Housekeeping, llave); en el
// `.dc` sus botones y secciones no abren nada, así que se recrean encima con sus mismos estilos:
//   - Hotel Directory: la sección Wi-Fi en el editor y en la vista del huésped, «Ver QR» y
//     «Publicar cambios».
//   - Mensajes: cajón «Nuevo aviso» y el aviso programado en la lista.
//   - Tareas: cajón «Nueva tarea» y la tarea creada.
//   - Llave digital: cajón «Nueva llave» para la 105 y la sincronización de cerraduras.
// Datos ficticios coherentes con el resto de la serie (Martina Sosa en la 105, reserva
// 11952310; Peralta Ignacio en la 203, reserva 11572897). Los campos son supuestos: confirmarlos
// con producto. Se declara al entregar.
// Además arregla un defecto de maqueta del `.dc`: el panel oscuro de Mensajes sale aplastado.
import { ic } from "./iconos.mjs";
import { H, INK, GRIS, BORDE, LINEA, ROJO, VERDE, cajon, tarjeta, titulos, req, campo, grilla, toggle, opcion, aviso, botonRojo, botonGris, poner, toast, filaNueva } from "./kit-modulo.mjs";

export { limpiar } from "./kit-modulo.mjs";

// ── QR de muestra (dibujo, no codifica nada) ────────────────────────────────────────────
const qr = (px, n = 29) => {
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const on = (x, y) => {
    const finder = (fx, fy) => { const dx = x - fx, dy = y - fy; if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null; return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4); };
    for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) { const f = finder(fx, fy); if (f !== null) return f; }
    if ((x === 7 || y === 7) && (x < 8 && y < 8)) return false;
    if (x === 7 && y >= n - 8) return false; if (y === 7 && x >= n - 8) return false;
    if (x === n - 8 && y < 8) return false; if (y === n - 8 && x < 8) return false;
    return rnd() > 0.52;
  };
  const c = px / n; let r = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (on(x, y)) r += `<rect x="${(x * c).toFixed(2)}" y="${(y * c).toFixed(2)}" width="${(c + 0.3).toFixed(2)}" height="${(c + 0.3).toFixed(2)}"/>`;
  return `<svg width="${px}" height="${px}" viewBox="0 0 ${px} ${px}" fill="${INK}">${r}</svg>`;
};

// ── Hotel Directory ─────────────────────────────────────────────────────────────────────
const LBL = "font-size: 13.5px; font-weight: 600; letter-spacing: 0.06em; color: rgb(119, 119, 119);";
const INP = "display: flex; align-items: center; justify-content: space-between; font-size: 17px; color: rgb(10, 10, 10); background: rgb(242, 242, 244); border-radius: 8px; padding: 14px 18px;";
const fld = (l, v, extra = "") => `<div style="display:flex;flex-direction:column;gap:9px;"><span style="${LBL}">${l}</span><span style="${INP}"><span>${v}</span>${extra}</span></div>`;
const CARD_WIFI = `
<div data-rec="wifi" style="border: 1px solid rgb(228, 228, 231); border-radius: 12px; overflow: hidden; background:#fff;">
  <div style="padding: 22px 26px 20px; border-bottom: 1px solid rgb(236, 236, 241); display: flex; flex-direction: column; gap: 5px;">
    <span style="font-size: 24px; font-weight: 600; color: rgb(10, 10, 10);">Wi-Fi</span>
    <span style="font-size: 16px; color: rgb(119, 119, 119);">La red del hotel, para que tus huéspedes se conecten en un toque.</span>
  </div>
  <div style="padding: 22px 26px 26px; display: flex; flex-direction: column; gap: 22px;">
    ${fld("NOMBRE DE LA RED", "HotelInternacional_Huespedes")}
    ${fld("CONTRASEÑA", "bienvenidos2026", ic("Eye", 19, "#777"))}
    <div style="display:flex;align-items:center;gap:14px;"><span style="font-size:17px;color:${INK};">Mostrar QR de conexión</span><span style="margin-left:auto;">${toggle(true)}</span></div>
    <div style="display:flex;flex-direction:column;gap:9px;"><span style="${LBL}">NOTA PARA EL HUÉSPED</span>
      <span style="display:block;min-height:90px;font-size:17px;line-height:1.5;color:${INK};border:1px solid rgb(228, 228, 231);border-radius:8px;padding:14px 18px;">La red llega a las habitaciones, el lobby, la terraza y el restó. Si tenés algún problema, escribinos desde la guía.</span></div>
  </div>
</div>`;
const TEL_WIFI = `
<div data-rec="telwifi" style="padding: 22px 24px; display: flex; flex-direction: column; gap: 16px;">
  <span style="display:flex;align-items:center;gap:10px;font-size: 23px; font-weight: 700; color: rgb(10, 10, 10);">${ic("ChevronLeft", 22, INK)}Wi-Fi del hotel</span>
  <div style="border-radius: 14px; padding: 18px 18px; display: flex; flex-direction: column; gap: 12px; background: rgb(220, 232, 250);">
    <span style="display:flex;justify-content:space-between;font-size:15px;color:#3A4A66;">Red<b style="color:#1A1A20;font-weight:600;">HotelInternacional_Huespedes</b></span>
    <span style="display:flex;justify-content:space-between;font-size:15px;color:#3A4A66;">Contraseña<b style="color:#1A1A20;font-weight:600;">bienvenidos2026</b></span>
  </div>
  <div style="display:flex;align-items:center;gap:16px;border:1px solid ${BORDE};border-radius:14px;padding:14px;">${qr(96)}<span style="font-size:15px;color:${GRIS};line-height:1.45;">Escaneá el código con la cámara y te conectás sin escribir la contraseña.</span></div>
  <span style="align-self:stretch;text-align:center;font-size:16px;font-weight:600;color:#fff;background:#0B1A4A;border-radius:10px;padding:13px;">Copiar contraseña</span>
</div>`;

export const dirWifi = () => String.raw`(() => {
  ${H}
  const item = (t) => { let e = hoja(t); while (e && !/border-radius: 9px/.test(e.getAttribute('style') || '')) e = e.parentElement; return e; };
  const bien = item('Bienvenida'), wifi = item('Wi-Fi');
  bien.style.background = 'transparent'; bien.querySelector('[data-icon]').style.color = 'rgb(85, 85, 85)';
  const tb = [...bien.querySelectorAll('span')].find((s) => norm(s.innerText) === 'Bienvenida'); tb.style.fontWeight = '400'; tb.style.color = 'rgb(43, 43, 51)';
  wifi.style.background = 'rgb(253, 242, 242)'; wifi.querySelector('[data-icon]').style.color = 'var(--pxs-red)';
  const tw = [...wifi.querySelectorAll('span')].find((s) => norm(s.innerText) === 'Wi-Fi'); tw.style.fontWeight = '600'; tw.style.color = 'var(--pxs-red)';
  const card = hoja('Lo primero que ven los huéspedes al abrir la guía.').parentElement.parentElement;
  card.outerHTML = ${JSON.stringify(CARD_WIFI)};
  let tel = hoja('Tu estadía', 1300); while (tel && tel.getBoundingClientRect().width < 400) tel = tel.parentElement;
  tel.outerHTML = ${JSON.stringify(TEL_WIFI)};
  return true;
})()`;

export const dirQR = () => poner(`
<div class="det-capa" style="position:fixed;inset:0;z-index:9000;background:rgba(10,10,23,.42);display:flex;align-items:center;justify-content:center;font-family:var(--font-body);">
  <div style="width:620px;background:#fff;border-radius:16px;box-shadow:0 24px 64px rgba(0,0,23,.28);overflow:hidden;">
    <div style="display:flex;align-items:center;padding:22px 26px;border-bottom:1px solid ${LINEA};"><span style="font-size:24px;font-weight:600;color:${INK};">Compartí tu guía</span><span style="margin-left:auto;">${ic("X", 22, INK)}</span></div>
    <div style="padding:30px 26px;display:flex;flex-direction:column;align-items:center;gap:20px;">
      <div style="padding:18px;border:1px solid ${BORDE};border-radius:14px;">${qr(260)}</div>
      <span style="font-size:17px;color:${GRIS};text-align:center;line-height:1.5;">Tus huéspedes lo escanean desde la habitación<br>y abren la guía sin descargar nada.</span>
      <span style="display:flex;align-items:center;gap:10px;font-size:17px;color:${INK};background:#F2F2F4;border-radius:8px;padding:12px 18px;">${ic("Link", 17, GRIS)}guia.hoteldemo.com.ar</span>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:14px;padding:18px 26px;border-top:1px solid ${LINEA};">${botonGris("Copiar enlace")}${botonRojo("Descargar para imprimir", "descargar")}</div>
  </div>
</div>`);
export const dirPublicado = () => poner(toast("Cambios publicados", "Tus huéspedes ya ven la guía actualizada."));

// ── Mensajes ────────────────────────────────────────────────────────────────────────────
const FIX_PANEL = `{ const p = [...document.querySelectorAll('div')].find((d) => /^CANAL DE CONVERSACIONES/.test((d.innerText || '').trim()) && /grid-template-columns/.test(d.getAttribute('style') || '')); if (p) p.style.flex = 'none'; }`;
export const mensajesFix = () => `(() => { ${FIX_PANEL} return true; })()`;
export const avisoCajon = (lleno) => poner(cajon("hp-aviso", 1120, "Nuevo aviso", `
  ${tarjeta(`
    ${titulos("Qué les decís", "El aviso llega a la guía digital y al WhatsApp del huésped", 1)}
    ${grilla([
      [`Título${req}`, campo(lleno ? "Show de tango en el lobby a las 21 h" : "Ej: Happy hour en la terraza", { ph: !lleno, foco: !!lleno, dato: "titulo" })],
      [`Mensaje${req}`, campo(lleno ? "Esta noche, show de tango en el lobby a las 21 h. ¡Te esperamos con una copa de bienvenida!" : "Escribí el mensaje", { area: true, ph: !lleno })],
    ], 300)}`)}
  ${tarjeta(`
    ${titulos("A quién y cuándo", "", 2)}
    <div style="display:flex;gap:14px;">
      ${opcion("Todos los alojados", "96 huéspedes", true)}
      ${opcion("Un piso", "Elegís el piso", false)}
      ${opcion("Check-out mañana", "31 huéspedes", false)}
    </div>
    ${grilla([
      ["Envío", campo(lleno ? "Programado · hoy 20:30" : "Ahora", { sel: true })],
    ], 300)}
    ${aviso("Las respuestas de los huéspedes llegan a <b>Conversaciones</b>.", "MessageCircle")}`)}
`, botonGris("Cancelar") + botonRojo("Programar aviso")));
export const avisoCreado = () => `(() => {
  ${FIX_PANEL}
  ${filaNueva("Happy hour en la terraza de 18 a 20 h", ["Show de tango en el lobby a las 21 h", "96 alojados", "Hoy 20:30", "—", "—", "Programado"])}
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Aviso programado", "Sale hoy a las 20:30 a 96 huéspedes."))});
  return true;
})()`;

// ── Tareas ──────────────────────────────────────────────────────────────────────────────
export const tareaCajon = (lleno) => poner(cajon("hp-tarea", 1120, "Nueva tarea", `
  ${tarjeta(`
    ${titulos("Qué hay que hacer", "", 1)}
    ${grilla([
      [`Tarea${req}`, campo(lleno ? "No enfría el aire acondicionado" : "Ej: Cambiar lámpara del baño", { ph: !lleno, foco: !!lleno, dato: "tarea" })],
      [`Tipo${req}`, campo(lleno ? "Mantenimiento" : "Elegí un tipo", { sel: true, ph: !lleno })],
      [`Habitación${req}`, campo(lleno ? "203" : "Elegí una habitación", { sel: true, ph: !lleno })],
      ["Reserva", campo(lleno ? "11572897 · Peralta Ignacio" : "Opcional", { sel: true, ph: !lleno })],
    ], 300)}`)}
  ${tarjeta(`
    ${titulos("Quién y con qué prioridad", "", 2)}
    <div style="display:flex;gap:14px;">
      ${opcion("Alta", "Resolver hoy", !!lleno)}
      ${opcion("Media", "En el día", !lleno)}
      ${opcion("Baja", "Cuando se pueda", false)}
    </div>
    ${grilla([
      [`Ejecuta${req}`, campo(lleno ? "Martín Ríos · Mantenimiento" : "Elegí una persona o equipo", { sel: true, ph: !lleno })],
    ], 300)}`)}
`, botonGris("Cancelar") + botonRojo("Crear tarea")));
export const tareaCreada = () => `(() => {
  ${H}
  ${filaNueva("No funciona el ventilador", ["No enfría el aire acondicionado", "Mantenimiento", "Martín Ríos", "Alta", "Pendiente", "203"])}
  const kpi = (label, de, a) => { let e = hoja(label); while (e && e.getBoundingClientRect().height < 80) e = e.parentElement; cambiar(e, de, a); };
  kpi('Abiertas', '14', '15'); kpi('Alta prioridad', '4', '5'); kpi('A Mantenimiento', '8', '9');
  cambiar(hoja('Abiertas 14'), 'Abiertas 14', 'Abiertas 15');
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Tarea creada", "Asignada a Martín Ríos · habitación 203"))});
  return true;
})()`;

// ── Housekeeping: las iniciales del usuario de la app pasan a las de Verónica Soto ────────
export const hkIniciales = () => `(() => { ${H} const e = hoja('AS'); e.textContent = 'VS'; return true; })()`;

// ── Llave digital ───────────────────────────────────────────────────────────────────────
export const llaveCajon = () => poner(cajon("hp-llave", 1120, "Nueva llave · Habitación 105", `
  ${tarjeta(`
    ${titulos("Para quién", "", 1)}
    ${grilla([
      [`Huésped${req}`, campo("Martina Sosa", { foco: true })],
      ["Reserva", campo("11952310", { sel: true })],
      [`Desde${req}`, campo("21/09/2026 · 14:00", { cal: true })],
      [`Hasta${req}`, campo("23/09/2026 · 11:00", { cal: true })],
    ], 300)}`)}
  ${tarjeta(`
    ${titulos("Cómo abre", "", 2)}
    <div style="display:flex;gap:14px;">
      ${opcion("PIN + apertura remota", "Con su código o desde el celular", true)}
      ${opcion("Sólo PIN", "Un código de 6 dígitos", false)}
    </div>
    ${grilla([["Enviar por", campo("WhatsApp y email", { sel: true })]], 300)}
    ${aviso("Martina recibe su PIN y el enlace para abrir la puerta desde el celular.", "KeyRound")}`)}
`, botonGris("Cancelar") + botonRojo("Enviar llave")));
export const llaveCreada = () => `(() => {
  ${H}
  const f = fila('105'); const libre = [...f.querySelectorAll('span')].find((s) => norm(s.innerText) === 'Libre');
  libre.outerHTML = '<span style="justify-self:start;font-size:16.5px;color:rgb(43, 43, 51);">Martina Sosa</span>';
  f.style.background = '#FFFBEA';
  let k = hoja('Llaves activas'); while (k && k.getBoundingClientRect().height < 80) k = k.parentElement; cambiar(k, '71', '72');
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Llave enviada a Martina Sosa", "Habitación 105 · del 21/09 al 23/09"))});
  return true;
})()`;
export const llaveSync = () => `(() => {
  ${H}
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const s = [...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && /Última sincronización: hoy 07:42/.test(e.textContent)); if (s) s.textContent = s.textContent.replace('hoy 07:42', 'recién');
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("48 cerraduras sincronizadas", "Todas las llaves quedaron actualizadas."))});
  return true;
})()`;

// El flyout de Huésped+ trae «Encuestas · PRÓXIMAMENTE»: no se muestra (regla de la serie).
export const sinEncuestas = () => `(() => { const l = [...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && e.textContent.trim() === 'Encuestas' && e.getBoundingClientRect().left < 440); if (!l) return true; let e = l; while (e.parentElement && e.parentElement.getBoundingClientRect().height < 70) e = e.parentElement; e.remove(); return true; })()`;

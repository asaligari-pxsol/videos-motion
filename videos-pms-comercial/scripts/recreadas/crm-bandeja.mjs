// ⚠️ ESTADOS RECREADOS SOBRE LA BANDEJA REAL del `11` (30/09/2026). En el `.dc` la bandeja se ve
// pero no responde: responder con plantilla y cerrar el caso se arman encima, con los estilos de
// la misma pantalla. El cuerpo de la plantilla RESERVA DATOS no está en el `.dc`: se escribe uno
// corto y neutro (autorizado el 29/09 y el 30/09). Se declara al entregar.
import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", LINEA = "#ECECF1", BORDE = "#E4E4E7", ROJO = "#D20A11";

// El teléfono del canal en Plantillas: se reemplaza por uno ficticio.
export const telefono = () => `(() => { for (const e of document.querySelectorAll('body *')) if (e.children.length === 0 && e.textContent.includes('+54 9 261 515')) e.textContent = e.textContent.replace('+54 9 261 515', '+54 9 261 400-0000'); return true; })()`;

const RESPUESTA = [
  "Hola Camila, ¡gracias por escribirnos!",
  "Tenemos disponible una habitación doble con desayuno del 14 al 16 de agosto para dos adultos. El check-in es desde las 14 h y podemos ofrecerte late check-out del domingo hasta las 12 h, sin cargo.",
  "Para confirmar la reserva, respondé este correo con tu nombre completo, DNI y un teléfono de contacto.",
  "Saludos, Equipo de Reservas · Hotel Internacional",
];

const menuPlantillas = `
<div id="crmb-menu" style="position:fixed;left:__X__px;top:__Y__px;z-index:9001;width:420px;background:#fff;border:1px solid ${BORDE};border-radius:10px;box-shadow:0 2px 6px rgba(0,0,23,.14),0 12px 32px rgba(0,0,23,.16);font-family:var(--font-body);overflow:hidden;">
  <div style="display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid ${LINEA};font-size:15px;color:#8A8A93;">${ic("Search", 16, "#8A8A93")}Buscar plantilla</div>
  ${["RESERVA DATOS", "WEB CHECK IN", "FACTURA", "COMPROBANTE", "MEDIOS DE PAGO"].map((t, i) => `
  <div data-plantilla="${t}" style="display:flex;align-items:center;justify-content:space-between;padding:13px 16px;font-size:16px;color:${INK};${i === 0 ? "background:#F4F4F5;" : ""}">
    <span style="display:flex;align-items:center;gap:10px;">${ic("MessageSquare", 16, GRIS)}${t}</span><span style="font-size:13px;color:#8A8A93;">Respuesta</span>
  </div>`).join("")}
</div>`;

// Caja de respuesta dentro del panel de lectura (debajo del mensaje de Camila).
const caja = (conTexto) => `
<div id="crmb-resp" style="margin:22px 0 0 0;border:1px solid ${BORDE};border-radius:12px;background:#fff;font-family:var(--font-body);overflow:hidden;">
  <div style="display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid ${LINEA};font-size:15px;color:${GRIS};">
    ${ic("Reply", 17, GRIS)}<span>Para: <b style="color:${INK};font-weight:600;">camila.ferreyra@example.com</b></span>
    <span data-btn="plantillas" style="margin-left:auto;display:flex;align-items:center;gap:8px;border:1px solid ${BORDE};border-radius:8px;padding:7px 12px;color:${INK};font-size:14px;">${ic("FileText", 15, INK)}${conTexto ? "RESERVA DATOS" : "Plantillas"}${ic("ChevronDown", 15, INK)}</span>
  </div>
  <div style="padding:18px 20px;min-height:${conTexto ? 0 : 140}px;font-size:16px;line-height:1.6;color:${conTexto ? "#2B2B33" : "#8A8A93"};">
    ${conTexto ? RESPUESTA.map((p) => `<p style="margin:0 0 10px 0;">${p}</p>`).join("") : "Escribí tu respuesta…"}
  </div>
  <div style="display:flex;align-items:center;gap:16px;padding:12px 20px;border-top:1px solid ${LINEA};color:${GRIS};">
    ${ic("Paperclip", 18, GRIS)}${ic("Smile", 18, GRIS)}${ic("Image", 18, GRIS)}
    <span data-btn="enviar" style="margin-left:auto;display:flex;align-items:center;gap:8px;background:${ROJO};color:#fff;font-size:15px;font-weight:600;border-radius:6px;padding:10px 18px;">${ic("Send", 16, "#fff")}Enviar</span>
  </div>
</div>`;

// Mensaje ya enviado, como segundo bloque del hilo.
const enviado = `
<div id="crmb-env" style="margin:22px 0 0 0;font-family:var(--font-body);">
  <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
    <span style="width:48px;height:48px;border-radius:50%;background:${ROJO};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:16px;">HI</span>
    <div><div style="font-size:19px;font-weight:600;color:${INK};">Hotel Internacional · Reservas</div><div style="font-size:14px;color:#8A8A93;">reservas@hoteldemo.com.ar · lun., 21 sep. de 2026 - 08:21:40</div></div>
  </div>
  <div style="border:1px solid ${LINEA};border-radius:10px;padding:20px 24px;background:#FAFAFB;font-size:16px;line-height:1.6;color:#2B2B33;">${RESPUESTA.map((p) => `<p style="margin:0 0 10px 0;">${p}</p>`).join("")}</div>
</div>`;

/** estado: 'menu' (caja vacía + menú de plantillas), 'lleno' (texto de la plantilla), 'cerrado'. */
export const bandeja = (estado) => `(() => {
  document.querySelectorAll('#crmb-resp,#crmb-env,#crmb-menu').forEach((e) => e.remove());
  let msg = [...document.querySelectorAll('body *')].find((x) => x.children.length === 0 && (x.textContent || '').includes('Quedo atenta'));
  while (msg && msg.getBoundingClientRect().width < 1000) msg = msg.parentElement;
  if (!msg) throw new Error('no encontré el mensaje');
  const estado = ${JSON.stringify(estado)};
  if (estado === 'menu' || estado === 'lleno') msg.insertAdjacentHTML('afterend', estado === 'menu' ? ${JSON.stringify(caja(false))} : ${JSON.stringify(caja(true))});
  if (estado === 'menu') {
    const r = document.querySelector('[data-btn="plantillas"]').getBoundingClientRect();
    document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(menuPlantillas)}.replace('__X__', r.right - 420).replace('__Y__', r.bottom + 8));
  }
  if (estado === 'cerrado') {
    msg.insertAdjacentHTML('afterend', ${JSON.stringify(enviado)});
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodos = []; while (w.nextNode()) if (w.currentNode.textContent.trim() === 'Abierto' && w.currentNode.parentElement.getBoundingClientRect().left > 1400) nodos.push(w.currentNode);
    if (!nodos.length) throw new Error('no encontré la pill Abierto');
    for (const n of nodos) {
      n.textContent = n.textContent.replace('Abierto', 'Cerrado');
      let c = n.parentElement; while (c && getComputedStyle(c).backgroundColor === 'rgba(0, 0, 0, 0)') c = c.parentElement;
      if (c) { c.style.background = '#F2F2F4'; c.style.borderColor = '#E4E4E7'; c.style.color = '${GRIS}'; c.querySelectorAll('*').forEach((k) => { k.style.color = '${GRIS}'; }); }
    }
  }
  return true;
})()`;

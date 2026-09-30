// ⚠️ ESTADOS RECREADOS · ERP + Punto de Venta (30/09/2026).
//
// Las pantallas del POS del `11` (Carta / Menú, Plano de mesas, Room Service, QRs…) se ven pero
// sus botones no abren nada. Se autorizó recrear lo que falta con la misma estética («con la
// información que ya tenés podés recrear todo lo que falta»). Se arman encima de la pantalla real:
//   - Carta / Menú: cajón «Nuevo menú» completo y el menú publicado (aviso + contador 4 → 5).
//   - Plano de mesas: el detalle de la Mesa 1 con su comanda, un plato nuevo y el envío a cocina.
//   - Room Service: el detalle del pedido #R-2291, antes y después de aceptarlo.
//   - QRs: cajón «Crear QR» con vista previa.
// Cajones con el estilo de los del `.dc` (cabecera de 78 px con ESC y PX, tarjetas con borde de
// 12 px, campos de 4 px). Datos: los mismos platos, mesas, mozos, huéspedes y habitaciones que ya
// muestran esas pantallas. **Los campos de los cajones son supuestos: confirmar con producto.**

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#555555", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F2F2F4", ROJO = "#D20A11";
const VERDE = ["#176A46", "#E4F4EC"], AMBAR = ["#7A6600", "rgba(241,194,0,.22)"], AZUL = ["#113D83", "#E8F2FF"], ROJOS = ["#B3090F", "#FCE2E3"];

const pill = ([fg, bg], t, extra = "") => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:${fg};background:${bg};border-radius:100px;padding:5px 12px;${extra}">${t}</span>`;

// ── Piezas del cajón (copiadas del cajón «Cargar reserva» / «Nueva Cuenta» del .dc) ─────────
const circulo = (html) => `<span style="position:relative;width:50px;height:50px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;">${html}</span>`;
const cabecera = (titulo, chip = "") => `
  <div style="flex:none;display:flex;align-items:center;gap:12px;height:78px;padding:0 26px;border-bottom:1px solid ${LINEA};">
    ${circulo(`${ic("X", 21, INK)}<span style="position:absolute;bottom:-6px;right:-4px;font-size:9px;font-weight:700;color:#fff;background:${INK};border-radius:100px;padding:1px 5px;">ESC</span>`)}
    ${circulo(`${ic("RefreshCcw", 20, INK)}<span style="position:absolute;top:-6px;right:-12px;font-size:11px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 6px;">PX</span>`)}
    <span style="font-size:28px;color:${INK};margin-left:8px;">${titulo}</span>
    <span style="margin-left:auto;display:flex;align-items:center;gap:12px;">${chip}${circulo(ic("BookOpen", 21, INK))}</span>
  </div>`;
const pie = (botones) => `<div style="flex:none;display:flex;justify-content:flex-end;align-items:center;gap:14px;padding:18px 26px;border-top:1px solid ${LINEA};">${botones}</div>`;
const btnBlanco = (t, data = "", icono = "") => `<span ${data} style="display:inline-flex;align-items:center;gap:10px;font-size:18px;font-weight:600;color:${INK};background:#fff;border:1px solid #D2D2D2;border-radius:6px;padding:14px 22px;">${icono ? ic(icono, 18, INK) : ""}${t}</span>`;
const btnRojo = (t, data = "", icono = "") => `<span ${data} style="display:inline-flex;align-items:center;gap:10px;font-size:18px;font-weight:700;color:#fff;background:${ROJO};border-radius:6px;padding:15px 24px;">${icono ? ic(icono, 18, "#fff") : ""}${t}</span>`;
const cajon = (id, titulo, cuerpo, botones, { ancho = 1120, chip = "" } = {}) => `
<div id="${id}" class="erp-capa" style="position:fixed;inset:0;z-index:9000;display:flex;font-family:var(--font-body);color:${INK};">
  <div style="flex:1;background:rgba(10,10,23,.42);"></div>
  <div style="width:${ancho}px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    ${cabecera(titulo, chip)}
    <div style="flex:1;min-height:0;overflow:hidden;padding:26px;display:flex;flex-direction:column;gap:22px;">${cuerpo}</div>
    ${pie(botones)}
  </div>
</div>`;
const tarjeta = (icono, t, sub, html, gap = 20) => `
  <div style="border:1px solid ${BORDE};border-radius:12px;padding:24px;display:flex;flex-direction:column;gap:${gap}px;">
    <div style="display:flex;flex-direction:column;gap:4px;">
      <span style="display:flex;align-items:center;gap:12px;font-size:23px;font-weight:600;color:${INK};">${ic(icono, 22, INK)}${t}</span>
      ${sub ? `<span style="font-size:17.5px;color:${GRIS};">${sub}</span>` : ""}
    </div>
    ${html}
  </div>`;
const etiqueta = (t) => `<span style="font-size:17px;font-weight:600;color:${GRIS};">${t}</span>`;
const campo = (t, v, { ph = false, sel = false, prefijo = "" } = {}) => `
  <div style="display:flex;flex-direction:column;gap:10px;min-width:0;">
    ${etiqueta(t)}
    <span style="display:flex;align-items:center;gap:10px;font-size:17px;color:${ph ? "#8A8A93" : INK};border:1px solid #D2D2D2;border-radius:4px;padding:16px 18px;white-space:nowrap;overflow:hidden;">
      ${prefijo}<span style="flex:1;overflow:hidden;text-overflow:ellipsis;">${v}</span>${sel ? ic("ChevronDown", 18, GRIS) : ""}
    </span>
  </div>`;
const dos = (a, b) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">${a}${b}</div>`;
const check = (on) => `<span style="width:22px;height:22px;border-radius:5px;flex:none;display:flex;align-items:center;justify-content:center;${on ? `background:${ROJO};` : "border:2px solid #C4C4CC;"}">${on ? ic("Check", 15, "#fff", 3) : ""}</span>`;
const toggle = (on) => `<span style="position:relative;display:inline-block;width:50px;height:28px;border-radius:100px;flex:none;background:${on ? "#1F8A5B" : "#D4D4D8"};"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:22px;height:22px;border-radius:100px;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.25);"></span></span>`;

// Evalúa en la página: borra lo recreado y agrega el HTML.
const poner = (html, extra = "") => `(() => {
  document.querySelectorAll('.erp-capa').forEach((e) => e.remove());
  ${extra}
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)});
  return true;
})()`;
export const limpiar = () => poner("");

// Reemplaza texto en los nodos de texto visibles (para contadores y KPIs de la pantalla real).
const REEMPLAZAR = `const reemplazar = (de, a, { minY = 0, maxY = 1e5, n = 1 } = {}) => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let k = 0;
  while (w.nextNode() && k < n) { const t = w.currentNode; const r = t.parentElement.getBoundingClientRect();
    if (t.textContent.trim() === de && r.top >= minY && r.top <= maxY && r.width > 0) { t.textContent = t.textContent.replace(de, a); k++; } }
  if (!k) throw new Error('no encontré ' + de);
};`;

// Aviso del .dc (hasFlash): pastilla negra abajo al centro.
const aviso = (t) => `<div class="erp-capa" style="position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:9002;display:flex;align-items:center;gap:12px;background:#0A0A0A;color:#fff;border-radius:100px;padding:15px 24px;box-shadow:0 18px 44px rgba(0,0,23,.3);font-family:var(--font-body);">${ic("CircleCheck", 20, "#2ECC71")}<span style="font-size:17px;font-weight:500;">${t}</span></div>`;

// ─────────────────────────────────────────────────────────────────────────────
// CARTA / MENÚ · Nuevo menú
// ─────────────────────────────────────────────────────────────────────────────
const CANALES = [["UtensilsCrossed", "Restaurante", true], ["BedDouble", "Room service", true], ["Smartphone", "App del huésped", true], ["Wine", "Bar", false]];
const PLATOS = [
  ["Risotto de hongos de pino", "Principales", "$ 16.900"],
  ["Trucha grillada con vegetales", "Principales", "$ 19.800"],
  ["Helado artesanal de frutos rojos", "Postres", "$ 5.600"],
];
export const nuevoMenu = () => poner(cajon("erp-menu", "Nuevo menú", `
  ${tarjeta("BookOpen", "Datos del menú", "Nombre y descripción que ven los huéspedes", `
    ${dos(campo("Nombre", "Menú de primavera"), campo("Descripción", "Platos de estación para el restaurante y la terraza."))}
  `, 16)}
  ${tarjeta("Store", "Dónde se ve", "Elegí en qué puntos de venta se publica", `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;">
      ${CANALES.map(([i, t, on]) => `<div style="display:flex;align-items:center;gap:12px;padding:16px 18px;border-radius:8px;border:${on ? `2px solid ${INK}` : `1px solid ${BORDE}`};">${ic(i, 20, INK)}<span style="font-size:17px;font-weight:600;flex:1;">${t}</span>${check(on)}</div>`).join("")}
    </div>
    ${dos(campo("Horario de almuerzo", "12:00 a 15:30", { prefijo: ic("Clock", 18, GRIS) }), campo("Horario de cena", "20:00 a 23:30", { prefijo: ic("Clock", 18, GRIS) }))}
  `, 16)}
  ${tarjeta("Utensils", "Platos", "3 platos en 2 categorías", `
    <div style="display:flex;flex-direction:column;margin-top:-6px;">
      ${PLATOS.map(([p, c, $], i) => `<div style="display:grid;grid-template-columns:1fr 200px 140px 30px;align-items:center;padding:13px 4px;${i ? `border-top:1px solid ${LINEA};` : ""}font-size:17px;"><span style="font-weight:600;">${p}</span><span style="color:${GRIS};">${c}</span><span style="text-align:right;">${$}</span><span style="display:flex;justify-content:flex-end;">${ic("Trash2", 17, "#8A8A93")}</span></div>`).join("")}
      <span style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;font-size:17px;font-weight:600;color:${ROJO};">${ic("Plus", 18, ROJO)}Agregar plato</span>
    </div>
  `)}
`, btnBlanco("Cancelar") + btnRojo("Crear menú", 'data-erp="crearMenu"')));

export const menuCreado = () => `(() => {
  ${REEMPLAZAR}
  document.querySelectorAll('.erp-capa').forEach((e) => e.remove());
  reemplazar('4', '5', { maxY: 160 });
  reemplazar('4', '5', { minY: 250, maxY: 360 });
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(aviso("Menú de primavera publicado en restaurante, room service y la app"))});
  return true;
})()`;

// ─────────────────────────────────────────────────────────────────────────────
// PLANO DE MESAS · detalle de la Mesa 1 (Ocupada · Lucas R. · 4 cubiertos · $ 41.200)
// ─────────────────────────────────────────────────────────────────────────────
const COMANDA = [
  ["2", "Milanesa napolitana con papas", "Cocina caliente", "$ 29.800", "Servido"],
  ["1", "Malbec reserva copa", "Barra", "$ 6.200", "Servido"],
  ["2", "Agua sin gas", "Barra", "$ 5.200", "Servido"],
];
const estadoItem = (e) => e === "Servido" ? pill(VERDE, e) : e === "Nuevo" ? pill(AZUL, e) : pill(AMBAR, e);
const mesa = (conNuevo, enviado) => {
  const filas = [...COMANDA, ...(conNuevo ? [["1", "Sorrentinos de calabaza", "Cocina caliente", "$ 12.800", enviado ? "En preparación" : "Nuevo"]] : [])];
  const total = conNuevo ? "$ 54.000" : "$ 41.200";
  return cajon("erp-mesa", "Mesa 1", `
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
    ${[["Salón", "Salón principal"], ["Mozo", "Lucas Romero"], ["Cubiertos", "4"], ["Abierta", "20:05"]].map(([k, v]) => `<div style="border:1px solid ${BORDE};border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:6px;"><span style="font-size:15px;color:${GRIS};">${k}</span><span style="font-size:20px;font-weight:600;">${v}</span></div>`).join("")}
  </div>
  ${tarjeta("MessageSquareText", "Comanda", "Cada ítem viaja a su punto de despacho", `
    <div style="display:flex;flex-direction:column;">
      <div style="display:grid;grid-template-columns:60px 1fr 190px 130px 170px;padding:0 4px 12px;font-size:14px;letter-spacing:.04em;color:${GRIS};border-bottom:1px solid ${LINEA};"><span>CANT.</span><span>ÍTEM</span><span>DESPACHO</span><span style="text-align:right;">IMPORTE</span><span style="text-align:right;">ESTADO</span></div>
      ${filas.map(([q, t, d, $, e], i) => `<div ${i === 3 ? 'data-erp="itemNuevo"' : ""} style="display:grid;grid-template-columns:60px 1fr 190px 130px 170px;align-items:center;padding:14px 4px;border-bottom:1px solid ${LINEA};font-size:17px;${i === 3 && !enviado ? "background:#F7FAFF;" : ""}"><span style="font-weight:600;">${q}×</span><span style="font-weight:600;">${t}</span><span style="display:flex;align-items:center;gap:8px;color:${GRIS};">${ic(d === "Barra" ? "Wine" : "Flame", 16, GRIS)}${d}</span><span style="text-align:right;">${$}</span><span style="display:flex;justify-content:flex-end;">${estadoItem(e)}</span></div>`).join("")}
      <span data-erp="agregarItem" style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-size:17px;font-weight:600;color:${ROJO};">${ic("Plus", 18, ROJO)}Agregar ítem</span>
    </div>
  `)}
  <div style="display:flex;align-items:center;justify-content:space-between;border-radius:12px;background:${FONDO};padding:20px 24px;">
    <span style="font-size:19px;color:${GRIS};">Consumo de la mesa</span><span style="font-size:30px;font-weight:600;">${total}</span>
  </div>
  ${enviado ? `<div style="display:flex;align-items:center;gap:12px;border:1px solid #CFE0FA;background:#F1F6FE;border-radius:12px;padding:16px 20px;font-size:17px;color:#113D83;">${ic("ChefHat", 20, "#113D83")}Sorrentinos de calabaza enviado a <b>Cocina caliente</b> · 20:48</div>` : ""}
`, btnBlanco("Carga a la habitación", 'data-erp="cargaHab"', "BedDouble") + (conNuevo && !enviado ? btnRojo("Enviar a cocina", 'data-erp="enviar"', "Send") : btnRojo(`Cobrar ${total}`, 'data-erp="cobrar"', "CreditCard")),
  { chip: pill(AMBAR, "Ocupada") });
};
export const mesaAbierta = () => poner(mesa(true, false));
export const mesaEnviada = () => poner(mesa(true, true));

// ─────────────────────────────────────────────────────────────────────────────
// ROOM SERVICE · pedido #R-2291 (Hab. 402 · Camila Ferreyra · 20:42 · $ 15.100)
// ─────────────────────────────────────────────────────────────────────────────
const PASOS_RS = ["Recibido", "Aceptado", "En cocina", "En camino", "Entregado"];
const pedido = (aceptado) => {
  const hechos = aceptado ? 3 : 1;
  const horas = ["20:42", "20:43", "20:43", "", ""];
  return cajon("erp-pedido", "Pedido #R-2291", `
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
    ${[["Habitación", "402"], ["Huésped", "Camila Ferreyra"], ["Pedido desde", "App del huésped"], ["Hora", "20:42"]].map(([k, v]) => `<div style="border:1px solid ${BORDE};border-radius:12px;padding:16px 18px;display:flex;flex-direction:column;gap:6px;"><span style="font-size:15px;color:${GRIS};">${k}</span><span style="font-size:20px;font-weight:600;">${v}</span></div>`).join("")}
  </div>
  ${tarjeta("Soup", "Detalle", "Se carga a la cuenta de la habitación", `
    <div style="display:flex;flex-direction:column;">
      ${[["1×", "Sorrentinos de calabaza", "$ 12.800"], ["1×", "Agua sin gas", "$ 2.300"]].map(([q, t, $], i) => `<div style="display:grid;grid-template-columns:60px 1fr 140px;align-items:center;padding:14px 4px;${i ? `border-top:1px solid ${LINEA};` : ""}font-size:17px;"><span style="font-weight:600;">${q}</span><span style="font-weight:600;">${t}</span><span style="text-align:right;">${$}</span></div>`).join("")}
      <div style="display:flex;align-items:center;gap:10px;margin-top:8px;padding:14px 16px;border-radius:8px;background:${FONDO};font-size:16px;color:#2B2B33;">${ic("MessageSquareText", 17, GRIS)}«Sin queso rallado, por favor.»</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:16px;border-top:1px solid ${LINEA};"><span style="font-size:19px;color:${GRIS};">Total</span><span style="font-size:28px;font-weight:600;">$ 15.100</span></div>
    </div>
  `)}
  ${tarjeta("Timer", "Seguimiento", aceptado ? "Entrega estimada: 21:12 · despacha Cocina caliente" : "Prometido en 30 minutos", `
    <div style="display:grid;grid-template-columns:repeat(5,1fr);">
      ${PASOS_RS.map((p, i) => {
        const ok = i < hechos, actual = aceptado && i === 2;
        return `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;position:relative;">
          ${i ? `<span style="position:absolute;top:17px;right:50%;width:100%;height:3px;background:${i < hechos ? "#1F8A5B" : "#E4E4E7"};"></span>` : ""}
          <span style="position:relative;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;${actual ? `background:#fff;border:3px solid #1F8A5B;` : ok ? "background:#1F8A5B;" : "background:#fff;border:2px solid #D4D4D8;"}">${ok && !actual ? ic("Check", 18, "#fff", 3) : actual ? ic("ChefHat", 17, "#1F8A5B") : ""}</span>
          <span style="font-size:16px;font-weight:${ok ? 600 : 400};color:${ok ? INK : "#8A8A93"};">${p}</span>
          <span style="font-size:14px;color:${GRIS};height:18px;">${ok ? horas[i] : ""}</span>
        </div>`;
      }).join("")}
    </div>
  `)}
`, aceptado ? btnBlanco("Imprimir comanda", "", "Download") + btnRojo("Marcar en camino", 'data-erp="enCamino"', "Bike") : btnBlanco("Rechazar") + btnRojo("Aceptar pedido", 'data-erp="aceptar"', "Check"),
  { chip: aceptado ? pill(AMBAR, "En cocina") : pill(ROJOS, "Nuevo") });
};
export const pedidoNuevo = () => poner(pedido(false));
export const pedidoAceptado = () => poner(pedido(true));

// ─────────────────────────────────────────────────────────────────────────────
// QRs · Crear QR
// ─────────────────────────────────────────────────────────────────────────────
// Vista previa: un QR dibujado (módulos pseudoaleatorios fijos + los tres ojos). Decorativo.
const qrSvg = (px = 300) => {
  const N = 29; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ojo = (x, y) => (i, j) => i >= x && i < x + 7 && j >= y && j < y + 7;
  const ojos = [ojo(0, 0), ojo(N - 7, 0), ojo(0, N - 7)];
  let r = "";
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (ojos.some((o) => o(i, j)) || (i < 8 && j < 8) || (i > N - 9 && j < 8) || (i < 8 && j > N - 9)) continue;
    if (rnd() < 0.5) r += `<rect x="${i}" y="${j}" width="1" height="1"/>`;
  }
  const eye = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  return `<svg width="${px}" height="${px}" viewBox="-2 -2 ${N + 4} ${N + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${N + 4}" height="${N + 4}" fill="#fff"/><g fill="${INK}">${r}${eye(0, 0)}${eye(N - 7, 0)}${eye(0, N - 7)}</g></svg>`;
};
export const crearQR = () => poner(cajon("erp-qr", "Crear QR", `
  <div style="display:grid;grid-template-columns:1fr 380px;gap:22px;flex:1;min-height:0;">
    <div style="display:flex;flex-direction:column;gap:22px;">
      ${tarjeta("QrCode", "Datos del QR", "Cómo lo identificás y qué abre al escanearlo", `
        ${dos(campo("Nombre", "Carta de la terraza"), campo("Categoría", "Carta", { sel: true }))}
        ${campo("Destino", "hoteldemo.com.ar/carta/terraza", { prefijo: ic("Link", 18, GRIS) })}
        <div style="display:flex;align-items:center;gap:14px;font-size:17px;">${toggle(true)}<span><b style="font-weight:600;">QR dinámico</b> <span style="color:${GRIS};">· cambiás el destino sin reimprimirlo</span></span></div>
      `)}
      ${tarjeta("Palette", "Diseño", "Colores y formato de descarga", `
        ${dos(campo("Color", "Negro", { prefijo: `<span style="width:22px;height:22px;border-radius:5px;background:${INK};"></span>`, sel: true }), campo("Formato", "PNG y SVG", { sel: true }))}
      `)}
    </div>
    <div style="border:1px solid ${BORDE};border-radius:12px;padding:24px;display:flex;flex-direction:column;align-items:center;gap:18px;">
      <span style="align-self:flex-start;font-size:19px;font-weight:600;">Vista previa</span>
      <div style="border-radius:12px;background:${FONDO};padding:22px;">${qrSvg(280)}</div>
      <span style="font-size:20px;font-weight:600;">Carta de la terraza</span>
      <span style="display:flex;gap:8px;">${pill(AMBAR, "Carta")}${pill(VERDE, "Activo")}</span>
    </div>
  </div>
`, btnBlanco("Cancelar") + btnRojo("Crear QR", 'data-erp="crearQR"', "Plus")));

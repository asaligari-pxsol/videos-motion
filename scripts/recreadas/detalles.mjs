// ⚠️ DETALLES RECREADOS — transcritos de los Jams del PMS real que se pasó el 24/09/2026
// para Caja diaria, Inventario y Facturación («les falta pantalla e interacción de detalles»,
// como se pidió). En el `.dc` estos menús y paneles no abren nada, o no existen:
//   - Caja diaria: Acciones → «Editar Comprobante» (el menú es real; el panel, recreado).
//   - Cuentas recaudadoras: el menú Acciones (Seleccionar cuenta / Editar / Borrar), el detalle
//     de movimientos de una cuenta y «Editar cuenta».
//   - Inventario hotel: «Tipos de productos» (+ «Nuevo tipo de producto») y «Depósitos Físicos»
//     (+ «Editar Depósito Físico»).
//   - Facturación: los paneles laterales Filtros y Columnas, y el menú «Más acciones» (···).
// Textos, campos y orden: los de los Jams. Los datos NO: en los Jams se leen clientes y CUIT
// reales, así que se usan los huéspedes, reservas y sucursal ficticios que ya tiene el `.dc`.
// Del menú «Más acciones» se dejaron afuera los ítems internos de Pxsol (Panel de soporte,
// Exportar a Bejerman) y uno ilegible en el Jam.
//
// Cada export es una función que devuelve JS: se evalúa en la página (op «detalle» de cap.mjs) y
// arma su DOM encima de la pantalla real, midiendo dónde está el botón que lo abre.

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#555555", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F2F2F4", ROJO = "#D20A11";

// ── Piezas comunes (estilos copiados del cajón «Nueva Cuenta» del .dc) ──────────────────────
const circulo = (html, extra = "") => `<span style="position:relative;width:50px;height:50px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;${extra}">${html}</span>`;
const cabecera = (titulo, derecha = "") => `
  <div style="flex:none;display:flex;align-items:center;gap:12px;height:78px;padding:0 26px;border-bottom:1px solid ${LINEA};">
    ${circulo(`${ic("X", 21, INK)}<span style="position:absolute;bottom:-6px;right:-4px;font-size:9px;font-weight:700;color:#fff;background:${INK};border-radius:100px;padding:1px 5px;">ESC</span>`)}
    ${circulo(`${ic("RefreshCcw", 20, INK)}<span style="position:absolute;top:-6px;right:-12px;font-size:11px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 6px;">PX</span>`)}
    <span style="font-size:28px;color:${INK};margin-left:8px;">${titulo}</span>
    <span style="margin-left:auto;display:flex;align-items:center;gap:12px;">${derecha}${circulo(ic("BookOpen", 21, INK))}</span>
  </div>`;
const cajon = (id, ancho, titulo, cuerpo, derecha = "") => `
<div id="${id}" class="det-capa" style="position:fixed;inset:0;z-index:9000;display:flex;font-family:var(--font-body);color:${INK};">
  <div style="flex:1;background:rgba(10,10,23,.42);"></div>
  <div style="width:${ancho}px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    ${cabecera(titulo, derecha)}
    <div style="flex:1;min-height:0;overflow:hidden;padding:26px 26px 30px;display:flex;flex-direction:column;gap:26px;">${cuerpo}</div>
  </div>
</div>`;
const tarjeta = (html, pad = "30px 24px 36px") => `<div style="border:1px solid ${BORDE};border-radius:12px;padding:${pad};display:flex;flex-direction:column;gap:30px;">${html}</div>`;
const titulos = (t, sub, n) => `
  <div style="display:flex;align-items:center;gap:22px;">
    ${n ? `<span style="width:64px;height:64px;border-radius:50%;border:1px solid ${BORDE};display:flex;align-items:center;justify-content:center;font-size:32px;flex:none;box-shadow:0 1px 3px rgba(0,0,23,.08);">${n}</span>` : ""}
    <div style="display:flex;flex-direction:column;gap:10px;">
      <span style="font-size:25px;font-weight:700;">${t}</span>
      <span style="font-size:19px;color:${GRIS};">${sub}</span>
    </div>
  </div>`;
const req = `<span style="color:${ROJO};"> *</span>`;
const campo = (valor, { sel = false, cal = false, area = false, ph = false, foco = false } = {}) => `
  <span style="display:flex;align-items:${area ? "flex-start" : "center"};justify-content:space-between;font-size:18px;color:${ph ? "#8A8A93" : INK};background:#fff;border:${foco ? "2px solid #3C8DE0" : "1px solid #C4C4CC"};border-radius:4px;padding:${area ? "17px 18px 34px" : "17px 18px"};">
    <span>${valor}</span>${sel ? ic("ChevronDown", 20, INK) : cal ? ic("CalendarDays", 20, "#8A8A93") : ""}
  </span>`;
const grilla = (filas, col = 408) => `
  <div style="display:grid;grid-template-columns:${col}px 1fr;align-items:center;row-gap:24px;">
    ${filas.map(([k, v]) => `<span style="font-size:19px;font-weight:700;color:${GRIS};">${k}</span>${v}`).join("")}
  </div>`;
const botonRojo = (t, extra = "") => `<span style="align-self:flex-end;font-size:19px;font-weight:700;color:#fff;border-radius:6px;padding:14px 16px;background:${ROJO};${extra}">${t}</span>`;
const sombraMenu = "box-shadow:0 2px 6px rgba(0,0,23,.14),0 12px 32px rgba(0,0,23,.16);";

// Evalúa en la página: borra lo recreado (salvo `conservar`) y agrega el HTML.
const poner = (html, { conservar = false } = {}) => `(() => {
  ${conservar ? "" : "document.querySelectorAll('.det-capa').forEach((e) => e.remove());"}
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)});
  return true;
})()`;
export const limpiar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

// Busca en la página el elemento con texto exacto `t` (el más interno), opcionalmente en la fila
// que contiene `fila`; devuelve su rectángulo. Se inyecta como texto dentro de cada detalle.
const BUSCAR = `const buscar = (t, fila, nth = 0) => {
  const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
  let c = [...document.querySelectorAll('body *')].filter((e) => norm(e.innerText) === t && e.getBoundingClientRect().width > 0);
  c = c.filter((e) => !c.some((o) => o !== e && e.contains(o)));
  if (fila) c = c.filter((e) => { let p = e; while (p && p.getBoundingClientRect().height < 80) { if (norm(p.innerText).includes(fila)) return true; p = p.parentElement; } return false; });
  c.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  if (!c[nth]) throw new Error('no encontré ' + t + ' / ' + fila);
  return c[nth].getBoundingClientRect();
};`;

// Menú desplegable bajo un botón (estilo del menú Acciones real del .dc).
const menuBajo = (id, texto, fila, items, { ancho = 300, alinear = "der" } = {}) => `(() => {
  ${BUSCAR}
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const r = buscar(${JSON.stringify(texto)}, ${JSON.stringify(fila)});
  const left = ${alinear === "der" ? `r.right - ${ancho} + 10` : alinear === "antes" ? `r.left - ${ancho} - 6` : "r.left"};
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(`<div id="${id}" class="det-capa" style="position:fixed;z-index:9000;width:${ancho}px;background:#fff;border-radius:6px;overflow:hidden;font-family:var(--font-body);${sombraMenu}">${items}</div>`)});
  const m = document.getElementById(${JSON.stringify(id)});
  m.style.left = left + 'px'; m.style.top = (r.bottom + 6) + 'px';
  return true;
})()`;
const itemMenu = (icono, t, activo = false) => `<div style="display:flex;align-items:center;gap:16px;padding:20px 22px;${activo ? `background:${FONDO};` : ""}">${ic(icono, 19, INK)}<span style="font-size:18px;color:${INK};">${t}</span></div>`;

// ─────────────────────────────────────────────────────────────────────────────
// CAJA DIARIA · Acciones → Editar Comprobante (fila del 30/04/2026, Factura B, reserva 8810265)
// ─────────────────────────────────────────────────────────────────────────────
export const cajaEditar = () => poner(cajon("det-caja-editar", 1448, "Editar Comprobante", `
  ${tarjeta(`
    ${titulos("Tipo de comprobante y sucursal", "Selecciona de tus sucursales activas para ver los tipos de comprobantes permitidos", 1)}
    ${grilla([
      [`Sucursal de facturacion${req}`, campo("HOTEL INTERNACIONAL S.A. (30-71234567-8)", { sel: true })],
      [`Tipo de comprobante${req}`, campo("Factura B", { sel: true })],
    ], 620)}`)}
  ${tarjeta(`
    ${titulos("Datos del Comprobante", "Ingresa los datos de emisión del comprobante", 2)}
    ${grilla([
      [`Moneda${req}`, campo("Peso Argentino", { sel: true })],
      [`Fecha del comprobante${req}`, campo("30/04/26", { cal: true })],
      ["Asociar a reserva", campo("8810265")],
      ["Observaciones", campo("ALOJAMIENTO", { area: true, foco: true })],
      [`Vencimiento para el pago${req}`, campo("15/05/26", { cal: true })],
    ], 620)}`)}
`));

// ─────────────────────────────────────────────────────────────────────────────
// CUENTAS RECAUDADORAS
// ─────────────────────────────────────────────────────────────────────────────
export const recMenu = (activo) => menuBajo("det-rec-menu", "ACCIONES", "Tarjeta de Crédito Visa",
  itemMenu("MousePointerClick", "Seleccionar cuenta", activo === "sel") + itemMenu("Pencil", "Editar", activo === "editar") + itemMenu("Trash2", "Borrar"),
  { ancho: 290 });

// Movimientos de la cuenta Visa: el último cierra en el saldo que muestra la lista
// ($ 38.450.912,70 al 22/09/2026). Huéspedes y reservas: los ficticios del .dc.
const MOVS = [
  ["22/09/2026", "Pago reserva 11952310", "Pago - Sosa Martina", "156.400,00", ""],
  ["22/09/2026", "Pago reserva 11940001", "Pago - Ferreyra Camila", "180.000,00", ""],
  ["22/09/2026", "Pago reserva 11825036", "Pago - Bidegain Tomás", "207.437,40", ""],
  ["21/09/2026", "Pago reserva 11919661", "Pago - Ovalle Renata", "617.100,00", ""],
  ["21/09/2026", "Comisión tarjeta", "Gasto bancario", "", "38.420,15"],
  ["21/09/2026", "Pago reserva 11572897", "Pago - Peralta Ignacio", "836.102,79", ""],
  ["20/09/2026", "Pago reserva 11822150", "Pago - Saavedra Bruno", "153.578,99", ""],
  ["20/09/2026", "Frigobar hab. 204", "Pago - Ruiz Díaz Malena", "4.000,00", ""],
  ["19/09/2026", "Pago reserva 11861456", "Pago - Toledo Javier", "79.000,00", ""],
];
const num = (s) => (s ? Number(s.replace(/\./g, "").replace(",", ".")) : 0);
const fmt = (n) => n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const conSaldo = (() => {
  let saldo = 38450912.7;
  return MOVS.map((m) => { const fila = [...m, fmt(saldo)]; saldo -= num(m[3]) - num(m[4]); return fila; });
})();

const COLS_MOV = "70px 170px 300px 280px 90px 190px 150px 200px 170px 1fr";
const casilla = (on = false) => `<span style="width:20px;height:20px;border:2px solid ${on ? "#3C8DE0" : "#9A9AA3"};border-radius:3px;display:inline-flex;align-items:center;justify-content:center;background:${on ? "#3C8DE0" : "#fff"};">${on ? ic("Check", 14, "#fff", 3) : ""}</span>`;
export const recDetalle = () => `(() => {
  const el = [...document.querySelectorAll('div')].find((d) => { const r = d.getBoundingClientRect(); return Math.abs(r.left - 112) < 6 && r.width > 1700 && r.top > 80 && r.top < 100 && r.height > 900; });
  if (!el) throw new Error('no encontré el panel de contenido');
  el.style.display = 'block'; el.style.position = 'relative';
  el.innerHTML = ${JSON.stringify(`
  <div style="height:100%;display:flex;flex-direction:column;background:#fff;font-family:var(--font-body);color:${INK};padding:14px 24px 0;">
    <div style="flex:none;display:flex;align-items:center;gap:16px;">
      ${circulo(`${ic("RefreshCcw", 21, "#2B2B33")}<span style="position:absolute;top:-4px;right:-10px;font-size:11px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 6px;">PX</span>`)}
      <span style="font-size:30px;font-weight:500;">Cuentas Recaudadoras - Detalle de movimientos</span>
      <span style="margin-left:auto;display:flex;align-items:center;gap:14px;font-size:16px;font-weight:600;letter-spacing:.02em;">
        <span style="display:flex;align-items:center;gap:8px;color:${ROJO};padding:12px 14px;">MÁS ACCIONES ${ic("ChevronDown", 16, ROJO)}</span>
        <span style="display:flex;align-items:center;gap:10px;background:${FONDO};border-radius:100px;padding:13px 20px;">${ic("ArrowLeft", 18, INK)}VOLVER A CUENTAS RECAUDADORAS</span>
        ${circulo(ic("BookOpen", 21, INK))}
      </span>
    </div>
    <div style="flex:none;font-size:24px;margin:26px 0 22px 4px;">Tarjeta de Crédito Visa (ARS)</div>
    <div style="flex:1;min-height:0;">
      <div style="display:grid;grid-template-columns:${COLS_MOV};align-items:center;height:58px;border-bottom:1px solid ${BORDE};font-size:15.5px;font-weight:700;">
        <span style="padding-left:14px;">${casilla()}</span><span>Fecha</span><span>Concepto</span><span>Operacion</span><span>Estado</span><span>Ingresos</span><span>Egresos</span><span>Saldo</span><span>Usuario</span><span>Acciones</span>
      </div>
      ${conSaldo.map((m) => `
      <div style="display:grid;grid-template-columns:${COLS_MOV};align-items:center;height:62px;border-bottom:1px solid ${BORDE};font-size:15.5px;">
        <span style="padding-left:14px;">${casilla()}</span><span>${m[0]}</span><span>${m[1]}</span><span>${m[2]}</span><span style="color:#9A9AA3;">N/A</span>
        <span>${m[3] ? "+ $ " + m[3] : ""}</span><span>${m[4] ? "- $ " + m[4] : ""}</span><span>$ ${m[5]}</span><span>recepcion</span>
        <span style="display:flex;align-items:center;gap:8px;font-weight:600;letter-spacing:.02em;color:${ROJO};">ACCIONES ${ic("ChevronDown", 15, ROJO)}</span>
      </div>`).join("")}
    </div>
    <div style="flex:none;display:flex;align-items:center;justify-content:flex-end;gap:34px;height:66px;padding-right:26px;border-top:1px solid ${BORDE};font-size:15.5px;color:#777;">
      <span>1 A 9 De 9</span><span>Página 1 De 1</span>
    </div>
  </div>`)};
  return true;
})()`;

export const recEditar = () => poner(cajon("det-rec-editar", 1120, "Editar cuenta: Tarjeta de Crédito Visa", `
  ${tarjeta(`
    ${titulos("Editar cuenta: Tarjeta de Crédito Visa", "Modifica los datos de la cuenta según sea necesario")}
    ${grilla([
      [`Nombre de la Cuenta${req}`, campo("Tarjeta de Crédito Visa", { foco: true })],
      ["Estado", campo("Activa", { sel: true })],
      ["Conectar a AFIP", campo("NO", { sel: true })],
      ["Tipo", campo("Balance", { sel: true })],
      ["Subtipo", campo("Seleccione un tipo (opcional)", { sel: true })],
      ["Soporte", campo("Tarjeta de Crédito", { sel: true })],
    ])}`)}
  ${botonRojo("Guardar Cambios")}
`));

// ─────────────────────────────────────────────────────────────────────────────
// INVENTARIO HOTEL · Tipos de productos y Depósitos físicos
// (cajones apilados sobre el de Inventario, que ocupa desde x = 96)
// ─────────────────────────────────────────────────────────────────────────────
const TIPOS = ["Alojamiento", "Extras de alojamiento", "Actividades", "Bar", "Descuento", "Eventos", "Varios", "Frigobar", "Gift Shop", "Lavandería", "Otros", "Pago", "Restaurant", "Spa"];
const listaTipos = (extra) => `
  <div style="display:flex;align-items:flex-start;justify-content:space-between;">
    <div style="display:flex;flex-direction:column;gap:8px;">
      <span style="font-size:25px;font-weight:700;">Tipos de productos</span>
      <span style="font-size:17px;color:${GRIS};">Gestioná los tipos de productos/consumos de este punto de venta.</span>
    </div>
    <span style="display:flex;align-items:center;gap:8px;background:${ROJO};color:#fff;font-size:17px;font-weight:600;border-radius:6px;padding:11px 16px;margin-top:30px;">${ic("Plus", 18, "#fff")}Nuevo tipo</span>
  </div>
  <div style="border:1px solid ${BORDE};border-radius:8px;overflow:hidden;">
    <div style="display:grid;grid-template-columns:1fr 1fr 140px;padding:0 18px;height:50px;align-items:center;font-size:16px;color:${GRIS};border-bottom:1px solid ${BORDE};"><span>Nombre</span><span>Fecha de creación</span><span style="text-align:right;">Acciones</span></div>
    ${[...(extra ? [[extra, true]] : []), ...TIPOS.map((t) => [t, false])].map(([t, nuevo]) => `
    <div style="display:grid;grid-template-columns:1fr 1fr 140px;padding:0 18px;height:52px;align-items:center;font-size:17px;border-bottom:1px solid #F4F4F6;${nuevo ? "background:#F0F7FF;" : ""}">
      <span>${t}</span><span style="color:${GRIS};">${nuevo ? "24/09/2026" : "No definido"}</span>
      <span style="justify-self:end;">${nuevo
        ? `<span style="display:flex;gap:16px;">${ic("Pencil", 18, INK)}${ic("Trash2", 18, ROJO)}</span>`
        : `<span style="font-size:13px;font-weight:600;background:${FONDO};border-radius:4px;padding:4px 9px;">Sistema</span>`}</span>
    </div>`).join("")}
  </div>`;
export const tiposProductos = (extra) => poner(cajon("det-inv-tipos", 1120, "Tipos de productos", listaTipos(extra)));

export const nuevoTipo = () => `(() => {
  document.getElementById('det-inv-tipos-modal')?.remove();
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(`
  <div id="det-inv-tipos-modal" class="det-capa" style="position:fixed;top:0;bottom:0;left:800px;right:0;z-index:9100;background:rgba(10,10,23,.55);display:flex;align-items:center;justify-content:center;font-family:var(--font-body);color:${INK};">
    <div style="width:560px;background:#fff;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,23,.35);padding:26px 28px 24px;display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:22px;font-weight:600;">Nuevo tipo de producto</span>${ic("X", 20, GRIS)}</div>
      <span style="font-size:16px;font-weight:600;margin-top:10px;">Nombre <span style="color:${ROJO};">*</span></span>
      <span style="font-size:18px;border:2px solid ${ROJO};border-radius:6px;padding:14px 16px;">Vinoteca<span style="display:inline-block;width:2px;height:20px;background:${INK};vertical-align:middle;margin-left:1px;"></span></span>
      <span style="align-self:flex-end;font-size:14px;color:${GRIS};">8/100 caracteres</span>
      <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:8px;">
        <span style="font-size:17px;border:1px solid ${BORDE};border-radius:6px;padding:11px 18px;">Cancelar</span>
        <span style="font-size:17px;font-weight:600;color:#fff;background:${ROJO};border-radius:6px;padding:11px 18px;">Crear tipo</span>
      </div>
    </div>
  </div>`)});
  return true;
})()`;

const DEPOSITOS = [["Depósito central", "compras@hotel.com"], ["Bodega", "Sin email"]];
export const depositos = () => poner(cajon("det-inv-dep", 1120, "Depósitos Físicos", `
  <div style="border:1px solid ${BORDE};border-radius:12px;padding:6px 24px 10px;">
    <div style="display:grid;grid-template-columns:1fr 1fr 90px;height:62px;align-items:center;font-size:18px;font-weight:700;border-bottom:1px solid ${BORDE};"><span>Nombre</span><span>Email de Notificaciones</span><span></span></div>
    ${DEPOSITOS.map(([n, e]) => `
    <div style="display:grid;grid-template-columns:1fr 1fr 90px;height:64px;align-items:center;font-size:18px;border-bottom:1px solid #F4F4F6;">
      <span>${n}</span><span style="color:${e === "Sin email" ? "#9A9AA3" : INK};">${e}</span>
      <span style="display:flex;gap:22px;justify-content:flex-end;">${ic("Pencil", 19, INK)}${ic("Trash2", 19, ROJO)}</span>
    </div>`).join("")}
  </div>`, `<span style="font-size:18px;font-weight:600;color:#fff;background:${ROJO};border-radius:6px;padding:12px 16px;">Nuevo Depósito</span>`));

export const depositoEditar = () => poner(`
<div id="det-inv-dep-editar" class="det-capa" style="position:fixed;inset:0;z-index:9100;display:flex;font-family:var(--font-body);color:${INK};">
  <div style="flex:1;background:rgba(10,10,23,.30);"></div>
  <div style="width:1000px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    ${cabecera("Editar Depósito Físico")}
    <div style="padding:26px;display:flex;flex-direction:column;gap:26px;">
      ${tarjeta(grilla([
        ["Nombre del Depósito", campo("Bodega")],
        [`<span style="display:inline-flex;align-items:center;gap:10px;">Email de Notificaciones ${ic("Info", 18, "#3C8DE0")}</span>`, campo("sommelier@hotel.com", { foco: true })],
      ], 360), "26px 24px 30px")}
      ${botonRojo("Guardar Cambios")}
    </div>
  </div>
</div>`, { conservar: true });

// ─────────────────────────────────────────────────────────────────────────────
// FACTURACIÓN · paneles laterales y «Más acciones»
// ─────────────────────────────────────────────────────────────────────────────
// Panel a la izquierda de la barrita vertical «Columnas / Filtros» del .dc.
const panelLateral = (id, html) => `(() => {
  ${BUSCAR}
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const tab = buscar('Columnas');
  const cab = buscar('Arrastre aquí para establecer los grupos de filas');
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(`<div id="${id}" class="det-capa" style="position:fixed;z-index:9000;width:380px;background:#fff;border-left:1px solid ${BORDE};box-shadow:-10px 0 30px rgba(0,0,23,.08);font-family:var(--font-body);color:${INK};display:flex;flex-direction:column;overflow:hidden;">${html}</div>`)});
  const p = document.getElementById(${JSON.stringify(id)});
  const rail = tab.left - 14;
  p.style.left = (rail - 380) + 'px'; p.style.top = (cab.bottom + 12) + 'px'; p.style.bottom = '78px';
  return true;
})()`;
const buscador = (ph = "Buscar...") => `<span style="display:flex;align-items:center;gap:10px;height:42px;border:1px solid ${BORDE};border-radius:4px;padding:0 12px;color:#999;font-size:16px;">${ic("Search", 16, "#999")}${ph}</span>`;
const CAMPOS_FILTRO = ["Fecha del Comprobante (imputación)", "Nº Reserva", "Tipo de Comprobante", "Nº Comprobante", "Nombre", "Apellido", "Nombre o Razón Social", "Descripción", "Total", "Moneda", "Estado", "Número de identificación", "Sucursal de Facturación"];
export const facFiltros = (valor) => panelLateral("det-fac-filtros", `
  <div style="padding:14px 16px;border-bottom:1px solid ${BORDE};">${buscador()}</div>
  <div style="padding:6px 16px;display:flex;flex-direction:column;">
    ${CAMPOS_FILTRO.map((c) => c === "Nº Reserva" ? `
      <span style="display:flex;align-items:center;gap:10px;height:40px;font-size:16px;font-weight:600;">${ic("ChevronDown", 16, INK)}${c}</span>
      <div style="display:flex;flex-direction:column;gap:10px;padding:4px 0 12px 26px;">
        <span style="display:flex;align-items:center;justify-content:space-between;height:40px;border:1px solid ${BORDE};border-radius:4px;padding:0 12px;font-size:15px;">Contiene ${ic("ChevronDown", 15, INK)}</span>
        <span style="display:flex;align-items:center;gap:10px;height:40px;border:${valor ? "2px solid #3C8DE0" : `1px solid ${BORDE}`};border-radius:4px;padding:0 12px;font-size:15px;color:${valor ? INK : "#999"};">${ic("Search", 15, "#999")}${valor || "Filtro..."}</span>
      </div>` : `
      <span style="display:flex;align-items:center;gap:10px;height:40px;font-size:16px;font-weight:600;">${ic("ChevronRight", 16, INK)}${c}</span>`).join("")}
  </div>`);

// Deja en la tabla sólo las filas de la reserva `valor` (el filtro aplicado).
export const facFiltrar = (valor) => String.raw`(() => {
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const cel = [...document.querySelectorAll('body *')].filter((e) => e.children.length === 0 && /^\d{2}\/\d{2}\/2026$/.test(norm(e.innerText)) && e.getBoundingClientRect().left < 400 && e.getBoundingClientRect().top > 200);
  const filas = new Set(cel.map((c) => { let f = c; while (f.parentElement && f.parentElement.getBoundingClientRect().height < 80) f = f.parentElement; return f; }));
  let n = 0;
  filas.forEach((f) => { if (norm(f.innerText).includes(${JSON.stringify(valor)})) n++; else f.style.display = 'none'; });
  [...document.querySelectorAll('body *')].forEach((e) => { if (e.children.length) return; const t = norm(e.innerText); if (/^1-50 de \d+/.test(t)) e.textContent = '1-' + n + ' de ' + n; if (/^Página 1 de \d+/.test(t)) e.textContent = 'Página 1 de 1'; if (/^Filas: \d+/.test(t)) e.textContent = 'Filas: ' + n; });
  return n;
})()`;

const COLUMNAS = [["Fecha del Comprobante (impu...", true], ["Nº Reserva", true], ["Tipo de Comprobante", true], ["Nº Comprobante", true], ["Nombre", false], ["Apellido", false], ["Nombre o Razón Social", true], ["Descripción", true]];
const zona = (icono, t, sub) => `
  <div style="padding:12px 16px;border-top:1px solid ${BORDE};">
    <span style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600;">${ic(icono, 16, INK)}${t}</span>
    <span style="display:block;margin-top:10px;border:1px dashed #C4C4CC;border-radius:4px;padding:12px;font-size:14px;color:${GRIS};text-align:center;">${sub}</span>
  </div>`;
export const facColumnas = () => panelLateral("det-fac-columnas", `
  <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid ${BORDE};">
    <span style="width:40px;height:22px;border-radius:100px;background:#E4E4E7;display:flex;align-items:center;padding:0 3px;"><span style="width:16px;height:16px;border-radius:50%;background:#fff;"></span></span>
    <span style="font-size:17px;">Modo Pivot</span>
  </div>
  <div style="padding:12px 16px;display:flex;flex-direction:column;gap:4px;">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">${casilla(false)}<span style="flex:1;">${buscador()}</span></div>
    ${COLUMNAS.map(([c, on]) => `<span style="display:flex;align-items:center;gap:12px;height:38px;font-size:16px;">${casilla(on)}${ic("GripVertical", 16, "#9A9AA3")}${c}</span>`).join("")}
  </div>
  ${zona("Rows3", "Grupos de Filas", "Arrastre aquí para establecer los grupos de filas")}
  ${zona("Sigma", "Valores", "Arrastre aquí para agregar")}`);

const SEC = (t) => `<div style="padding:14px 20px 6px;font-size:15px;color:${GRIS};">${t}</div>`;
const IT = (icono, t) => `<div style="display:flex;align-items:center;gap:14px;padding:10px 20px;font-size:17px;">${ic(icono, 18, INK)}${t}</div>`;
export const facMas = () => menuBajo("det-fac-mas", "Nuevo Comprobante", null, `
  <div style="padding:8px 0;">
    ${IT("Building2", "Gestionar sucursales")}
    ${IT("ListChecks", "Motivos de nota de crédito")}
    <div style="height:1px;background:${BORDE};margin:8px 0;"></div>
    ${SEC("Comprobantes")}
    ${IT("FileSearch", "Auditoría de Comprobantes")}
    ${IT("FileText", "Generar RG 3685 / CITI")}
    ${IT("FileArchive", "Descargar comprobantes generados en ZIP")}
    <div style="height:1px;background:${BORDE};margin:8px 0;"></div>
    ${SEC("Informes")}
    ${IT("FileText", "Comprobantes de compra")}
    ${IT("FileText", "Comprobantes de compra fiscales")}
    ${IT("FileText", "Comprobantes de venta")}
    ${IT("FileText", "Comprobantes de venta fiscales")}
    ${IT("FileClock", "Reservas pendientes de facturar")}
  </div>`, { ancho: 460, alinear: "antes" });

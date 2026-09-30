// ERP + Punto de Venta (30/09/2026): recorrido con clics reales por el 11 y los estados recreados
// de scripts/recreadas/erppos.mjs. Cada «fly*» es el flyout abierto sobre la pantalla anterior.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 440, as }];
const js = (e) => ["js", "erppos.mjs", e];
const rect = (as, q) => ["rect", as, q];
export const ESCENARIOS = {
  erppos: [
    ["abrir", PMS], rect("railServ", { contains: "Servicios", maxX: 112 }), rect("railAdmin", { contains: "Adminis", maxX: 112 }), ["shot", "inicio"],
    rail("Servicios"), rect("flyMenu", { text: "Carta / Menú", minX: 112, maxX: 440 }), ["shot", "flyInicio"],
    fly("Carta / Menú"), rect("kpiSinStock", { text: "Sin stock", maxY: 400 }), rect("btnNuevoMenu", { text: "Nuevo menú" }), ["shot", "menu"],
    ["click", { text: "Nuevo menú" }], js("nuevoMenu"), rect("btnCrearMenu", { sel: '[data-erp="crearMenu"]' }), ["shot", "nuevoMenu"],
    js("menuCreado"), ["shot", "menuCreado"],
    js("limpiar"), rail("Servicios"), rect("flyMesas", { text: "Plano de mesas", minX: 112, maxX: 440 }), ["shot", "flyMenuSel"],
    fly("Plano de mesas"), rect("mesa1", { text: "Mesa 1" }), ["shot", "mesas"],
    js("mesaAbierta"), rect("btnEnviar", { sel: '[data-erp="enviar"]' }), rect("itemNuevo", { sel: '[data-erp="itemNuevo"]' }), ["shot", "mesaAbierta"],
    js("mesaEnviada"), rect("btnCargaHab", { sel: '[data-erp="cargaHab"]' }), ["shot", "mesaEnviada"],
    js("limpiar"), rail("Servicios"), rect("flyRoom", { text: "Room Service", minX: 112, maxX: 440 }), ["shot", "flyMesas"],
    fly("Room Service"), rect("filaR2291", { text: "#R-2291" }), ["shot", "room"],
    js("pedidoNuevo"), rect("btnAceptar", { sel: '[data-erp="aceptar"]' }), ["shot", "pedidoNuevo"],
    js("pedidoAceptado"), ["shot", "pedidoAceptado"],
    js("limpiar"), rail("Servicios"), rect("flyDesp", { text: "Puntos de despacho", minX: 112, maxX: 440 }), ["shot", "flyRoom"],
    fly("Puntos de despacho"), rect("cocina", { text: "Cocina caliente" }), ["shot", "despacho"],
    rail("Servicios"), rect("flyInsumos", { text: "Inventario", minX: 112, maxX: 440 }), ["shot", "flyDesp"],
    fly("Inventario"), rect("bajoMin", { text: "Bajo mínimo", minY: 400 }), ["shot", "insumos"],
    rail("Servicios"), rect("flyQR", { text: "QRs", minX: 112, maxX: 440 }), ["shot", "flyInsumos"],
    fly("QRs"), rect("btnCrearQR", { text: "Crear QR" }), ["shot", "qrs"],
    ["click", { text: "Crear QR" }], js("crearQR"), rect("btnCrearQR2", { sel: '[data-erp="crearQR"]' }), ["shot", "crearQR"],
    js("limpiar"), rail("Servicios"), rect("flyMozos", { text: "Mozos", minX: 112, maxX: 440 }), ["shot", "flyQRs"],
    fly("Mozos"), ["shot", "mozos"],
    rail("Adminis"), rect("flyProv", { text: "Proveedores", minX: 112, maxX: 440 }), ["shot", "flyMozos"],
    fly("Proveedores"), rect("vencida", { text: "Vencida" }), ["shot", "proveedores"],
  ],
};

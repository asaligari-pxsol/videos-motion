// Rects extra para el video de adopción Pxsol IA (posiciones en el layout 1920×1080).
const PMS = "11%20Navegador%20PMS.dc.html";
const M = "pxsolia.mjs";
const s = (as, sel) => ["rect", as, { sel }];
const c = (as, q) => ["rect", as, q];
const pantalla = (exp) => [["abrir", PMS], ["js", M, exp]];
export const ESCENARIOS = {
  "pxsolia-rects": [
    ...pantalla("chat"), c("respuesta", { contains: "Listo, Lucía" }), c("activaChat", { text: "Activa", minX: 1200 }), c("primeraEj", { contains: "La primera ejecución" }), s("tarjetaRutina", '[data-r="tarjetaRutina"]'), c("pedido", { contains: "Armá una rutina que revise" }),
    ...pantalla("rutinas"), s("rutina2", '[data-r="rutina-2"]'), s("rutina1", '[data-r="rutina-1"]'), c("activaR2", { text: "Activa", nth: 1 }),
    ...pantalla("ejecuciones"), s("ej0", '[data-r="ej-0"]'), s("ej1", '[data-r="ej-1"]'), s("ej2", '[data-r="ej-2"]'), s("ej3", '[data-r="ej-3"]'), c("exitosa0", { text: "Exitosa", nth: 0 }),
    ...pantalla("ejecucion"), s("entrega", '[data-r="entrega"]'), c("fila1", { text: "Martina Sosa" }), c("fila2", { text: "Tomás Bidegain" }), c("fila3", { text: "Bruno Saavedra" }), c("fila4", { text: "Ignacio Peralta" }), c("total", { contains: "Total pendiente de cobro" }), c("titulo", { text: "Control de pagos pendientes" }), c("exitosaE", { text: "Exitosa" }),
    ...pantalla("oficina"), c("oficinaTit", { text: "Oficina" }), c("rec", { text: "Recepción" }), c("sofia", { text: "Sofía" }),
    ...pantalla("baseConocimiento"), s("tabAuditar", '[data-r="tab-Auditar"]'),
    ...pantalla("auditarLista"), c("cuna", { contains: "¿Tienen cuna para bebés" }), s("responder0", '[data-r="responder-0"]'),
    ...pantalla("auditarRespuesta"), c("respCuna", { contains: "Sí, tenemos cunas" }), s("guardar", '[data-r="guardar"]'),
  ],
};

// Pxsol IA (30/09): la app recreada de scripts/recreadas/pxsolia.mjs dentro del cromo del 11.
// Cada pantalla se abre sobre un PMS recién cargado (flyout cerrado) y se inyecta en el panel.
const PMS = "11%20Navegador%20PMS.dc.html";
const M = "pxsolia.mjs";
const r = (as, sel) => ["rect", as, { sel: `[data-r="${sel}"]` }];
const pantalla = (exp) => [["abrir", PMS], ["js", M, exp]];

export const ESCENARIOS = {
  pxsolia: [
    ["abrir", PMS], ["rect", "railIA", { contains: "Pxsol IA", maxX: 112 }], ["shot", "inicioPms"],
    ["click", { contains: "Pxsol IA", maxX: 112 }], ["js", M, "fly"],
    ["rect", "flyIA", { sel: '[data-item="Pxsol IA"]' }], ["rect", "flyAgentes", { sel: '[data-item="Agentes"]' }],
    ["rect", "flyBase", { sel: '[data-item="Bases de Conocimiento"]' }], ["rect", "flyRutinas", { sel: '[data-item="Rutinas"]' }],
    ["shot", "fly"],
    ...pantalla("inicioVacio"), r("input", "input"), r("selAgente", "selAgente"), ["shot", "inicio"],
    ...pantalla("inicioTexto"), r("selAgente2", "selAgente"), ["shot", "texto"],
    ...pantalla("inicioMenu"), r("menuOperaciones", "menu-Operaciones"), ["shot", "menu"],
    ...pantalla("inicioEscrito"), r("enviar", "enviar"), ["shot", "escrito"],
    ...pantalla("chat"), r("tarjetaRutina", "tarjetaRutina"), r("verRutina", "verRutina"), r("latAgentes", "lat-Agentes"), ["shot", "chat"],
    ...pantalla("agentes"), r("btnCrear", "btnCrear"), r("btnOficina", "btnOficina"), ["shot", "agentes"],
    ["js", M, "crear", "vacio"], ["shot", "crearVacio"],
    ["js", M, "crear", "lleno"], r("chibiSofia", "chibi-customer-experience"), r("btnSiguiente", "btnSiguiente"), ["shot", "crearLleno"],
    ["js", M, "crear", "mision"], ["shot", "crearMision"],
    ["js", M, "crear", "habilidades"], r("btnCrearAgente", "btnSiguiente"), ["shot", "crearHab"],
    ["js", M, "cerrar"],
    ...pantalla("agentesSofia"), r("btnOficina2", "btnOficina"), ["shot", "agentesSofia"],
    ...pantalla("oficina"), ["shot", "oficina"],
    ...pantalla("rutinas"), r("rutina1", "rutina-1"), r("hist1", "hist-1"), ["shot", "rutinas"],
    ...pantalla("ejecuciones"), r("ej0", "ej-0"), ["shot", "ejecuciones"],
    ...pantalla("ejecucion"), r("entrega", "entrega"), ["shot", "ejecucion"],
    ...pantalla("baseConocimiento"), r("tabAuditar", "tab-Auditar"), ["shot", "base"],
    ...pantalla("auditarLista"), r("responder0", "responder-0"), ["shot", "auditar"],
    ...pantalla("auditarRespuesta"), r("guardar", "guardar"), ["shot", "auditarResp"],
  ],
};

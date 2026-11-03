// Video de adopción Pxsol IA (02/11): las mismas pantallas de `pxsolia`, sin el flyout del menú,
// para capturar a 4x (CAP_DPR=4 CAP_OUT=cap4) y poder acercar la cámara sin perder nitidez en 4K.
const PMS = "11%20Navegador%20PMS.dc.html";
const M = "pxsolia.mjs";
const r = (as, sel) => ["rect", as, { sel: `[data-r="${sel}"]` }];
const pantalla = (exp) => [["abrir", PMS], ["js", M, exp]];

export const ESCENARIOS = {
  "pxsolia-video": [
    ...pantalla("inicioVacio"), r("input", "input"), r("selAgente", "selAgente"), ["shot", "inicio"],
    ...pantalla("inicioMenu"), r("menuOperaciones", "menu-Operaciones"), ["shot", "menu"],
    ...pantalla("inicioEscrito"), r("enviar", "enviar"), ["shot", "escrito"],
    ...pantalla("chat"), r("tarjetaRutina", "tarjetaRutina"), r("verRutina", "verRutina"), ["shot", "chat"],
    ...pantalla("oficina"), ["shot", "oficina"],
    ...pantalla("rutinas"), r("rutina1", "rutina-1"), r("hist1", "hist-1"), ["shot", "rutinas"],
    ...pantalla("ejecuciones"), r("ej0", "ej-0"), ["shot", "ejecuciones"],
    ...pantalla("ejecucion"), r("entrega", "entrega"), ["shot", "ejecucion"],
    ...pantalla("baseConocimiento"), r("tabAuditar", "tab-Auditar"), ["shot", "base"],
    ...pantalla("auditarLista"), r("responder0", "responder-0"), ["shot", "auditar"],
    ...pantalla("auditarRespuesta"), r("guardar", "guardar"), ["shot", "auditarResp"],
  ],
};

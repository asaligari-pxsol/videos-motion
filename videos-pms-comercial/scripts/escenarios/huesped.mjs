// Huésped+ (30/09/2026): pantallas reales del 11 con clics reales desde el rail y el flyout, y
// las interacciones recreadas de scripts/recreadas/huesped.mjs.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = () => ["click", { contains: "Huesped", maxX: 112 }];
const fly = (t) => ["click", { text: t, minX: 112, maxX: 440 }];
const js = (exp, arg) => ["js", "huesped.mjs", exp, arg];
const ir = (t) => [["abrir", PMS], rail(), js("sinEncuestas"), fly(t)];
const FLY = ["Hotel Directory", "Mensajes", "Tareas", "Housekeeping", "Mantenimiento", "Llave digital"];

export const ESCENARIOS = {
  huesped: [
    ["abrir", PMS], ["rect", "railHp", { contains: "Huesped", maxX: 112 }], ["shot", "inicio"],
    rail(), js("sinEncuestas"), ...FLY.map((t, i) => ["rect", `fly${i}`, { text: t, minX: 112, maxX: 440 }]), ["shot", "fly"],
    fly("Hotel Directory"), ["rect", "secWifi", { text: "Wi-Fi", maxX: 450 }], ["rect", "secciones", { text: "SECCIONES" }], ["shot", "dir"],
    js("dirWifi"), ["rect", "btnQR", { text: "Ver QR" }], ["rect", "btnPublicar", { text: "Publicar cambios" }], ["shot", "dirWifi"],
    js("dirQR"), ["rect", "btnDescargar", { sel: '[data-btn="descargar"]' }], ["shot", "dirQR"],
    js("dirPublicado"), ["shot", "dirPublicado"],
    js("limpiar"), rail(), js("sinEncuestas"), ["shot", "flyDir"],
    ...ir("Mensajes"), js("mensajesFix"), ["rect", "btnNuevoAviso", { text: "Nuevo aviso" }], ["shot", "mensajes"],
    js("avisoCajon", false), ["rect", "inTitulo", { sel: '[data-campo="titulo"]' }], ["shot", "avisoVacio"],
    js("avisoCajon", true), ["rect", "btnProgramar", { sel: '[data-btn="guardar"]' }], ["shot", "avisoLleno"],
    js("limpiar"), js("avisoCreado"), ["wheel", [1000, 700, 420]], ["rect", "filaTango", { text: "Show de tango en el lobby a las 21 h" }], ["shot", "avisoCreado"],
    js("limpiar"), rail(), js("sinEncuestas"), ["shot", "flyMensajes"],
    ...ir("Tareas"), ["rect", "btnNuevaTarea", { text: "Nueva tarea" }], ["shot", "tareas"],
    js("tareaCajon", false), ["rect", "inTarea", { sel: '[data-campo="tarea"]' }], ["shot", "tareaVacia"],
    js("tareaCajon", true), ["rect", "btnCrearTarea", { sel: '[data-btn="guardar"]' }], ["shot", "tareaLlena"],
    js("limpiar"), js("tareaCreada"), ["shot", "tareaCreada"],
    js("limpiar"), rail(), js("sinEncuestas"), ["shot", "flyTareas"],
    ...ir("Housekeeping"), js("hkIniciales"), ["rect", "hab402", { text: "402" }], ["shot", "hk"],
    js("limpiar"), rail(), js("sinEncuestas"), ["shot", "flyHk"],
    ...ir("Llave digital"), ["rect", "libre105", { text: "Libre" }], ["rect", "btnSync", { text: "Sincronizar cerraduras" }], ["shot", "llave"],
    js("llaveSync"), ["shot", "llaveSync"],
    js("llaveCajon"), ["rect", "btnEnviarLlave", { sel: '[data-btn="guardar"]' }], ["shot", "llaveCajon"],
    js("limpiar"), js("llaveCreada"), ["shot", "llaveCreada"],
  ],
};

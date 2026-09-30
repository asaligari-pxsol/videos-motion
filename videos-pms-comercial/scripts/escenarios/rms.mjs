// RMS (30/09/2026): pantallas reales del 11 con clics reales desde el rail y el flyout, y las
// interacciones recreadas de scripts/recreadas/rms.mjs.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (as) => ["click", { contains: "RMS", maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 440, as }];
const js = (exp, arg) => ["js", "rms.mjs", exp, arg];
const ir = (t) => [["abrir", PMS], rail(), fly(t)];
const FLY = ["Puesta en marcha", "Diario", "Grilla de decisión", "Reglas", "Presupuesto", "Agente IA", "Set competitivo", "Configuración", "Planes"];

export const ESCENARIOS = {
  rms: [
    ["abrir", PMS], ["rect", "railRms", { contains: "RMS", maxX: 112 }], ["shot", "inicio"],
    rail(), ...FLY.map((t, i) => ["rect", `fly${i}`, { text: t, minX: 112, maxX: 440 }]), ["shot", "fly"],
    fly("Puesta en marcha"), ["rect", "btnRevisar", { text: "Revisar reglas" }], ["rect", "paso5", { text: "Revisá tus reglas" }], ["shot", "puesta"],
    js("limpiar"), rail(), ["shot", "flyPuesta"],
    ...ir("Diario"), ["rect", "pace", { text: "Pace de revenue vs STLY" }], ["shot", "diario"],
    js("limpiar"), rail(), ["shot", "flyDiario"],
    ...ir("Grilla de decisión"), ["shot", "grilla"],
    ["rect", "up1", { sel: '[data-icon="thumbs-up"]', nth: 0 }], ["rect", "sug2", { text: "USD 54" }],
    js("decision", "aceptada"), ["shot", "aceptada"],
    js("decision", "editando"), ["rect", "okEdit", { sel: '[data-btn="okEdit"]' }], ["shot", "editando"],
    js("decision", "corregida"), ["shot", "corregida"],
    js("limpiar"), rail(), ["shot", "flyGrilla"],
    ...ir("Reglas"), ["rect", "btnNuevaRegla", { text: "Nueva regla" }], ["shot", "reglas"],
    js("reglaCajon", false), ["rect", "inNombre", { sel: '[data-campo="nombre"]' }], ["shot", "reglaVacia"],
    js("reglaCajon", true), ["rect", "btnCrear", { sel: '[data-btn="guardar"]' }], ["shot", "reglaLlena"],
    js("limpiar"), js("reglaCreada"), ["shot", "reglaCreada"],
    js("limpiar"), rail(), ["shot", "flyReglas"],
    ...ir("Set competitivo"), ["rect", "btnAgregar", { text: "Agregar competidor" }], ["shot", "comp"],
    js("limpiar"), rail(), ["shot", "flyComp"],
    ...ir("Presupuesto"), ["rect", "octubre", { text: "Octubre" }], ["shot", "presu"],
    js("limpiar"), rail(), ["shot", "flyPresu"],
    ...ir("Configuración"), ["rect", "techoSJ", { text: "USD 118" }], ["rect", "btnGuardarCfg", { text: "Guardar cambios" }], ["shot", "config"],
    js("configEditar", "editando"), ["shot", "configEditando"],
    js("configEditar", "guardado"), ["shot", "configGuardado"],
    js("limpiar"), rail(), ["shot", "flyConfig"],
    ...ir("Agente IA"), ["rect", "btnConfigAgente", { text: "Configurar agente" }], ["shot", "agente"],
    js("agenteCajon"), ["rect", "btnGuardarAgente", { sel: '[data-btn="guardar"]' }], ["shot", "agenteCajon"],
    js("limpiar"), rail(), ["shot", "flyAgente"],
    ...ir("Planes"), ["rect", "planPro", { text: "Tu plan" }], ["shot", "planes"],
  ],
};

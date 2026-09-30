// Channel Manager (30/09/2026): capturas del corto «Channel». Pantallas reales del 11 (inicio,
// flyout Reservas, Tarifas y Disponibilidad, Escenarios) + recreadas de scripts/recreadas/channel.mjs.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 440, as }];
const rectFly = (t, as) => ["rect", as, { text: t, minX: 112, maxX: 440 }];
const js = (exp, arg) => ["js", "channel.mjs", exp, arg];
const btn = (k, as) => ["rect", as, { sel: `[data-btn="${k}"]` }];

export const ESCENARIOS = {
  channel: [
    ["abrir", PMS], ["rect", "railReservas", { contains: "Reservas", maxX: 112 }], ["shot", "inicio"],
    rail("Reservas"), rectFly("Canales de venta", "flyCanales"), rectFly("Tarifas y Disponibilidad", "flyTarifas"),
    rectFly("Escenarios", "flyEscenarios"), rectFly("Acuerdos de Venta", "flyAcuerdos"), ["shot", "fly"],
    fly("Canales de venta"), js("canales"), btn("agregar", "btnAgregar"),
    ["rect", "zonaDist", { sel: '[data-zona="distribucion"]' }], ["shot", "canales"],
    js("conexion"), ["rect", "otaAgoda", { sel: '[data-ota="agoda"]' }], ["shot", "conexion"],
    js("conexion", "agoda"), btn("conectar", "btnConectar"), ["shot", "conexionSel"],
    js("canales", true), ["rect", "filaAgoda", { sel: '[data-fila="agoda"]' }], ["shot", "canalesAgoda"],
    // Tarifas y Disponibilidad (real) → Edición múltiple (recreada)
    ["abrir", PMS], rail("Reservas"), ["shot", "fly2"], fly("Tarifas y Disponibilidad"),
    ["rect", "btnEditar", { text: "EDITAR" }], ["rect", "celda25", { text: "268,00 US$" }], ["shot", "tarifas"],
    js("edicion", 1), ["shot", "edicion1"],
    js("edicion", 2), btn("revisar", "btnRevisar"), ["shot", "edicion2"],
    js("limpiarCapas"), js("tarifasAplicadas"), ["rect", "celda25b", { text: "308,20 US$" }],
    js("toastTarifas"), ["shot", "tarifasOk"],
    // Escenarios (real) → Aplicar escenario (recreado)
    js("limpiarCapas"), rail("Reservas"), ["shot", "fly3"], fly("Escenarios"),
    ["rect", "btnAplicarEsc", { contains: "Aplicar escenario" }], ["shot", "escenarios"],
    js("aplicarEscenario"), btn("aplicar", "btnAplicar"), ["shot", "aplicar"],
    js("limpiarCapas"), js("escenarioAplicado"), ["rect", "filaNueva", { sel: '[data-fila="nueva"]' }], js("toastEscenario"), ["shot", "escenariosOk"],
    // Acuerdos de venta (recreado) → Nuevo acuerdo
    js("limpiarCapas"), rail("Reservas"), ["shot", "fly4"], fly("Acuerdos de Venta"), js("acuerdos"), btn("nuevo", "btnNuevo"), ["shot", "acuerdos"],
    js("nuevoAcuerdo"), btn("crear", "btnCrear"), ["shot", "nuevoAcuerdo"],
    js("acuerdos", true), ["rect", "cardNueva", { sel: '[data-card="nuevo"]' }], ["shot", "acuerdosOk"],
  ],
};

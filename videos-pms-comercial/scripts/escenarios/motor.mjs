// Motor de Reservas (30/09/2026): capturas del corto «Motor». Pantallas reales del 11 (inicio,
// flyout Reservas, Todas las Reservas) + recreadas de scripts/recreadas/motor.mjs.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 440, as }];
const rectFly = (t, as) => ["rect", as, { text: t, minX: 112, maxX: 440 }];
const js = (exp, arg) => ["js", "motor.mjs", exp, arg];
const btn = (k, as) => ["rect", as, { sel: `[data-btn="${k}"]` }];

export const ESCENARIOS = {
  motor: [
    ["abrir", PMS], ["rect", "railReservas", { contains: "Reservas", maxX: 112 }], ["shot", "inicio"],
    rail("Reservas"), rectFly("Promociones y Vouchers", "flyPromos"), rectFly("Motor de reservas", "flyMotor"), rectFly("Todas las Reservas", "flyTodas"), ["shot", "fly"],
    // Promociones y Vouchers (recreado de la grabación)
    fly("Promociones y Vouchers"), js("promos"), btn("crear", "btnCrear"), ["shot", "promos"],
    js("queCrear", "arriba"), ["shot", "queCrear"],
    js("queCrear", "plantillas"), ["rect", "plCodigo", { sel: '[data-plantilla="codigo"]' }], ["shot", "plantillas"],
    js("formCodigo"), btn("guardar", "btnGuardar"), ["shot", "codigo"],
    js("promos", true), ["rect", "filaNueva", { sel: '[data-fila="nueva"]' }], js("toastPromo"), ["shot", "promosOk"],
    // Motor en el sitio del hotel
    ["abrir", PMS], rail("Reservas"), ["shot", "fly2"],
    js("sitio"), ["rect", "buscador", { sel: '[data-zona="buscador"]' }], ["shot", "sitio"],
    js("sitio", true), btn("tarifas", "btnTarifas"), ["shot", "sitioLleno"],
    js("resultados"), ["rect", "habSuperior", { sel: '[data-hab="superior"]' }], btn("reservar", "btnReservar"), ["shot", "resultados"],
    js("checkout"), ["rect", "resumen", { sel: '[data-zona="resumen"]' }], btn("confirmar", "btnConfirmar"), ["shot", "checkout"],
    js("confirmada"), ["shot", "confirmada"],
    // De vuelta en el PMS: Todas las Reservas (real) con la reserva nueva arriba
    ["abrir", PMS], rail("Reservas"), fly("Todas las Reservas"),
    js("reservaNueva"), ["rect", "filaNuevaRes", { sel: '[data-fila="nueva"]' }], js("toastReserva"), ["shot", "reservas"],
  ],
};

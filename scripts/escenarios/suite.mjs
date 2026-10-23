// Suite de marketing (07/10/2026, corrección): el recorrido termina en la web del hotel con
// el motor de reservas. Son las recreadas del corto «Motor» (scripts/recreadas/motor.mjs) con el
// hotel renombrado a «Hotel Bahía Serena», igual que el resto del video.
const PMS = "11%20Navegador%20PMS.dc.html";
const js = (exp, arg) => ["js", "motor.mjs", exp, arg];
const btn = (k, as) => ["rect", as, { sel: `[data-btn="${k}"]` }];
const ren = ["js", "studio.mjs", "renombrar"];

export const ESCENARIOS = {
  suite: [
    ["abrir", PMS],
    js("sitio", true), ren, ["rect", "buscador", { sel: '[data-zona="buscador"]' }], btn("tarifas", "btnTarifas"), ["wait", 400], ["shot", "sitio"],
    js("resultados"), ren, ["rect", "habSuperior", { sel: '[data-hab="superior"]' }], btn("reservar", "btnReservar"), ["wait", 400], ["shot", "resultados"],
    js("checkout"), ren, ["rect", "resumen", { sel: '[data-zona="resumen"]' }], btn("confirmar", "btnConfirmar"), ["wait", 400], ["shot", "checkout"],
  ],
};

// Tarifas y Disponibilidad v2 (20/10/2026): la pantalla nueva de Producto, recreada en el cromo real
// del 11 (scripts/recreadas/tyd2.mjs). Para el kit de lanzamiento de Channel Q4.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 440, as }];
const js = (exp, arg) => ["js", "tyd2.mjs", exp, arg];

export const ESCENARIOS = {
  tyd2: [
    ["abrir", PMS], rail("Reservas"), fly("Tarifas y Disponibilidad"),
    js("tyd", "grilla"), ["rect", "btnMasiva", { sel: '[data-btn="masiva"]' }], ["shot", "grilla"],
    js("tyd", "tooltip"), ["shot", "tooltip"],
    js("tyd", "editando"), ["shot", "editando"],
    js("tyd", "aplicado"), ["shot", "aplicado"],
  ],
};

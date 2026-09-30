// ⚠️ PARCHES AL PLANO — recreaciones a partir de capturas del PMS real (Jam, 23/09/2026).
//
// Se pidió en la revisión del video Plano de ocupación: el «Ver» desplegado (ingresos y
// salidas), arrastrar una reserva de una habitación a otra, y la configuración de días de
// eventos. En el `.dc` el botón «Ver» y la ruedita existen pero no abren nada, y las reservas no
// se arrastran. Se reconstruye el estado real a partir de las capturas que se pasó:
//   - «Ver» desplegado: filas Sin asignar · Huéspedes · Ingresos (verde) · Salidas (rojo) ·
//     disponibilidad por categoría (x/total) · Ocupación %, con el botón pasando a «Ocultar».
//   - Configuración: pestañas General · Datos · Detalles · Días festivos.
// Los números son del hotel demo del `.dc` y son coherentes entre sí: 54 habitaciones
// (CLASICA 31 · SUITE 7 · SUPERIOR 16, como en la captura real), y la suma por categoría da las
// «Hab. libres» de cada día.
// Se aplican interceptando el HTML al capturar: el `.dc` original no se toca.

const LIBRES = [30, 31, 0, 2, 7, 39, 42, 39, 30, 28, 21, 23, 34, 37];
const TOTAL = { CLASICA: 31, SUITE: 7, SUPERIOR: 16 };
const N = 54;

const porCat = LIBRES.map((L) => {
  const c = Math.min(TOTAL.CLASICA, Math.round((L * 31) / 54));
  const su = Math.min(TOTAL.SUITE, Math.round((L * 7) / 54));
  const sp = Math.min(TOTAL.SUPERIOR, L - c - su);
  return { CLASICA: c, SUITE: su, SUPERIOR: Math.max(0, sp) };
});
const INGRESOS = [8, 34, 6, 2, 3, 1, 6, 8, 6, 12, 4, 3, 3, 2];
const SALIDAS = [5, 6, 7, 6, 33, 4, 4, 2, 4, 5, 5, 15, 9, 1];

const fila = (label, values, extra = {}) => `{ label: ${JSON.stringify(label)}, ic: ${JSON.stringify(extra.ic || "pin")}, ib: ${JSON.stringify(extra.ib || "transparent")}, icf: ${JSON.stringify(extra.icf || "#8A8A93")}, lf: ${JSON.stringify(extra.lf || "#0A0A0A")}, values: ${JSON.stringify(values)} }`;
const v = (arr, fg) => arr.map((n) => ({ n, fg: typeof fg === "function" ? fg(n) : fg }));

const RESUMEN_BASE = [
  fila("Hab. libres", v(LIBRES, (n) => (n === 0 ? "#C4C4CC" : "#067D8A")), { ic: "bed", ib: "var(--pxs-red)", icf: "#fff" }),
  fila("Categorías libres", v(LIBRES, (n) => (n === 0 ? "#C4C4CC" : "#0A0A0A")), { ic: "bed", ib: "var(--pxs-red)", icf: "#fff" }),
];
const RESUMEN_VER = [
  ...RESUMEN_BASE,
  fila("Sin asignar", v(LIBRES.map(() => 0), "#C4C4CC"), { ic: "" }),
  fila("Huéspedes", v(LIBRES.map((L) => Math.round((N - L) * 1.8)), "#0A0A0A")),
  fila("Ingresos", v(INGRESOS, "#1F8A5B")),
  fila("Salidas", v(SALIDAS, "#D20A11")),
  ...Object.keys(TOTAL).map((k, i) =>
    fila(k, porCat.map((d) => ({ n: `${d[k]}/${TOTAL[k]}`, fg: d[k] === 0 ? "#D20A11" : "#0A0A0A" })), { ic: i === 0 ? "pin" : "", lf: "#55555C" })),
  fila("Ocupación", v(LIBRES.map((L) => `${Math.round(((N - L) / N) * 100)}%`), "#0A0A0A")),
];

const TPL_ORIG = `<span style="width: 18px; height: 18px; border-radius: 4px; background: var(--pxs-red); display: flex; align-items: center; justify-content: center;"><span data-icon="bed" style="display:inline-flex;width:11px;height:11px;color:#fff;"></span></span>`;
const TPL_NUEVO = `<span style="width: 18px; height: 18px; border-radius: 4px; background: {{ s.ib }}; display: flex; align-items: center; justify-content: center;"><span data-icon="{{ s.ic }}" style="display:inline-flex;width:13px;height:13px;color:{{ s.icf }};"></span></span>`;

const RESUMEN_RE = /planV2Summary: \[[\s\S]*?\n      \],/;

// Reserva que se arrastra: Arce Julieta, 2 noches (Lun 28 → Mié 30). Libre en 107 y en 104.
const RES_107_ORIG = `bars: [res(2.55, 3, 'Gutiérrez Sofía', '2', G, true), res(8.5, 5.5, 'Acosta Lucía', '2', G)] }`;
const RES_104_ORIG = `bars: [res(2.55, 2, 'Ovalle Renata', '2', G), res(9.5, 3, 'Saavedra Bruno', '3', G)] }`;
const ARCE = `res(6.5, 2, 'Arce Julieta', '2', G)`;

// Días de evento: Mié 30 sept y Jue 1 oct (índices 8 y 9), en el color del festivo.
const EVENTO = [8, 9];
const DIAS_ORIG = `bg: i === 0 ? '#CFE5FB' : wk ? '#F6C9EE' : '#fff' };`;
const DIAS_EVENTO = `bg: i === 0 ? '#CFE5FB' : ${JSON.stringify(EVENTO)}.includes(i) ? '#FFE27A' : wk ? '#F6C9EE' : '#fff' };`;
const COL_ORIG = `planColBg: [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i => ({ bg: i === 0 ? 'rgba(207,229,251,.55)' :`;
const COL_EVENTO = `planColBg: [0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i => ({ bg: i === 0 ? 'rgba(207,229,251,.55)' : ${JSON.stringify(EVENTO)}.includes(i) ? 'rgba(255,214,10,.22)' :`;

const rep = (s, a, b) => {
  if (typeof a === "string" ? !s.includes(a) : !a.test(s)) throw new Error(`parche: no encontré ${String(a).slice(0, 60)}`);
  return s.replace(a, b);
};

// Estado del plano después de cargar la reserva y el bloqueo del video (escenario `plano`):
// Sosa Martina en la 105 y el bloqueo «PINTURA» en la 107. Así el arrastre y los eventos
// continúan la misma historia.
const RES_105_ORIG = `bars: [res(2.55, 3, 'Bidegain Tomás', '2', G, true), res(7.5, 6, 'Ruiz Díaz Malena', '2', G)] }`;

export const PARCHES = {
  sosa: (s) => rep(s, RES_105_ORIG, RES_105_ORIG.replace("[res(2.55", "[res(0.5, 2, 'Sosa Martina', '2', G), res(2.55")),
  previo: (s) => rep(PARCHES.sosa(s), RES_107_ORIG, RES_107_ORIG.replace("[res(2.55", "[blk(0, 2, 'PINTURA', Y), res(2.55")),
  /** Plantilla de filas con ícono configurable (base de todos). */
  // 30/09: el saludo del inicio nombra a «Malen», que coincide con una agente real del PMS: va Lucía.
  base: (s) => rep(rep(s.replace("Buen día, Malen!", "Buen día, Lucía!"), TPL_ORIG, TPL_NUEVO), RESUMEN_RE, `planV2Summary: [\n        ${RESUMEN_BASE.join(",\n        ")}\n      ],`),
  ver: (s) => {
    s = rep(s, 'Ver <span data-icon="eye-off"', 'Ocultar <span data-icon="eye"');
    s = rep(s, RESUMEN_RE, `planV2Summary: [\n        ${RESUMEN_VER.join(",\n        ")}\n      ],`);
    return s.replace('color: #0A0A0A; border-top: 1px solid #ECECF1;">{{ s.label }}', 'color: {{ s.lf }}; border-top: 1px solid #ECECF1;">{{ s.label }}');
  },
  arrastreAntes: (s) => rep(s, "res(8.5, 5.5, 'Acosta Lucía'", `${ARCE}, res(8.5, 5.5, 'Acosta Lucía'`),
  arrastreDespues: (s) => rep(s, RES_104_ORIG, RES_104_ORIG.replace("res(9.5", `${ARCE}, res(9.5`)),
  evento: (s) => rep(rep(s, DIAS_ORIG, DIAS_EVENTO), COL_ORIG, COL_EVENTO),
};

/** Aplica una lista de parches por nombre, siempre después de `base`. */
// «screen=<clave>» arranca la app en esa pantalla (las del CRM no se abren desde su menú).
const pantalla = (n) => (s) => s.replace("state = { nav: 'inicio', screen: 'inicio'", `state = { nav: 'inicio', screen: '${n.slice(7)}'`);
export const aplicar = (html, nombres) => ["base", ...nombres].reduce((s, n) => (n.startsWith("screen=") ? pantalla(n) : PARCHES[n])(s), html);

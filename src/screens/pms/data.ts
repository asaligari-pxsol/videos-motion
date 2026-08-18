import { demo } from "../shared/demo";

/**
 * Datos del PMS — transcritos de `renderVals()` de
 * `assets/claude-design/01 PMS.dc.html`.
 *
 * **Esto es la fuente de verdad del diseño, no la editamos** (CLAUDE.md,
 * regla dura #1). Si algo tiene que cambiar, se cambia en Claude Design y se
 * vuelve a exportar.
 *
 * Todos los huéspedes son ficticios y el hotel es demo (regla dura #3): el
 * video se proyecta en público.
 */

// ─────────────────────────────────────────────────────────────────────────
// Helpers del .dc — el `kind()` de DCLogic
// ─────────────────────────────────────────────────────────────────────────

export type Kind = "IN" | "OUT";

/** Verde de éxito (`--pxs-success`) para IN, rojo de marca para OUT. */
export const kindColor = (kind: Kind): string =>
  kind === "IN" ? "#1F8A5B" : "#D20A11";

export const kindIcon = (kind: Kind): "arrowDownRight" | "arrowUpRight" =>
  kind === "IN" ? "arrowDownRight" : "arrowUpRight";

// ─────────────────────────────────────────────────────────────────────────
// 01.A · Panel de Bienvenida
// ─────────────────────────────────────────────────────────────────────────

export const pmsScope = [
  { icon: "building2", label: "EMPRESA", value: demo.empresa },
  { icon: "hotel", label: "ESTABLECIMIENTO", value: demo.establecimiento },
  { icon: "store", label: "PUNTO DE VENTA", value: demo.puntoDeVenta },
] as const;

/**
 * El rail lateral ya no vive acá: es transversal a los ocho productos y vive
 * en `../shared/sidebar.ts`. La versión que estaba en este archivo salía del
 * `.dc` y tenía los tres módulos de arriba con candado — el video habría
 * mostrado Pxsol IA bloqueado en el beat que lo vende.
 */

export const pmsArribos = [
  { kind: "IN", name: "VALENTINA ACOSTA", dates: "10/08/26 → 12/08/26" },
  { kind: "IN", name: "MATEO GALARZA", dates: "10/08/26 → 14/08/26" },
  { kind: "OUT", name: "RENATA OVALLE", dates: "07/08/26 → 10/08/26" },
  { kind: "OUT", name: "BRUNO SAAVEDRA", dates: "08/08/26 → 10/08/26" },
] as const satisfies readonly { kind: Kind; name: string; dates: string }[];

export const pmsReservas = [
  { name: "VALENTINA ACOSTA", dates: "13/08/26 → 14/08/26" },
  { name: "Camila Ferreyra", dates: "14/08/26 → 18/08/26" },
  { name: "Ignacio Peralta", dates: "15/08/26 → 17/08/26" },
] as const;

export const pmsApps = [
  { label: "Plano de Ocupación", icon: "grid3x3" },
  { label: "Nueva reserva", icon: "calendarPlus" },
  { label: "Tarifas", icon: "tags" },
  { label: "Canales de venta", icon: "shuffle" },
  { label: "Facturación", icon: "receipt" },
  { label: "Informes", icon: "barChart3" },
] as const;

export const pmsNovedades = [
  {
    date: "10 de agosto de 2026",
    tag: "Mejora",
    title: "Llegaron los paquetes!",
    body: "Crea paquetes que combinen estadía y servicios en una sola reserva, con precios, cupos, ocupación y extras configurables según las necesidades de tu hotel.",
  },
  {
    date: "9 de agosto de 2026",
    tag: "Mejora",
    title: "Plano de Ocupación: más información sobre cada habitación",
    body: "Continuamos incorporando mejoras al Plano de Ocupación para que recepción pueda contar con más información operativa directamente desde la grilla.",
  },
] as const;

export const pmsAvisos = [
  {
    tag: "Mantenimiento",
    tagFg: "#7A6600",
    tagBg: "rgba(241,194,0,.18)",
    date: "10 de agosto de 2026",
    title: "Ventana de mantenimiento programada",
    body: "El martes 12/08 entre las 03:00 y las 04:00 se aplican actualizaciones. El sistema sigue operativo.",
  },
  {
    tag: "Seguridad",
    tagFg: "#176A46",
    tagBg: "#E4F4EC",
    date: "8 de agosto de 2026",
    title: "Verificación en dos pasos disponible",
    body: "Ya podés activar el segundo factor para todos los usuarios del establecimiento desde Administración.",
  },
] as const;

// ─────────────────────────────────────────────────────────────────────────
// 01.C · Tarjeta módulo
// ─────────────────────────────────────────────────────────────────────────

export const pmsModuleRows = [
  { kind: "IN", name: "Valentina Acosta", room: "Suite 402", dates: "10 → 12 ago" },
  { kind: "IN", name: "Mateo Galarza", room: "Doble 218", dates: "10 → 14 ago" },
  { kind: "IN", name: "Camila Ferreyra", room: "Doble 221", dates: "10 → 13 ago" },
  { kind: "OUT", name: "Renata Ovalle", room: "Single 105", dates: "07 → 10 ago" },
  { kind: "OUT", name: "Bruno Saavedra", room: "Triple 310", dates: "08 → 10 ago" },
  { kind: "OUT", name: "Ignacio Peralta", room: "Suite 401", dates: "05 → 10 ago" },
] as const satisfies readonly {
  kind: Kind;
  name: string;
  room: string;
  dates: string;
}[];

// ─────────────────────────────────────────────────────────────────────────
// 01.B · Plano de Ocupación
// ─────────────────────────────────────────────────────────────────────────

/**
 * ⚠️ **Estos datos NO vienen del export.**
 *
 * El markup de la 01.B consume cuatro listas — `planRooms`, `planDays`,
 * `planSummaryRows`, `planCols` — que `renderVals()` **nunca define**. En
 * Claude Design la pantalla renderiza esqueletos de placeholder
 * (`hint-placeholder-count="18"` etc.), no datos reales.
 *
 * Lo que sí viene del export, y se respeta al pie de la letra, es **la
 * estructura**: 14 columnas, la fila de habitación con punto de color +
 * número + categoría, las filas de resumen con 14 celdas `{n, bg}`, y las
 * barras posicionadas con `left`/`width` en porcentaje sobre la grilla.
 *
 * Los datos de abajo son **demo verosímil** generado para llenar esa
 * estructura, en línea con la regla dura #3 (hotel demo, huéspedes
 * ficticios) y consistente con las habitaciones que ya usa la 01.A —
 * Suite 402, Doble 218, Doble 221, Single 105, Triple 310, Suite 401.
 *
 * **Si Claude Design exporta la 01.B con datos reales, esto se reemplaza.**
 */

/** 14 columnas de día. El .dc las usa solo para dibujar las líneas verticales. */
export const planCols = Array.from({ length: 14 }, (_, i) => i);

/** Fin de semana con fondo apenas distinto, como en la captura. */
const WEEKEND_BG = "#F6F7FB";

export const planDays = [
  { month: "AGO", dow: "MAR", date: "11", bg: "#fff" },
  { month: "", dow: "MIÉ", date: "12", bg: "#fff" },
  { month: "", dow: "JUE", date: "13", bg: "#fff" },
  { month: "", dow: "VIE", date: "14", bg: "#fff" },
  { month: "", dow: "SÁB", date: "15", bg: WEEKEND_BG },
  { month: "", dow: "DOM", date: "16", bg: WEEKEND_BG },
  { month: "", dow: "LUN", date: "17", bg: "#fff" },
  { month: "", dow: "MAR", date: "18", bg: "#fff" },
  { month: "", dow: "MIÉ", date: "19", bg: "#fff" },
  { month: "", dow: "JUE", date: "20", bg: "#fff" },
  { month: "", dow: "VIE", date: "21", bg: "#fff" },
  { month: "", dow: "SÁB", date: "22", bg: WEEKEND_BG },
  { month: "", dow: "DOM", date: "23", bg: WEEKEND_BG },
  { month: "", dow: "LUN", date: "24", bg: "#fff" },
] as const;

const counts = (ns: readonly number[]) =>
  ns.map((n) => ({
    n: String(n),
    bg: n === 0 ? "#FCE2E3" : "#fff",
  }));

export const planSummaryRows = [
  { label: "Disponibles", values: counts([6, 4, 3, 2, 0, 0, 3, 5, 6, 4, 3, 1, 0, 4]) },
  { label: "Ocupadas", values: counts([12, 14, 15, 16, 18, 18, 15, 13, 12, 14, 15, 17, 18, 14]) },
  { label: "Llegadas", values: counts([4, 3, 2, 5, 3, 0, 1, 2, 3, 4, 2, 3, 1, 2]) },
  { label: "Salidas", values: counts([2, 1, 1, 3, 1, 0, 4, 4, 4, 2, 1, 1, 2, 6]) },
  { label: "Fuera de servicio", values: counts([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]) },
] as const;

/** Color del punto de estado de la habitación, por categoría. */
const DOT_LIMPIA = "#1F8A5B";
const DOT_SUCIA = "#F1C200";
const DOT_OCUPADA = "#2A6FDB";

/**
 * Una barra de reserva. `left` y `width` son porcentajes sobre las 14
 * columnas — una columna es 1/14 = 7.142857%. El helper `bar()` toma
 * índice de columna de inicio y cantidad de noches, así los números quedan
 * legibles en vez de porcentajes a mano.
 */
const COL = 100 / 14;
const bar = (
  startCol: number,
  nights: number,
  label: string,
  opts: { readonly pax?: string; readonly tone?: "base" | "dark" | "light" } = {},
) => {
  const tone = opts.tone ?? "base";
  const palette = {
    base: { bg: "#67B09D", fg: "#0A0A0A" },
    dark: { bg: "#327664", fg: "#FFFFFF" },
    light: { bg: "#D3DEDB", fg: "#0A0A0A" },
  }[tone];
  return {
    left: `${(startCol * COL).toFixed(4)}%`,
    width: `${(nights * COL).toFixed(4)}%`,
    label,
    pax: opts.pax ?? "",
    bg: palette.bg,
    fg: palette.fg,
  };
};

export const planRooms = [
  { number: "101", category: "Single", dot: DOT_LIMPIA, bars: [bar(0, 3, "R. Ovalle", { pax: "1" }), bar(5, 4, "M. Ruiz Díaz", { pax: "2", tone: "dark" })] },
  { number: "102", category: "Single", dot: DOT_SUCIA, bars: [bar(2, 5, "T. Bidegain", { pax: "1", tone: "dark" })] },
  { number: "105", category: "Single", dot: DOT_OCUPADA, bars: [bar(0, 2, "I. Peralta", { pax: "1" }), bar(4, 6, "L. Ferrari", { pax: "2", tone: "light" })] },
  { number: "201", category: "Doble", dot: DOT_LIMPIA, bars: [bar(1, 4, "C. Ferreyra", { pax: "2", tone: "dark" })] },
  { number: "204", category: "Doble", dot: DOT_LIMPIA, bars: [bar(0, 6, "Grupo Andes", { pax: "2" }), bar(8, 5, "F. Quiroga", { pax: "2", tone: "light" })] },
  { number: "212", category: "Doble", dot: DOT_OCUPADA, bars: [bar(3, 7, "S. Maidana", { pax: "2", tone: "dark" })] },
  { number: "218", category: "Doble", dot: DOT_OCUPADA, bars: [bar(0, 4, "M. Galarza", { pax: "2" }), bar(6, 3, "P. Sosa", { pax: "1", tone: "light" })] },
  { number: "221", category: "Doble", dot: DOT_SUCIA, bars: [bar(2, 3, "C. Ferreyra", { pax: "2", tone: "light" }), bar(7, 6, "N. Bustos", { pax: "2" })] },
  { number: "224", category: "Doble", dot: DOT_LIMPIA, bars: [bar(1, 8, "Delegación Sur", { pax: "2", tone: "dark" })] },
  { number: "301", category: "Triple", dot: DOT_LIMPIA, bars: [bar(0, 5, "Familia Vera", { pax: "3" })] },
  { number: "306", category: "Triple", dot: DOT_OCUPADA, bars: [bar(4, 4, "J. Ledesma", { pax: "3", tone: "light" }), bar(10, 4, "R. Aguirre", { pax: "2" })] },
  { number: "310", category: "Triple", dot: DOT_SUCIA, bars: [bar(0, 3, "B. Saavedra", { pax: "3", tone: "dark" }), bar(5, 5, "Familia Paz", { pax: "3" })] },
  { number: "314", category: "Triple", dot: DOT_LIMPIA, bars: [bar(2, 6, "H. Cabrera", { pax: "2", tone: "light" })] },
  { number: "401", category: "Suite", dot: DOT_OCUPADA, bars: [bar(0, 2, "I. Peralta", { pax: "2", tone: "dark" }), bar(6, 7, "V. Domínguez", { pax: "2" })] },
  { number: "402", category: "Suite", dot: DOT_OCUPADA, bars: [bar(0, 4, "V. Acosta", { pax: "2" }), bar(7, 3, "G. Miranda", { pax: "2", tone: "light" })] },
  { number: "405", category: "Suite", dot: DOT_LIMPIA, bars: [bar(3, 5, "A. Zelaya", { pax: "2", tone: "dark" })] },
  { number: "410", category: "Suite", dot: DOT_LIMPIA, bars: [bar(1, 3, "E. Ibarra", { pax: "1", tone: "light" }), bar(8, 5, "Grupo Cuyo", { pax: "2" })] },
  { number: "501", category: "Penthouse", dot: DOT_LIMPIA, bars: [bar(4, 8, "M. Olivera", { pax: "2", tone: "dark" })] },
] as const;

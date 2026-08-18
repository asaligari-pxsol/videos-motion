import { staticFile } from "remotion";

/**
 * Datos de **Channel Manager**, transcritos de `renderVals()` de
 * `assets/claude-design/03 Channel Manager.dc.html`.
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## Los logos de OTA son reales y están validados
 *
 * `docs/06-fuentes.md`: los logos de Booking, Expedia, Airbnb y Despegar ya se
 * usan públicamente en la home de Pxsol, así que están validados como assets
 * de marketing. Los cinco que el `.dc` no tenía (TripAdvisor, Google, Mendo
 * B2B, MercadHotel, Hyperguest) quedan como **marca de letra**, tal cual los
 * dejó el diseño.
 */

/** Verde de "Sincronizado" y naranja de "Sincronizando". Del DS. */
export const OK = { fg: "#176A46", bg: "#E4F4EC" } as const;
export const WAIT = { fg: "#A34100", bg: "#F7D0B6" } as const;

export type Brand = {
  readonly img: string;
  readonly mark: string;
  readonly logoBg: string;
  readonly logoFg: string;
};

const letter = (mark: string, logoBg: string, logoFg: string): Brand => ({
  img: "",
  mark,
  logoBg,
  logoFg,
});

const logo = (f: string): Brand => ({
  img: staticFile(`otas/${f}.png`),
  mark: "",
  logoBg: "#fff",
  logoFg: "#0A0A0A",
});

export const brands = {
  trip: letter("T", "#E4F4EC", "#1F8A5B"),
  google: letter("G", "#E8F2FF", "#2A6FDB"),
  rooms: logo("roomcloud"),
  mendo: letter("M", "#F7D0B6", "#A34100"),
  mercad: letter("MH", "#FFF7D6", "#7A6600"),
  hyper: letter("HG", "#E4F4EC", "#176A46"),
  book: logo("booking"),
  exp: logo("expedia"),
  desp: logo("despegar"),
  air: logo("airbnb"),
} as const;

/** 03.A · las columnas de la tabla de canales. */
export const channelCols = ["OTA", "PROPERTY ID", "CONEXIÓN", "ESTADO", "ACCIONES"];

export const channelTabs = [
  { label: "Todos", active: true },
  { label: "Activos", active: false },
  { label: "Pendientes", active: false },
] as const;

/** 03.A · los 8 canales conectados. */
export const channels = [
  { name: "TripAdvisor", slug: "TripAdvisor", propertyId: "—", connection: "Automatico", brand: brands.trip },
  { name: "Google", slug: "Google", propertyId: "—", connection: "Automatico", brand: brands.google },
  { name: "ROOMFARES", slug: "ROOMFARES", propertyId: "—", connection: "Automatico", brand: brands.rooms },
  { name: "Mendo B2B", slug: "MendoB2B", propertyId: "—", connection: "Automatico", brand: brands.mendo },
  { name: "MercadHotel", slug: "MercadHotel", propertyId: "—", connection: "Automatico", brand: brands.mercad },
  { name: "Hyperguest", slug: "Hyperguest", propertyId: "99933", connection: "Channex", brand: brands.hyper },
  { name: "Booking.com", slug: "Booking", propertyId: "292671", connection: "Channex", brand: brands.book },
  { name: "Expedia.com", slug: "Expedia", propertyId: "1231725", connection: "Channex", brand: brands.exp },
] as const;

/**
 * 03.D · las filas de la tarjeta módulo.
 *
 * El orden importa: es el de la cascada. La nota del propio `.dc` lo dice —
 * *"las filas entran ya en estado 'Sincronizando' y pasan a 'Sincronizado' una
 * tras otra, de arriba hacia abajo. El contador corre en paralelo."*
 */
export const cardChannels = [
  { name: "Booking.com", detail: "Property 292671", brand: brands.book },
  { name: "Expedia.com", detail: "Property 1231725", brand: brands.exp },
  { name: "Airbnb", detail: "Conexión directa", brand: brands.air },
  { name: "Despegar", detail: "Channex", brand: brands.desp },
  { name: "Google", detail: "Automático", brand: brands.google },
  { name: "TripAdvisor", detail: "Automático", brand: brands.trip },
] as const;

/** Total de canales del header de la tarjeta. */
export const TOTAL_CANALES = 18;

// ─────────────────────────────────────────────────────────────────────────
// 03.C · Sincronizar masivamente
// ─────────────────────────────────────────────────────────────────────────

export const syncActions = [
  { label: "Actualizar", icon: "refreshCcw" },
  { label: "Actualizar disponibilidad", icon: "calendarX" },
  { label: "Sincronizar masivamente", icon: "calendarSync" },
  { label: "Mas acciones", icon: "chevronDown" },
] as const;

const MESES = ["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"];

/**
 * Los dos años del selector, con el rango **AGO 2026 → FEB 2027**.
 *
 * `order` es la posición del mes dentro de la secuencia de 7: es lo que hace
 * que se pinten **uno tras otro** y no todos juntos. Los meses fuera del rango
 * llevan `-1`.
 */
const mkYear = (year: string, selected: readonly number[], offset: number) => ({
  year,
  months: MESES.map((label, i) => {
    const pos = selected.indexOf(i);
    return { label, order: pos < 0 ? -1 : pos + offset };
  }),
});

export const syncYears = [
  // 2026: AGO(7) SEP(8) OCT(9) NOV(10) DIC(11) — los primeros 5 del rango
  mkYear("2026", [7, 8, 9, 10, 11], 0),
  // 2027: ENE(0) FEB(1) — los dos últimos
  mkYear("2027", [0, 1], 5),
] as const;

/**
 * 03.C · el panel "Propagación en curso", con sus tres estados.
 *
 * El export lo declara armado por diseño y no copiado de una captura. Se usa
 * igual: sale de la estructura real del producto (CLAUDE.md, regla dura #1,
 * precisión del 18 ago 2026).
 */
export const syncLog = [
  { name: "Booking.com", brand: brands.book },
  { name: "Expedia.com", brand: brands.exp },
  { name: "Airbnb", brand: brands.air },
  { name: "Despegar", brand: brands.desp },
  { name: "Google", brand: brands.google },
  { name: "TripAdvisor", brand: brands.trip },
] as const;

// ─────────────────────────────────────────────────────────────────────────
// 03.G · Flujo — el argumento del producto en 5 frases
// ─────────────────────────────────────────────────────────────────────────

/**
 * Es la contraprueba directa del beat 3 de la intro: *"cada canal, un mundo
 * aparte"*. Acá el cupo es uno solo.
 */
export const channelFlow = [
  { step: "01", icon: "pencil", title: "Cambiás una tarifa", body: "Una sola carga en Tarifas y Disponibilidad, en el PMS." },
  { step: "02", icon: "calendarRange", title: "Elegís el rango", body: "Sincronizar masivamente: siete meses de una, 08/2026 a 02/2027." },
  { step: "03", icon: "upload", title: "Se empuja a los canales", body: "La acción manda los datos existentes a todas las conexiones activas." },
  { step: "04", icon: "checkCircle2", title: "Cada canal confirma", body: "Booking, Expedia, Google y el resto pasan a Sincronizado." },
  { step: "05", icon: "shieldCheck", title: "Sin overbooking", body: "El cupo es uno solo. No hay dos canales vendiendo la misma habitación." },
] as const;

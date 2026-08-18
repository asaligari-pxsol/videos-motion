/**
 * Datos de **Motor de Reservas**, transcritos de `renderVals()` de
 * `assets/claude-design/02 Motor de Reservas.dc.html`.
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Es el `.dc` más grande del export: 8 regiones y 30 `sc-for`. Se transpilan
 * las cuatro que cuentan el producto — tarjeta, escenarios, chat del agente y
 * flujo — más la tira de fechas que es su gesto distintivo.
 */

// ─────────────────────────────────────────────────────────────────────────
// 02.D · Tarjeta módulo — selector de fechas + tarifas
// ─────────────────────────────────────────────────────────────────────────

/**
 * La tira de días del selector. Los cinco primeros están dentro del rango
 * elegido (10 → 15 ago), el sexto es el borde.
 */
export const cardDays = [
  { dow: "lun", day: "10", inRange: true },
  { dow: "mar", day: "11", inRange: true },
  { dow: "mié", day: "12", inRange: true },
  { dow: "jue", day: "13", inRange: true },
  { dow: "vie", day: "14", inRange: true },
  { dow: "sáb", day: "15", inRange: false },
] as const;

/**
 * Las tarifas que aparecen al elegir el rango.
 *
 * La segunda va con el color del producto: es la no reembolsable, la más
 * barata. Así lo define el `.dc` y es la jerarquía real del motor.
 */
export const cardRates = [
  { room: "Doble Superior", plan: "Flexible · desayuno", price: "US$ 220", note: "por noche", accent: false },
  { room: "Doble Ejecutiva", plan: "No reembolsable", price: "US$ 198", note: "por noche", accent: true },
  { room: "Suite Junior", plan: "Flexible · media pensión", price: "US$ 304", note: "por noche", accent: false },
  { room: "Pack experiencia", plan: "Estadía + spa + cena", price: "US$ 412", note: "2 noches", accent: false },
] as const;

export const cardHeader = {
  title: "Motor de Reservas",
  subtitle: "10 → 15 ago · 2 adultos",
  badge: "Sin comisión",
  footerLabel: "Reservas directas del mes",
  footerValue: 134,
  footerDelta: "+20 %",
} as const;

// ─────────────────────────────────────────────────────────────────────────
// 02.G · Conversación — Agente de Reservas
// ─────────────────────────────────────────────────────────────────────────

/**
 * El hilo del agente de reservas.
 *
 * El export anota esta región como armada por diseño y no copiada de una
 * captura. **Se usa igual**: sale de la estructura real del producto
 * (CLAUDE.md, regla dura #1, precisión del 18 ago 2026).
 */
export const chat = [
  { from: "guest", text: "Hola! Tienen disponibilidad para el 10 al 15 de agosto? Somos 2 adultos." },
  { from: "agent", text: "¡Hola! Sí, tengo disponibilidad para esas fechas. Te paso las opciones:" },
  { from: "agent", text: "Doble Superior · US$ 220 por noche, flexible con desayuno.\nDoble Ejecutiva · US$ 198 por noche, no reembolsable." },
  { from: "guest", text: "Me quedo con la Ejecutiva." },
] as const;

export const chatOutcome = {
  label: "Reserva confirmada",
  detail: "Entra al PMS como reserva directa · sin comisión de OTA",
} as const;

// ─────────────────────────────────────────────────────────────────────────
// 02.F · Escenarios
// ─────────────────────────────────────────────────────────────────────────

/** Reglas de tarifa por intervalo — el diferencial del motor. */
export const scenarios = [
  { name: "Fin de semana largo", range: "15/08 → 18/08", rule: "+12 %", state: "Activo" },
  { name: "Última hora", range: "Menos de 48 h", rule: "−8 %", state: "Activo" },
  { name: "Estadía larga", range: "7 noches o más", rule: "−15 %", state: "Activo" },
  { name: "Temporada baja", range: "01/06 → 31/07", rule: "−20 %", state: "Pausado" },
] as const;

export const scenarioCols = ["ESCENARIO", "INTERVALO", "AJUSTE", "ESTADO"];

// ─────────────────────────────────────────────────────────────────────────
// 02.H · Flujo — el argumento del producto
// ─────────────────────────────────────────────────────────────────────────

/**
 * El paso 05 va con el acento del **Channel Manager**, no el del Motor.
 * Así lo define el `.dc`: la reserva entra al PMS y el cupo lo propaga el
 * Channel. Es el segundo lugar del video donde dos acentos conviven, y
 * cuenta lo mismo que el flujo de Channel desde la otra punta — los módulos
 * se hablan.
 */
export const motorFlow = [
  { step: "01", icon: "messageCircle", title: "Entra la consulta", body: "Un huésped pregunta por disponibilidad por WhatsApp o desde el sitio." },
  { step: "02", icon: "sparkles", title: "El agente responde", body: "Lee tarifas y disponibilidad en vivo del PMS y arma la propuesta." },
  { step: "03", icon: "dollarSign", title: "Cotiza con la regla activa", body: "El escenario del intervalo aplica el ajuste sin intervención humana." },
  { step: "04", icon: "checkCircle2", title: "Se confirma la reserva", body: "Entra al PMS como reserva directa. Cero comisión de OTA." },
  { step: "05", icon: "refreshCcw", title: "Se sincroniza el inventario", body: "El cupo baja y el Channel Manager lo propaga a todos los canales." },
] as const;

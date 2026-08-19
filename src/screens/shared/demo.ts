/**
 * **Identidad demo — la única que puede aparecer en el video.**
 *
 * `CLAUDE.md`, regla dura #3: el video se proyecta en público. Cero nombres
 * reales, cero mails, cero teléfonos, cero datos de clientes.
 *
 * ## Por qué esto existe como módulo
 *
 * Las capturas de `assets/capturas/` son de una **cuenta real**. Traen el
 * nombre de un hotel cliente repetido en seis lugares distintos (empresa,
 * establecimiento, punto de venta, nombre del agente, chip del widget, chip de
 * WhatsApp), un saludo con el nombre de pila de una persona, y su foto de
 * perfil.
 *
 * El **layout** de esas capturas se transcribe tal cual — eso es lo que pide
 * la regla dura #1. Lo que se reemplaza son los datos, y se reemplazan
 * **desde acá**: si cada pantalla escribiera su propio "Hotel Demo", al
 * décimo se le escapa uno real a alguien.
 *
 * Si aparece un dato real en una pantalla nueva, va a esta tabla.
 */
export const demo = {
  /** Reemplaza a "Hotel Internacional" en empresa. */
  empresa: "Grupo Demo",
  /** Reemplaza a "Hotel Internacional" en establecimiento. */
  establecimiento: "Hotel Demo Pxsol",
  /** Reemplaza a "Hotel Internacional" en punto de venta. */
  puntoDeVenta: "Hotel Demo Centro",
  /** Versión corta, para cuando el chrome lo trunca. */
  establecimientoCorto: "Hotel Demo…",
  /** Reemplaza a "Hola, <nombre>" — nombre de pila de la usuaria real. */
  usuaria: "Valentina",
  /** Iniciales del avatar. Reemplaza la foto real de la esquina. */
  usuariaIniciales: "VA",
  /** Nombre del agente de IA. En la captura real es el nombre del hotel. */
  agente: "Hotel Demo Pxsol",
  /** Nombre del canal de widget. En la captura: "Widget-HotelInternacional". */
  widget: "Widget-HotelDemo",
} as const;

/**
 * **Proveedores de la 09.B**, ficticios.
 *
 * El `.dc` trae los del hotel de la captura, y no se pueden usar: son razones sociales
 * reales de proveedores de un cliente —"ALIMENTOS DEL VALLE", "AGUAS DEL OESTE",
 * "AIRCOM"— con sus saldos y fechas de movimiento verdaderos, y uno de ellos,
 * "ALEMAN MARIA VICT…", es el **nombre de una persona**. Regla dura #3.
 *
 * Lo que se conserva del original es todo lo que hace a la pantalla ser esa pantalla:
 * el orden alfabético, la mezcla de razones sociales largas y siglas cortas, los
 * nombres truncados con "…" que es como la tabla real corta, la proporción de saldos en
 * cero contra saldos en rojo, y los `N/A` en Último movimiento. Eso es la textura de la
 * tabla, y es lo que se transcribe.
 *
 * `balance` en negativo es lo que el hotel debe, y la pantalla lo pinta en rojo.
 */
export const demoSuppliers = [
  { name: "ALIMENTOS DEL SUR", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "AB", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "ACEITES DEMO", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "AGUA DEMO", balance: "0,00 ARS", lastMove: "14/03/2026" },
  { name: "AGUAS EMBOTELLADAS DE…", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "AGUAS DEL PARQUE", balance: "-3243,42 ARS", lastMove: "02/08/2026" },
  { name: "AIRCOMP DEMO", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "ALMACEN CENTRAL", balance: "0,00 ARS", lastMove: "N/A" },
  { name: "ALFER DEMO", balance: "-2782,00 ARS", lastMove: "02/08/2026" },
  { name: "ALMACEN DEL VALLE", balance: "0,00 ARS", lastMove: "N/A" },
] as const;

/** Total por pagar del header de la 09.B. Es la cifra que cuenta en el video. */
export const demoPayableTotal = "$ARS -54.069,03";

/** Cuántos proveedores declara la tabla. Del `.dc`: 216 filas, 9 páginas de 25. */
export const demoSupplierCount = 216;

/**
 * **Las doce cuentas recaudadoras de la 09.D**, con saldos ficticios.
 *
 * Los nombres **son los del `.dc` y no se tocan**: son nombres de cuenta del producto
 * —"Tarjeta de Crédito Master", "LINK", "Transferencia bancaria"—, no datos de un cliente,
 * y son justamente lo que hace reconocible la pantalla. Lo que sí se cambia son los
 * **saldos y las fechas**, que en el `.dc` son los reales del hotel capturado: figuras
 * como `$ 564.742.873,66` en Visa y movimientos fechados en 2018. Regla dura #3.
 *
 * Se conserva el orden alfabético del original, el orden de magnitud de cada saldo (para
 * que la columna no se lea plana), la mezcla de ARS y USD, y el detalle de que Mercado
 * Pago tiene el último movimiento **muy viejo** — es la cuenta dormida de la tabla real, y
 * ese contraste es información sobre cómo se ve un ERP de verdad.
 */
export const demoCollectAccounts = [
  { name: "Cheque", balance: "$ 156.400.000,00", currency: "$ ARS", lastMove: "15/04/2026", icon: "fileCheck" },
  { name: "Efectivo Dolares", balance: "$ 81.800,00", currency: "$ USD", lastMove: "03/08/2026", icon: "banknote" },
  { name: "Efectivo Pesos Argentinos", balance: "$ 72.900.000,00", currency: "$ ARS", lastMove: "10/08/2026", icon: "banknote" },
  { name: "LINK", balance: "$ 40.500.000,00", currency: "$ ARS", lastMove: "10/08/2026", icon: "link" },
  { name: "Mercado Pago", balance: "$ 53.400,00", currency: "$ ARS", lastMove: "17/12/2024", icon: "wallet" },
  { name: "Tarjeta de Crédito Amex", balance: "$ 85.200.000,00", currency: "$ ARS", lastMove: "09/08/2026", icon: "creditCard" },
  { name: "Tarjeta de Crédito Cabal", balance: "$ 3.250.000,00", currency: "$ ARS", lastMove: "12/11/2025", icon: "creditCard" },
  { name: "Tarjeta de Crédito Master", balance: "$ 215.600.000,00", currency: "$ ARS", lastMove: "08/08/2026", icon: "creditCard" },
  { name: "Tarjeta de Crédito Visa", balance: "$ 564.700.000,00", currency: "$ ARS", lastMove: "10/08/2026", icon: "creditCard" },
  { name: "Tarjeta de Débito Master", balance: "$ 37.900.000,00", currency: "$ ARS", lastMove: "04/08/2026", icon: "creditCard" },
  { name: "Tarjeta de Débito Visa", balance: "$ 117.800.000,00", currency: "$ ARS", lastMove: "10/08/2026", icon: "creditCard" },
  { name: "Transferencia bancaria", balance: "$ 96.400.000,00", currency: "$ ARS", lastMove: "10/08/2026", icon: "arrowLeftRight" },
] as const;

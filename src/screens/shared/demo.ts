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

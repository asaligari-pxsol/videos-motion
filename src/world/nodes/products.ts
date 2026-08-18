import type { IconName } from "../../screens/pms/icons";
import type { ProductKey } from "../../tokens";

/**
 * **Los 8 productos paraguas, como datos.**
 *
 * Decisión (18 ago 2026): se anima **un solo** nodo de producto y
 * los ocho entran cambiando esta tabla. Ver `docs/05-productos.md`.
 *
 * ## Nada del catálogo se cae
 *
 * Los productos que no tienen beat propio entran como **chips** dentro del
 * paraguas que los contiene. Así el orden narrativo de Edición queda intacto
 * — sacando GDS (#5) y Huésped+ (#8) de la lista de 10, porque pasan a ser
 * chips, los otros ocho conservan su secuencia — y nada de lo que el equipo
 * comercial vende desaparece del video.
 *
 * Los chips van **en el acento del paraguas**, sin color propio
 * (`PmsModuleCard`).
 */

export type ProductNodeData = {
  readonly id: string;
  readonly product: ProductKey;
  /**
   * El nombre partido en líneas, para el plano de una sola palabra.
   *
   * **No es cosmético: es la zona segura.** A `NAME_FONT_SIZE` en unidades de
   * mundo, una línea de 7 caracteres mide ~1540 px y el ancho útil a ese zoom
   * es ~2400. "Channel Manager" en una línea se saldría del cuadro — es
   * exactamente el bug 2 de `docs/09-bugs.md` reapareciendo a otro zoom.
   */
  readonly nameLines: readonly string[];
  /** Nombre completo, para el header de la tarjeta. */
  readonly name: string;
  readonly icon: IconName;
  readonly subtitle: string;
  readonly count: number;
  readonly meterLabel: string;
  readonly meterPercent: number;
  /** Sub-productos que este paraguas contiene. */
  readonly chips: readonly string[];
  /**
   * Si tiene **zoom profundo** al widget real.
   *
   * Solo dos: el PMS porque **abre** la serie, y Agentes de IA porque
   * **cierra** y es el diferencial de Pxsol IA que pedía el brief. Si el único
   * fuera el PMS, el momento de IA quedaría como un producto cualquiera.
   */
  readonly deepZoom: boolean;
};

export const PRODUCTS: readonly ProductNodeData[] = [
  {
    id: "p1-pms",
    product: "pms",
    nameLines: ["PMS"],
    name: "PMS",
    icon: "building2",
    subtitle: "Arribos y salidas de hoy",
    count: 6,
    meterLabel: "Ocupación de hoy",
    meterPercent: 87,
    chips: [],
    deepZoom: true,
  },
  {
    id: "p2-motor",
    product: "motor",
    nameLines: ["Motor de", "Reservas"],
    name: "Motor de Reservas",
    icon: "calendarDays",
    subtitle: "Reservas directas del mes",
    count: 134,
    meterLabel: "Conversión del motor",
    meterPercent: 62,
    chips: [],
    deepZoom: false,
  },
  {
    id: "p3-web",
    product: "web",
    nameLines: ["Página", "Web"],
    name: "Página Web",
    icon: "monitor",
    subtitle: "Páginas publicadas",
    count: 12,
    meterLabel: "Tráfico orgánico",
    meterPercent: 74,
    chips: ["Publicidad", "Marketing"],
    deepZoom: false,
  },
  {
    id: "p4-channel",
    product: "channel",
    nameLines: ["Channel", "Manager"],
    name: "Channel Manager",
    icon: "shuffle",
    subtitle: "Canales sincronizados",
    count: 18,
    meterLabel: "Sincronización",
    meterPercent: 100,
    chips: ["GDS", "B2B"],
    deepZoom: false,
  },
  {
    id: "p5-rms",
    product: "rms",
    nameLines: ["RMS"],
    name: "RMS",
    icon: "trendingUp",
    subtitle: "Tarifas sugeridas por IA",
    count: 9,
    meterLabel: "Recomendaciones aplicadas",
    meterPercent: 81,
    chips: [],
    deepZoom: false,
  },
  {
    id: "p6-crm",
    product: "crm",
    nameLines: ["CRM", "Hotelero"],
    name: "CRM Hotelero",
    icon: "mail",
    subtitle: "Consultas sin responder",
    count: 52,
    meterLabel: "Respondidas a tiempo",
    meterPercent: 93,
    chips: ["Huésped+"],
    deepZoom: false,
  },
  {
    id: "p7-erp",
    product: "erp",
    nameLines: ["ERP"],
    name: "ERP",
    icon: "receipt",
    subtitle: "Caja del día",
    count: 24,
    meterLabel: "Facturación conciliada",
    meterPercent: 68,
    chips: ["POS", "Costos", "Facturador"],
    deepZoom: false,
  },
  {
    id: "p8-agentes",
    product: "agentes",
    nameLines: ["Agentes", "de IA"],
    name: "Agentes de IA",
    icon: "sparkles",
    subtitle: "Rutinas activas",
    count: 4,
    meterLabel: "Consultas resueltas solas",
    meterPercent: 78,
    chips: ["Asistente 24/7", "Chatbot"],
    deepZoom: true,
  },
];

export const productById = (id: string): ProductNodeData => {
  const found = PRODUCTS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`[world/products] No existe el producto "${id}".`);
  }
  return found;
};

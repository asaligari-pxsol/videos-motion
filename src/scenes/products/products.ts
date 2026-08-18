import { z } from "zod";
import { productRamps } from "../../tokens";
import type { ProductKey } from "../../tokens";
import type { IconName } from "../../screens/pms/icons";
import type { ModuleRow } from "../../screens/pms";

/**
 * Los productos del video, **como datos**.
 *
 * Decisión (18 ago 2026): se anima **un solo** beat de producto
 * — `ProductBeat` — y los otros productos entran cambiando estos datos, no
 * escribiendo animaciones nuevas.
 *
 * Los `name` / `icon` / `widget` salen del array `products` que la propia
 * página `01 PMS.dc.html` declara en su `DCLogic` (líneas 407–415 del
 * export); las rampas salen de `src/tokens.ts`, que a su vez las toma del
 * tablero "Productos" del `.fig` oficial.
 *
 * **Regla de superficie (CLAUDE.md §2a):** el acento solo pinta chip, header
 * de tarjeta e ícono, y solo dentro del beat de ese producto. El fondo, los
 * títulos y las transiciones son superficie de marca — blanco, negro y rojo.
 */
export type ProductBeatData = {
  readonly key: ProductKey;
  /** Nombre del módulo, tal como lo escribe el export. */
  readonly name: string;
  readonly icon: IconName;
  /** Bajada del header de la tarjeta. */
  readonly subtitle: string;
  /** Cifra grande del header. */
  readonly count: number;
  /** Label + porcentaje del medidor de abajo. */
  readonly meterLabel: string;
  readonly meterPercent: number;
  /** Filas de la tarjeta. Si no hay, la tarjeta usa las del PMS. */
  readonly rows?: readonly ModuleRow[];
};

/**
 * El PMS — el único con pantallas transpiladas hoy (`src/screens/pms/`).
 * Los valores son exactamente los del `.dc`: 6 filas, 87% de ocupación.
 */
export const PMS_BEAT: ProductBeatData = {
  key: "pms",
  name: "PMS",
  icon: "building2",
  subtitle: "Arribos y salidas de hoy",
  count: 6,
  meterLabel: "Ocupación de hoy",
  meterPercent: 87,
};

/**
 * Los otros nueve. **Todavía no tienen pantalla transpilada**: cuando se
 * animen, `ProductBeat` ya los soporta con solo pasarles su entrada de acá.
 * El `widget` es el que declara el export para cada uno — es la pantalla que
 * habría que traer de Claude Design para ese beat.
 */
export const OTHER_PRODUCTS = [
  { key: "motor", name: "Motor de Reservas", icon: "calendarDays", widget: "Selector de fechas + tarifas" },
  { key: "channel", name: "Channel Manager", icon: "shuffle", widget: "Grilla de canales sincronizados" },
  { key: "web", name: "Página Web", icon: "monitor", widget: "Editor de módulos del sitio" },
  { key: "ads", name: "Pxsol ADS", icon: "megaphone", widget: "Métricas de campaña" },
  { key: "crm", name: "CRM Hotelero", icon: "mail", widget: "Bandeja de consultas" },
  { key: "rms", name: "RMS", icon: "trendingUp", widget: "Tarifas sugeridas por IA" },
  { key: "agentes", name: "Agentes de IA", icon: "sparkles", widget: "Conversación del agente" },
  { key: "huesped", name: "Huésped", icon: "userRoundPlus", widget: "App del huésped" },
  { key: "gds", name: "GDS y B2B", icon: "globe", widget: "Distribución global" },
] as const;

/** Schema del beat, para que Edición lo edite desde el Studio. */
export const ProductBeatSchema = z.object({
  /** Producto a mostrar. Cambia el acento, el nombre y el ícono de una. */
  productKey: z.enum(
    Object.keys(productRamps) as [ProductKey, ...ProductKey[]],
  ),
  /** Cuánto dura la entrada del titular y de cada bloque, en frames. */
  revealFrames: z.number().min(6).max(40),
  /** Frames de offset entre la entrada de un bloque y la del siguiente. */
  staggerFrames: z.number().min(0).max(20),
});

export type ProductBeatConfig = z.infer<typeof ProductBeatSchema>;

export const DEFAULT_PRODUCT_BEAT: ProductBeatConfig = {
  productKey: "pms",
  revealFrames: 15,
  staggerFrames: 8,
};

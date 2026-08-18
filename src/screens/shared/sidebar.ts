import type { IconName } from "../pms/icons";

/**
 * **El rail lateral de Pxsol — transversal a los ocho productos.**
 *
 * Verificado contra las tres capturas reales de `assets/capturas/`
 * (18 ago 2026). Es el mismo rail en las tres, así que sirve de referencia
 * para todas las pantallas del video.
 *
 * ## Por qué vive acá y no dentro de `screens/pms/`
 *
 * Porque es el mismo en todos lados. Cuando estaba duplicado dentro del PMS,
 * arreglarlo era arreglar un producto; acá, arreglarlo son los ocho.
 *
 * ## ⚠️ Lo que estaba mal, y por qué importaba
 *
 * La versión anterior salía del export de Claude Design, no de una captura, y
 * tenía tres errores:
 *
 * | | Estaba | Real |
 * |---|---|---|
 * | Badge de CRM | `569` | **52** |
 * | Badge de Reservas | `17602` | **3** |
 * | Notificaciones | `521` | **302** |
 * | RMS · Huesped+ · Pxsol IA | **con candado** | **sin candado** |
 *
 * Los candados eran lo grave: el video habría mostrado **Pxsol IA bloqueado
 * justo en el beat que lo vende**. Los badges inflados, además, delatan que
 * los datos no salieron de una pantalla real.
 */

export type SidebarItem = {
  readonly label: string;
  readonly icon: IconName;
  /** Vacío si no lleva badge. */
  readonly badge: string;
  /**
   * Candado. **Verificado en cero para los tres módulos que antes lo tenían:**
   * la cuenta de la captura los tiene contratados, que es como tiene que
   * verse el hotel del video.
   */
  readonly locked: boolean;
};

export const SIDEBAR_ITEMS = [
  { label: "CRM", icon: "messageSquare", badge: "52", locked: false },
  { label: "Reservas", icon: "calendarDays", badge: "3", locked: false },
  { label: "Operaciones", icon: "cloud", badge: "", locked: false },
  { label: "Marketing", icon: "megaphone", badge: "", locked: false },
  { label: "Administra…", icon: "landmark", badge: "", locked: false },
  { label: "Servicios", icon: "martini", badge: "", locked: false },
  { label: "RMS", icon: "activity", badge: "", locked: false },
  { label: "Huesped+", icon: "userRoundPlus", badge: "", locked: false },
  { label: "Pxsol IA", icon: "sparkles", badge: "", locked: false },
  { label: "Hotel Ads", icon: "barChart3", badge: "", locked: false },
] as const satisfies readonly SidebarItem[];

/** Contador de la campana del topbar. Verificado en la captura real. */
export const NOTIFICATION_BADGE = "302";

/** Velo blanco del ítem activo del rail. */
export const sidebarItemBg = (active: boolean): string =>
  active ? "rgba(255,255,255,.12)" : "transparent";

/**
 * Qué ítem del rail está resaltado en cada pantalla.
 *
 * El rail siempre muestra los diez; lo que cambia entre productos es cuál
 * está activo. Es el detalle que hace que las pantallas se lean como partes
 * del mismo sistema y no como capturas sueltas — que es, literalmente, el
 * argumento del video.
 */
export const activeItemFor = (screen: "pms" | "agentes"): string =>
  ({ pms: "Operaciones", agentes: "Pxsol IA" })[screen];

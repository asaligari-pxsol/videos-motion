import { ds, radii, shadows } from "../../tokens";
import type { ProductRamp } from "../../tokens";

/**
 * **Las correcciones obligatorias al transpilar cualquier `.dc`.**
 *
 * Los 11 exports de Claude Design traen **los mismos tres problemas de
 * paleta**, siempre en el mismo lugar: la tarjeta módulo de cada producto.
 * Verificado con grep sobre los 11 (18 ago 2026).
 *
 * Se corrigieron a mano una vez, en la 01.C del PMS. Hacerlo seis veces más a
 * mano es exactamente lo que se olvida — de ahí este módulo.
 *
 * ## Los tres problemas
 *
 * | En el `.dc` | Por qué está mal | Acá |
 * |---|---|---|
 * | `background: rgba(255,255,255,.72)` + `backdrop-filter: blur(24px)` + radio 28 + sombras en **negro puro** | Glassmorphism. El README del DS es textual: *"Pxsol intentionally avoids (…) glassmorphism panels"* (CLAUDE.md §7) | `dcCardSurface` — sólida, radio 26, sombras tintadas con ink |
 * | `mesh-bg`: radiales de rojo al 85 %, violeta al 75 % y azul al 80 % sobre `#14001C` | Fondo saturado a pantalla completa con el rojo dominante. El manual lo prohíbe por escrito (CLAUDE.md §2) | **No se transpila.** El fondo del beat lo pinta `MeshGradient`, que es superficie de marca |
 * | `rgba(124,19,205)` — violeta | Cae junto con el mesh. El DS lo marca *"decorative glow only, never text/fill"* | — |
 *
 * ## Cómo se usa
 *
 * Toda tarjeta módulo transpilada arranca con `dcCardSurface`, y el
 * contenedor con `mesh-bg` **no se copia**: se descarta y el nodo se apoya
 * sobre el fondo del mundo.
 *
 *     <div data-anim="module-card" style={{ ...dcCardSurface, width: 720 }}>
 *
 * Si aparece un `.dc` con un cuarto problema, se agrega acá y no en la
 * pantalla.
 */
export const dcCardSurface = {
  background: ds.paper,
  borderRadius: radii.hero,
  boxShadow: shadows.elevated,
  // Ni `backdropFilter` ni borde: hairline **o** sombra, nunca los dos.
  border: "none",
} as const;

/**
 * Chip de sub-producto — GDS y B2B dentro de Channel Manager, Huésped+ dentro
 * de CRM (`docs/05-productos.md`).
 *
 * **En el acento del paraguas, sin color propio.** Si cada chip trajera el
 * suyo, la tarjeta pasaría de tener un acento a tener cuatro y se rompería la
 * regla de superficie (CLAUDE.md §2a). Un chip es un sub-producto: tiene que
 * leerse como parte del paraguas, no como un competidor.
 */
export const dcChipStyle = (ramp: ProductRamp) =>
  ({
    fontSize: 16,
    fontWeight: 500,
    color: ramp.dark,
    background: ramp.light,
    borderRadius: 100,
    padding: "7px 18px",
    whiteSpace: "nowrap",
  }) as const;

/**
 * **Todas las regiones de los `.dc` son fuente válida y se animan.**
 *
 * Hubo una versión de este módulo con un `TODO_SIN_CAPTURA` que bloqueaba las
 * regiones que el export anota como "estructura propuesta". **Se eliminó**
 * (18 ago 2026): esas regiones las diseñó Diseño desde la estructura real del
 * producto, así que no son interfaz inventada en el sentido de la regla dura
 * #1. El material de los 11 `.dc` es la fuente y alcanza.
 */

/**
 * **Ancho común de las escenas de producto.**
 *
 * Las regiones intermedias de los `.dc` —calendarios, chats, grillas, flujos—
 * se miran todas con la misma parada de cámara (`Z_SCENE` en `cameraPath.ts`).
 * Si cada una tuviera su propio ancho, una entraría bien y la siguiente saldría
 * diminuta o cortada: pasó con el chat del Motor, que a 760 px se veía la mitad
 * de grande que el selector de Channel.
 *
 * A `Z_SCENE` = 0,66 esto da ~779 px en pantalla, dentro de los 840 de zona
 * segura.
 */
export const SCENE_WIDTH = 1180;

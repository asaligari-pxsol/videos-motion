/**
 * Tokens de diseño — ver `docs/02-tokens.md`.
 *
 * Dos fuentes, con precedencia definida (decisión, 18 ago 2026):
 *
 * 1. **Design System** (`assets/claude-design/_ds/colors_and_type.css`) manda
 *    en todo lo que está especificado con un número: pesos, tamaños, radios,
 *    sombras, easings, duraciones, rampas de producto.
 * 2. **Manual de Marca 2026** manda en la paleta de marca y en las reglas de
 *    uso escritas.
 *
 * La regla de desempate: **una especificación le gana a una deducción**.
 *
 * Las escenas de `src/scenes/` siguen definiendo sus valores de forma literal
 * e inline a propósito, para que Remotion Studio los pueda hacer editables
 * desde `/remotion-interactivity`. Si tocás un valor acá, actualizá también el
 * literal correspondiente en esas escenas.
 */

import { Easing } from "remotion";

// ─────────────────────────────────────────────────────────────────────────
// Paleta de marca
// ─────────────────────────────────────────────────────────────────────────

/**
 * Paleta cromática del Manual de Marca 2026. Blanco y Negro Grafito son los
 * **pilares** (dominan las composiciones); el Rojo es **acento únicamente**
 * — el manual prohíbe usarlo como fondo o color dominante; el Celeste es
 * **auxiliar** — solo fondos y divisores, nunca títulos, textos, botones ni
 * íconos funcionales (CLAUDE.md, regla dura #2).
 *
 * Estos cuatro son los únicos colores permitidos en una **superficie de
 * marca**: intro, transiciones, fondo de convergencia y cierre. Los acentos
 * de producto viven en `productRamps` y solo valen dentro del beat de su
 * producto (CLAUDE.md §2a).
 */
export const colors = {
  /** Blanco Tráfico — pilar. Fondo y estructura. */
  white: "#F9F9F9",
  /** Negro Grafito — pilar. Texto y contraste. */
  black: "#1A1A1A",
  /** Rojo Tráfico — acento únicamente. Nunca fondo ni color dominante. */
  red: "#D20A11",
  /** Celeste claro — auxiliar. Solo fondos y divisores. */
  lightBlue: "#E7F1FA",
} as const;

/**
 * Neutrales e ink del design system. `ink` (#000017) es el "casi negro"
 * canónico del DS y es con lo que se **tintan las sombras** — nunca con negro
 * puro. Ojo: el pilar de marca para texto sigue siendo `colors.black`
 * (#1A1A1A, Negro Grafito del manual); `ink` es de UI de producto y sombras.
 */
export const ds = {
  /** Casi-negro canónico del DS. Tinte de todas las sombras. */
  ink: "#000017",
  /** Blanco puro — superficie primaria de tarjeta. */
  paper: "#FFFFFF",
  /** Hairline por defecto. */
  stroke: "#E4E4E7",
  /** Divisor. */
  stroke2: "#E2E2E8",
  /** Regla de tabla, muy tenue. */
  stroke3: "#ECECF1",
  /** Cuerpo de texto largo. */
  inkBody: "#2B2B33",
  /** Texto secundario. */
  ink350: "#555555",
  /** Muted: fechas, labels tenues. */
  ink400: "#999999",
} as const;

// ─────────────────────────────────────────────────────────────────────────
// Colores de producto
// ─────────────────────────────────────────────────────────────────────────

/** Una rampa de producto: tres paradas del tablero "Productos" del .fig. */
export type ProductRamp = {
  /** Oscuro — texto sobre tintes claros, ancla del gradiente. */
  readonly dark: string;
  /** Base — EL color del producto: chip de ícono, eyebrow, CTA focal. */
  readonly base: string;
  /** Claro — tinte pálido: superficies de chip/wash. */
  readonly light: string;
};

/**
 * Las 14 rampas oficiales, del tablero "Productos" del `.fig`
 * (`docs/02-tokens.md`, sección "Colores de producto").
 *
 * **Regla de superficie (CLAUDE.md §2a):** el acento de un producto solo se
 * usa dentro del beat de ese producto, y solo en chip, header de tarjeta e
 * ícono. Nunca en una superficie de marca, nunca en el beat de otro producto.
 *
 * El amarillo del CRM **no es un color de marca** — el DS es textual:
 * "Yellow #F1C200 is NOT a brand color". Es el color del CRM y el semántico
 * de warning, nada más.
 */
export const productRamps = {
  motor: { dark: "#CB0101", base: "#F64545", light: "#F9DCDC" },
  channel: { dark: "#A34100", base: "#FF7316", light: "#F7D0B6" },
  pms: { dark: "#327664", base: "#67B09D", light: "#D3DEDB" },
  crm: { dark: "#7A6600", base: "#EAC300", light: "#F3E291" },
  ads: { dark: "#0C73A6", base: "#3CAEE7", light: "#CBE4F1" },
  ia: { dark: "#08201A", base: "#236C5A", light: "#73B5A5" },
  web: { dark: "#5E882B", base: "#95C160", light: "#DFE6D6" },
  huesped: { dark: "#113D83", base: "#2C6ED8", light: "#B7C9E6" },
  gds: { dark: "#1D0C41", base: "#492598", light: "#9E88CD" },
  pos: { dark: "#6D183F", base: "#C03676", light: "#DBB3C6" },
  erp: { dark: "#2D1A1A", base: "#6D4B4B", light: "#B59B9B" },
  chatbot: { dark: "#622BA1", base: "#9A6DCE", light: "#EAE4F1" },
  agentes: { dark: "#5A6100", base: "#C3D100", light: "#E8F07A" },
  rms: { dark: "#470877", base: "#8519D9", light: "#C9A2E7" },
} as const satisfies Record<string, ProductRamp>;

export type ProductKey = keyof typeof productRamps;

/**
 * Módulos sin rampa oficial todavía — **solo base, no inventar oscuro/claro**
 * (el DS lo pide explícitamente).
 */
export const productBaseOnly = {
  /** GRO · reputación. Comparte el azul con Huésped, sin confirmar. */
  gro: "#2C6ED8",
  b2b: "#827F7F",
  /** Plataforma / suite — nombre a confirmar. */
  plataforma: "#1F315F",
} as const;

/** Gradiente 135° Oscuro→Base derivado de una rampa (el `--prod-*-grad` del DS). */
export const rampGradient = (ramp: ProductRamp): string =>
  `linear-gradient(135deg, ${ramp.dark} 0%, ${ramp.base} 100%)`;

// ─────────────────────────────────────────────────────────────────────────
// Superficie de tarjeta — SÓLIDA
// ─────────────────────────────────────────────────────────────────────────

/**
 * Sombras del DS, **tintadas con ink `#000017`** — nunca negro puro. Es la
 * mitad de por qué una tarjeta se ve cara: el tinte azulado hace que la
 * sombra lea como profundidad y no como suciedad.
 */
export const shadows = {
  /** Tarjeta en reposo. */
  card: "0 1px 2px rgba(0,0,23,.05), 0 10px 30px rgba(0,0,23,.07)",
  /** Tarjeta levantada / en foco. */
  elevated: "0 22px 50px rgba(0,0,23,.18)",
  /** Captura de pantalla flotando sobre el fondo. */
  hero: "0 30px 70px rgba(0,0,23,.50)",
} as const;

/**
 * Superficie de tarjeta — **sólida**. Reemplaza por completo al `glassCard`
 * anterior (decisión, 18 ago 2026).
 *
 * El vidrio esmerilado venía de la referencia de ClickUp, no de Pxsol. El
 * README del design system es textual: "Pxsol intentionally avoids tech-bro
 * gradients, **glassmorphism panels**, and cool blue/violet palettes".
 *
 * `backdropFilter` se permite en un solo lugar del video: el marco alrededor
 * de una captura de pantalla (ver `screenshotFrame`). Nunca en un panel de UI.
 */
export const solidCard = {
  background: ds.paper,
  /** `--radius-hero`. El 28px anterior no existe en la escala del DS. */
  radiusPx: 26,
  boxShadow: shadows.card,
  /** Hairline **o** sombra, nunca los dos. Por defecto va la sombra. */
  border: "none",
} as const;

/**
 * El único lugar del video donde se permite `backdrop-filter`: el marco que
 * envuelve una captura de pantalla de producto. Patrón del DS para el frame
 * de screenshots.
 */
export const screenshotFrame = {
  backdropFilterBlurPx: 10,
  background: "rgba(255,255,255,0.70)",
  radiusPx: 16,
  boxShadow: shadows.hero,
} as const;

/** Escala de radios del DS. El 28px del proyecto anterior no existía acá. */
export const radii = {
  xs: 4,
  sm: 8,
  card: 14,
  md: 16,
  lg: 20,
  article: 24,
  /** Tarjetas del video. */
  hero: 26,
  impact: 32,
  xl: 40,
  pill: 100,
  full: 9999,
} as const;

/** Escala de espaciado del DS — grilla de 4px. */
export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 48,
  8: 64,
  9: 96,
  10: 140,
} as const;

// ─────────────────────────────────────────────────────────────────────────
// Motion
// ─────────────────────────────────────────────────────────────────────────

/**
 * `--ease-pxs` del design system: out-quart suave.
 *
 * **Es el easing de todo el video**, no una opción entre varias. Importalo de
 * acá en vez de retipear los cuatro números en cada escena (CLAUDE.md §8).
 */
export const EASE_PXS = Easing.bezier(0.22, 0.61, 0.36, 1);

/** Los cuatro números crudos, para cuando hace falta el string CSS. */
export const EASE_PXS_CSS = "cubic-bezier(0.22, 0.61, 0.36, 1)";

/**
 * Duraciones del DS, ya convertidas a frames a 30 fps (`videoConfig.fps`).
 * Si cambia el fps del proyecto, recalcular: `Math.round(ms / 1000 * fps)`.
 */
export const durations = {
  /** `--dur-hover`, 140ms. Micro-respuesta. */
  hoverFrames: 4,
  /** `--dur-ui`, 200ms. Un chip, un badge, un contador. */
  uiFrames: 6,
  /** `--dur-reveal`, 500ms. Entrada de tarjeta, título o widget. */
  revealFrames: 15,
} as const;

/** Desplazamiento vertical del reveal del DS: `translateY(8px → 0)`. */
export const REVEAL_TRANSLATE_Y_PX = 8;

/**
 * `meshDrift` del design system — el ciclo del fondo animado. Reemplaza al
 * ciclo de 20 s que estaba inventado en este proyecto.
 *
 * `0% → translate3d(0,0,0) scale(1.10)`
 * `50% → translate3d(-4%,3%,0) scale(1.25)`
 * `100% → vuelve al 0%`
 */
export const meshDrift = {
  /**
   * Duración del ciclo completo, en segundos.
   *
   * ⚠️ **15 s = 450 frames, y 2700/450 = 6 ciclos exactos.** No es un número
   * elegido por gusto: si el ciclo no divide la duración del video, el fondo
   * queda en otra fase en el último frame que en el primero y **el loop se
   * ve saltar**. Estaba en 14 s (420 frames) y daba 6,43 ciclos — 180 frames
   * fuera de fase, que en la medición aparecían como el 73 % del cuadro
   * cambiando entre f0 y el último frame.
   *
   * Lo verifica `assertMeshLoopsCleanly()` en `world/idle.ts`.
   */
  cycleSeconds: 15,
  scaleFrom: 1.1,
  scaleTo: 1.25,
  translateXPercent: -4,
  translateYPercent: 3,
} as const;

// ─────────────────────────────────────────────────────────────────────────
// Tipografía
// ─────────────────────────────────────────────────────────────────────────

/**
 * Pesos de Work Sans.
 *
 * **Los titulares van en SemiBold 600, no en Light 300** (decisión,
 * 18 ago 2026). El Light salía de deducir el mapeo ambiguo del manual; el DS
 * lo especifica con número — `--t-display-weight: 600` a 119px — y el README
 * lo confirma. Una deducción pierde contra una especificación. Además el
 * video se mira a 3-4 metros y Light pierde trazo a esa distancia.
 */
export const weight = {
  /** Subtítulos. **Nunca** un titular. */
  light: 300,
  /** Cuerpo de texto, botones. */
  regular: 400,
  /** H1–H2, resaltar partes del texto. */
  medium: 500,
  /** **Titulares (+100pt) y todo display.** */
  semiBold: 600,
} as const;

/** Tracking del DS. El display va bien apretado. */
export const tracking = {
  display: "-0.04em",
  h1: "-0.02em",
  h2: "-0.02em",
  h3: "-0.01em",
  overline: "0.10em",
} as const;

// ─────────────────────────────────────────────────────────────────────────
// Video
// ─────────────────────────────────────────────────────────────────────────

/** Grano de película sobre todo el video — docs/02-tokens.md. */
export const grain = {
  opacity: 0.05,
  blendMode: "overlay",
} as const;

/**
 * Zona segura del cuadro (docs/02-tokens.md, manual pág. 24).
 * Corrige el valor anterior de 50px, que era muy poco.
 *
 * **Fuente única de los márgenes.** `framing.ts` los lee de acá; antes los
 * duplicaba con sus propios `SAFE_MARGIN_X`/`SAFE_MARGIN_Y`.
 */
export const safeZone = {
  marginHorizontalPx: 120,
  marginVerticalPx: 100,
} as const;

/** Video principal — CLAUDE.md. */
export const videoConfig = {
  width: 1920,
  height: 1080,
  fps: 30,
  /**
   * 2:30. Es `VIDEO_DURATION_FRAMES / fps` (4500 / 30), y `idle.ts` es la fuente:
   * este campo está acá por simetría y **no lo consume nadie**. Decía 55 desde una
   * estimación que quedó vieja cuando el video creció a 4500 frames.
   */
  durationInSeconds: 150,
} as const;

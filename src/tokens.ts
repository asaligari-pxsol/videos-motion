/**
 * Tokens de diseño — Manual de Marca 2026, Pxsol (docs/02-tokens.md).
 *
 * Fuente única de verdad: el manual. Reemplaza por completo la versión
 * anterior de este archivo, que usaba valores inventados (`#c41414`,
 * violeta/azul de IA que no existen en la paleta de Pxsol).
 *
 * Los componentes "firma" (Grain, MeshGradient, GlassCard) y las escenas de
 * `src/scenes/intro/` definen sus valores de forma literal e inline a
 * propósito, para que Remotion Studio los pueda hacer editables desde
 * `/remotion-interactivity`. Si tocás un valor acá, actualizá también el
 * literal correspondiente en esos archivos.
 */

/**
 * Paleta cromática completa del manual. Blanco y Negro Grafito son los
 * **pilares** (dominan las composiciones); el Rojo es **acento únicamente**
 * — el manual prohíbe usarlo como fondo o color dominante; el Celeste es
 * **auxiliar** — solo fondos y divisores, nunca títulos, textos, botones
 * ni íconos funcionales (CLAUDE.md, regla dura #2).
 *
 * No existen violeta, magenta ni naranja en la paleta de Pxsol.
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

/** Superficie de tarjeta (vidrio esmerilado) — docs/02-tokens.md. */
export const glassCard = {
  background: "rgba(255, 255, 255, 0.72)",
  blurPx: 24,
  radiusPx: 28,
  border: "1px solid rgba(255, 255, 255, 0.6)",
  boxShadow:
    "0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.08), 0 32px 64px rgba(0,0,0,.10)",
} as const;

/** Grano de película sobre todo el video — docs/02-tokens.md. */
export const grain = {
  opacity: 0.05,
  blendMode: "overlay",
} as const;

/**
 * Zona segura para formato vertical (docs/02-tokens.md, manual pág. 24).
 * Corrige el valor anterior de 50px, que era muy poco.
 */
export const safeZone = {
  marginHorizontalPx: 120,
  marginVerticalPx: 100,
} as const;

/** Video principal — CLAUDE.md. */
export const videoConfig = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInSeconds: 55,
} as const;

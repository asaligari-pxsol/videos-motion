/**
 * Tokens de diseño — DS Shadcn v1 - Pxsol
 *
 * Fuente única de verdad: Figma (ver docs/02-tokens.md). Este archivo es una
 * transcripción de referencia para código que NO pasa por markup interactivo
 * de Studio (screens, lógica de escenas, cálculos).
 *
 * Los componentes "firma" (Grain, MeshGradient, GlassCard) definen sus
 * valores de forma literal e inline a propósito, para que Remotion Studio
 * los pueda hacer editables desde /remotion-interactivity. Si tocás un valor
 * acá, actualizá también el literal correspondiente en ese componente.
 *
 * Estado: PARCIAL. Varios tokens siguen "pendiente" en docs/02-tokens.md
 * porque el conector de Figma todavía no exportó las variables reales.
 */

export const colors = {
  brand: {
    /** Rojo de marca. Fuente: theme-color de pxsol.com. */
    primary: "#c41414",
  },
  ai: {
    /**
     * Azul / violeta de la capa secundaria de IA.
     * PENDIENTE en docs/02-tokens.md — placeholder razonable hasta que
     * se extraigan los hex reales de los iconos *-blue.svg / *-violet.svg.
     */
    blue: "#1d4ed8",
    violet: "#5b21b6",
  },
} as const;

/**
 * Paleta del gradiente mesh de fondo: rojo de marca virando a azul-violeta.
 * Nunca magenta/naranja (paleta de la referencia ClickUp — ver CLAUDE.md,
 * regla dura #2).
 */
export const meshGradientPalette = {
  red: colors.brand.primary,
  violet: colors.ai.violet,
  blue: colors.ai.blue,
} as const;

/** Superficie de tarjeta de vidrio esmerilado — docs/02-tokens.md. */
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

/** Video principal — CLAUDE.md. */
export const videoConfig = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInSeconds: 55,
} as const;

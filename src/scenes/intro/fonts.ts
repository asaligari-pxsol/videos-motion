import { loadFont } from "@remotion/google-fonts/WorkSans";

/**
 * Tipografía de la intro — Manual de Marca 2026, Pxsol (docs/02-tokens.md,
 * CLAUDE.md §2b). Familia única: **Work Sans**.
 *
 * Los 4 pesos que define el manual, con su uso previsto:
 * - Light (300): texto base, y **títulos +100pt** (los titulares de la
 *   intro entran en esta categoría)
 * - Regular (400): botones
 * - Medium (500): resaltar partes del texto
 * - SemiBold (600): títulos (de tamaño normal, no los +100pt)
 */
export const { fontFamily: introFontFamily } = loadFont("normal", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

/** Pesos de Work Sans, nombrados como los llama el manual. */
export const workSansWeight = {
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
} as const;

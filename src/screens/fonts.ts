import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadWorkSans } from "@remotion/google-fonts/WorkSans";

/**
 * Tipografía **dentro de las pantallas de producto** — CLAUDE.md §2b.
 *
 * El design system separa dos roles, y las pantallas usan los dos:
 * - **Inter** para la UI: filas de tabla, labels, botones, badges. Es
 *   `--font-body` en el DS.
 * - **Work Sans** para lo poco que es display dentro de una pantalla: el
 *   nombre del módulo en la tarjeta, las cifras grandes. Es `--font-display`.
 *
 * Ojo con no confundir con `src/scenes/intro/fonts.ts`: esa es la tipografía
 * del **video** (titulares de marca, siempre Work Sans). Esta es la de las
 * pantallas transcritas de Claude Design.
 */
export const { fontFamily: uiFontFamily } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: displayFontFamily } = loadWorkSans("normal", {
  weights: ["500", "600"],
  subsets: ["latin"],
});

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
  weights: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

/**
 * **La itálica de Work Sans**, para los énfasis dentro de un título de región.
 *
 * Devuelve el mismo `fontFamily` que la carga `normal` — lo que agrega es el
 * archivo itálico real, para que `fontStyle: "italic"` no caiga en la oblicua
 * sintética que inventa el navegador. Se carga sólo en los dos pesos livianos,
 * que son los únicos que la usan.
 */
export const { fontFamily: displayItalicFontFamily } = loadWorkSans("italic", {
  weights: ["300", "400"],
  subsets: ["latin"],
});

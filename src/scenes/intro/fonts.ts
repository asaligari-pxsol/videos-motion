import { loadFont } from "@remotion/google-fonts/WorkSans";

/**
 * Tipografía de la intro — `docs/02-tokens.md`, CLAUDE.md §2b.
 *
 * **Work Sans** es la familia de titulares y de todo el texto de marca del
 * video. (La UI *dentro* de las pantallas de producto usa Inter — ver
 * `src/screens/fonts.ts`.)
 */
export const { fontFamily: introFontFamily } = loadFont("normal", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

/**
 * **La itálica de Work Sans**, para los énfasis de los titulares de la intro.
 *
 * Devuelve el mismo `fontFamily` que la carga `normal`; lo que agrega es el
 * archivo itálico **real**, para que `fontStyle: "italic"` no caiga en la
 * oblicua sintética que inventa el navegador — que sobre un titular a +100pt
 * se nota.
 *
 * Se carga en los dos pesos livianos, que son los únicos que la usan: desde el
 * 22 sep 2026 los titulares van en Regular 400, y Light 300 es el otro peso
 * habilitado.
 */
export const { fontFamily: introItalicFontFamily } = loadFont("italic", {
  weights: ["300", "400"],
  subsets: ["latin"],
});

/**
 * Pesos de Work Sans.
 *
 * ⚠️ **Los titulares van en Regular 400. Nunca SemiBold ni Bold** (decisión de
 * Diseño, 22 sep 2026, alineando este video con el sistema de diseño de
 * `pxsol-design-system`). El énfasis se da con **itálica**, no subiendo el
 * peso.
 *
 * ## Por qué cambió, y por qué 400 y no 300
 *
 * Hasta el 22 sep 2026 iban en **SemiBold 600**, y la razón estaba escrita
 * acá: el design system especifica `--t-display-weight: 600` y *"el video se
 * mira a 3-4 metros, caminando; Light pierde trazo a esa distancia"*.
 *
 * Lo que cambió no es la distancia sino **la regla de marca**: la adenda de
 * diseño de Pxsol prohíbe Medium, SemiBold y Bold en H1, y **Marketing rechaza los
 * pesos gruesos en revisión**, así que usarlos garantizaba una vuelta de
 * corrección. El `--t-display-weight: 600` del DS queda reservado a **cifras
 * grandes de display**, que es literalmente lo que dice su README — *"SemiBold
 * 600 for the biggest hero numerals"*—, no a titulares con palabras.
 *
 * **Se eligió 400 y no 300 por la distancia, y está medido**, no supuesto:
 * sobre el hold del frame 215 reducido a 710 px —la simulación de un TV de 55"
 * visto a 3,5 m— el Light sostiene el texto pero **adelgaza el acento rojo**
 * hasta perder contundencia, y el Regular lo mantiene. Los stills quedaron en
 * `.stills/peso/`.
 *
 * El playbook además descarta Thin de entrada: *"se probó y en cuerpo grande
 * sobre foto pierde presencia. **Light es el piso.**"*
 *
 * Va siempre acompañado del tracking `-0.04em` de la fila `display`
 * (`tracking.display` en `src/tokens.ts`). Peso y tracking son un par, no dos
 * decisiones sueltas.
 *
 * Duplicado a propósito de `weight` en `src/tokens.ts`: las escenas de la
 * intro importan de acá para no cruzar la frontera con los tokens generales.
 */
export const workSansWeight = {
  /** Subtítulos, y el otro peso habilitado para un titular. */
  light: 300,
  /** **Titulares de la intro** y cuerpo de texto. */
  regular: 400,
  /** H1–H2 del DS (la tagline de 60px del beat 7), resaltar partes del texto. */
  medium: 500,
  /**
   * ⚠️ **Ya no es el peso de los titulares.** Queda sólo para **cifras grandes
   * de display**, que es el único uso que el design system le da.
   */
  semiBold: 600,
} as const;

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
 * Pesos de Work Sans.
 *
 * ⚠️ **Los titulares van en SemiBold 600, no en Light 300** (decisión de
 * Diseño, 18 ago 2026). Este archivo decía lo contrario: el Light salía de
 * *deducir* el mapeo ambiguo del manual (4 pesos, 5 usos). El design system
 * lo **especifica con número** — `--t-display-weight: 600` a 119px — y su
 * README lo confirma. Una deducción pierde contra una especificación.
 *
 * Razón adicional, propia de este proyecto: el video se mira a 3-4 metros,
 * caminando. Light pierde trazo a esa distancia.
 *
 * Va siempre acompañado del tracking `-0.04em` de la fila `display`
 * (`tracking.display` en `src/tokens.ts`): a +100pt, 600 sin apretar queda
 * suelto. Peso y tracking son un par, no dos decisiones sueltas.
 *
 * Duplicado a propósito de `weight` en `src/tokens.ts`: las escenas de la
 * intro importan de acá para no cruzar la frontera con los tokens generales.
 */
export const workSansWeight = {
  /** Subtítulos. **Nunca** un titular. */
  light: 300,
  /** Cuerpo de texto, botones. */
  regular: 400,
  /** H1–H2 del DS (la tagline de 60px del beat 7), resaltar partes del texto. */
  medium: 500,
  /** **Titulares de la intro (+100pt) y todo display.** */
  semiBold: 600,
} as const;

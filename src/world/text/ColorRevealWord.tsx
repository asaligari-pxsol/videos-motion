import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import type { ReactNode } from "react";
import { tracking } from "../../tokens";

/**
 * **Mecánica 1 · Entrada de texto** (`docs/11-motion-spec.md`).
 *
 * Una palabra que **aparece en gris claro y se oscurece** hasta su color
 * final. El texto está **100 % opaco desde el primer frame en que existe**: no
 * es un fade, es una transición de color.
 *
 * ## Lo que NO hace, y por qué importa
 *
 * Reemplaza a `StaggeredWord`, que hacía **siete movimientos a la vez**:
 * `translateY`, overshoot con rebote, rotación por palabra, escala inicial
 * variable, clipping por línea, salida escalonada y fade de opacidad.
 *
 * Medido sobre la referencia, **nada de eso existe**. Y los dos síntomas que
 * veníamos parcheando salían justo de ahí:
 *
 * - *"Las letras siguen acomodándose"* → cada palabra tenía duración distinta,
 *   así que nada aterrizaba junto
 * - *"El frame siguiente aparece y se atrasa"* → la ventana de transición y
 *   las entradas no coincidían
 *
 * Los dos desaparecen cuando la palabra no se mueve.
 *
 * ## Los números, medidos
 *
 * ```
 * Oscurecimiento por palabra:  6 frames
 * Desfase entre palabras:      4 frames
 * ```
 *
 * ## El bloque se re-centra solo
 *
 * En la referencia, mientras crecen las palabras el bloque se recentra: es el
 * *layout* reflowing, no cada palabra moviéndose por su cuenta. Acá sale
 * gratis — las palabras siempre ocupan su lugar final, así que el contenedor
 * `flex` ya las tiene centradas desde el frame 0. Esa es exactamente la
 * diferencia con el glitch anterior.
 */

/** Cuánto tarda una palabra en llegar a su color final. Medido. */
export const WORD_DARKEN_FRAMES = 6;

/** Desfase entre una palabra y la siguiente. Medido. */
export const WORD_STAGGER_FRAMES = 4;

/** Pausa entre el titular y el subtítulo. Medido. */
export const TITLE_TO_SUBTITLE_HOLD = 8;

/**
 * El gris de arranque sale de tokens del DS, no es un gris inventado
 * (`docs/11-motion-spec.md`, "Traducción a Pxsol").
 */
export const REVEAL_FROM = {
  /** Sobre fondo claro: de un zinc claro hacia el color final. */
  onLight: "#D2D2D2",
  /** Sobre fondo oscuro: de un gris medio hacia el color final. */
  onDark: "#555555",
} as const;

export const ColorRevealWord: React.FC<{
  readonly children: ReactNode;
  /** Color final: `#1A1A1A`, `#F9F9F9`, o `#D20A11` si es la palabra clave. */
  readonly color: string;
  readonly fontSize: number;
  readonly fontWeight: number;
  /** Frame en que arranca a oscurecerse. */
  readonly startFrame: number;
  /** De qué gris parte. Depende del fondo, no de la palabra. */
  readonly from?: string;
  /** Override del frame, para previsualizar un estado fijo. */
  readonly frame?: number;
}> = ({
  children,
  color,
  fontSize,
  fontWeight,
  startFrame,
  from = REVEAL_FROM.onLight,
  frame: frameOverride,
}) => {
  const localFrame = useCurrentFrame();
  const frame = frameOverride ?? localFrame;

  const t = interpolate(frame, [startFrame, startFrame + WORD_DARKEN_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        display: "inline-block",
        // Una palabra nunca se parte sola. Si no entra, se arregla en el
        // corte de línea o en el tamaño — no dejando que el navegador decida.
        whiteSpace: "nowrap",
        fontSize,
        fontWeight,
        letterSpacing: tracking.display,
        // Nunca `opacity`: el texto está opaco siempre. Lo único que cambia
        // es el color.
        color: interpolateColors(t, [0, 1], [from, color]),
      }}
    >
      {children}
    </span>
  );
};

/**
 * Frame en que arranca la palabra `index` de un bloque.
 *
 * Todas las palabras usan la **misma duración** — es lo que hace que el bloque
 * aterrice junto en vez de seguir acomodándose. Lo único que varía es cuándo
 * arranca cada una.
 */
export const wordStart = (blockStart: number, index: number): number =>
  blockStart + index * WORD_STAGGER_FRAMES;

/** Frame en que el bloque termina de asentarse. */
export const blockSettled = (blockStart: number, wordCount: number): number =>
  wordStart(blockStart, wordCount - 1) + WORD_DARKEN_FRAMES;

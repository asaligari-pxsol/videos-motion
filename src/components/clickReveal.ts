import { interpolate } from "remotion";
import { EASE_PXS } from "../tokens";

/**
 * Progreso (0 a 1) de la reacción de un elemento a un clic — técnica 2 de
 * "Animación de los beats de producto" (docs/03-beats.md). No es un
 * componente: es una función pura, porque "fila que expande" / "toggle
 * que cambia" / "panel que abre" son formas de DOM distintas que recién
 * existen cuando llegue la pantalla real (Fase B, docs/08-ganchos.md) —
 * la escena que la usa decide qué propiedad anima con este progreso.
 * Mismo shape que `scaleTransitionExitScale` en
 * `src/scenes/intro/sceneTransitions.ts`.
 */
export const clickRevealProgress = (
  frame: number,
  clickFrame: number,
  durationFrames: number,
  easing: (t: number) => number = EASE_PXS,
): number =>
  interpolate(frame, [clickFrame, clickFrame + durationFrames], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/**
 * Progreso (0 a 1) de una revelación disparada por tipeo en vez de un
 * clic — el caso "resultados desplegándose" del buscador (docs/03-beats.md):
 * mismo mecanismo que `clickRevealProgress`, pero atado a cuánto texto ya
 * se tipeó en vez de a un frame de clic fijo.
 */
export const typingRevealProgress = (
  charsRevealed: number,
  totalChars: number,
): number => (totalChars === 0 ? 0 : Math.min(1, charsRevealed / totalChars));

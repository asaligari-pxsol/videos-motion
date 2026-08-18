import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import {
  type WordVariance,
  wordEntranceDuration,
  wordRotationDeg,
  wordScaleStart,
} from "./wordVariance";

/**
 * Una palabra animada con entrada + salida escalonadas, y una "secondary
 * animation" propia — el sistema de movimiento compartido por los beats
 * de la intro que usan tipografía cinética por palabra (Beat1, Beat3,
 * Beat5).
 *
 * - **Entrada:** overshoot breve, con rotación, escala inicial y duración
 *   propias por palabra (`wordVariance.ts`) — ninguna palabra se mueve
 *   igual que la de al lado
 * - **Salida propia:** cada palabra sale en su propio momento
 *   (`baseExitStartFrame + index * exitStaggerFrames`), no todas juntas
 *
 * **No lleva `marginRight` para el espaciado entre palabras** — eso era
 * un parche que descentraba las líneas cuando la última palabra no lo
 * llevaba. El espaciado es responsabilidad del contenedor de línea de
 * cada escena (`display: flex; gap`), no de la palabra.
 *
 * `startFrame` es el único valor de timing que sigue siendo literal por
 * palabra (el stagger de entrada). Todo lo demás sale de `index` +
 * `variance`, que sí es el schema Zod editable desde el Studio.
 *
 * `children` acepta cualquier `ReactNode`, no solo texto plano: permite
 * marcar una porción de la palabra (ej. un tachado puntual) con un
 * `<span>` interno sin tocar el sistema de animación, que se aplica
 * entero al contenedor (ver "el caos." en `Beat5Pivot.tsx`).
 */
export const StaggeredWord: React.FC<{
  readonly name: string;
  readonly children: React.ReactNode;
  readonly color: string;
  readonly fontSize: number;
  readonly fontWeight: number;
  readonly startFrame: number;
  readonly index: number;
  readonly baseExitStartFrame: number;
  readonly variance: WordVariance;
}> = ({
  name,
  children,
  color,
  fontSize,
  fontWeight,
  startFrame,
  index,
  baseExitStartFrame,
  variance,
}) => {
  const frame = useCurrentFrame();

  const entranceDuration = wordEntranceDuration(
    index,
    variance.entranceDurationBase,
    variance.entranceDurationJitter,
  );
  const scaleStart = wordScaleStart(
    index,
    variance.scaleStartMin,
    variance.scaleStartMax,
  );
  const rotationDeg = wordRotationDeg(index, variance.rotationRangeDeg);

  const settledFrame = startFrame + entranceDuration;
  const exitStartFrame = baseExitStartFrame + index * variance.exitStaggerFrames;
  const exitEndFrame = exitStartFrame + variance.exitDurationFrames;

  return (
    <Interactive.Span
      name={name}
      style={{
        display: "inline-block",
        color,
        fontSize,
        fontWeight,
        opacity: interpolate(
          frame,
          [startFrame, settledFrame, exitStartFrame, exitEndFrame],
          [0, 1, 1, 0],
          {
            easing: [
              Easing.bezier(0.16, 1, 0.3, 1),
              Easing.linear,
              Easing.bezier(0.4, 0, 1, 1),
            ],
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
        translate: interpolate(
          frame,
          [startFrame, settledFrame, exitStartFrame, exitEndFrame],
          ["0px 46px", "0px 0px", "0px 0px", "0px -34px"],
          {
            easing: [
              Easing.bezier(0.34, 1.3, 0.64, 1),
              Easing.linear,
              Easing.bezier(0.4, 0, 1, 1),
            ],
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
        scale: interpolate(
          frame,
          [startFrame, settledFrame, exitStartFrame, exitEndFrame],
          [scaleStart, 1, 1, 1.12],
          {
            easing: [
              Easing.bezier(0.34, 1.3, 0.64, 1),
              Easing.linear,
              Easing.bezier(0.4, 0, 1, 1),
            ],
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          },
        ),
        rotate: interpolate(
          frame,
          [startFrame, settledFrame],
          [`${rotationDeg}deg`, "0deg"],
          {
            easing: Easing.bezier(0.34, 1.3, 0.64, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      }}
    >
      {children}
    </Interactive.Span>
  );
};

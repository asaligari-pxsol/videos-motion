import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";

/**
 * Cursor que se mueve hasta un elemento y hace clic — técnica 1 de
 * "Animación de los beats de producto" (docs/03-beats.md). No sabe qué
 * elemento clickea: solo entrega el momento (`clickFrame`) para que la
 * reacción de ese elemento (`clickReveal.ts`) se sincronice con el pulso
 * de presión y el ripple de acá.
 *
 * Glifo propio en SVG, no una captura — consistente con "no inventar
 * interfaz" (CLAUDE.md regla dura #1): el cursor no es parte de la
 * pantalla recreada, es una capa de animación por encima.
 */
export const CursorMotionSchema = z.object({
  moveDurationFrames: z.number().min(4).max(60),
  pressDurationFrames: z.number().min(2).max(20),
  pressScale: z.number().min(0.5).max(1),
  rippleDurationFrames: z.number().min(4).max(40),
  holdAfterClickFrames: z.number().min(0).max(60),
});

export type CursorMotionConfig = z.infer<typeof CursorMotionSchema>;

export const DEFAULT_CURSOR_MOTION: CursorMotionConfig = {
  moveDurationFrames: 20,
  pressDurationFrames: 8,
  pressScale: 0.85,
  rippleDurationFrames: 18,
  holdAfterClickFrames: 20,
};

export const Cursor: React.FC<{
  readonly name: string;
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  readonly startFrame: number;
  readonly clickFrame: number;
  readonly motion?: CursorMotionConfig;
  readonly color?: string;
}> = ({
  name,
  fromX,
  fromY,
  toX,
  toY,
  startFrame,
  clickFrame,
  motion = DEFAULT_CURSOR_MOTION,
  color = "#1A1A1A",
}) => {
  const frame = useCurrentFrame();

  const moveProgress = interpolate(
    frame,
    [startFrame, startFrame + motion.moveDurationFrames],
    [0, 1],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const x = fromX + (toX - fromX) * moveProgress;
  const y = fromY + (toY - fromY) * moveProgress;

  const fadeOutStart = clickFrame + motion.holdAfterClickFrames;
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 6, fadeOutStart, fadeOutStart + 10],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Pulso de "presión" — el cursor se achica un instante en el clic y vuelve.
  const pressScale = interpolate(
    frame,
    [
      clickFrame - motion.pressDurationFrames / 2,
      clickFrame,
      clickFrame + motion.pressDurationFrames / 2,
    ],
    [1, motion.pressScale, 1],
    {
      easing: Easing.bezier(0.34, 1.56, 0.64, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Ripple: anillo que se expande y se desvanece desde el clic.
  const rippleProgress = interpolate(
    frame,
    [clickFrame, clickFrame + motion.rippleDurationFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const rippleOpacity = interpolate(
    frame,
    [clickFrame, clickFrame + motion.rippleDurationFrames],
    [0.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const rippleScale = 0.4 + rippleProgress * 1.6;

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        scale: pressScale,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          borderRadius: 9999,
          border: `2px solid ${color}`,
          opacity: rippleOpacity,
          scale: rippleScale,
        }}
      />
      <svg
        width={28}
        height={32}
        viewBox="0 0 28 32"
        style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,.25))" }}
      >
        <path
          d="M2 2 L2 26 L9 20 L14 30 L18 28 L13 18 L22 18 Z"
          fill={color}
          stroke="#F9F9F9"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>
    </Interactive.Div>
  );
};

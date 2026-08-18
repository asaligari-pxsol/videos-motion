import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { EASE_PXS } from "../tokens";

/**
 * Contador de métrica subiendo de 0 (o de `from`) al valor final —
 * técnica 4 de "Animación de los beats de producto" (docs/03-beats.md):
 * ocupación, tarifa, ingresos, lo que muestre el widget de cada producto.
 *
 * Sin jitter seedeado, a diferencia de `wordVariance.ts`: un número tiene
 * que leerse limpio y previsible, no variar por instancia. Más cerca del
 * patrón de `sceneTransitions.ts` (schema + función de interpolate simple).
 */
export const CountUpMotionSchema = z.object({
  durationFrames: z.number().min(6).max(120),
});

export type CountUpMotionConfig = z.infer<typeof CountUpMotionSchema>;

export const DEFAULT_COUNT_UP_MOTION: CountUpMotionConfig = {
  durationFrames: 36,
};

const formatWithThousands = (value: number, decimals: number): string =>
  value.toLocaleString("es-AR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export const CountUp: React.FC<{
  readonly name: string;
  readonly from?: number;
  readonly to: number;
  readonly startFrame: number;
  readonly decimals?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly color: string;
  readonly fontSize: number;
  readonly fontWeight: number;
  readonly motion?: CountUpMotionConfig;
}> = ({
  name,
  from = 0,
  to,
  startFrame,
  decimals = 0,
  prefix = "",
  suffix = "",
  color,
  fontSize,
  fontWeight,
  motion = DEFAULT_COUNT_UP_MOTION,
}) => {
  const frame = useCurrentFrame();

  const value = interpolate(
    frame,
    [startFrame, startFrame + motion.durationFrames],
    [from, to],
    {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <Interactive.Div
      name={name}
      style={{
        color,
        fontSize,
        fontWeight,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {formatWithThousands(value, decimals)}
      {suffix}
    </Interactive.Div>
  );
};

import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { CountUp, CountUpMotionSchema, DEFAULT_COUNT_UP_MOTION } from "../components/CountUp";

/**
 * Composición de referencia — NO es un beat del video. Tres contadores
 * placeholder (ocupación / tarifa / ingresos — números ficticios, sin
 * datos reales, CLAUDE.md regla dura #3) — técnica 4 de "Animación de
 * los beats de producto" (docs/03-beats.md). `motion` (duración) editable
 * desde el Studio, compartida por los tres para simplicidad del preview.
 */
export const ProductCountUpPreviewSchema = z.object({
  motion: CountUpMotionSchema,
});

export const ProductCountUpPreview: React.FC<
  z.infer<typeof ProductCountUpPreviewSchema>
> = ({ motion = DEFAULT_COUNT_UP_MOTION }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F9F9F9" }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 48,
        }}
      >
        <CountUp
          name="Ocupación (preview)"
          to={87}
          suffix="%"
          startFrame={10}
          color="#1A1A1A"
          fontSize={72}
          fontWeight={300}
          motion={motion}
        />
        <CountUp
          name="Tarifa promedio (preview)"
          to={54200}
          prefix="$"
          startFrame={20}
          color="#1A1A1A"
          fontSize={72}
          fontWeight={300}
          motion={motion}
        />
        <CountUp
          name="Ingresos (preview)"
          to={1284900}
          prefix="$"
          startFrame={30}
          color="#D20A11"
          fontSize={56}
          fontWeight={500}
          motion={motion}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

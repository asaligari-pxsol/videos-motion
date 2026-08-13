import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { AnimatedPath } from "../components/AnimatedPath";
import { AnimatedBar } from "../components/AnimatedBar";
import { chartSeriesProgress, ChartDrawSchema, DEFAULT_CHART_DRAW } from "../components/strokeDraw";

const START_FRAME = 10;

/**
 * Composición de referencia — NO es un beat del video. Una curva
 * placeholder (`AnimatedPath`) y cuatro barras placeholder
 * (`AnimatedBar`) dibujándose — técnica 5 de "Animación de los beats de
 * producto" (docs/03-beats.md). Los valores y la forma de la curva son
 * ficticios, no un gráfico real de ningún producto. `chartDraw` (duración
 * + stagger entre series) editable desde el Studio.
 */
export const ProductChartDrawPreviewSchema = z.object({
  chartDraw: ChartDrawSchema,
});

export const ProductChartDrawPreview: React.FC<
  z.infer<typeof ProductChartDrawPreviewSchema>
> = ({ chartDraw = DEFAULT_CHART_DRAW }) => {
  const frame = useCurrentFrame();

  const lineProgress = chartSeriesProgress(frame, START_FRAME, 0, chartDraw);
  const barHeights = [60, 110, 80, 140];

  return (
    <AbsoluteFill style={{ backgroundColor: "#F9F9F9" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 64 }}>
        <svg width={420} height={180} viewBox="0 0 420 180">
          <AnimatedPath
            name="Curva (preview)"
            d="M 10 140 C 90 40, 150 160, 210 90 S 340 20, 410 60"
            progress={lineProgress}
            stroke="#1A1A1A"
            strokeWidth={4}
          />
        </svg>

        <svg width={320} height={160} viewBox="0 0 320 160">
          {barHeights.map((h, i) => (
            <AnimatedBar
              key={i}
              name={`Barra ${i + 1} (preview)`}
              x={20 + i * 76}
              y={160 - h}
              width={56}
              height={h}
              progress={chartSeriesProgress(
                frame,
                START_FRAME,
                i + 1,
                chartDraw,
              )}
              fill={i === barHeights.length - 1 ? "#D20A11" : "#1A1A1A"}
            />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

import { interpolate } from "remotion";
import { z } from "zod";
import { EASE_PXS } from "../tokens";

/**
 * Gráficos dibujándose — técnica 5 de "Animación de los beats de
 * producto" (docs/03-beats.md): mismo principio que el trazo a mano de
 * la intro (`stroke-dasharray`), pero genérico — el largo real del path
 * no se conoce hasta que llegue el SVG real de Claude Design, así que
 * acá no hay un `STROKE_DASH` fijo como en `PxsolLogo.tsx` (ese es
 * bespoke, para un path puntual y conocido de antemano).
 */
export const ChartDrawSchema = z.object({
  durationFrames: z.number().min(6).max(120),
  /** Cuántos frames de diferencia entre el dibujo de una serie y la siguiente (varias líneas/barras). */
  staggerFramesBetweenSeries: z.number().min(0).max(60),
});

export type ChartDrawConfig = z.infer<typeof ChartDrawSchema>;

export const DEFAULT_CHART_DRAW: ChartDrawConfig = {
  durationFrames: 40,
  staggerFramesBetweenSeries: 10,
};

/** `strokeDasharray`/`strokeDashoffset` para revelar un path según su largo real y el progreso (0 a 1). */
export const strokeDrawOffset = (
  pathLengthPx: number,
  progress: number,
): { strokeDasharray: number; strokeDashoffset: number } => ({
  strokeDasharray: pathLengthPx,
  strokeDashoffset: pathLengthPx * (1 - progress),
});

/** Progreso (0 a 1) de la serie `seriesIndex` de un gráfico con varias líneas/barras escalonadas. */
export const chartSeriesProgress = (
  frame: number,
  startFrame: number,
  seriesIndex: number,
  config: ChartDrawConfig,
): number => {
  const seriesStart = startFrame + seriesIndex * config.staggerFramesBetweenSeries;
  return interpolate(frame, [seriesStart, seriesStart + config.durationFrames], [0, 1], {
    easing: EASE_PXS,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

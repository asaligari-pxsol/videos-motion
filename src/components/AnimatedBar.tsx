import { Interactive } from "remotion";

/**
 * Una barra de gráfico creciendo desde la base — el otro caso de la
 * técnica 5 ("curvas y barras", docs/03-beats.md). Una barra no es un
 * trazo: crece, no se dibuja con `stroke-dasharray` (`AnimatedPath.tsx`
 * es para curvas/líneas).
 *
 * No incluye su propio `<svg>` — mismo criterio que `AnimatedPath.tsx`.
 */
export const AnimatedBar: React.FC<{
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly progress: number;
  readonly fill: string;
}> = ({ name, x, y, width, height, progress, fill }) => {
  return (
    <Interactive.Rect
      name={name}
      x={x}
      y={y}
      width={width}
      height={height}
      fill={fill}
      style={{
        transformOrigin: `${x + width / 2}px ${y + height}px`,
        scale: `1 ${progress}`,
      }}
    />
  );
};

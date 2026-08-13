import { useLayoutEffect, useRef, useState } from "react";
import { Interactive } from "remotion";
import { strokeDrawOffset } from "./strokeDraw";

/** Fallback genérico hasta medir el path real — HandDrawnStroke.tsx (intro, ya no existe) usaba el mismo truco con un valor fijo. */
const FALLBACK_LENGTH = 2000;

/**
 * Un path de gráfico (línea, curva) que se dibuja según su propio largo
 * real, medido con `getTotalLength()` — a diferencia de `PxsolLogo.tsx`,
 * que conoce su path de antemano y hardcodea el largo. Acá no se puede:
 * el path sale del SVG real que entregue Claude Design, y su largo varía
 * gráfico a gráfico.
 *
 * No incluye su propio `<svg>` — se inserta dentro del que arme la
 * escena que dibuja el gráfico completo (ejes, grilla, etc.).
 */
export const AnimatedPath: React.FC<{
  readonly name: string;
  readonly d: string;
  readonly progress: number;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly fill?: string;
}> = ({ name, d, progress, stroke, strokeWidth, fill = "none" }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(FALLBACK_LENGTH);

  useLayoutEffect(() => {
    if (pathRef.current) {
      setLength(pathRef.current.getTotalLength());
    }
  }, [d]);

  const { strokeDasharray, strokeDashoffset } = strokeDrawOffset(length, progress);

  return (
    <Interactive.Path
      name={name}
      ref={pathRef}
      d={d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={strokeDasharray}
      strokeDashoffset={strokeDashoffset}
    />
  );
};

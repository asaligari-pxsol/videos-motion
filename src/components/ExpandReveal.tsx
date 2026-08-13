import type { PropsWithChildren } from "react";
import { Interactive } from "remotion";

/**
 * Wrapper para el caso más común de "el elemento reacciona al clic"
 * (docs/03-beats.md, técnica 2): una fila o panel que se expande. Cubre
 * eso — no los otros casos (toggle que cambia de estado, panel que se
 * abre con otro tipo de transición), que se arman directo en la escena
 * con `clickRevealProgress` (`clickReveal.ts`) sin pasar por acá.
 *
 * El progreso (0 a 1) lo calcula quien lo usa — este componente solo
 * traduce ese número a `height` + `opacity`, recortado con
 * `overflow: hidden`.
 */
export const ExpandReveal: React.FC<
  PropsWithChildren<{
    readonly name: string;
    readonly progress: number;
    readonly maxHeightPx: number;
  }>
> = ({ name, progress, maxHeightPx, children }) => {
  return (
    <Interactive.Div
      name={name}
      style={{
        overflow: "hidden",
        height: maxHeightPx * progress,
        opacity: progress,
      }}
    >
      {children}
    </Interactive.Div>
  );
};

import { AbsoluteFill } from "remotion";

/**
 * Flash blanco de un frame para tapar los cortes entre beats de la intro
 * (docs/03-beats.md, técnica "flashes de un frame"). Se usa como
 * `<TransitionSeries.Overlay durationInFrames={1}>` entre dos
 * `<TransitionSeries.Sequence>`: no acorta el timeline (a diferencia de un
 * `<TransitionSeries.Transition>`), solo se pinta encima del punto de
 * corte — igual que el destello de un frame de la referencia ClickUp.
 */
export const WhiteFlash: React.FC = () => {
  return <AbsoluteFill style={{ backgroundColor: "#ffffff" }} />;
};

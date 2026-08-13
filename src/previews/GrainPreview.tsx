import { AbsoluteFill, Interactive } from "remotion";
import { MeshGradient } from "../components/MeshGradient";
import { Grain } from "../components/Grain";

/**
 * Composición de referencia — NO es un beat del video.
 *
 * Muestra el grano de película sobre el mesh gradient, para poder ajustar
 * su opacidad y blend mode desde el Studio (seleccionar "Grano de
 * película" en el panel de la izquierda) sin tocar código.
 */
export const GrainPreview: React.FC = () => {
  return (
    <AbsoluteFill>
      <MeshGradient />
      <Grain />
      <Interactive.Div
        name="Leyenda"
        style={{
          position: "absolute",
          bottom: 100,
          left: 60,
          right: 60,
          color: "white",
          fontSize: 32,
          fontFamily: "sans-serif",
          opacity: 0.85,
        }}
      >
        Preview — Grain (~5% opacidad, blend overlay)
      </Interactive.Div>
    </AbsoluteFill>
  );
};

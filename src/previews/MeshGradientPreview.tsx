import { AbsoluteFill, Interactive } from "remotion";
import { MeshGradient } from "../components/MeshGradient";

/**
 * Composición de referencia — NO es un beat del video.
 *
 * Muestra el mesh gradient solo, para revisar el ciclo de ~20 s y la
 * paleta (rojo de marca virando a azul-violeta, sin magenta/naranja).
 * La intensidad ("Mesh gradient — intensidad") es editable desde el Studio.
 */
export const MeshGradientPreview: React.FC = () => {
  return (
    <AbsoluteFill>
      <MeshGradient />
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
        Preview — MeshGradient (ciclo ~20 s, rojo → azul-violeta)
      </Interactive.Div>
    </AbsoluteFill>
  );
};

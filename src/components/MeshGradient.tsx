import { AbsoluteFill, Interactive, useCurrentFrame, useVideoConfig } from "remotion";

// Paleta Pxsol: rojo de marca virando a azul-violeta. Nunca magenta/naranja
// (paleta de la referencia ClickUp — ver CLAUDE.md, regla dura #2, y
// docs/02-tokens.md). Valores duplicados a propósito desde src/tokens.ts:
// las manchas del mesh no pasan por markup interactivo, así que viven acá
// como literales para que quede clarísimo qué pinta el fondo.
const BLOB_RED = "#c41414";
const BLOB_VIOLET = "#5b21b6";
const BLOB_BLUE = "#1d4ed8";

// Ciclo de desplazamiento lento — docs/02-tokens.md pide ~20 s.
const CYCLE_SECONDS = 20;

/**
 * Fondo con gradiente mesh animado. Las tres manchas de color derivan lento
 * en órbitas desfasadas y vuelven a su posición inicial cada `CYCLE_SECONDS`,
 * así el loop del video (regla dura #4 de CLAUDE.md) no muestra costura.
 *
 * El desplazamiento de las manchas usa trigonometría para lograr el loop
 * continuo, por lo que Studio no puede ofrecer edición por arrastre ahí
 * (rule de /remotion-interactivity: "si el markup es muy complejo, los
 * valores quedan grayed out"). La intensidad general sí es editable: el velo
 * oscuro de encima ("Mesh gradient — intensidad") es un `Interactive.Div`
 * con opacidad literal, seleccionable y ajustable desde el Studio.
 */
export const MeshGradient: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cycleFrames = CYCLE_SECONDS * fps;
  const progress = (frame % cycleFrames) / cycleFrames;
  const angle = progress * Math.PI * 2;

  const blob1X = 28 + 18 * Math.sin(angle);
  const blob1Y = 22 + 14 * Math.cos(angle * 0.8);
  const blob2X = 74 + 16 * Math.cos(angle + 2.1);
  const blob2Y = 68 + 18 * Math.sin(angle * 1.1 + 2.1);
  const blob3X = 48 + 22 * Math.sin(angle * 0.6 + 4.2);
  const blob3Y = 48 + 20 * Math.cos(angle * 0.9 + 4.2);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0d", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          backgroundImage: [
            `radial-gradient(circle at ${blob1X}% ${blob1Y}%, ${BLOB_RED} 0%, transparent 52%)`,
            `radial-gradient(circle at ${blob2X}% ${blob2Y}%, ${BLOB_VIOLET} 0%, transparent 58%)`,
            `radial-gradient(circle at ${blob3X}% ${blob3Y}%, ${BLOB_BLUE} 0%, transparent 58%)`,
          ].join(", "),
          filter: "blur(90px)",
        }}
      />
      <Interactive.Div
        name="Mesh gradient — intensidad"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "black",
          opacity: 0.15,
        }}
      />
    </AbsoluteFill>
  );
};

import { Easing, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { MeshGradient } from "../../components/MeshGradient";
import { introFontFamily, workSansWeight } from "./fonts";
import { StaggeredWord } from "./StaggeredWord";
import { DEFAULT_WORD_VARIANCE, WordVarianceSchema } from "./wordVariance";

/** Frame absoluto en el que arranca este beat — ver comentario en MeshGradient.tsx. */
const BEAT_START_FRAME = 360;

/**
 * Beat 5 · "Es hora de terminar con el caos." (docs/03-beats.md, Parte B
 * §1, 0:12–0:16). Fondo de marca (`MeshGradient`: casi negro + glow
 * celeste sutilísimo). Texto Blanco, Work Sans Light.
 *
 * Es el pivot: acá cambia el ritmo. Los cuatro beats anteriores son
 * rápidos y secos (stagger apretado, 3-7 frames por palabra); este entra
 * más lento y calmo — el cambio de tempo se siente como una respiración
 * antes de la marca.
 *
 * Mismo sistema de línea con `overflow: hidden` + `gap` que Beat1 y
 * Beat3 (ver esos archivos): clipping limpio en la entrada, alineación
 * estructural entre las tres líneas.
 */
export const Beat5Schema = z.object({
  variance: WordVarianceSchema,
});

export const Beat5Pivot: React.FC<z.infer<typeof Beat5Schema>> = ({
  variance = DEFAULT_WORD_VARIANCE,
}) => {
  const frame = useCurrentFrame();

  // Sin overshoot acá a propósito: es el pivot, el cambio de tempo se
  // siente por la desaceleración calma, no por un rebote.
  const cameraDrift = interpolate(frame, [0, 120], [1, 1.05], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const baseExitStartFrame = 112; // 8 frames antes del corte (120 frames de beat)
  const fontSize = 92;

  return (
    <div style={{ position: "absolute", inset: 0, scale: cameraDrift }}>
      <MeshGradient frame={BEAT_START_FRAME + frame} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 120px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: introFontFamily,
          }}
        >
          <div
            style={{
              display: "flex",
              overflow: "hidden",
              fontSize,
              gap: "0.28em",
              paddingBottom: "0.08em",
            }}
          >
            <StaggeredWord
              name="Titular — Es"
              color="#F9F9F9"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={0}
              index={0}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              Es
            </StaggeredWord>
            <StaggeredWord
              name="Titular — hora"
              color="#F9F9F9"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={7}
              index={1}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              hora
            </StaggeredWord>
            <StaggeredWord
              name="Titular — de"
              color="#F9F9F9"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={14}
              index={2}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              de
            </StaggeredWord>
          </div>
          <div
            style={{
              display: "flex",
              overflow: "hidden",
              fontSize,
              gap: "0.28em",
              paddingBottom: "0.08em",
            }}
          >
            <StaggeredWord
              name="Titular — terminar"
              color="#F9F9F9"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={21}
              index={3}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              terminar
            </StaggeredWord>
            <StaggeredWord
              name="Titular — con"
              color="#F9F9F9"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={28}
              index={4}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              con
            </StaggeredWord>
          </div>
          <div
            style={{
              display: "flex",
              overflow: "hidden",
              fontSize,
              gap: "0.28em",
              paddingBottom: "0.08em",
            }}
          >
            <StaggeredWord
              name="Titular — el caos (acento)"
              color="#D20A11"
              fontSize={fontSize}
              fontWeight={workSansWeight.medium}
              startFrame={35}
              index={5}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              el caos.
            </StaggeredWord>
          </div>
        </div>
      </div>
    </div>
  );
};

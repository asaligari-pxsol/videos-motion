import { Easing, interpolate, useCurrentFrame } from "remotion";
import { z } from "zod";
import { MeshGradient } from "../../components/MeshGradient";
import { introFontFamily, workSansWeight } from "./fonts";
import { StaggeredWord } from "./StaggeredWord";
import {
  DEFAULT_WORD_VARIANCE,
  WordVarianceSchema,
  wordEntranceDuration,
} from "./wordVariance";

/** Índice de la palabra "el caos." — el mismo que su `StaggeredWord` más abajo. */
const CAOS_WORD_INDEX = 5;
const CAOS_WORD_START_FRAME = 35;
/** Frames de pausa después de que la palabra se asienta, antes de tacharla —
 * si el tachado arrancara en el mismo frame que la entrada, se leerían las
 * dos animaciones a la vez y "caos" nunca se leería entero antes de cruzarse. */
const CAOS_STRIKE_PAUSE_FRAMES = 10;
const CAOS_STRIKE_DURATION_FRAMES = 14;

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

  // "caos" se tacha una vez que terminó de entrar (misma duración
  // determinística que usa StaggeredWord para esta palabra) más una
  // pausa breve — si no, se leería la entrada y el tachado a la vez.
  const caosSettledFrame =
    CAOS_WORD_START_FRAME +
    wordEntranceDuration(
      CAOS_WORD_INDEX,
      variance.entranceDurationBase,
      variance.entranceDurationJitter,
    );
  const caosStrikeStart = caosSettledFrame + CAOS_STRIKE_PAUSE_FRAMES;
  const caosStrikeProgress = interpolate(
    frame,
    [caosStrikeStart, caosStrikeStart + CAOS_STRIKE_DURATION_FRAMES],
    [0, 1],
    {
      easing: Easing.bezier(0.65, 0, 0.35, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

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
              name="Titular — el caos (acento, tachado)"
              color="#D20A11"
              fontSize={fontSize}
              fontWeight={workSansWeight.medium}
              startFrame={CAOS_WORD_START_FRAME}
              index={CAOS_WORD_INDEX}
              baseExitStartFrame={baseExitStartFrame}
              variance={variance}
            >
              el{" "}
              <span style={{ position: "relative", display: "inline-block" }}>
                caos
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    width: "100%",
                    height: "0.09em",
                    backgroundColor: "#D20A11",
                    transform: `translateY(-50%) scaleX(${caosStrikeProgress})`,
                    transformOrigin: "left center",
                  }}
                />
              </span>
              .
            </StaggeredWord>
          </div>
        </div>
      </div>
    </div>
  );
};

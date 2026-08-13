import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { z } from "zod";
import { introFontFamily, workSansWeight } from "./fonts";
import { StaggeredWord } from "./StaggeredWord";
import { Beat2Planillas } from "./Beat2Planillas";
import { DEFAULT_WORD_VARIANCE, WordVarianceSchema } from "./wordVariance";

/**
 * Ventana del camera pass-through hacia el Beat 2 — últimos
 * `PASS_THROUGH_WINDOW` frames de este beat (docs/03-beats.md, Parte A:
 * el efecto de la referencia en el segundo 13, sobre "productivity").
 */
const PASS_THROUGH_START = 70;
const PASS_THROUGH_WINDOW = 20; // 70 a 90

/**
 * Beat 1 · "Sistemas sueltos." (docs/03-beats.md, Parte B §1, 0:00–0:03).
 * Fondo Blanco (`#F9F9F9`), texto Negro Grafito (`#1A1A1A`); "sueltos." en
 * Rojo y peso Medium.
 *
 * Cada línea es un contenedor `overflow: hidden` (clipping limpio de la
 * entrada — ver Beat3Canales.tsx para el detalle).
 *
 * **Camera pass-through hacia Beat 2** (uno de los dos únicos de la
 * intro, junto con Beat 4→5): en vez de acercarse al titular, la cámara
 * lo atraviesa — escala hasta 9x con blur creciente — y por detrás ya
 * está entrando el Beat 2, montado acá mismo con un `<Sequence from={70}>`
 * que le adelanta el reloj a sus propios frames 0-20. El corte real entre
 * beats (`Intro.tsx`) ya no lleva el flash blanco en este punto.
 */
export const Beat1Schema = z.object({
  variance: WordVarianceSchema,
});

export const Beat1Sistemas: React.FC<z.infer<typeof Beat1Schema>> = ({
  variance = DEFAULT_WORD_VARIANCE,
}) => {
  const frame = useCurrentFrame();
  const fontSize = 128;

  const cameraDrift = interpolate(frame, [0, 90], [1, 1.06], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  // La cámara atraviesa el titular al final del plano.
  const throughScale = interpolate(
    frame,
    [0, PASS_THROUGH_START, 90],
    [1, 1, 9],
    {
      easing: Easing.bezier(0.55, 0, 1, 0.45),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    },
  );
  const throughBlur = interpolate(frame, [PASS_THROUGH_START, 90], [0, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: "#F9F9F9", scale: cameraDrift }}
    >
      {/* Beat 2, espiando detrás del pass-through — solo se monta durante
          la ventana de la transición, con su propio reloj adelantado. */}
      <Sequence
        from={PASS_THROUGH_START}
        durationInFrames={PASS_THROUGH_WINDOW}
        name="Peek — Beat 2 (pass-through)"
      >
        <Beat2Planillas framesPerChar={2} />
      </Sequence>

      <AbsoluteFill
        style={{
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
            scale: throughScale,
            filter: `blur(${throughBlur}px)`,
          }}
        >
          <div style={{ overflow: "hidden", fontSize, paddingBottom: "0.08em" }}>
            <StaggeredWord
              name="Titular — Sistemas"
              color="#1A1A1A"
              fontSize={fontSize}
              fontWeight={workSansWeight.light}
              startFrame={0}
              index={0}
              baseExitStartFrame={200}
              variance={variance}
            >
              Sistemas
            </StaggeredWord>
          </div>
          <div style={{ overflow: "hidden", fontSize, paddingBottom: "0.08em" }}>
            <StaggeredWord
              name="Titular — sueltos (acento)"
              color="#D20A11"
              fontSize={fontSize}
              fontWeight={workSansWeight.medium}
              startFrame={4}
              index={1}
              baseExitStartFrame={200}
              variance={variance}
            >
              sueltos.
            </StaggeredWord>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

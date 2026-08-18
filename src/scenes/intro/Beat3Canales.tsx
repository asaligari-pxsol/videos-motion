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
import { DEFAULT_WORD_VARIANCE, WordVarianceSchema } from "./wordVariance";
import { Beat4Contexto } from "./Beat4Contexto";
import {
  DEFAULT_SCALE_TRANSITION,
  type ScaleTransitionConfig,
  scaleTransitionEnterScale,
  scaleTransitionExitOpacity,
  scaleTransitionExitScale,
} from "./sceneTransitions";

const DURATION = 90;

/**
 * Beat 3 · "Cada canal, un mundo aparte." (docs/03-beats.md, Parte B §1,
 * 0:06–0:09). Fondo Blanco (`#F9F9F9`), texto Negro Grafito (`#1A1A1A`);
 * "aparte." en Rojo, acento puntual sobre la palabra que cierra la idea.
 *
 * Cada línea es un contenedor `overflow: hidden` — la palabra entra desde
 * abajo con `translate` y el contenedor la recorta hasta que llega a su
 * lugar. El espaciado entre palabras es `gap` en el contenedor flex de la
 * línea, no `marginRight` por palabra.
 *
 * Sin insignias, sin íconos abstractos (CLAUDE.md, regla dura #6).
 *
 * Este beat es **scale transition** (`sceneTransitions.ts`) en los dos
 * cortes que lo tocan: entra encogiéndose desde afuera (recibe la salida
 * de Beat 2) y sale encogiéndose hacia adentro (entrega la entrada de
 * Beat 4, montado acá con su propio peek). El fondo blanco solo hace
 * `scale` — nunca `opacity` — para no cruzar en transparencia contra el
 * negro de Beat 2/Beat 4 y mezclar un gris fuera de paleta a mitad de
 * camino (docs/09-bugs.md, bug 3); el fade de salida vive en el
 * contenedor de contenido, no en el de fondo.
 *
 * `fontSize` en 92 (antes 120): a 120 la línea "un mundo aparte." no
 * entraba en los 840px de zona segura y se recortaba por los dos lados
 * (docs/09-bugs.md, bug 2) — Beat 4 (una palabra por línea) nunca pisaba
 * ese límite porque sus líneas son mucho más cortas.
 */
export const Beat3Schema = z.object({
  variance: WordVarianceSchema,
});

export const Beat3Canales: React.FC<
  z.infer<typeof Beat3Schema> & { readonly scaleTransition?: ScaleTransitionConfig }
> = ({ variance = DEFAULT_WORD_VARIANCE, scaleTransition = DEFAULT_SCALE_TRANSITION }) => {
  const frame = useCurrentFrame();

  // Cámara con overshoot: pasa el valor final y vuelve, no se asienta parejo.
  const cameraDrift = interpolate(frame, [0, 55, 90], [1, 1.09, 1.06], {
    easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.33, 1, 0.68, 1)],
    extrapolateRight: "clamp",
  });

  const enterScale = scaleTransitionEnterScale(frame, scaleTransition);
  const exitScale = scaleTransitionExitScale(frame, DURATION, scaleTransition);
  const exitOpacity = scaleTransitionExitOpacity(frame, DURATION, scaleTransition);

  const baseExitStartFrame = 82;
  const fontSize = 92;

  return (
    <AbsoluteFill>
      {/* Beat 4, espiando detrás de la scale transition de salida. */}
      <Sequence
        from={DURATION - scaleTransition.overlapFrames}
        durationInFrames={scaleTransition.overlapFrames}
        name="Peek — Beat 4 (scale transition)"
      >
        <Beat4Contexto scaleTransition={scaleTransition} />
      </Sequence>

      <AbsoluteFill style={{ scale: cameraDrift }}>
        <AbsoluteFill
          style={{
            backgroundColor: "#F9F9F9",
            // enterScale y exitScale nunca están activos al mismo tiempo
            // (una ventana es [0, overlap], la otra [duración-overlap,
            // duración]) — se multiplican porque cada una vale 1 fuera de
            // su propia ventana.
            scale: enterScale * exitScale,
          }}
        >
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              padding: "0 120px",
              opacity: exitOpacity,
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
                  name="Titular — Cada"
                  color="#1A1A1A"
                  fontSize={fontSize}
                  fontWeight={workSansWeight.light}
                  startFrame={0}
                  index={0}
                  baseExitStartFrame={baseExitStartFrame}
                  variance={variance}
                >
                  Cada
                </StaggeredWord>
                <StaggeredWord
                  name="Titular — canal,"
                  color="#1A1A1A"
                  fontSize={fontSize}
                  fontWeight={workSansWeight.light}
                  startFrame={3}
                  index={1}
                  baseExitStartFrame={baseExitStartFrame}
                  variance={variance}
                >
                  canal,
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
                  name="Titular — un"
                  color="#1A1A1A"
                  fontSize={fontSize}
                  fontWeight={workSansWeight.light}
                  startFrame={6}
                  index={2}
                  baseExitStartFrame={baseExitStartFrame}
                  variance={variance}
                >
                  un
                </StaggeredWord>
                <StaggeredWord
                  name="Titular — mundo"
                  color="#1A1A1A"
                  fontSize={fontSize}
                  fontWeight={workSansWeight.light}
                  startFrame={9}
                  index={3}
                  baseExitStartFrame={baseExitStartFrame}
                  variance={variance}
                >
                  mundo
                </StaggeredWord>
                <StaggeredWord
                  name="Titular — aparte (acento)"
                  color="#D20A11"
                  fontSize={fontSize}
                  fontWeight={workSansWeight.medium}
                  startFrame={12}
                  index={4}
                  baseExitStartFrame={baseExitStartFrame}
                  variance={variance}
                >
                  aparte.
                </StaggeredWord>
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

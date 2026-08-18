import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { z } from "zod";
import { MeshGradient } from "../../components/MeshGradient";
import { introFontFamily, workSansWeight } from "./fonts";
import { Typewriter } from "./Typewriter";
import { Beat7Reveal } from "./Beat7Reveal";
import {
  DEFAULT_SCALE_TRANSITION,
  type ScaleTransitionConfig,
  scaleTransitionExitOpacity,
  scaleTransitionExitScale,
} from "./sceneTransitions";

/** Frame absoluto de arranque de este beat — ver Beat5Pivot.tsx. */
const BEAT_START_FRAME = 480;
const DURATION = 90;

/**
 * Beat 6 · "Conocé" (docs/03-beats.md, Parte B §1, 0:16–0:19). Puente
 * hacia el reveal de marca: texto chico y centrado, Work Sans Light,
 * sobre el mismo gradiente de marca del Beat 5 — continuo, sin salto.
 *
 * Segundo (y último) beat con **typewriter** — el otro es Beat 2.
 *
 * Sale por **scale transition** hacia Beat 7 (`sceneTransitions.ts`):
 * encoge en los últimos `overlapFrames`, con Beat 7 ya montado detrás.
 * El `MeshGradient` de fondo solo hace `scale`, nunca `opacity` — el fade
 * de salida vive en el contenedor del texto, no en el del fondo, mismo
 * criterio que Beat2/Beat3 (docs/09-bugs.md, bug 3). Beat 5→6 sigue
 * siendo el único corte con flash — se deja uno solo para no perder el
 * recurso (docs/03-beats.md).
 */
export const Beat6Schema = z.object({
  framesPerChar: z.number().min(1).max(8),
});

export const Beat6Puente: React.FC<
  z.infer<typeof Beat6Schema> & { readonly scaleTransition?: ScaleTransitionConfig }
> = ({ framesPerChar = 2, scaleTransition = DEFAULT_SCALE_TRANSITION }) => {
  const frame = useCurrentFrame();

  const cameraDrift = interpolate(frame, [0, 50, 90], [1, 1.07, 1.05], {
    easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.33, 1, 0.68, 1)],
    extrapolateRight: "clamp",
  });

  const exitScale = scaleTransitionExitScale(frame, DURATION, scaleTransition);
  const exitOpacity = scaleTransitionExitOpacity(frame, DURATION, scaleTransition);

  return (
    <AbsoluteFill>
      {/* Beat 7, espiando detrás de la scale transition. */}
      <Sequence
        from={DURATION - scaleTransition.overlapFrames}
        durationInFrames={scaleTransition.overlapFrames}
        name="Peek — Beat 7 (scale transition)"
      >
        <Beat7Reveal scaleTransition={scaleTransition} />
      </Sequence>

      <AbsoluteFill style={{ scale: cameraDrift }}>
        <AbsoluteFill style={{ scale: exitScale }}>
          <MeshGradient frame={BEAT_START_FRAME + frame} />

          <AbsoluteFill
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontFamily: introFontFamily,
              opacity: exitOpacity,
            }}
          >
            <Typewriter
              name="Puente — Conocé"
              text="Conocé"
              color="#F9F9F9"
              fontSize={64}
              fontWeight={workSansWeight.light}
              startFrame={0}
              framesPerChar={framesPerChar}
            />
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

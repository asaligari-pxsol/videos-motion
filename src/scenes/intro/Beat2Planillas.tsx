import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { z } from "zod";
import { introFontFamily, workSansWeight } from "./fonts";
import { Typewriter } from "./Typewriter";
import { Beat3Canales } from "./Beat3Canales";
import { DEFAULT_WORD_VARIANCE } from "./wordVariance";
import {
  DEFAULT_SCALE_TRANSITION,
  type ScaleTransitionConfig,
  scaleTransitionExitOpacity,
  scaleTransitionExitScale,
} from "./sceneTransitions";

const DURATION = 90;

/**
 * Beat 2 · "Planillas que no se hablan entre sí." (docs/03-beats.md,
 * Parte B §1, 0:03–0:06). Fondo Negro Grafito (`#1A1A1A`), texto Blanco
 * (`#F9F9F9`), Work Sans Light.
 *
 * **Typewriter**, no stagger por palabra: el texto se escribe letra por
 * letra con un caret parpadeante. `framesPerChar` queda expuesto vía Zod
 * schema en la composición standalone (`Root.tsx`).
 *
 * Cámara con easing no lineal y overshoot.
 *
 * Este beat es el destino del *camera pass-through* de Beat1→2 (ver
 * `Beat1Sistemas.tsx`), y el origen de la **scale transition** hacia
 * Beat3 (`sceneTransitions.ts`, tercer tipo de corte de la intro): en los
 * últimos `overlapFrames` el texto se desvanece y el fondo encoge
 * (`exitScale`), pero el fondo **no** hace fade de opacidad — se corta
 * seco al terminar el beat. Si el fondo también cruzara en opacidad
 * contra el blanco de Beat 3, el compositor mezclaría los dos colores a
 * mitad de camino y daría un gris fuera de paleta (docs/09-bugs.md, bug
 * 3) — separar "qué capa hace scale" de "qué capa hace fade" es lo que
 * lo evita.
 */
export const Beat2Schema = z.object({
  framesPerChar: z.number().min(1).max(8),
});

export const Beat2Planillas: React.FC<
  z.infer<typeof Beat2Schema> & { readonly scaleTransition?: ScaleTransitionConfig }
> = ({ framesPerChar = 2, scaleTransition = DEFAULT_SCALE_TRANSITION }) => {
  const frame = useCurrentFrame();

  // Cámara: arranca rápido, desacelera, y pasa de largo el valor final
  // antes de asentarse (overshoot) — nada llega "frenando parejo".
  const cameraDrift = interpolate(frame, [0, 55, 90], [1, 1.09, 1.06], {
    easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.bezier(0.33, 1, 0.68, 1)],
    extrapolateRight: "clamp",
  });

  const exitScale = scaleTransitionExitScale(frame, DURATION, scaleTransition);
  const exitOpacity = scaleTransitionExitOpacity(frame, DURATION, scaleTransition);

  return (
    <AbsoluteFill>
      {/* Beat 3, espiando detrás de la scale transition. */}
      <Sequence
        from={DURATION - scaleTransition.overlapFrames}
        durationInFrames={scaleTransition.overlapFrames}
        name="Peek — Beat 3 (scale transition)"
      >
        <Beat3Canales
          variance={DEFAULT_WORD_VARIANCE}
          scaleTransition={scaleTransition}
        />
      </Sequence>

      <AbsoluteFill style={{ scale: cameraDrift }}>
        <AbsoluteFill
          style={{
            backgroundColor: "#1A1A1A",
            scale: exitScale,
          }}
        >
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              padding: "0 120px",
              fontFamily: introFontFamily,
              opacity: exitOpacity,
            }}
          >
            <Typewriter
              name="Titular — Planillas que no se hablan entre sí"
              text={"Planillas que\nno se hablan\nentre sí."}
              color="#F9F9F9"
              fontSize={92}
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

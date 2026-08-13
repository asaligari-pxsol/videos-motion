import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { introFontFamily, workSansWeight } from "./fonts";
import { Beat5Pivot } from "./Beat5Pivot";
import { DEFAULT_WORD_VARIANCE } from "./wordVariance";
import {
  DEFAULT_SCALE_TRANSITION,
  type ScaleTransitionConfig,
  scaleTransitionEnterScale,
} from "./sceneTransitions";

/** Ventana del pass-through hacia el Beat 5 — corta y agresiva, "seca". */
const PASS_THROUGH_START = 78;
const PASS_THROUGH_WINDOW = 12; // 78 a 90

/**
 * Beat 4 · "Contexto perdido." (docs/03-beats.md, Parte B §1, 0:09–0:12).
 * Texto recto y horizontal (sin warp/curva), Work Sans Light, blanco
 * sobre negro absoluto.
 *
 * El más seco de los siete: entrada casi instantánea (6 frames, sin
 * rebote). **Segundo y último camera pass-through de la intro** —el otro
 * es Beat1→2— hacia el Beat 5, montado acá con `<Sequence from={78}>`.
 * La ventana es más corta y la aceleración más agresiva que la de
 * Beat 1→2 a propósito: tiene que seguir sintiéndose seco y brusco, no
 * un empuje cinematográfico largo.
 *
 * También recibe la **scale transition** de Beat 3→4 (`sceneTransitions.ts`):
 * entra escalando desde afuera en sus primeros `overlapFrames`. No hay
 * conflicto de ventanas con el pass-through de salida — una ocupa el
 * arranque, la otra el final del beat.
 */
export const Beat4Contexto: React.FC<{
  readonly scaleTransition?: ScaleTransitionConfig;
}> = ({ scaleTransition = DEFAULT_SCALE_TRANSITION }) => {
  const frame = useCurrentFrame();

  const cameraDrift = interpolate(frame, [0, 90], [1, 1.06], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const enterScale = scaleTransitionEnterScale(frame, scaleTransition);

  const snapIn = interpolate(frame, [0, 6], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const throughScale = interpolate(
    frame,
    [0, PASS_THROUGH_START, 90],
    [1, 1, 10],
    {
      easing: Easing.bezier(0.7, 0, 1, 0.3),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    },
  );
  const throughBlur = interpolate(frame, [PASS_THROUGH_START, 90], [0, 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", scale: cameraDrift }}>
      {/* Beat 5, espiando detrás del pass-through. */}
      <Sequence
        from={PASS_THROUGH_START}
        durationInFrames={PASS_THROUGH_WINDOW}
        name="Peek — Beat 5 (pass-through)"
      >
        <Beat5Pivot variance={DEFAULT_WORD_VARIANCE} />
      </Sequence>

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: introFontFamily,
            fontWeight: workSansWeight.light,
            fontSize: 128,
            lineHeight: 1.1,
            textAlign: "center",
            color: "#F9F9F9",
            opacity: snapIn,
            scale: enterScale * throughScale,
            filter: `blur(${throughBlur}px)`,
          }}
        >
          <div>Contexto</div>
          <div>perdido.</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

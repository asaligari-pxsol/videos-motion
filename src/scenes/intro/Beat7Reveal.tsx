import { Easing, interpolate, useCurrentFrame } from "remotion";
import { MeshGradient } from "../../components/MeshGradient";
import { introFontFamily, workSansWeight } from "./fonts";
import { PxsolLogo } from "./PxsolLogo";
import {
  DEFAULT_SCALE_TRANSITION,
  type ScaleTransitionConfig,
  scaleTransitionEnterScale,
} from "./sceneTransitions";

/** Frame absoluto de arranque de este beat — ver Beat5Pivot.tsx. */
const BEAT_START_FRAME = 570;

/**
 * Beat 7 · Logo Pxsol + "Software Hotelero all-in-one" (docs/03-beats.md,
 * Parte B §1, 0:19–0:24). Reveal de marca sobre el gradiente de marca
 * (`MeshGradient`, casi negro + glow celeste), continuo desde los beats 5
 * y 6.
 *
 * **Tagline actualizada (13 ago 2026):** "Tu hotel, un solo sistema" no
 * figuraba en el manual y se eliminó del proyecto. "Software Hotelero
 * all-in-one" es la tagline oficial (docs/02-tokens.md, "Taglines
 * oficiales") y va acá y en el cierre final (1:40, docs/03-beats.md).
 *
 * **Logo real**, de `assets/marca/PXSOL-logo-blanco.svg` (vía
 * `PxsolLogo.tsx`) — versión blanca porque el fondo es oscuro; sobre
 * fondo claro iría la versión color (docs/02-tokens.md, "Logotipo":
 * "sobre fondos que no generan contraste suficiente → versión
 * monocromática/blanca"). Ancho 640px, muy por encima del mínimo de 200px
 * del manual.
 *
 * Animación acorde al manual: **escala de entrada suave + opacidad**, sin
 * rebote (el logo no admite "exceso de efectos") — y el trazo de la X
 * roja dibujándose con `stroke-dasharray` sobre el wordmark, que sí es la
 * animación de *entrada* que el manual permite explícitamente. El logo no
 * rota, no se deforma, no lleva glow ni sombra dura.
 *
 * Área de seguridad: el manual pide 2x de margen en todo el perímetro del
 * logo (x = ancho/15 ≈ 43px acá, o sea ≥85px). La tagline arranca a
 * 96px del borde inferior del logo — por encima de ese mínimo.
 *
 * Recibe la **scale transition** de Beat 6→7 (`sceneTransitions.ts`):
 * todo el plano (gradiente + logo + tagline) entra escalando desde
 * afuera en los primeros `overlapFrames`, antes de que arranque la
 * coreografía propia del logo.
 */
export const Beat7Reveal: React.FC<{
  readonly scaleTransition?: ScaleTransitionConfig;
}> = ({ scaleTransition = DEFAULT_SCALE_TRANSITION }) => {
  const frame = useCurrentFrame();

  const cameraDrift = interpolate(frame, [0, 150], [1, 1.05], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateRight: "clamp",
  });

  const enterScale = scaleTransitionEnterScale(frame, scaleTransition);

  const logoOpacity = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(frame, [0, 24], [0.92, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });
  const xRevealProgress = interpolate(frame, [10, 40], [0, 1], {
    easing: Easing.bezier(0.3, 0, 0.2, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineTranslateY = interpolate(frame, [30, 50], [16, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, scale: enterScale * cameraDrift }}>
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
          }}
        >
          <div style={{ opacity: logoOpacity, scale: logoScale }}>
            <PxsolLogo
              variant="blanco"
              widthPx={640}
              xRevealProgress={xRevealProgress}
            />
          </div>

          <div
            style={{
              marginTop: 96,
              fontFamily: introFontFamily,
              fontWeight: workSansWeight.light,
              fontSize: 60,
              lineHeight: 1.2,
              textAlign: "center",
              color: "#F9F9F9",
              opacity: taglineOpacity,
              translate: `0px ${taglineTranslateY}px`,
            }}
          >
            Software Hotelero
            <br />
            all-in-one
          </div>
        </div>
      </div>
    </div>
  );
};

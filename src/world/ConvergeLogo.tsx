import { AbsoluteFill } from "remotion";
import { PxsolLogo } from "../scenes/intro/PxsolLogo";
import { colors } from "../tokens";

/**
 * **El logotipo del cierre** (F5·T4), a cuadro completo.
 *
 * Va fuera de la cámara a propósito: en T5 la cámara se abre de zoom 0,36 al plano
 * general (0,067) en 48 frames, o sea 5,4× en un segundo y medio. Un logo puesto en
 * el mundo se encogería a la sexta parte mientras se desvanece, y el gesto se leería
 * como que el logo se cae hacia atrás.
 *
 * El ancho es el de la zona segura del manual: 840 px sobre un cuadro de 1080, o sea
 * los márgenes de 120 px de CLAUDE.md.
 *
 * Sin rotar, sin deformar, sin glow: el manual lo prohíbe explícitamente (§2c). Lo
 * único que se anima es la **entrada**, que es lo que sí permite — la escala, la
 * opacidad y el trazo de la X dibujándose.
 */

/** Ancho del logo: la zona segura completa (1080 − 2 × 120). */
const LOGO_W = 840;

export const ConvergeLogo: React.FC<{
  readonly state: { readonly opacity: number; readonly xReveal: number };
  /** Cuánto está lavado el mundo a `#F9F9F9`. Ver `converge.ts` → `whiteGroundAt`. */
  readonly ground: number;
}> = ({ state, ground }) => {
  if (state.opacity <= 0.001 && ground <= 0.001) return null;

  return (
    <>
      {/*
        El suelo blanco. Va acá y no en `MeshGradient` porque el telón del video es
        Negro Grafito —uno de los dos pilares— y no se cambia por un tramo de 72
        frames. Ver `whiteGroundAt()` para el bug de marca que esto arregla.
      */}
      {ground > 0.001 ? (
        <AbsoluteFill
          data-anim="converge-ground"
          style={{ background: colors.white, opacity: ground, pointerEvents: "none" }}
        />
      ) : null}

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: state.opacity,
        }}
      >
        <div
          style={{
            // Entra creciendo apenas: de 0,94 a 1. Más que eso se lee como un rebote,
            // y el manual no quiere efectos sobre el logotipo.
            transform: `scale(${(0.94 + 0.06 * Math.min(1, state.opacity * 1.4)).toFixed(4)})`,
          }}
        >
          {/*
            Versión **"color"**: letras en Negro Grafito y la X roja, que es el
            logotipo primario del manual. La variante blanca existe para cuando no hay
            otra opción, y acá sí la hay — el suelo es `#F9F9F9`.
          */}
          <PxsolLogo variant="color" widthPx={LOGO_W} xRevealProgress={state.xReveal} />
        </div>
      </AbsoluteFill>
    </>
  );
};

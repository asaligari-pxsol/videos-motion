import { AbsoluteFill } from "remotion";
import { PxsolLogo } from "../scenes/intro/PxsolLogo";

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
}> = ({ state }) => {
  if (state.opacity <= 0.001) return null;

  return (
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
          Versión "blanco": el fondo del mundo es Negro Grafito, y el manual pide la
          variante que contraste. Nunca una sin contraste suficiente.
        */}
        <PxsolLogo variant="blanco" widthPx={LOGO_W} xRevealProgress={state.xReveal} />
      </div>
    </AbsoluteFill>
  );
};

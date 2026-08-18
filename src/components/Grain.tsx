import { Interactive, useCurrentFrame } from "remotion";

/**
 * Grano de película sobre todo el video. Evita el banding en los gradientes
 * y es buena parte de la sensación premium (ver docs/02-tokens.md, docs/03-beats.md).
 *
 * Textura generada con `feTurbulence` (sin dependencias, sin WebGL). El seed
 * cambia cada frame para que el grano titile en vez de quedar pegado a la
 * pantalla.
 *
 * Opacidad y blend mode quedan como estilo literal e inline en el elemento
 * `Interactive.Svg` de más afuera, así son editables desde el Studio sin
 * tocar código: seleccioná "Grano de película" y ajustá `opacity`.
 */
/**
 * Cada cuántos frames se repite el patrón de grano.
 *
 * ⚠️ **Tiene que dividir la duración del video.** 90 frames = 3 s, y
 * 2700/90 = 30 ciclos exactos.
 *
 * Sin esto el seed era el número de frame crudo, así que en el último frame el
 * grano tenía otro patrón que en el primero — y como el grano cubre **todo el
 * cuadro**, el loop saltaba en cada vuelta. En la medición aparecía como el
 * 52 % de los píxeles cambiando con un delta chico: mucha superficie, poca
 * intensidad. Exactamente la firma de una capa de ruido a baja opacidad.
 *
 * Que el patrón se repita cada 3 s es imperceptible: es ruido, no una textura
 * reconocible.
 */
export const GRAIN_CYCLE_FRAMES = 90;

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Svg
      name="Grano de película"
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        mixBlendMode: "overlay",
        opacity: 0.05,
        pointerEvents: "none",
      }}
    >
      <filter id="pxsol-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency={0.85}
          numOctaves={2}
          seed={frame % GRAIN_CYCLE_FRAMES}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#pxsol-grain)" />
    </Interactive.Svg>
  );
};

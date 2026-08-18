import { interpolate, useCurrentFrame } from "remotion";
import type { ReactNode } from "react";
import { introFontFamily, workSansWeight } from "../../scenes/intro/fonts";
import { EASE_PXS } from "../../tokens";
import { ColorRevealWord, REVEAL_FROM, wordStart } from "./ColorRevealWord";
import { useDetail } from "../detail";

/**
 * Un bloque de titular: varias líneas, cada una con sus palabras, revelándose
 * por color (`docs/11-motion-spec.md`, Mecánica 1).
 *
 * ## La escala continua del bloque
 *
 * La referencia tiene *"una escala continua muy leve sobre todo el bloque, no
 * sobre cada palabra"*. Acá va, y es **la única cosa que se mueve** en un
 * plano estático.
 *
 * ⚠️ **Ojo con confundirla con el push-in de cámara**, que se eliminó por
 * producir temblor sub-píxel (ver la advertencia de `docs/11-motion-spec.md`).
 * Son distintas:
 *
 * - El push-in escalaba **el cuadro entero, todo el hold**, así que movía cada
 *   borde de la imagen en cada frame. Eso era el glitch.
 * - Esto escala **un bloque de texto grande, durante la entrada** (unos 20
 *   frames) y después se queda quieto. Es un gesto acotado sobre pocos
 *   glifos, no un temblor de fondo permanente.
 *
 * La diferencia práctica: cuando el bloque termina de entrar, `scale` vale
 * exactamente 1 y **no cambia más**. Los holds siguen dando cero diferencia
 * entre frames.
 */

/** Cuánto crece el bloque durante su entrada. Muy leve. */
const BLOCK_SCALE_FROM = 0.97;

/** En cuántos frames llega a su tamaño final. */
const BLOCK_SCALE_FRAMES = 20;

export type Line = readonly {
  readonly text: string;
  /** Color final. Si se omite, usa el color base del bloque. */
  readonly color?: string;
  /** Contenido custom (ej. el tachado del beat 5). */
  readonly render?: (word: string) => ReactNode;
}[];

export const TextBlock: React.FC<{
  /** Una entrada por línea; cada línea es una lista de palabras. */
  readonly lines: readonly Line[];
  readonly fontSize: number;
  /** Color final por defecto de las palabras. */
  readonly color: string;
  /** Sobre qué fondo está, para elegir el gris de arranque. */
  readonly on: "light" | "dark";
  /** Frame en que arranca la primera palabra. */
  readonly startFrame?: number;
  readonly lineHeight?: number;
}> = ({ lines, fontSize, color, on, startFrame = 0, lineHeight = 1.08 }) => {
  const frame = useCurrentFrame();
  const detail = useDetail();

  /**
   * **A lo lejos, el bloque es estático.** Dos razones, y las dos son duras:
   *
   * 1. **El loop.** El video abre y cierra en el plano general. Si el texto se
   *    revelara al llegar la cámara y quedara revelado, el frame 0 (gris) y el
   *    último (a color) no coincidirían y el loop tendría costura. Con el
   *    bloque estático en `far`, los dos extremos son idénticos.
   * 2. **El temblor.** Es la misma regla de `detail.ts`: a esa escala el texto
   *    es sub-píxel, y animarlo lo hace hervir.
   */
  const isStatic = detail === "far";

  const scale = interpolate(
    frame,
    [startFrame, startFrame + BLOCK_SCALE_FRAMES],
    [BLOCK_SCALE_FROM, 1],
    {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    },
  );

  const from = on === "light" ? REVEAL_FROM.onLight : REVEAL_FROM.onDark;

  // El índice corre a través de las líneas: la primera palabra de la línea 2
  // sigue a la última de la línea 1, no reinicia.
  let wordIndex = 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: introFontFamily,
        lineHeight,
        scale: isStatic ? 1 : scale,
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            display: "flex",
            // El espacio entre palabras es del contenedor, no de la palabra:
            // un `marginRight` por palabra descentra la línea cuando la última
            // no lo lleva.
            gap: `${fontSize * 0.26}px`,
            justifyContent: "center",
            flexWrap: "nowrap",
          }}
        >
          {line.map((w) => {
            const start = wordStart(startFrame, wordIndex);
            wordIndex += 1;
            return (
              <ColorRevealWord
                key={`${li}-${w.text}-${wordIndex}`}
                color={w.color ?? color}
                fontSize={fontSize}
                fontWeight={workSansWeight.semiBold}
                startFrame={start}
                from={from}
                // En `far` se fuerza el estado final: el bloque no se anima.
                frame={isStatic ? Number.MAX_SAFE_INTEGER : undefined}
              >
                {w.render ? w.render(w.text) : w.text}
              </ColorRevealWord>
            );
          })}
        </div>
      ))}
    </div>
  );
};

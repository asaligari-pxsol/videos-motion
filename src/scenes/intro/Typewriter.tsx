import { Interactive, useCurrentFrame } from "remotion";
import { tracking } from "../../tokens";

/**
 * Texto que se escribe letra por letra, con un caret que parpadea al
 * final y desaparece al terminar de escribir (docs/03-beats.md, Parte A:
 * el segundo 40-42 de la referencia usa este mismo recurso).
 *
 * La revelación de caracteres es un conteo discreto (`Math.floor`), no una
 * animación continua — por eso no hay un `interpolate()` manejando el
 * avance en sí, a diferencia del resto de los componentes de la intro.
 * Lo que SÍ queda ajustable es el ritmo: `framesPerChar` se expone como
 * prop con schema de Zod en la composición standalone de cada beat que lo
 * usa (Beat2, Beat6), así se ajusta desde el panel de Props del Studio
 * sin tocar código — como pidió el brief.
 *
 * `text` puede incluir `"\n"` para saltos de línea; el caret se dibuja
 * siempre al final del último carácter ya revelado.
 *
 * `textAlign` (default `"center"`, el uso original de la intro): los
 * beats de producto lo pasan en `"left"` para un campo de búsqueda real
 * de UI, que no se centra como un titular (docs/03-beats.md, "Animación
 * de los beats de producto").
 */
export const Typewriter: React.FC<{
  readonly name: string;
  readonly text: string;
  readonly color: string;
  readonly fontSize: number;
  readonly fontWeight: number;
  readonly startFrame: number;
  readonly framesPerChar: number;
  readonly textAlign?: "left" | "center" | "right";
}> = ({
  name,
  text,
  color,
  fontSize,
  fontWeight,
  startFrame,
  framesPerChar,
  textAlign = "center",
}) => {
  const frame = useCurrentFrame();

  const elapsed = Math.max(0, frame - startFrame);
  const charsRevealed = Math.min(text.length, Math.floor(elapsed / framesPerChar));
  const isTyping = frame >= startFrame && charsRevealed < text.length;
  const caretOn = isTyping && Math.floor(frame / 15) % 2 === 0;

  const lines = text.slice(0, charsRevealed).split("\n");

  return (
    <Interactive.Div
      name={name}
      style={{
        color,
        fontSize,
        fontWeight,
        textAlign,
        // Tracking de la fila `display` del DS — ver StaggeredWord.
        letterSpacing: tracking.display,
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>
          {line}
          {i === lines.length - 1 && (
            <span
              style={{
                display: "inline-block",
                width: fontSize * 0.06,
                height: fontSize * 0.82,
                marginLeft: fontSize * 0.06,
                verticalAlign: "-0.08em",
                backgroundColor: color,
                opacity: caretOn ? 1 : 0,
              }}
            />
          )}
        </div>
      ))}
    </Interactive.Div>
  );
};

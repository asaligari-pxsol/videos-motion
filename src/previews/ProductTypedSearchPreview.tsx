import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { Typewriter } from "../scenes/intro/Typewriter";
import { typingRevealProgress } from "../components/clickReveal";
import { ExpandReveal } from "../components/ExpandReveal";

const START_FRAME = 20;
const QUERY = "Suite deluxe";

/**
 * Composición de referencia — NO es un beat del video. `Typewriter`
 * (reusado de la intro, alineado a la izquierda vía el prop `textAlign`
 * nuevo) dentro de un input placeholder, con filas de resultado
 * apareciendo a medida que se tipea — técnica 3 de "Animación de los
 * beats de producto" (docs/03-beats.md). `framesPerChar` editable desde
 * el Studio, mismo patrón que Beat2/Beat6 de la intro.
 *
 * El conteo de caracteres acá replica el mismo cálculo que hace
 * `Typewriter` internamente (no lo expone como salida) — en el wiring
 * real (Fase B) esto se comparte desde el beat, no se duplica.
 */
export const ProductTypedSearchPreviewSchema = z.object({
  framesPerChar: z.number().min(1).max(8),
});

export const ProductTypedSearchPreview: React.FC<
  z.infer<typeof ProductTypedSearchPreviewSchema>
> = ({ framesPerChar = 2 }) => {
  const frame = useCurrentFrame();
  const charsRevealed = Math.max(
    0,
    Math.min(QUERY.length, Math.floor((frame - START_FRAME) / framesPerChar)),
  );
  const resultsProgress = typingRevealProgress(charsRevealed, QUERY.length);

  return (
    <AbsoluteFill style={{ backgroundColor: "#F9F9F9" }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ width: 460 }}>
          <div
            style={{
              height: 56,
              borderRadius: 10,
              border: "2px solid #d4d4d8",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
            }}
          >
            <Typewriter
              name="Omnibox (preview)"
              text={QUERY}
              color="#1A1A1A"
              fontSize={26}
              fontWeight={400}
              startFrame={START_FRAME}
              framesPerChar={framesPerChar}
              textAlign="left"
            />
          </div>

          <ExpandReveal
            name="Resultados (preview)"
            progress={resultsProgress}
            maxHeightPx={168}
          >
            <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ height: 48, borderRadius: 8, backgroundColor: "#ffffff", border: "1px solid #e4e4e7" }} />
              <div style={{ height: 48, borderRadius: 8, backgroundColor: "#ffffff", border: "1px solid #e4e4e7" }} />
              <div style={{ height: 48, borderRadius: 8, backgroundColor: "#ffffff", border: "1px solid #e4e4e7" }} />
            </div>
          </ExpandReveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

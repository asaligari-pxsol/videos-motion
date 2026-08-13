import { AbsoluteFill, Interactive } from "remotion";
import { MeshGradient } from "../components/MeshGradient";
import { Grain } from "../components/Grain";
import { GlassCard } from "../components/GlassCard";

/**
 * Composición de referencia — NO es un beat del video.
 *
 * Muestra la tarjeta de vidrio esmerilado sobre el mesh gradient, para
 * revisar legibilidad y contraste. El texto de adentro es un placeholder
 * genérico — no es una pantalla de producto (regla dura #1 de CLAUDE.md).
 */
export const GlassCardPreview: React.FC = () => {
  return (
    <AbsoluteFill>
      <MeshGradient />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <GlassCard>
          <Interactive.Div
            name="Título de tarjeta (placeholder)"
            style={{
              fontSize: 44,
              fontFamily: "sans-serif",
              fontWeight: 700,
              color: "#18181b",
            }}
          >
            Producto
          </Interactive.Div>
          <Interactive.Div
            name="Texto de tarjeta (placeholder)"
            style={{
              marginTop: 12,
              fontSize: 28,
              fontFamily: "sans-serif",
              color: "#52525b",
            }}
          >
            Contenido de referencia
          </Interactive.Div>
        </GlassCard>
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

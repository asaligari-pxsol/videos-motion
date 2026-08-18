import { AbsoluteFill, Interactive } from "remotion";
import { MeshGradient } from "../components/MeshGradient";
import { Grain } from "../components/Grain";
import { SolidCard } from "../components/SolidCard";
import { colors, ds, weight } from "../tokens";

/**
 * Composición de referencia — NO es un beat del video.
 *
 * Muestra la tarjeta **sólida** sobre el fondo de marca, para revisar
 * legibilidad, contraste y el tinte de la sombra. Reemplaza a
 * `GlassCardPreview` (CLAUDE.md §7: el glassmorphism está prohibido).
 *
 * El texto de adentro es un placeholder genérico — no es una pantalla de
 * producto (regla dura #1 de CLAUDE.md).
 */
export const SolidCardPreview: React.FC = () => {
  return (
    <AbsoluteFill>
      <MeshGradient />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 48,
          padding: 120,
        }}
      >
        <SolidCard elevation="card" style={{ width: "100%" }}>
          <Interactive.Div
            name="Título de tarjeta (placeholder)"
            style={{ fontSize: 44, fontWeight: weight.medium, color: ds.ink }}
          >
            Sombra `card`
          </Interactive.Div>
          <Interactive.Div
            name="Texto de tarjeta (placeholder)"
            style={{ marginTop: 12, fontSize: 28, color: ds.ink350 }}
          >
            Superficie en reposo
          </Interactive.Div>
        </SolidCard>

        <SolidCard
          elevation="elevated"
          background={colors.white}
          style={{ width: "100%" }}
        >
          <Interactive.Div
            style={{ fontSize: 44, fontWeight: weight.medium, color: ds.ink }}
          >
            Sombra `elevated`
          </Interactive.Div>
          <Interactive.Div
            style={{ marginTop: 12, fontSize: 28, color: ds.ink350 }}
          >
            Superficie en foco
          </Interactive.Div>
        </SolidCard>

        <SolidCard hairline style={{ width: "100%" }}>
          <Interactive.Div
            style={{ fontSize: 44, fontWeight: weight.medium, color: ds.ink }}
          >
            Hairline
          </Interactive.Div>
          <Interactive.Div
            style={{ marginTop: 12, fontSize: 28, color: ds.ink350 }}
          >
            Borde o sombra, nunca los dos
          </Interactive.Div>
        </SolidCard>
      </AbsoluteFill>
      <Grain />
    </AbsoluteFill>
  );
};

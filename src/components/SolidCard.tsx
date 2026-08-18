import { Interactive } from "remotion";
import type { CSSProperties, PropsWithChildren } from "react";
import { ds, radii, shadows } from "../tokens";

/**
 * Tarjeta **sólida** — la primera de las cuatro técnicas firma (CLAUDE.md §7,
 * docs/02-tokens.md).
 *
 * Reemplaza por completo al `GlassCard` anterior (decisión, 18 ago
 * 2026). El vidrio esmerilado venía de la referencia de ClickUp, no de Pxsol:
 * el README del design system es textual — *"Pxsol intentionally avoids
 * tech-bro gradients, **glassmorphism panels**, and cool blue/violet
 * palettes."*
 *
 * Lo que hace que se vea cara no es la transparencia, es la **sombra tintada
 * con ink `#000017`** en vez de negro puro: el tinte azulado hace que lea como
 * profundidad y no como suciedad. Los tres niveles salen del DS.
 *
 * `backdrop-filter` está prohibido acá. El único lugar del video donde se
 * permite es el marco alrededor de una captura de pantalla — ver
 * `ScreenshotFrame`.
 *
 * Los valores están inline a propósito: así el `Interactive.Div` queda
 * editable desde el Studio (`/remotion-interactivity`). Si tocás uno,
 * actualizá también `src/tokens.ts`.
 */
export const SolidCard: React.FC<
  PropsWithChildren<{
    /** Nivel de sombra. `card` en reposo, `elevated` en foco. */
    readonly elevation?: keyof typeof shadows;
    /** Superficie. Por defecto blanco puro (`--pxs-paper`). */
    readonly background?: string;
    /**
     * Hairline en vez de sombra. El DS pide **una o la otra, nunca las dos**:
     * si esto va en `true`, la sombra se apaga.
     */
    readonly hairline?: boolean;
    readonly style?: CSSProperties;
  }>
> = ({
  elevation = "card",
  background = ds.paper,
  hairline = false,
  style,
  children,
}) => {
  return (
    <Interactive.Div
      name="Tarjeta sólida"
      style={{
        background,
        borderRadius: radii.hero,
        // Hairline **o** sombra, nunca las dos (docs/02-tokens.md).
        border: hairline ? `1px solid ${ds.stroke}` : "none",
        boxShadow: hairline ? "none" : shadows[elevation],
        padding: 32,
        ...style,
      }}
    >
      {children}
    </Interactive.Div>
  );
};

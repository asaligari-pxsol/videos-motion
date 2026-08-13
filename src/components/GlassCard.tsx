import { Interactive } from "remotion";
import type { PropsWithChildren } from "react";

/**
 * Tarjeta de vidrio esmerilado — la primera de las cuatro técnicas firma
 * (CLAUDE.md, docs/03-beats.md). Blanco semitransparente con blur fuerte,
 * bisel claro tipo dispositivo físico, sombra en capas. Es lo que une la UI
 * gris del design system (zinc, sobrio) con el fondo con gradiente saturado.
 *
 * El spec CSS exacto viene de docs/02-tokens.md, sección "Superficie de
 * tarjeta (vidrio esmerilado)". Los valores están hardcodeados e inline a
 * propósito — así el `Interactive.Div` queda completamente editable desde
 * el Studio: seleccioná "Tarjeta de vidrio" y ajustá blur, radio, opacidad
 * o sombra sin tocar código.
 *
 * No define acento por producto ni contenido: eso se resuelve cuando se
 * arme cada escena. Este componente es solo el "vidrio".
 */
export const GlassCard: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <Interactive.Div
      name="Tarjeta de vidrio"
      style={{
        background: "rgba(255, 255, 255, 0.72)",
        backdropFilter: "blur(24px)",
        borderRadius: 28,
        border: "1px solid rgba(255, 255, 255, 0.6)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,.8), 0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.08), 0 32px 64px rgba(0,0,0,.10)",
        padding: 32,
      }}
    >
      {children}
    </Interactive.Div>
  );
};

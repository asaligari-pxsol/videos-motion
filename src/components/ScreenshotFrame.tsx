import type { CSSProperties, PropsWithChildren } from "react";
import { radii, screenshotFrame } from "../tokens";

/**
 * El **único** lugar del video donde se permite `backdrop-filter`
 * (CLAUDE.md §7): el marco que envuelve una captura de pantalla de producto.
 * Es el patrón del design system para el frame de screenshots —
 * `backdrop-filter: blur(10px)` sobre un blanco al 70%.
 *
 * Nunca usar esto como panel de UI, tarjeta de contenido ni fondo. Para
 * cualquier otra superficie va `SolidCard`.
 */
/**
 * Grosor del marco. Exportado porque quien mete una captura adentro necesita
 * descontarlo para calcular su escala — si no, la captura se corta.
 */
export const SCREENSHOT_FRAME_PADDING_PX = 12;

export const ScreenshotFrame: React.FC<
  PropsWithChildren<{ readonly style?: CSSProperties }>
> = ({ style, children }) => {
  return (
    <div
      style={{
        background: screenshotFrame.background,
        backdropFilter: `blur(${screenshotFrame.backdropFilterBlurPx}px)`,
        borderRadius: screenshotFrame.radiusPx,
        boxShadow: screenshotFrame.boxShadow,
        padding: SCREENSHOT_FRAME_PADDING_PX,
        overflow: "hidden",
        ...style,
      }}
    >
      <div style={{ borderRadius: radii.md, overflow: "hidden" }}>{children}</div>
    </div>
  );
};

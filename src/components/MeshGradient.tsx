import { AbsoluteFill, Interactive, useCurrentFrame, useVideoConfig } from "remotion";

// Fondo de marca — Manual de Marca 2026, Pxsol (docs/02-tokens.md,
// CLAUDE.md regla dura #2). El manual prohíbe el rojo como fondo o color
// dominante, y no existen violeta/magenta/naranja en la paleta: los
// fondos son casi negros o casi blancos, con el celeste como único matiz
// auxiliar permitido — y sutilísimo, nunca protagonista. Valores
// duplicados a propósito desde src/tokens.ts: las manchas del mesh no
// pasan por markup interactivo, así que viven acá como literales para que
// quede clarísimo qué pinta el fondo.
const BASE_BLACK = "#1A1A1A"; // Negro Grafito, pilar
const AUXILIARY_LIGHT_BLUE = "#E7F1FA"; // auxiliar — nunca protagonista

// Ciclo de desplazamiento lento — docs/02-tokens.md pide ~20 s.
const CYCLE_SECONDS = 20;

/**
 * Fondo de marca: casi negro (Negro Grafito, uno de los dos pilares del
 * manual), con un único glow celeste — sutilísimo, ~8% de opacidad —
 * desplazándose muy lento. Es el gradiente que pide CLAUDE.md ("Gradiente
 * mesh animado de fondo"), pero dentro de lo que el manual permite.
 *
 * Versión anterior de este componente: pintaba un mesh rojo → violeta →
 * azul a pantalla completa. El manual prohíbe el rojo como fondo/dominante
 * de forma explícita, y violeta/azul no existen en la paleta de Pxsol —
 * se reemplazó por completo, no se ajustó.
 *
 * El desplazamiento del glow usa trigonometría para lograr el loop
 * continuo, por lo que Studio no puede ofrecer edición por arrastre ahí
 * (rule de /remotion-interactivity: "si el markup es muy complejo, los
 * valores quedan grayed out"). La intensidad general sí es editable: el
 * velo oscuro de encima ("Mesh gradient — intensidad") es un
 * `Interactive.Div` con opacidad literal, seleccionable y ajustable desde
 * el Studio.
 *
 * `frame`: override opcional. Cuando este componente se usa dentro de
 * varias `<TransitionSeries.Sequence>` consecutivas (beats 5, 6 y 7 de la
 * intro — docs/03-beats.md), cada Sequence resetea `useCurrentFrame()` a 0
 * y el gradiente "saltaría" en cada corte. Las escenas le pasan en cambio
 * el frame absoluto de la composición para que el ciclo siga fluyendo sin
 * costura. Si no se pasa, usa el frame local (comportamiento de siempre,
 * el que usan las composiciones de la carpeta "Base").
 */
export const MeshGradient: React.FC<{ readonly frame?: number }> = ({
  frame: frameOverride,
}) => {
  const localFrame = useCurrentFrame();
  const frame = frameOverride ?? localFrame;
  const { fps } = useVideoConfig();

  const cycleFrames = CYCLE_SECONDS * fps;
  const progress = (frame % cycleFrames) / cycleFrames;
  const angle = progress * Math.PI * 2;

  const glowX = 55 + 20 * Math.sin(angle);
  const glowY = 45 + 18 * Math.cos(angle * 0.8);

  return (
    <AbsoluteFill style={{ backgroundColor: BASE_BLACK, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: "-20%",
          backgroundImage: `radial-gradient(circle at ${glowX}% ${glowY}%, ${AUXILIARY_LIGHT_BLUE} 0%, transparent 62%)`,
          filter: "blur(140px)",
          opacity: 0.08,
        }}
      />
      <Interactive.Div
        name="Mesh gradient — intensidad"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "black",
          opacity: 0.1,
        }}
      />
    </AbsoluteFill>
  );
};

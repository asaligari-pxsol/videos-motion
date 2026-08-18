import { interpolate, useCurrentFrame } from "remotion";
import type { PropsWithChildren } from "react";
import { TextBlock } from "../text/TextBlock";
import { TITLE_TO_SUBTITLE_HOLD } from "../text/ColorRevealWord";
import { PxsolLogo } from "../../scenes/intro/PxsolLogo";

import { EASE_PXS, colors, safeZone } from "../../tokens";
import { useDetail } from "../detail";

/**
 * **Los 7 nodos de la intro** — el contenido, sin nada de transición.
 *
 * El copy está **APROBADO el 13 ago 2026** (`docs/03-beats.md`
 * §1). No se toca sin volver a consultar: cambiar una frase cambia el largo de
 * las líneas y los saltos en vertical.
 *
 * ## Qué cambió respecto de los beats viejos
 *
 * Lo que sobrevive intacto: **el copy, los tamaños, los cortes de línea y la
 * palabra roja de cada plano**. Eso era el activo real.
 *
 * Lo que se fue, entero: `TransitionSeries`, los tres tipos de corte, el
 * encadenado por anidación (`Beat1` montaba `Beat2`, que montaba `Beat3`…),
 * `wordVariance`, `sceneTransitions` y `StaggeredWord`. Un nodo no sabe que
 * hay un nodo siguiente: la cámara se encarga.
 *
 * ## `startFrame`: cuándo se revela el texto
 *
 * Cada nodo recibe **el frame en que la cámara llega a él**
 * (`firstArrivalFrame` de `cameraPath.ts`). Sin eso, el texto se oscurecería
 * en el frame 0 del video — cuando la cámara todavía está en el plano general
 * y nadie lo está mirando.
 *
 * No se usa `<Sequence>` para lograrlo: una Sequence **desmonta** el contenido
 * fuera de su rango, y estos nodos tienen que estar montados siempre para que
 * se vean en el plano general.
 */

/** Todo nodo de intro recibe cuándo llega la cámara. */
export type IntroNodeProps = { readonly startFrame: number };

/** Cada plano ocupa exactamente un cuadro del video. */
const W = 1080;
const H = 1920;

/** El ancho útil, respetando la zona segura del manual. */
const SAFE_W = W - safeZone.marginHorizontalPx * 2;

/**
 * El lienzo de un plano de intro.
 *
 * A diferencia de los beats viejos, **el fondo lo pinta el nodo**: no hay
 * `MeshGradient` por beat. El fondo del mundo es una capa global, y estos
 * planos son cartas opacas apoyadas encima.
 */
const IntroCard: React.FC<
  PropsWithChildren<{ readonly background: string }>
> = ({ background, children }) => (
  // ⚠️ Un `<div>` con tamaño explícito, **no** `AbsoluteFill`. Un
  // `AbsoluteFill` es `position:absolute; inset:0`, así que no le da tamaño a
  // su padre: el `<Node>` colapsaría a 0×0, su `translate(-50%,-50%)` no
  // desplazaría nada, y la tarjeta quedaría con su esquina —no su centro— en
  // el punto del mundo. Se ve como que la cámara apunta al lugar equivocado.
  <div
    style={{
      width: W,
      height: H,
      background,
      borderRadius: 28,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: `${safeZone.marginVerticalPx}px ${safeZone.marginHorizontalPx}px`,
    }}
  >
    <div style={{ width: SAFE_W, display: "flex", justifyContent: "center" }}>
      {children}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// 1 · Sistemas sueltos.
// ─────────────────────────────────────────────────────────────────────────

export const NodeSistemas: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.white}>
    <TextBlock
      on="light"
      color={colors.black}
      fontSize={128}
      lines={[[{ text: "Sistemas" }], [{ text: "sueltos.", color: colors.red }]]}
      startFrame={startFrame}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 2 · Planillas que no se hablan entre sí.
// ─────────────────────────────────────────────────────────────────────────

/**
 * Antes usaba `Typewriter` (revelado carácter por carácter). Ahora usa la
 * misma revelación por color que el resto: el spec pide **una** mecánica, y
 * un tipeo compite con ella. `Typewriter.tsx` sigue en el repo — lo usa
 * `ProductTypedSearchPreview`, donde tipear **sí** es la operación real.
 */
export const NodePlanillas: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.black}>
    <TextBlock
      on="dark"
      color={colors.white}
      fontSize={92}
      lines={[
        [{ text: "Planillas" }, { text: "que" }],
        [{ text: "no" }, { text: "se" }, { text: "hablan" }],
        [{ text: "entre" }, { text: "sí.", color: colors.red }],
      ]}
      startFrame={startFrame}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 3 · Cada canal, un mundo aparte.
// ─────────────────────────────────────────────────────────────────────────

/**
 * ⚠️ `fontSize: 92` no es un valor cualquiera: es el arreglo del **bug 2** de
 * `docs/09-bugs.md`, donde "un mundo aparte." se salía del cuadro a 120. No
 * subirlo sin volver a medir contra la zona segura de 120 px.
 */
export const NodeCanales: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.white}>
    <TextBlock
      on="light"
      color={colors.black}
      fontSize={92}
      lines={[
        [{ text: "Cada" }, { text: "canal," }],
        [{ text: "un" }, { text: "mundo" }, { text: "aparte.", color: colors.red }],
      ]}
      startFrame={startFrame}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 4 · Contexto perdido.
// ─────────────────────────────────────────────────────────────────────────

/** Negro absoluto, no Negro Grafito. Es el plano más seco de la intro. */
export const NodeContexto: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background="#000000">
    <TextBlock
      on="dark"
      color={colors.white}
      fontSize={128}
      lines={[[{ text: "Contexto" }], [{ text: "perdido.", color: colors.red }]]}
      startFrame={startFrame}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 5 · Es hora de terminar con el caos.
// ─────────────────────────────────────────────────────────────────────────

/**
 * El tachado rojo sobre "caos" es de Edición (commit `2a28bd6`). Se conserva:
 * **es motion deliberado, no una entrada** — un gesto que significa algo, que
 * es justo lo que el spec sí quiere.
 *
 * Arranca cuando la palabra ya terminó de oscurecerse, no antes: si se dibuja
 * mientras la palabra todavía está gris, se leen dos cosas a la vez.
 */
const CAOS_STRIKE_START = 40;
const CAOS_STRIKE_FRAMES = 14;

const Tachado: React.FC<{ readonly word: string; readonly startFrame: number }> = ({
  word,
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const strikeStart = startFrame + CAOS_STRIKE_START;
  const progress = interpolate(
    frame,
    [strikeStart, strikeStart + CAOS_STRIKE_FRAMES],
    [0, 1],
    { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {word}
      <span
        style={{
          position: "absolute",
          left: 0,
          top: "50%",
          width: "100%",
          height: "0.09em",
          backgroundColor: colors.red,
          transform: `translateY(-50%) scaleX(${progress})`,
          transformOrigin: "left center",
        }}
      />
    </span>
  );
};

export const NodePivot: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.black}>
    <TextBlock
      on="dark"
      color={colors.white}
      fontSize={92}
      lines={[
        [{ text: "Es" }, { text: "hora" }, { text: "de" }],
        [{ text: "terminar" }, { text: "con" }],
        [
          { text: "el" },
          {
            text: "caos.",
            color: colors.red,
            render: (w) => <Tachado word={w} startFrame={startFrame} />,
          },
        ],
      ]}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 6 · Conocé
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Plano de una sola palabra** (`docs/11-motion-spec.md`). Es el hold más
 * corto de la intro — 30 frames — y funciona justamente porque una palabra
 * sola se puede poner enorme y se lee de un vistazo.
 */
export const NodePuente: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.black}>
    <TextBlock
      on="dark"
      color={colors.white}
      fontSize={168}
      startFrame={startFrame}
      lines={[[{ text: "Conocé" }]]}
    />
  </IntroCard>
);

// ─────────────────────────────────────────────────────────────────────────
// 7 · Reveal de marca
// ─────────────────────────────────────────────────────────────────────────

/**
 * El logo con el trazo de la X dibujándose, y la tagline oficial debajo.
 *
 * La tagline es **"Software Hotelero all-in-one"** (manual de marca 2026).
 * Reemplaza a "Tu hotel, un solo sistema", eliminada del proyecto el 13 ago
 * 2026 — no figuraba en el manual.
 *
 * El logo aparece **sin fade**: entra dibujándose el trazo de la X, que es lo
 * único que el manual permite animar. Nada de rotación, deformación ni glow.
 */
const LOGO_DRAW_START = 6;
const LOGO_DRAW_FRAMES = 26;

export const NodeReveal: React.FC<IntroNodeProps> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const detail = useDetail();

  const drawStart = startFrame + LOGO_DRAW_START;
  const xRevealProgress = interpolate(
    frame,
    [drawStart, drawStart + LOGO_DRAW_FRAMES],
    [0, 1],
    { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const taglineStart = drawStart + LOGO_DRAW_FRAMES + TITLE_TO_SUBTITLE_HOLD;

  return (
    <IntroCard background={colors.black}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <PxsolLogo variant="blanco" widthPx={640} xRevealProgress={xRevealProgress} />

        {/* A lo lejos la tagline es ilegible: el logo solo alcanza. */}
        {detail === "far" ? null : (
          <div style={{ marginTop: 96 }}>
            <TextBlock
              on="dark"
              color={colors.white}
              fontSize={60}
              startFrame={taglineStart}
              lineHeight={1.2}
              lines={[[{ text: "Software" }, { text: "Hotelero" }], [{ text: "all-in-one" }]]}
            />
          </div>
        )}
      </div>
    </IntroCard>
  );
};

/** El contenido de cada nodo de intro, por id de `coords.ts`. */
export const INTRO_NODE_CONTENT: Record<string, React.FC<IntroNodeProps>> = {
  "b1-sistemas": NodeSistemas,
  "b2-planillas": NodePlanillas,
  "b3-canales": NodeCanales,
  "b4-contexto": NodeContexto,
  "b5-pivot": NodePivot,
  "b6-puente": NodePuente,
  "b7-reveal": NodeReveal,
};


import { interpolate, useCurrentFrame } from "remotion";
import type { PropsWithChildren } from "react";
import { TextBlock } from "../text/TextBlock";
import { Resalte } from "../text/Resalte";
import { TITLE_TO_SUBTITLE_HOLD } from "../text/ColorRevealWord";
import { PxsolLogo } from "../../scenes/intro/PxsolLogo";
import { SistemasField } from "./sistemasField";
import { CaosField } from "./caosField";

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

/**
 * Cada plano ocupa exactamente un cuadro del video.
 *
 * Era 1080×1920 hasta el 16 sep 2026 — el lienzo vertical quedó hardcodeado acá cuando el
 * proyecto pasó a apaisado, y se veía como una banda vertical con el mundo asomando a los
 * costados.
 *
 * ⚠️ **Girar estos dos números no movió ni un corte de línea, y eso es por diseño.**
 * `TextBlock` recibe `lines` —un array de arrays, cada línea con `flexWrap: "nowrap"`—,
 * así que los cortes son **datos** y no una consecuencia del ancho del contenedor.
 * Ensanchar la tarjeta no puede alargar una línea. Medido sobre el render, el bloque del
 * beat 1 mide 532×231 px antes y después. El copy, los tamaños y los cortes aprobados por
 * Diseño el 13 ago 2026 siguen intactos porque no hizo falta tocarlos.
 *
 * Lo que sí hubo que rehacer es el layout de los dos campos gráficos, que razonaban en
 * dos franjas de ancho completo. Ver `sistemasField.tsx` y `caosField.tsx`.
 */
const W = 1920;
const H = 1080;

/** El ancho útil, respetando la zona segura del manual. */
const SAFE_W = W - safeZone.marginHorizontalPx * 2;

/**
 * El lienzo de un plano de intro.
 *
 * A diferencia de los beats viejos, **el fondo lo pinta el nodo**: no hay
 * `MeshGradient` por beat. El fondo del mundo es una capa global, y estos
 * planos son cartas opacas apoyadas encima.
 *
 * `behind` es una capa a cuadro completo **detrás** del contenido, y hermana suya —no
 * ancestro—, así que no puede afectar ni el layout ni el revelado del texto. Hoy la usa
 * un solo plano: la gráfica del beat 1 (`sistemasField.tsx`). Por eso el `div` lleva
 * `position: relative`, que es lo que lo vuelve el bloque contenedor de esa capa.
 *
 * Los otros seis planos no pasan `behind` y renderizan **idéntico**: el único
 * `position: absolute` del contenido de intro es el tachado del beat 5, y su bloque
 * contenedor es el `span` relativo que lo envuelve, no la tarjeta. Verificado además con
 * un diff de píxeles sobre un still del beat 2.
 */
const IntroCard: React.FC<
  PropsWithChildren<{
    readonly background: string;
    readonly behind?: React.ReactNode;
  }>
> = ({ background, behind, children }) => (
  // ⚠️ Un `<div>` con tamaño explícito, **no** `AbsoluteFill`. Un
  // `AbsoluteFill` es `position:absolute; inset:0`, así que no le da tamaño a
  // su padre: el `<Node>` colapsaría a 0×0, su `translate(-50%,-50%)` no
  // desplazaría nada, y la tarjeta quedaría con su esquina —no su centro— en
  // el punto del mundo. Se ve como que la cámara apunta al lugar equivocado.
  <div
    style={{
      position: "relative",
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
    {behind}
    {/*
      ⚠️ `position: relative` + `zIndex: 1` no son decorativos: **son lo que pone el texto
      encima de la capa `behind`.** Sin ellos gana la capa, porque en el orden de pintado
      de CSS un elemento posicionado con `z-index: auto` se dibuja **arriba** del contenido
      en flujo. Mientras las gráficas no se solapaban con el texto no se notaba; desde que
      el caos del beat 5 le pasa por detrás (20 ago 2026), el z-index es la garantía de que
      el titular nunca queda tapado.
    */}
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: SAFE_W,
        display: "flex",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// 1 · Sistemas sueltos.
// ─────────────────────────────────────────────────────────────────────────

/**
 * **1 · "Sistemas sueltos."** — el único plano de intro con gráfica.
 *
 * El campo de circulitos va por `behind`, o sea **detrás y aparte**: el `TextBlock` es
 * exactamente el que era, con el mismo copy, el mismo `fontSize` y el mismo revelado por
 * color. Ver `sistemasField.tsx` para el titileo, la paleta y la garantía de que ningún
 * círculo toca el texto.
 */
export const NodeSistemas: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard background={colors.white} behind={<SistemasField />}>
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
  <IntroCard background={colors.white}>
    <TextBlock
      on="light"
      color={colors.black}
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
      lines={[
        [{ text: "Contexto" }],
        [
          {
            text: "perdido.",
            render: (w) => (
              <Resalte
                word={w}
                startFrame={startFrame + RESALTE_DELAY}
                box={colors.white}
                on={colors.black}
              />
            ),
          },
        ],
      ]}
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
 * ## Por qué arranca en 10 y no en 40 (20 ago 2026)
 *
 * El 40 estaba pensado para que el tachado entrara **después** de que la palabra
 * terminara de oscurecerse. Pero este plano es el único de los siete que **no le pasa
 * `startFrame` a su `TextBlock`** (ver `docs/09-bugs.md` → bug 6), así que su revelado por
 * color corre en el frame 0 del video: cuando la cámara llega, las seis palabras están
 * hace rato en su color final y esos 40 frames son **tiempo muerto**, sin nada moviéndose.
 *
 * Con 10, el trazo completa en el frame 415 y quedan 66 de los 90 del beat para la caída
 * del caos (`nodes/caosField.tsx`) más 30 de cuadro limpio. El beat no cambia de duración
 * y ningún otro plano paga frames.
 *
 * ⚠️ Cuando se arregle el bug 6, el revelado va a tardar 26 frames en asentarse
 * (`blockSettled` con 6 palabras) y **este número hay que volver a subirlo** — a 30 como
 * mínimo— o el tachado va a dibujarse sobre palabras todavía grises.
 */
/**
 * Cuánto espera el resalte desde que arranca el bloque. La caja no puede
 * dibujarse antes de que la palabra haya terminado de revelarse por color.
 */
const RESALTE_DELAY = 12;

const CAOS_STRIKE_START = 10;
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

/**
 * **5 · "Es hora de terminar con el caos."** — el plano de ÉNFASIS de la intro.
 *
 * El campo de caos va por `behind`, o sea detrás y aparte, y recibe **el frame exacto en
 * que la tachadura completa su trazo**. No lo declara: se lo deriva de las mismas dos
 * constantes que usa `Tachado`, así que si alguien mueve el tachado la caída lo sigue y no
 * hay forma de que se desincronicen. Eso es lo que hace que se lea como que el tachado
 * **causó** la caída y no como dos animaciones que coinciden.
 */
export const NodePivot: React.FC<IntroNodeProps> = ({ startFrame }) => (
  <IntroCard
    background={colors.white}
    behind={<CaosField strikeDone={startFrame + CAOS_STRIKE_START + CAOS_STRIKE_FRAMES} />}
  >
    <TextBlock
      on="light"
      color={colors.black}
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
  <IntroCard background={colors.white}>
    <TextBlock
      on="light"
      color={colors.black}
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
    <IntroCard background={colors.white}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/*
          ⚠️ La variante del logo **va atada al fondo de la tarjeta.** Con la
          tarjeta en `colors.white`, `variant="blanco"` pinta las letras en
          #F9F9F9 sobre #F9F9F9 y el reveal de marca desaparece entero.
        */}
        <PxsolLogo variant="color" widthPx={640} xRevealProgress={xRevealProgress} />

        {/* A lo lejos la tagline es ilegible: el logo solo alcanza. */}
        {detail === "far" ? null : (
          <div style={{ marginTop: 96 }}>
            <TextBlock
              on="light"
              color={colors.black}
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


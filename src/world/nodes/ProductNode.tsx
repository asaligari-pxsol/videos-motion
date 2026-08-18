import { TextBlock } from "../text/TextBlock";
import { PmsModuleCard } from "../../screens/pms";
import { ChannelBulkSync, ChannelModuleCard } from "../../screens/channel";
import { RANGE_MONTHS } from "../../screens/channel/ChannelBulkSync";
import { syncLog } from "../../screens/channel/data";
import { MotorAgentChat, MotorModuleCard, MotorScenarios } from "../../screens/motor";
import { cardDays, cardRates, chat } from "../../screens/motor/data";
import { cardChannels } from "../../screens/channel/data";
import { interpolate, useCurrentFrame } from "remotion";
import { EASE_PXS } from "../../tokens";
import { productRamps, colors } from "../../tokens";
import { useDetail } from "../detail";
import { productById } from "./products";

/**
 * **Un nodo de producto.** Uno solo, parametrizado por `products.ts`.
 *
 * ## El apilado vertical, y por qué
 *
 * El nodo apila dos cosas en el espacio del mundo, y **cada zoom mira una**:
 *
 * ```
 *   dy -1300   NOMBRE     enorme · se lee a zoom 0,35
 *   dy  +700   TARJETA    720 px  · se lee a zoom 1,1
 * ```
 *
 * La cámara apunta a cada una con un offset (`{ node, dy }` en
 * `cameraPath.ts`). Apuntando siempre al centro del nodo, el plano encuadraba
 * el hueco entre las dos.
 *
 * Eso resuelve la tensión de legibilidad en vertical que plantea
 * `docs/03-beats.md`: **no hay que elegir entre el nombre y el widget.** La
 * cámara muestra los dos, acercándose.
 *
 * ## El nombre es un plano de una sola palabra
 *
 * `docs/11-motion-spec.md`: *"a 3-4 metros, caminando, una palabra grande se
 * lee y una frase de tres líneas no"*. Y `docs/03-beats.md` lo pide como
 * requisito de stand: quien pase y vea 5 segundos sueltos tiene que saber qué
 * está mirando.
 */

/**
 * Tamaño del nombre, en unidades de mundo.
 *
 * A zoom 0,35 son 140 px en pantalla. El ancho útil a ese zoom es
 * 840/0,35 = 2400 px de mundo, y una línea de 7 caracteres a 400 mide ~1540 —
 * entra con margen. Los nombres largos van partidos en dos líneas
 * (`nameLines` en `products.ts`); si alguien los junta en una, se salen del
 * cuadro.
 */
const NAME_FONT_SIZE = 400;

/** Dónde se apila cada parte, respecto del centro del nodo. */
export const PRODUCT_LAYOUT = {
  nameDy: -1300,
  cardDy: 700,
  /** El header de la tarjeta — a dónde apunta el plano de detalle. */
  detailDy: 430,
  /**
   * **La escena del producto** — las regiones intermedias del `.dc`, que son
   * las que mejor lo cuentan: calendarios, modales, gráficos, flujos.
   *
   * Va debajo de la tarjeta y con su propia parada de cámara. Sin esto el beat
   * se quedaba en "nombre + tarjeta", que es justo lo que se lee como
   * plantilla.
   */
  sceneDy: 2500,
} as const;

/**
 * Ancla una parte del nodo **por su centro** en el punto local `(mitad, dy)`.
 *
 * Es la misma convención que usa `<Node>` con el mundo, y a propósito: la
 * cámara apunta a `node.y + dy`, así que la parte tiene que estar *centrada*
 * ahí. La primera versión posicionaba por el borde superior y restaba una
 * altura estimada — como la altura real depende de cuántas líneas tenga el
 * nombre, el encuadre caía distinto en cada producto.
 */
const Part: React.FC<{ readonly dy: number; readonly children: React.ReactNode }> = ({
  dy,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top: NODE_H / 2 + dy,
      transform: "translate(-50%, -50%)",
    }}
  >
    {children}
  </div>
);

/** Tamaño del nodo en el mundo. Tiene que contener el nombre y la tarjeta. */
const NODE_W = 2400;
const NODE_H = 5200;

/**
 * **La escena de cada producto** — las regiones intermedias del `.dc`.
 *
 * Channel: `03.C Sincronizar masivamente`, los dos calendarios pintando los 7
 * meses de AGO 2026 a FEB 2027 mientras el contador sube, el botón APLICAR, y
 * el panel de propagación con sus tres estados.
 *
 * Es **el momento del producto** y la contraprueba directa del beat 3 de la
 * intro: un cambio de tarifa se carga una vez y sale a todos lados.
 */
const ProductScene: React.FC<{
  readonly id: string;
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  const frame = useCurrentFrame();
  const t = frame - startFrame;

  if (id === "p4-channel") {
    const months = Math.round(
      interpolate(t, [10, 10 + RANGE_MONTHS * 7], [0, RANGE_MONTHS], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    const applied = t > 10 + RANGE_MONTHS * 7 + 6;
    const rows = applied
      ? Math.round(
          interpolate(
            t,
            [10 + RANGE_MONTHS * 7 + 10, 10 + RANGE_MONTHS * 7 + 10 + syncLog.length * 8],
            [0, syncLog.length],
            { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        )
      : 0;
    return <ChannelBulkSync monthsPainted={months} logRows={rows} applied={applied} />;
  }

  // ── Motor de Reservas · escenarios y el agente cotizando ────────────
  //
  // Los escenarios van primero a propósito: cuando el agente cotiza, ya se
  // vio de dónde sale el número. La regla del intervalo se aplica sola.
  if (id === "p2-motor") {
    const chatStart = 46;
    if (t < chatStart) {
      const rows = Math.round(
        interpolate(t, [8, 8 + 4 * 8], [0, 4], {
          easing: EASE_PXS,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      );
      return <MotorScenarios rowsIn={rows} />;
    }
    const ct = t - chatStart;
    const bubbles = Math.round(
      interpolate(ct, [0, chat.length * 14], [0, chat.length], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    return (
      <MotorAgentChat
        bubblesIn={bubbles}
        typing={bubbles > 0 && bubbles < chat.length}
        showOutcome={bubbles >= chat.length}
      />
    );
  }

  return null;
};

/**
 * **La tarjeta propia de cada producto.**
 *
 * Decisión (18 ago 2026): se canceló el reuso de una tarjeta
 * genérica parametrizada. El brief original pide *"mostrar NUESTRA plataforma,
 * utilizando capturas reales de nuestros productos"*, y ocho tarjetas
 * idénticas con distinto color se leen como plantilla — sobre todo frente a
 * hoteleros que conocen estas pantallas.
 *
 * Cada `.dc` tiene su propia región de tarjeta módulo. Las que todavía no se
 * transpilaron caen en `PmsModuleCard` parametrizada como puente, y eso es
 * temporal: **no es el estado final**.
 */
const ProductCard: React.FC<{
  readonly id: string;
  /** Frame en que la cámara llega, para las interacciones. */
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  const frame = useCurrentFrame();
  const p = productById(id);
  const ramp = productRamps[p.product];

  // ── Channel Manager · la cascada de sincronización ──────────────────
  //
  // La nota de la 03.D lo pide textual: las filas pasan a "Sincronizado" una
  // tras otra, de arriba hacia abajo, y el contador corre en paralelo.
  if (id === "p4-channel") {
    const t = frame - startFrame;
    const synced = Math.round(
      interpolate(t, [14, 14 + cardChannels.length * 9], [0, cardChannels.length], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    const count = Math.round(
      interpolate(t, [14, 14 + cardChannels.length * 9], [0, p.count], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    return <ChannelModuleCard syncedRows={synced} count={count} chips={p.chips} />;
  }

  // ── Motor de Reservas ────────────────────────────────────────────────
  //
  // La nota del `.dc`: "Entra el header, después la tira de fechas de
  // izquierda a derecha, y las tarifas caen escalonadas. El '+20 %' es lo
  // último que aparece: es el dato que justifica el producto."
  if (id === "p2-motor") {
    const t = frame - startFrame;
    const days = Math.round(
      interpolate(t, [10, 10 + cardDays.length * 5], [0, cardDays.length], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    const ratesStart = 10 + cardDays.length * 5 + 6;
    const rates = Math.round(
      interpolate(t, [ratesStart, ratesStart + cardRates.length * 7], [0, cardRates.length], {
        easing: EASE_PXS,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    return (
      <MotorModuleCard
        daysIn={days}
        ratesIn={rates}
        showDelta={t > ratesStart + cardRates.length * 7 + 10}
        chips={p.chips}
      />
    );
  }

  // ── Puente: los productos que todavía no tienen su tarjeta propia ────
  return (
    <PmsModuleCard
      name={p.name}
      subtitle={p.subtitle}
      ramp={ramp}
      icon={p.icon}
      count={p.count}
      meterLabel={p.meterLabel}
      meterPercent={p.meterPercent}
      chips={p.chips}
    />
  );
};

export const ProductNode: React.FC<{
  readonly id: string;
  /** Frame en que la cámara llega al nodo. */
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  const p = productById(id);
  const detail = useDetail();

  return (
    <div style={{ position: "relative", width: NODE_W, height: NODE_H }}>
      {/* ── Nombre — plano de una sola palabra ────────────────────────── */}
      <Part dy={PRODUCT_LAYOUT.nameDy}>
        <TextBlock
          on="dark"
          color={colors.white}
          fontSize={NAME_FONT_SIZE}
          startFrame={startFrame}
          lineHeight={1.02}
          // Cada línea se parte en **palabras**, no se manda como un solo
          // span: un `inline-block` con espacios adentro rompe línea por su
          // cuenta cuando el contenedor lo aprieta, y "Motor de" terminaba en
          // dos renglones. Además, palabra por palabra es la mecánica del
          // spec — cada una entra con su desfase de 4 frames.
          lines={p.nameLines.map((l) => l.split(" ").map((w) => ({ text: w })))}
        />
      </Part>

      {/* ── Tarjeta ───────────────────────────────────────────────────── */}
      {/*
        A lo lejos la tarjeta no se dibuja: a esa escala son ~80 px de puré
        antialiaseado que además hierven con el idle. Ver `detail.ts`.
      */}
      {detail === "far" ? null : (
        <Part dy={PRODUCT_LAYOUT.cardDy}>
          <ProductCard id={id} startFrame={startFrame} />
        </Part>
      )}

      {/* Las regiones intermedias del `.dc` — solo cuando se pueden leer. */}
      {detail === "near" ? (
        <Part dy={PRODUCT_LAYOUT.sceneDy}>
          <ProductScene id={id} startFrame={startFrame} />
        </Part>
      ) : null}
    </div>
  );
};

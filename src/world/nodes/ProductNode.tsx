import { TextBlock } from "../text/TextBlock";
import { PmsModuleCard } from "../../screens/pms";
import { ChannelBulkSync, ChannelFlow, ChannelModuleCard } from "../../screens/channel";
import { RANGE_MONTHS } from "../../screens/channel/ChannelBulkSync";
import { syncLog } from "../../screens/channel/data";
import { MotorAgentChat, MotorFlow, MotorModuleCard, MotorScenarios } from "../../screens/motor";
import { cardDays, cardRates, chat } from "../../screens/motor/data";
import { cardChannels } from "../../screens/channel/data";
import { RmsDecisionGrid, RmsFlow, RmsModuleCard, decisionRows } from "../../screens/rms";
import { RmsDecisionTile, RmsKpis, RmsPace, RmsRateChart } from "../../screens/rms/tiles";
import {
  AgenteConversation,
  AgenteRoutine,
  AgenteSystemLog,
  AgentesTeam,
  chat as chatMsgs,
} from "../../screens/agentes/tiles";
import { NAME_DY, NAME_FONT_SIZE, NODE_REGIONS } from "./regions";
import { RAIL_TARGET, RailPlane } from "../../screens/shared/RailPlane";
import { regionArrivalFrame } from "../cameraPath";
import { CrmFlow, CrmInbox, CrmModuleCard } from "../../screens/crm";
import { WebFlow, WebFunnel, WebModuleCard, WebPages, funnel, pages } from "../../screens/web";
import {
  ErpCash,
  ErpFlow,
  ErpModuleCard,
  ErpPosCard,
  ErpPosSale,
  accounts,
  recipe,
} from "../../screens/erp";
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
/**
 * Cuántos frames antes y después de su ventana sigue montada una región.
 *
 * Cubre el redondeo del empalme entre el vuelo y el hold: sin este colchón,
 * el frame exacto de llegada podía caer fuera de la ventana y la región
 * parpadeaba.
 */
const REGION_FADE_FRAMES = 3;

const NODE_W = 2400;
const NODE_H = 5200;

/**
 * Cuenta de 0 a `n` entre `from` y `from + n * step`, con el easing del video.
 *
 * Es el gesto que más se repite en las ocho escenas — filas entrando, meses
 * pintándose, stock bajando — y estaba copiado en cada una con los mismos seis
 * argumentos. Una sola vez, con el `EASE_PXS` de §8 adentro.
 */
const rampCount = (t: number, from: number, n: number, step: number) =>
  Math.round(
    interpolate(t, [from, from + n * step], [0, n], {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

/**
 * **La escena de cada producto** — las regiones intermedias del `.dc`.
 *
 * Cada producto encadena sus regiones en el orden en que cuentan el argumento,
 * y **todas terminan en su flujo de cinco pasos** (`02.H`, `03.G`, `05.F`,
 * `06.D`, `08.E`, `09.G`). El flujo va último a propósito: primero se ve la
 * operación, después se lee el resumen. Al revés es un folleto.
 *
 * Los tramos se miden en frames desde la llegada de la cámara, y el hold de la
 * parada de escena en `cameraPath.ts` tiene que cubrirlos — si el hold es más
 * corto, el último tramo no llega a verse.
 */
const ProductScene: React.FC<{
  readonly id: string;
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  const frame = useCurrentFrame();
  const t = frame - startFrame;

  // ── RMS · la grilla de decisión, y después el argumento ──────────────
  //
  // El gesto es `decision-accept`: las tarifas sugeridas se **aceptan** una
  // por una. El paso 04 del flujo lo dice — "el modelo no publica solo" — y
  // es la diferencia entre IA que ayuda e IA que decide por vos.
  if (id === "p5-rms") {
    const FLOW_AT = 96;
    if (t < FLOW_AT) {
      const rows = rampCount(t, 8, decisionRows.length, 6);
      const accepted = rampCount(t, 52, decisionRows.length, 7);
      return <RmsDecisionGrid rowsIn={rows} accepted={accepted} />;
    }
    return <RmsFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
  }

  // ── CRM · la bandeja: se abre el hilo, se asigna, se elige plantilla ─
  if (id === "p6-crm") {
    const FLOW_AT = 92;
    if (t < FLOW_AT) {
      return (
        <CrmInbox
          opened={t > 14 ? 0 : -1}
          assigned={t > 40}
          template={t > 62 ? 0 : -1}
        />
      );
    }
    return <CrmFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
  }

  // ── Web · primero se arma el sitio, después se mide ──────────────────
  if (id === "p3-web") {
    const FUNNEL_AT = 60;
    const FLOW_AT = 130;
    if (t < FUNNEL_AT) {
      return <WebPages built={rampCount(t, 8, pages.length, 8)} />;
    }
    if (t < FLOW_AT) {
      const ft = t - FUNNEL_AT;
      return (
        <WebFunnel
          stepsIn={rampCount(ft, 6, funnel.length, 8)}
          barGrow={interpolate(ft, [6, 34], [0, 1], {
            easing: EASE_PXS,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      );
    }
    return <WebFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
  }

  // ── ERP y POS · la venta baja el stock, y cae en la caja ─────────────
  //
  // El orden es la causa: ticket → depósito → caja. Mostrar la caja primero
  // deja el paso 02 sin explicación.
  if (id === "p7-erp") {
    const CASH_AT = 66;
    const FLOW_AT = 122;
    if (t < CASH_AT) {
      return <ErpPosSale sold={t > 12} dropped={rampCount(t, 26, recipe.length, 9)} />;
    }
    if (t < FLOW_AT) {
      return <ErpCash rowsIn={rampCount(t - CASH_AT, 6, accounts.length, 9)} />;
    }
    return <ErpFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
  }

  if (id === "p4-channel") {
    const FLOW_AT = 150;
    if (t >= FLOW_AT) {
      return <ChannelFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
    }
    const months = rampCount(t, 10, RANGE_MONTHS, 7);
    const applied = t > 10 + RANGE_MONTHS * 7 + 6;
    const rows = applied
      ? rampCount(t - (10 + RANGE_MONTHS * 7 + 10), 0, syncLog.length, 8)
      : 0;
    return <ChannelBulkSync monthsPainted={months} logRows={rows} applied={applied} />;
  }

  // ── Motor de Reservas · escenarios y el agente cotizando ────────────
  //
  // Los escenarios van primero a propósito: cuando el agente cotiza, ya se
  // vio de dónde sale el número. La regla del intervalo se aplica sola.
  if (id === "p2-motor") {
    const chatStart = 46;
    const FLOW_AT = 122;
    if (t >= FLOW_AT) {
      return <MotorFlow revealed={rampCount(t - FLOW_AT, 6, 5, 9)} />;
    }
    if (t < chatStart) {
      return <MotorScenarios rowsIn={rampCount(t, 8, 4, 8)} />;
    }
    const ct = t - chatStart;
    const bubbles = rampCount(ct, 0, chat.length, 14);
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

  // ── RMS · las fechas entran y aparece la tarifa sugerida ─────────────
  if (id === "p5-rms") {
    return <RmsModuleCard rowsIn={rampCount(frame - startFrame, 12, 6, 7)} chips={p.chips} />;
  }

  // ── CRM · las consultas cayendo en la misma bandeja ──────────────────
  if (id === "p6-crm") {
    return <CrmModuleCard rowsIn={rampCount(frame - startFrame, 12, 5, 8)} chips={p.chips} />;
  }

  // ── Página Web · las páginas publicándose ────────────────────────────
  if (id === "p3-web") {
    return <WebModuleCard rowsIn={rampCount(frame - startFrame, 12, 5, 8)} chips={p.chips} />;
  }

  // ── ERP y POS · saldos primero, inventario del bar después ───────────
  //
  // Es el único nodo con dos tarjetas: ERP y POS son dos rampas del `.fig`
  // y dos regiones del `.dc` (09.C y 09.D). Contarlo con una sola deja
  // afuera la mitad del módulo.
  if (id === "p7-erp") {
    const t = frame - startFrame;
    return t < 74 ? (
      <ErpModuleCard rowsIn={rampCount(t, 12, 5, 8)} chips={p.chips} />
    ) : (
      <ErpPosCard rowsIn={rampCount(t - 74, 6, 5, 8)} />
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

/**
 * **Una región del `.dc`, encuadrada sola.**
 *
 * Cada pieza mide `TILE_W` de ancho y se mira con el zoom que calcula
 * `framing.ts` — no con un zoom elegido a mano. Eso es lo que arregla los dos
 * problemas que se vieron en el primer render: el texto ilegible (cuerpo a
 * 10,6px en cuadro) y los planos que encuadraban fragmentos ("de IA",
 * "atbot", dos letras de "Reservas").
 *
 * `t` son los frames desde que la cámara **llegó a esta región**, no desde que
 * llegó al nodo: cada plano arranca su animación cuando se lo está mirando.
 */
const ProductRegion: React.FC<{
  readonly node: string;
  readonly region: string;
  readonly t: number;
}> = ({ node, region, t }) => {
  // ── El rail, transversal a los ocho ─────────────────────────────────
  //
  // El cursor entra, hace clic, el ítem se enciende y el submenú baja de a un
  // renglón. Los tiempos son los del design system (§8): 6 frames el clic,
  // 15 el despliegue.
  if (region === "rail") {
    return (
      <RailPlane
        node={node}
        showCursor={t > 6}
        clicked={t > 20}
        submenuIn={rampCount(t, 26, RAIL_TARGET[node].submenu.length, 7)}
      />
    );
  }

  if (node === "p5-rms") {
    if (region === "kpis")
      return (
        <RmsKpis
          progress={interpolate(t, [6, 46], [0, 1], {
            easing: EASE_PXS,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      );
    if (region === "pace") return <RmsPace rowsIn={rampCount(t, 6, 4, 9)} />;
    if (region === "chart")
      return (
        <RmsRateChart
          drawn={interpolate(t, [8, 52], [0, 1], {
            easing: EASE_PXS,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          showGap={t > 56}
        />
      );
    if (region === "decision")
      return <RmsDecisionTile rowsIn={rampCount(t, 6, 4, 7)} accepted={rampCount(t, 56, 4, 14)} />;
  }

  if (node === "p8-agentes") {
    if (region === "team") return <AgentesTeam rowsIn={rampCount(t, 6, 7, 8)} />;
    if (region === "chat") {
      const bubbles = rampCount(t, 8, chatMsgs.length, 16);
      return <AgenteConversation bubblesIn={bubbles} typing={bubbles > 0 && bubbles < chatMsgs.length} />;
    }
    if (region === "log")
      return <AgenteSystemLog rowsIn={rampCount(t, 24, 5, 16)} showBadge={t > 12} />;
    if (region === "routine-a") return <AgenteRoutine from={0} to={2} stepsIn={rampCount(t, 6, 2, 14)} />;
    if (region === "routine-b") return <AgenteRoutine from={2} to={5} stepsIn={rampCount(t, 6, 3, 13)} />;
  }

  return null;
};

export const ProductNode: React.FC<{
  readonly id: string;
  /** Frame en que la cámara llega al nodo. */
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  const p = productById(id);
  const detail = useDetail();
  const frame = useCurrentFrame();
  const regions = NODE_REGIONS[id];

  // ── Los productos con regiones propias ──────────────────────────────
  //
  // RMS y Agentes de IA ya no muestran "nombre + tarjeta + una escena
  // apaisada": muestran el nombre y después 4 planos, uno por región del
  // `.dc`, cada uno a escala legible. El resto sigue con el layout viejo
  // hasta que se les haga lo mismo.
  if (regions) {
    return (
      <div style={{ position: "relative", width: NODE_W, height: NODE_H }}>
        <Part dy={NAME_DY}>
          <TextBlock
            on="dark"
            color={colors.white}
            fontSize={NAME_FONT_SIZE}
            startFrame={startFrame}
            lineHeight={1.02}
            lines={p.nameLines.map((l) => l.split(" ").map((w) => ({ text: w })))}
          />
        </Part>

        {detail === "far"
          ? null
          : regions.map((r) => {
              // ── Una región se dibuja SOLO mientras es el sujeto ────────
              //
              // No es una optimización: es la regla de cobertura. Con las
              // regiones a 1150 px una de otra, en el plano del nombre —que es
              // el más abierto del beat— la primera tarjeta asomaba por el
              // borde de abajo. Un plano de marca con media tarjeta entrando
              // en cuadro es exactamente "encuadrar la nada".
              //
              // Se podría haber separado más las regiones, pero eso empuja el
              // nodo hasta chocar con la fila de al lado. Recortar por ventana
              // de tiempo lo resuelve sin tocar la geometría, y de paso baja
              // el costo de render: en cualquier frame hay una sola región
              // montada por nodo en vez de cinco.
              const arrival = regionArrivalFrame[`${id}.${r.id}`];
              if (arrival == null) return null;
              const from = arrival - r.travelFrames - REGION_FADE_FRAMES;
              const to = arrival + r.holdFrames + REGION_FADE_FRAMES;
              if (frame < from || frame > to) return null;

              return (
                <Part key={r.id} dy={r.dy}>
                  <ProductRegion node={id} region={r.id} t={frame - arrival} />
                </Part>
              );
            })}
      </div>
    );
  }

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

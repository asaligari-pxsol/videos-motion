import { interpolate, useCurrentFrame } from "remotion";
import { EASE_PXS } from "../../tokens";
import { useDetail } from "../detail";
import { productById } from "./products";
import { colors, productRamps } from "../../tokens";
import { displayFontFamily } from "../../screens/fonts";
import { NODE_REGIONS } from "./regions";
import { REGION_WINDOWS, regionArrivalFrame } from "../cameraPath";
import { RailPlane, panelItemCount } from "../../screens/shared/RailPlane";
import { AdsBoardPlane, ChannelOtaGridPlane, InvoicingBoardPlane, PaymentsBoardPlane } from "./logoBoards";
import { ErpAccountsPlane, ErpRowsPlane, ErpSalePlane } from "./erpPlanes";
import { WebMosaicPlane } from "./webPlanes";
import { KPIS_W, PACE_W, RmsDecisionPlane } from "./rmsPlanes";
import { CrmInboxPlane } from "./crmPlanes";
import { PmsPlanPlane, PmsTodayPlane } from "./pmsPlanes";
import { CHAT_W, LOG_W, RoutineAPlane, RoutineBPlane, TEAM_W } from "./agentesPlanes";
import { RmsKpis, RmsPace, RmsRateChart } from "../../screens/rms/tiles";
import {
  AgenteConversation,
  AgenteSystemLog,
  AgentesTeam,
  chat as chatMsgs,
} from "../../screens/agentes/tiles";
import {
  ChannelBulkSyncTile,
  CrmTemplatesTile,
  MotorChatTile,
  MotorRatesTile,
  MotorScenariosTile,
  RANGE_MONTHS_TILE,
  WebFunnelTile,
} from "../../screens/shared/productTiles";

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

/**
 * Tamaño del afiche que representa al producto en el plano general.
 *
 * Del orden de un nodo de intro (1920×1080) para que el mapa se lea parejo: si
 * los productos fueran más chicos, el ojo leería la intro como lo importante y
 * los ocho módulos como notas al pie.
 *
 * La relación con el nodo de intro es la de siempre, transpuesta: el afiche
 * comparte el lado largo del nodo —antes el ancho, ahora el alto— y mide el
 * 81 % en el otro eje. Era 1080×1560 contra un nodo de 1080×1920; es 1560×1080
 * contra uno de 1920×1080.
 *
 * ⚠️ **No alimenta el bounding box del mundo.** Ese sale de `PRODUCT_HALF` en
 * `coords.ts` (`{ w: 1200, h: 2600 }`, o sea la caja de 2400×5200 del nodo), y
 * el afiche entra holgado adentro en las dos versiones. Por eso este cambio
 * **no mueve `WIDE_SHOT_ZOOM`** ni el plano general de los frames 0 y 4500.
 */
const POSTER_W = 1560;
const POSTER_H = 1080;

const NODE_W = 2400;
// ⚠️ Subió de 5200 el 19 ago 2026: ERP pasó a tener 6 regiones y `stack()` las apila
// cada `REGION_STEP_Y`, así que la última cae a 3700 del centro. El valor no afecta la
// posición de nada —`Part` usa `NODE_H / 2` y el `translate(-50%, -50%)` lo cancela— pero
// una caja que miente sobre su contenido es una trampa para el que venga después.
const NODE_H = 7400;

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
 * **Una región del `.dc`, encuadrada sola.**
 *
 * Cada pieza mide `TILE_W` y se mira con el zoom que calcula `framing.ts`. Y
 * —lo que arregla el bug de fondo— recibe `t` **desde su propia parada**, no
 * desde la llegada al nodo.
 *
 * Ese detalle era el problema entero. Antes `ProductScene` elegía qué montar
 * con `t = frame - startFrame` y `startFrame` era la llegada al nodo, así que
 * al llegar a la escena ya habían pasado ~150 frames y la cadena de `if`
 * estaba siempre en su última rama. Medido: 4 de 5 paradas de escena mostraban
 * solo la tarjeta de flujo, y la quinta su pantalla 22 frames de 201.
 */
export const ProductRegion: React.FC<{
  readonly node: string;
  readonly region: string;
  readonly t: number;
}> = ({ node, region, t }) => {
  // ── El rail, transversal a los ocho ─────────────────────────────────
  //
  // El cursor entra, hace clic, el ítem se enciende y el panel baja de a un
  // renglón. Tiempos del design system (§8): 6 frames el clic, 15 el
  // despliegue.
  if (region === "rail" || region === "rail-2") {
    // El gesto completo: el tooltip aparece, el cursor llega, hace clic, y el
    // panel baja de a un renglón. Tiempos del design system (§8).
    return (
      <RailPlane
        node={node}
        region={region}
        hovered={t > 4 && t < 22}
        showCursor={t > 6}
        clicked={t > 18}
        submenuIn={rampCount(t, 14, panelItemCount(node, region), 2)}
      />
    );
  }

  const ease = (from: number, to: number) =>
    interpolate(t, [from, to], [0, 1], {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  switch (`${node}.${region}`) {
    // ── PMS ───────────────────────────────────────────────────────────
    // Las dos paradas del PMS con la pantalla real, recortada por ventana. El gesto pasa a
    // ser el mismo en las dos —las filas entran en cascada—: los cuatro KPI que contaban
    // hacia arriba no existen en la 01.A. Ver `pmsPlanes.tsx`.
    case "p1-pms.today":
      return <PmsTodayPlane rowsIn={rampCount(t, 8, 4, 10)} />;
    case "p1-pms.plan":
      return <PmsPlanPlane rowsIn={rampCount(t, 8, 6, 9)} />;

    // ── Motor de Reservas ─────────────────────────────────────────────
    case "p2-motor.rates":
      return <MotorRatesTile daysIn={rampCount(t, 8, 6, 5)} ratesIn={rampCount(t, 42, 4, 9)} />;
    case "p2-motor.scenarios":
      return <MotorScenariosTile rowsIn={rampCount(t, 8, 4, 10)} />;
    case "p2-motor.chat":
      return (
        <MotorChatTile bubblesIn={rampCount(t, 8, 4, 18)} showOutcome={t > 86} />
      );
    // Los tres tableros de logos (28 sep 2026). Estáticos, como la grilla de OTAs.
    case "p2-motor.pagos":
      return <PaymentsBoardPlane />;

    // ── Página Web ────────────────────────────────────────────────────
    case "p3-web.mosaico":
      // Estático: es un plano contenedor y el hold aterriza en 0°.
      return <WebMosaicPlane />;
    case "p3-web.funnel":
      return <WebFunnelTile stepsIn={rampCount(t, 8, 4, 12)} grow={ease(8, 56)} />;
    case "p3-web.ads":
      return <AdsBoardPlane />;

    // ── Channel Manager ───────────────────────────────────────────────
    //
    // El push-in de los logos reales de las OTAs. `ChannelListTile` —el que dibujaba
    // un globo genérico— ya no se usa en ningún plano, y el plano contenedor de la 03.A
    // se sacó el 20 ago 2026 (ver `regions.ts`).
    case "p4-channel.logos":
      // Push-in. Sin props de animación a propósito: el hold es estático (PASO 5).
      return <ChannelOtaGridPlane />;
    case "p4-channel.bulk":
      return (
        <ChannelBulkSyncTile
          monthsPainted={rampCount(t, 10, RANGE_MONTHS_TILE, 9)}
          applied={t > 10 + RANGE_MONTHS_TILE * 9 + 8}
        />
      );

    // ── RMS ───────────────────────────────────────────────────────────
    case "p5-rms.kpis":
      return <RmsKpis width={KPIS_W} progress={ease(6, 46)} />;
    case "p5-rms.pace":
      return <RmsPace width={PACE_W} rowsIn={rampCount(t, 6, 4, 9)} />;
    case "p5-rms.chart":
      return <RmsRateChart drawn={ease(8, 52)} showGap={t > 56} />;
    // La 05.D entera, con la pantalla real en vez del tile retrato. Los props de
    // animación son los mismos; lo único que cambia es que ahora entran CINCO filas, y
    // se aceptan cuatro de esas cinco. Ver `RmsDecisionPlane`.
    case "p5-rms.decision":
      return <RmsDecisionPlane rowsIn={rampCount(t, 6, 5, 7)} accepted={rampCount(t, 56, 4, 14)} />;

    // ── CRM ───────────────────────────────────────────────────────────
    // La 06.A con la pantalla real, recortada a sus cinco filas. Los props de animación
    // son los mismos que tenía el tile. Ver `CrmInboxPlane`.
    case "p6-crm.inbox":
      return <CrmInboxPlane rowsIn={rampCount(t, 8, 5, 10)} opened={t > 74 ? 0 : -1} />;
    case "p6-crm.templates":
      return (
        <CrmTemplatesTile
          rowsIn={rampCount(t, 8, 4, 10)}
          assigned={t > 30}
          picked={t > 66 ? 0 : -1}
        />
      );

    // ── ERP y POS ─────────────────────────────────────────────────────
    // La 09.E entera, con la pantalla real en vez del tile retrato. Los props son los
    // mismos que tenía el tile: el gesto del `.dc` no cambia. Ver `ErpSalePlane`.
    case "p7-erp.sale":
      return <ErpSalePlane sold={t > 14} dropped={rampCount(t, 30, 3, 12)} />;
    // Las dos paradas de la 09.B. El contenedor va estático: a 13,4 px de cuerpo una
    // cascada de filas no se ve, y el hold dura 1 s.
    case "p7-erp.suppliers-rows":
      return <ErpRowsPlane />;
    case "p7-erp.cash":
      // La 09.D con los logos de medios de pago. Estático: ver `ErpAccountsPlane`.
      return <ErpAccountsPlane />;
    case "p7-erp.fiscal":
      return <InvoicingBoardPlane />;

    // ── Agentes de IA ─────────────────────────────────────────────────
    case "p8-agentes.team":
      return <AgentesTeam width={TEAM_W} rowsIn={rampCount(t, 6, 7, 8)} />;
    case "p8-agentes.chat": {
      const bubbles = rampCount(t, 8, chatMsgs.length, 16);
      return (
        <AgenteConversation
          width={CHAT_W}
          bubblesIn={bubbles}
          typing={bubbles > 0 && bubbles < chatMsgs.length}
        />
      );
    }
    case "p8-agentes.log":
      return <AgenteSystemLog width={LOG_W} rowsIn={rampCount(t, 24, 5, 16)} showBadge={t > 12} />;
    // Las dos paradas de la rutina, ahora dos ventanas sobre la MISMA tarjeta de la 04.D.
    // El gesto es el mismo que tenía el tile: los pasos entran en cascada.
    case "p8-agentes.routine-a":
      return <RoutineAPlane stepsIn={rampCount(t, 6, 2, 14)} />;
    // ⚠️ Los dos primeros pasos van sumados: la ventana empieza debajo de ellos, así que si
    // la tarjeta no los dibujara, los tres de esta parada subirían 285 px. Ver `RoutineBPlane`.
    case "p8-agentes.routine-b":
      return <RoutineBPlane stepsIn={2 + rampCount(t, 6, 3, 13)} />;

    default:
      return null;
  }
};

/**
 * ⚠️ **No toma `startFrame`.** Lo tomaba, y estaba muerto: desde que cada región
 * arranca su animación en su propia parada (`regionArrivalFrame`), la llegada al nodo
 * no le sirve a nadie acá. Un parámetro que parece ser el reloj del nodo y no lo es
 * fue justamente el bug que documenta `ProductRegion`, así que se saca en vez de
 * dejarlo silenciado.
 */
export const ProductNode: React.FC<{
  readonly id: string;
}> = ({ id }) => {
  const detail = useDetail();
  const frame = useCurrentFrame();
  const regions = NODE_REGIONS[id];

  if (!regions) {
    throw new Error(
      `[world/ProductNode] El nodo "${id}" no tiene regiones en nodes/regions.ts. ` +
        `Desde el 18 ago 2026 los ocho productos se cuentan por regiones: rail + 2-5 planos ` +
        `de contenido, cada uno con su propio reloj.`,
    );
  }

  // ── Qué regiones están montadas en este frame ───────────────────────
  //
  // Una región se dibuja mientras es el sujeto **y mientras la cámara viaja hacia
  // ella o desde ella**. Que cubra los dos vuelos no es generosidad: es lo único
  // que evita que el cuadro quede vacío en el medio de un traslado.
  //
  // ## El bug de la ventana asimétrica
  //
  // Hasta el 19 ago 2026 esta ventana extendía `- travelFrames` del lado de
  // entrada —así el destino está montado durante todo su vuelo— pero solo
  // `+ REGION_FADE_FRAMES` del lado de salida. Con las regiones a
  // `REGION_STEP_Y` (1050) una de otra y el zoom en 2,0, eso son **2100 px de
  // cuadro** de distancia: la región que se va se desmontaba 3 frames después de
  // su hold y la que viene todavía estaba muy afuera del cuadro.
  //
  // Resultado: frames con **cero contenido nítido**, solo el fondo desenfocado.
  // Medido con la sonda de nitidez en dos vuelos de ERP (3365 y 3447) y
  // documentado en `docs/09-bugs.md` → bug 5. Se veía como "la pantalla flotando
  // chica con mucho aire", y en el peor caso como nada.
  //
  // El arreglo es hacer la ventana **simétrica**: una región vive desde que
  // arranca el vuelo que la trae hasta que termina el vuelo que se la lleva. Así
  // durante cualquier vuelo hay dos piezas montadas —la que se va y la que
  // viene— que es exactamente lo que hace que un traslado se lea como cámara y
  // no como un corte a la nada.
  //
  // Y la protección original se conserva donde importaba: durante un **hold**
  // sigue habiendo una sola región montada, salvo los 3 frames de colchón, en los
  // que la anterior ya está a 2100 px fuera de cuadro.
  const mounted = regions.filter((r) => {
    const i = REGION_WINDOWS.findIndex((w) => w.node === id && w.region === r.id);
    if (i < 0) return false;
    const w = REGION_WINDOWS[i];
    // Cuánto dura el vuelo que se lleva a la cámara de esta región. Sale de la
    // ventana siguiente, así que cubre igual el salto a otro producto (38 frames)
    // que el salto a la región de al lado (12-16). La última región del recorrido
    // no tiene siguiente: ahí entra la convergencia, que dibuja el afiche.
    const exitTravel = REGION_WINDOWS[i + 1]?.travelFrames ?? 0;
    return (
      frame >= w.arrival - w.travelFrames - REGION_FADE_FRAMES &&
      frame <= w.arrival + w.holdFrames + exitTravel + REGION_FADE_FRAMES
    );
  });

  // ── A lo lejos, o sin región en cuadro: el afiche del producto ──────
  //
  // Sin esto, en el plano general los ocho nodos **no se dibujan**: a zoom
  // 0,06 una pieza de 420 px son 26 px de puré, así que `detail.ts` las
  // apaga. El resultado era que la mitad de abajo del cuadro quedaba vacía y
  // el mapa se leía como cuatro tarjetas de texto y un rectángulo de nada.
  //
  // Ese era el verdadero motivo de que el plano general pareciera "un Figma
  // abierto", más que la falta de caminos: literalmente faltaban los ocho
  // productos. Acá cada nodo se representa con un afiche del tamaño de un
  // plano de intro, con su nombre y su acento — que a esa escala es lo único
  // que se puede leer, y es lo único que hace falta.
  //
  // ⚠️ **La segunda condición no es simetría, hace falta.** Hasta el 19 ago 2026
  // el afiche solo salía con `detail === "far"`, y entonces cualquier zoom
  // intermedio fuera de una ventana de región dejaba el nodo **vacío**: las
  // regiones no se montan y el afiche tampoco. Invisible mientras el recorrido
  // solo pasaba por zoom 2,0 y por el plano general — y fatal para la
  // convergencia (F5), que mira los ocho nodos a zoom ~0,42 y necesita que haya
  // algo que apilar en el mazo.
  //
  // Y el corte es `!== "near"`, no `=== "far"`: con los vuelos de entrada bajando
  // el zoom a ~0,36 (`regions.ts` → `ENTRY_PULLBACK`), a mitad de vuelo una región
  // de 420 px mide 150 px en pantalla. Un jirón de sidebar de 150 px al lado del
  // afiche del producto anterior, que a ese zoom mide 390, se lee como que a un
  // nodo le falta el contenido. Por debajo de `NEAR_ABOVE` el afiche es lo único
  // legible, y es lo único que hace falta.
  if (detail !== "near" || mounted.length === 0) {
    const p = productById(id);
    const ramp = productRamps[p.product];
    return (
      <div
        data-anim="product-poster"
        style={{
          position: "relative",
          width: POSTER_W,
          height: POSTER_H,
          borderRadius: 90,
          background: colors.white,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          gap: 40,
          padding: 90,
          boxSizing: "border-box",
        }}
      >
        {/* La barra de acento: a 26 px de pantalla el color es lo que
            distingue un producto de otro, no el nombre. */}
        <span
          style={{
            width: 260,
            height: 46,
            borderRadius: 100,
            background: ramp.base,
          }}
        />
        <span
          style={{
            fontFamily: displayFontFamily,
            fontSize: 150,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
            color: colors.black,
          }}
        >
          {p.nameLines.join(" ")}
        </span>
      </div>
    );
  }

  return (
    <div style={{ position: "relative", width: NODE_W, height: NODE_H }}>
      {mounted.map((r) => (
        <Part key={r.id} dy={r.dy}>
          {/*
            El fondo desenfocado ya NO va acá. Vive fuera de la cámara, como capa
            a cuadro completo en `World.tsx` — ver `Backdrop.tsx` para por qué
            dentro del nodo no podía cubrir el cuadro.
          */}
          <ProductRegion
            node={id}
            region={r.id}
            t={frame - (regionArrivalFrame[`${id}.${r.id}`] ?? 0)}
          />
        </Part>
      ))}
    </div>
  );
};

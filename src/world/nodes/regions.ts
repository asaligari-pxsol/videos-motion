import { checkFraming, type Region } from "../framing";
import type { FlightSpec } from "../flight";
import {
  ERP_ACCOUNTS_BODY,
  ERP_ACCOUNTS_H,
  ERP_ACCOUNTS_W,
  ERP_ROWS_BODY,
  ERP_ROWS_H,
  ERP_ROWS_W,
  ERP_SALE_BODY,
  ERP_SALE_H,
  ERP_SALE_W,
} from "./erpPlanes";
import { MOSAIC_BODY, MOSAIC_H, MOSAIC_W } from "./webPlanes";
import { KPIS_H, KPIS_W, PACE_H, PACE_W, RMS_DECISION_BODY, RMS_DECISION_H, RMS_DECISION_W } from "./rmsPlanes";
import { CRM_INBOX_BODY, CRM_INBOX_H, CRM_INBOX_W } from "./crmPlanes";
import {
  ROUTINE_A_H,
  ROUTINE_A_W,
  ROUTINE_B_H,
  ROUTINE_B_W,
  CHAT_H,
  CHAT_W,
  LOG_H,
  LOG_W,
  ROUTINE_BODY,
  TEAM_H,
  TEAM_W,
} from "./agentesPlanes";
import {
  PMS_PLAN_BODY,
  PMS_PLAN_H,
  PMS_PLAN_W,
  PMS_TODAY_BODY,
  PMS_TODAY_H,
  PMS_TODAY_W,
} from "./pmsPlanes";
import { BOARD_BODY, BOARD_H, BOARD_W, OTA_GRID_BODY, OTA_GRID_H, OTA_GRID_W } from "./logoBoards";
import { RAIL_CARD_H, RAIL_CARD_W } from "../../screens/shared/RailPlane";

/**
 * **Dónde está cada región dentro de un nodo, y cuánto mide.**
 *
 * Una sola fuente para las dos cosas que antes vivían separadas y se
 * desincronizaban: `ProductNode.tsx` sabía **dónde** dibujar cada pieza y
 * `cameraPath.ts` sabía **con qué zoom** mirarla, y nadie verificaba que
 * hablaran de lo mismo. De ahí salían los planos que encuadraban fragmentos.
 *
 * Ahora la parada de cámara **se genera** a partir de esta tabla: el zoom lo
 * calcula `framing.ts` con el `w`/`h` de la región, y `assertRegionsFrameWell()`
 * corta el build si alguna no entra o no se lee.
 *
 * ## `h` se mide, no se estima
 *
 * El alto de cada pieza es el alto **renderizado**, medido sobre un still con
 * el script de bounding box. Si alguien cambia el componente y crece, el número
 * de acá queda viejo y el encuadre vuelve a cortar contenido — por eso el
 * chequeo se corre con `npm run encuadre` y está documentado en
 * `docs/11-motion-spec.md`.
 */

export type NodeRegion = Region & {
  /** Identificador de la región, para el reporte y para el `switch` del nodo. */
  readonly id: string;
  /** Posición vertical dentro del nodo, respecto de su centro. */
  readonly dy: number;
  /** Qué encuadra, en castellano. Va al reporte y a la nota de la parada. */
  readonly label: string;
  /** Cuántos frames se sostiene el plano. */
  readonly holdFrames: number;
  /** Cuántos frames tarda el vuelo desde la región anterior. */
  readonly travelFrames: number;
  /**
   * **Cómo se vuela hasta esta región**: giro en Z, desvío de zoom y arco.
   *
   * Va acá y no en `cameraPath.ts` por la misma razón que `travelFrames`: el
   * movimiento de un producto es una fila de esta tabla, no código nuevo. Ver
   * `flight.ts`.
   *
   * El `flight` de la región **`rail`** es el del vuelo que **entra al
   * producto** desde el producto anterior — es el más largo del recorrido y el
   * que se puede permitir el giro grande.
   */
  readonly flight?: FlightSpec;
};

/**
 * Separación vertical entre regiones de un mismo nodo.
 *
 * Tiene que superar el alto de la pieza más alta (≈880) para que dos regiones
 * no se pisen, y sobrar lo suficiente para que el vuelo entre ellas no muestre
 * la de al lado entrando en cuadro.
 */
export const REGION_STEP_Y = 1050;

/** El nombre del producto: el plano de una sola palabra. */
export const NAME_DY = -2600;

/**
 * Tamaño del nombre en unidades de mundo.
 *
 * Vive acá y no en `ProductNode.tsx` porque `cameraPath.ts` lo necesita para
 * calcular el zoom del plano de una palabra, y `ProductNode` importa a
 * `cameraPath` — al revés sería un ciclo.
 */
export const NAME_FONT_SIZE = 400;

/**
 * Las regiones de cada producto, en el orden en que la cámara las recorre.
 *
 * El `dy` sale de `NAME_DY + REGION_STEP_Y * (n + 1)`, así que agregar una
 * región es agregar una fila — no hay que recalcular las de abajo.
 */
/**
 * **El plano del rail**, idéntico en los ocho productos.
 *
 * ## Sin `focusH`: la tarjeta entra entera
 *
 * Hasta el reflow a apaisado esta región medía **420×1020 con `focusH: 501`**,
 * o sea que la cámara encuadraba la mitad de arriba y **nunca se veía la mitad
 * de abajo del panel**. Era el peor recorte del video —50,9 %— y se repetía en
 * las nueve paradas de rail.
 *
 * Ahora la tarjeta es apaisada (`RAIL_CARD_W`×`RAIL_CARD_H`, 840×470) y entra
 * completa: el zoom da 2,00 exactos y el cuerpo 32 px.
 *
 * ⚠️ **Los dos parches se sacan acá y no en el barrido final**, a diferencia de
 * las otras 17 regiones recortadas. No es adelantarse: con `h: 470` un
 * `focusH: 501` es **más alto que la propia tarjeta**, así que `framedHeight()`
 * devolvería 501, el zoom caería a 1,876 y el `focusDy: -259,5` correría el
 * encuadre 487 px de cuadro hacia arriba. Y los tres chequeos **pasarían
 * igual** — sería un mal encuadre silencioso, que es exactamente lo que la
 * regla de método 5 de `CLAUDE.md` pide evitar.
 *
 * Lo que se corta ahora es sólo el **rail**, contra el borde de su propia
 * tarjeta, que es lo que le pasa a un sidebar en un viewport bajo. La figura de
 * *"una interfaz que sigue más allá"* que defendía el `focusH` se conserva; lo
 * que cambia es que ya no se lleva puesto el panel. Ver `railScrollFor()`.
 */
const RAIL = (
  item: string,
  travelFrames: number,
  flight?: FlightSpec,
): Omit<NodeRegion, "dy"> => ({
  id: "rail",
  label: `Rail del PMS · clic en ${item} y se abre su panel`,
  w: RAIL_CARD_W,
  h: RAIL_CARD_H,
  bodyFontSize: 16,
  travelFrames,
  holdFrames: 74,
  flight,
});

/**
 * **Cuánto dura el vuelo que entra a un producto.**
 *
 * Subió de 20-22 a 38 frames el 19 ago 2026, y no por ritmo: es lo que necesita el
 * **pulso mensajero** (`courier.ts`). El pulso sale del producto anterior y la
 * cámara lo sigue, así que el vuelo tiene que durar lo suficiente para que se vea
 * al pulso recorrer 3000 px de mundo. A 20 frames no se alcanza a leer que la
 * cámara está siguiendo algo.
 *
 * Los 18 frames × 8 productos salen del tramo gris que había después de Agentes de
 * IA, no de los holds: el contenido sigue teniendo el mismo tiempo de lectura.
 */
const ENTRY_TRAVEL = 38;

/**
 * **El tirón hacia atrás del vuelo de entrada**, en los ocho productos.
 *
 * A zoom 2,0 el cuadro abarca 540 px de mundo y dos productos están a 3000 px: el
 * camino que los une, y el pulso que viaja por él, quedan fuera de cuadro todo el
 * vuelo. Con el zoom del medio en ~0,36 el cuadro abarca 3000 px y **se ve el tramo
 * entero**.
 *
 * Es la pieza que hace que los dos pedidos encajen en vez de pelearse:
 * los *"cambios de zoom grandes"* del punto 4 son exactamente lo que hace visible
 * el *"pulso que sale antes y la cámara lo sigue"* del punto 1.
 *
 * ⚠️ Esto **no** es la riqueza de movimiento del punto 4 replicada a los ocho: es
 * solo el zoom, sin giro ni arco. La rotación y las trayectorias curvas están por
 * ahora únicamente en Agentes de IA, esperando el visto bueno.
 */
const ENTRY_PULLBACK: FlightSpec = { zoomDip: 0.18 };

const stack = (
  rows: readonly Omit<NodeRegion, "dy">[],
): readonly NodeRegion[] =>
  rows.map((r, i) => ({ ...r, dy: NAME_DY + REGION_STEP_Y * (i + 1) }));

export const NODE_REGIONS: Readonly<Record<string, readonly NodeRegion[]>> = {
  // ── PMS ───────────────────────────────────────────────────────────────
  "p1-pms": stack([
    RAIL("Operaciones", ENTRY_TRAVEL, { zoomDip: 0.22 }),
    // ⚠️ **focusH medido, no calculado.** Las otras 25 regiones llevan el máximo que
    // permite el piso de 30px (501); esta lleva 485 porque a 501 el borde de abajo del
    // cuadro caía **sobre el label `EN LIMPIEZA`** del cuarto KPI y lo partía al medio.
    //
    // Los separadores de la tarjeta están a 212,7 · 351,8 · **490,9** px de mundo del
    // borde superior (medidos sobre `docs/still-pms-01A.png`). Lo visible por abajo cae
    // en `1,0745 × focusH` desde ese borde —el cuadro muestra 1080px, no los 940 de zona
    // segura—, así que 485 lo pone en 521,1: **6,7px después del tercer separador y 8px
    // antes del cuarto label**. El cuarto KPI queda afuera entero en vez de cortado.
    {
      // ⚠️ **El label cambió el 17 sep 2026, y el `displayFontSize` desapareció con él.**
      // El tile dibujaba cuatro KPI —ocupación 82 %, llegadas 12, salidas 9, en limpieza 6—
      // con una cifra grande cada uno, y **ninguno de los cuatro existe en la pantalla
      // real**: la 01.A es el panel de bienvenida. La parada pasa a su tarjeta de arribos y
      // salidas, que es lo más cercano que el `.dc` tiene, y el label dice lo que la pieza
      // muestra. Ver `pmsPlanes.tsx` → `PmsTodayPlane`.
      id: "today",
      label: "01.A · Los arribos y las salidas de hoy, con nombre y fecha",
      w: PMS_TODAY_W,
      h: PMS_TODAY_H,
      bodyFontSize: PMS_TODAY_BODY,
      travelFrames: 16,
      holdFrames: 87,
      flight: { rollDeg: -11, zoomDip: 0.58, arc: -280 },
    },
    {
      // Era un tile retrato de 420×610 con `focusH: 501` que además **no dibujaba un
      // plano**: era una lista de habitaciones con su estado. Pasa a una ventana sobre el
      // Plano de Ocupación real —ocho días, seis habitaciones y sus reservas—, con el borde
      // de abajo cayendo en un borde de fila. Ver `pmsPlanes.tsx` → `PmsPlanPlane`.
      id: "plan",
      label: "01.B · Plano de ocupación · ÉNFASIS (abre el bloque)",
      w: PMS_PLAN_W,
      h: PMS_PLAN_H,
      bodyFontSize: PMS_PLAN_BODY,
      travelFrames: 14,
      holdFrames: 105,
      flight: { rollDeg: 12, zoomDip: 0.66, arc: 230 },
    },
  ]),

  // ── Motor de Reservas ─────────────────────────────────────────────────
  // ⚠️ **Los `h` de este archivo se volvieron a medir el 17 sep 2026**, región por región,
  // sobre su propio still con la composición `Region-Medida`. Antes estaban estimados y
  // las diez piezas de `shared/productTiles.tsx` venían sobredeclaradas de 12 a 226 px.
  //
  // Seis regiones —`rates`, `scenarios`, `chat` de Motor, `funnel`, `bulk` y `templates`—
  // medían MENOS que su propio `focusH`, o sea que **nunca estuvieron recortadas**: el
  // `focusH` compensaba un número mal declarado y `framedHeight()` devolvía un alto que la
  // pieza no tiene, bajándoles el zoom. Se les corrige el `h` y se les borra el recorte.
  //
  // `routine-b` es el caso al revés y es el que más importaba: declaraba 560 con una pieza
  // de 598, o sea **una ventana más chica que su contenido**, que es lo que alimenta
  // `REGION_WINDOWS`. Sigue recortada —598 contra `focusH` 501— pero ahora con el alto real
  // y el `focusDy` recalculado.
  //
  // La tabla completa, con las 17, está en `docs/PENDIENTE-HORIZONTAL.md` §2.
  "p2-motor": stack([
    RAIL("Reservas", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "rates", label: "02.D · Tarifas y Disponibilidad: se elige el rango", w: 420, h: 496, bodyFontSize: 16, travelFrames: 16, holdFrames: 91, flight: { rollDeg: -10, zoomDip: 0.52, arc: -300 } },
    { id: "scenarios", label: "02.F · Escenarios: la regla del intervalo", w: 420, h: 477, bodyFontSize: 16, travelFrames: 14, holdFrames: 83, flight: { rollDeg: 13, zoomDip: 0.68, arc: 260 } },
    { id: "chat", label: "02.G · El agente cotiza y cierra reserva directa", w: 420, h: 484, bodyFontSize: 16, travelFrames: 14, holdFrames: 113, flight: { rollDeg: -12, zoomDip: 0.6, arc: -300 } },
    // Tablero de marca, no pantalla: ver `logoBoards.tsx`. Entra el 28 sep 2026 con la
    // subida a 4950 frames, que lo paga entero sin tocar ningún hold aprobado.
    { id: "pagos", label: "Pasarelas de pago · locales e internacionales", w: BOARD_W, h: BOARD_H, bodyFontSize: BOARD_BODY, travelFrames: 14, holdFrames: 134, flight: { rollDeg: 11, zoomDip: 0.62, arc: 280 } },
  ]),

  // ── Página Web y Publicidad ───────────────────────────────────────────
  //
  // La parada del medio era la tabla `08.A · Gestor de sitios`, con filas y un chip
  // "Publicada". Pasa a ser el **mosaico de tres sitios reales** (`webPlanes.tsx`): el
  // pedido era mostrar que Pxsol hace las webs de los hoteles e integra el motor,
  // y una tabla que lo afirma no es lo mismo que tres portadas con su buscador.
  //
  // El beat sigue en 325 frames: el mosaico se lleva los 103 de la tabla más 13 del hold
  // del funnel, que baja de 96 a 83. Ningún otro beat se toca.
  "p3-web": stack([
    RAIL("Marketing", ENTRY_TRAVEL, ENTRY_PULLBACK),
    {
      id: "mosaico",
      label: "08.A · Seis sitios hechos con Pxsol, con su buscador · CONTENEDOR",
      w: MOSAIC_W,
      h: MOSAIC_H,
      bodyFontSize: MOSAIC_BODY,
      // Plano de **reconocimiento**, no de lectura: el texto de las webs queda en ~5,9 px
      // y es correcto que quede así. Ver `framing.ts` → `Region.establishing`.
      establishing: true,
      travelFrames: 16,
      holdFrames: 100,
      flight: { rollDeg: 9, zoomDip: 0.7, arc: 240 },
    },
    { id: "funnel", label: "08.D · Del buscador al pago, con eventos GA4", w: 420, h: 398, bodyFontSize: 16, travelFrames: 14, holdFrames: 83, flight: { rollDeg: -11, zoomDip: 0.55, arc: -320 } },
    { id: "ads", label: "Publicidad y metabuscadores · Google, Meta, Tripadvisor, trivago", w: BOARD_W, h: BOARD_H, bodyFontSize: BOARD_BODY, travelFrames: 14, holdFrames: 110, flight: { rollDeg: 10, zoomDip: 0.62, arc: 280 } },
  ]),

  // ── Channel Manager ───────────────────────────────────────────────────
  //
  // ⚠️ **Tenía un plano contenedor y se sacó el 20 ago 2026.** `channels` encuadraba la
  // 03.A entera al 65 % para decir DÓNDE viven los logos, y la cámara se quedaba 1,3 s
  // sobre una pantalla cuyo cuerpo daba 7 px en cuadro. Regla nueva de Diseño:
  // **ninguna parada puede quedarse sobre una pantalla que no se lee. O se lee, o no es
  // parada.** Es el mismo caso que el contenedor rotado de la 09.B.
  //
  // Los 56 frames que liberó (40 de hold + 16 de su vuelo) se fueron al reveal de marca
  // de la intro, menos los 2 que le costó al push-in pasar su vuelo de entrada de 14 a 16
  // —el valor que usan las otras siete primeras regiones después del rail—.
  //
  // Queda una sola parada de contenido antes del bulk, y es la que hacía el trabajo:
  //
  //   logos → el push-in. Hace los cuatro logos RECONOCIBLES a tres metros
  //
  // El "dónde" lo dice ahora el rail, que abre el beat con Canales de venta encendido.
  "p4-channel": stack([
    RAIL("Reservas · Canales de venta", ENTRY_TRAVEL, ENTRY_PULLBACK),
    {
      id: "logos",
      label: "03.D · Las diez OTAs, en grilla · ÉNFASIS (se reconocen a 3 m)",
      // Desde el 28 sep 2026 son las diez tarjetas de Diseño en 5×2, no la columna de
      // cuatro. Ver `logoBoards.tsx` → `ChannelOtaGridPlane`.
      w: OTA_GRID_W,
      h: OTA_GRID_H,
      bodyFontSize: OTA_GRID_BODY,
      travelFrames: 16,
      // 148 frames = 4,93 s. Es el hold más largo del video, y es deliberado:
      // "el frame que tiene que frenar a alguien que pasa caminando". Subió de 138 el
      // 20 ago 2026: con el contenedor afuera, este es el plano protagonista del beat, así
      // que se lleva 30 de los 54 frames que liberó. Los otros 24 fueron a la intro.
      //
      // ⚠️ **Bajó de 168 a 148 el 22 sep 2026** para pagar los 20 frames que los tres
      // vuelos más rápidos de la intro necesitaron para bajar el pico de paneo de 955 a
      // **785**. Se eligió éste y no un recorte proporcional porque **es el hold con más
      // margen del video**: a 4,93 s sigue dentro de los "4-5 segundos" que pide su propio
      // spec, así que los 20 frames salen del único lugar donde no se notan.
      //
      // Se presupuestaron 12 y costó 20. El desvío está en **`b5-pivot`**, que no escala
      // linealmente con la duración porque su `zoomDip: 0,30` domina el movimiento en
      // pantalla: el barrido no lo produce el traslado sino el alejarse y volver. De 28 a
      // 34 frames bajó de 948 a 801, y de 34 a 35 **no bajó nada**; hicieron falta 42 para
      // sacarlo del top. Ese `zoomDip` ya era compensación de un barrido de 1566 px/frame
      // (ver la deuda anotada en CLAUDE.md), así que es el tramo más caro del video.
      // ⚠️ **Sube de 148 a 178 el 28 sep 2026**: pasa de cuatro logos a diez.
      holdFrames: 178,
      flight: { rollDeg: -13, zoomDip: 0.5, arc: -360 },
    },
    { id: "bulk", label: "03.C · Sincronizar masivamente · ÉNFASIS (la joya)", w: 420, h: 457, bodyFontSize: 16, travelFrames: 14, holdFrames: 122, flight: { rollDeg: 10, zoomDip: 0.64, arc: 280 } },
  ]),

  // ── RMS ───────────────────────────────────────────────────────────────
  //
  // Las cuatro regiones del `.dc`, en el orden del argumento: de dónde saca
  // los datos → cómo va contra el año pasado → cuánto deja sobre la mesa →
  // quién decide. La última es la que importa: el modelo no publica solo.
  "p5-rms": stack([
    RAIL("RMS", ENTRY_TRAVEL, ENTRY_PULLBACK),
    {
      // Era un tile retrato de 420×722 con `focusH: 501` — el recorte más grande que
      // quedaba en el video: el 30,6 % del final, que se llevaba puestos RevPAR y
      // Revenue total enteros y cortaba ADR por la mitad. Ahora es la **fila de cuatro
      // del `.dc`** a 840 de ancho y **entra entera**: sin `focusH` ni `focusDy`. Ver
      // `screens/rms/tiles.tsx` → `RmsKpis` para por qué la fila no es invención.
      id: "kpis",
      label: "05.A · Ocupación, ADR, RevPAR y Revenue contando — apaisada",
      w: KPIS_W,
      h: KPIS_H,
      bodyFontSize: 16,
      displayFontSize: 34,
      travelFrames: 16,
      holdFrames: 83,
      flight: { rollDeg: -9, zoomDip: 0.63, arc: -260 },
    },
    {
      // Era un tile retrato de 420×528 con `focusH: 501` — 27 px de recorte, el más chico
      // que quedaba, pero caía sobre la fila `Revenue`, que es la del +25,2 % que da
      // nombre a la región. Ahora es la **tabla de cuatro columnas del `.dc`** y **entra
      // entera**: sin `focusH` ni `focusDy`. Ver `screens/rms/tiles.tsx` → `RmsPace`
      // para por qué va la tabla y no la tarjeta completa de la 05.B.
      id: "pace",
      label: "05.B · Pace contra el año pasado — el +25,2 %",
      w: PACE_W,
      h: PACE_H,
      bodyFontSize: 16,
      travelFrames: 14,
      holdFrames: 78,
      flight: { rollDeg: 11, zoomDip: 0.57, arc: 258 },
    },
    { id: "chart", label: "05.C · Tu tarifa vs. la sugerida — el gap", w: 420, h: 522, bodyFontSize: 17, travelFrames: 14, holdFrames: 96, flight: { rollDeg: -12, zoomDip: 0.69, arc: -246 } },
    {
      // Era un tile retrato de 420×609 con `focusH: 501`, o sea con el 17,2 % del final
      // afuera de cuadro **y** con tres de las siete columnas del `.dc` ya tiradas para
      // entrar en 420 px de ancho. Pasa a la pantalla real, que entra entera: sin
      // `focusH` ni `focusDy`. Ver `rmsPlanes.tsx` → `RmsDecisionPlane` para por qué el
      // render va a 840 de ancho y por qué la pieza lleva cinco filas y no seis.
      id: "decision",
      label: "05.D · Se aceptan las sugerencias · ÉNFASIS",
      w: RMS_DECISION_W,
      h: RMS_DECISION_H,
      bodyFontSize: RMS_DECISION_BODY,
      travelFrames: 16,
      holdFrames: 113,
      flight: { rollDeg: 10, zoomDip: 0.48, arc: 400 },
    },
  ]),

  // ── CRM ───────────────────────────────────────────────────────────────
  "p6-crm": stack([
    RAIL("CRM", ENTRY_TRAVEL, ENTRY_PULLBACK),
    {
      // Era un tile retrato de 420×538 con `focusH: 501`, o sea con la fila de Booking
      // —la única OTA de las cinco— partida al medio. Pasa a una **ventana** sobre la
      // pantalla real: las cinco filas enteras, sin el título de la tarjeta. Sin `focusH`
      // ni `focusDy`. Ver `crmPlanes.tsx` → `CrmInboxPlane` para por qué acá el corte cae
      // arriba y no abajo.
      id: "inbox",
      label: "06.A · Bandeja: correo, WhatsApp y OTA en una sola",
      w: CRM_INBOX_W,
      h: CRM_INBOX_H,
      bodyFontSize: CRM_INBOX_BODY,
      travelFrames: 16,
      holdFrames: 96,
      flight: { rollDeg: -10, zoomDip: 0.66, arc: -264 },
    },
    { id: "templates", label: "06.B · Se asigna y se responde con plantilla", w: 420, h: 497, bodyFontSize: 16, travelFrames: 14, holdFrames: 96, flight: { rollDeg: 12, zoomDip: 0.54, arc: 350 } },
  ]),

  // ── ERP y POS ─────────────────────────────────────────────────────────
  // ERP cruza dos módulos, y ese cruce ES el argumento: la venta se carga en
  // Servicios y el dinero cae en Administración. Por eso tiene dos railes.
  //
  // ⚠️ **Tuvo un hold rotado a −90°, y se sacó** (19 ago 2026). La idea era un plano
  // contenedor: la pantalla apaisada de 1920 px acostada sobre el alto del cuadro, que
  // sube el zoom de 0,44 a 0,84 y el cuerpo de 7 a 13,4 px. Dos problemas, y el segundo
  // es el que lo mató:
  //
  // 1. Seguía ilegible y se veía de costado, que es lo que se reportó
  // 2. **Creaba un agujero de 13 frames sin nada en foco.** El vuelo de salida hacía tres
  //    cosas a la vez —1050 unidades de traslación, 90° de giro y zoom de 0,84 a 2,0— y el
  //    giro tiraba la pieza de destino fuera del cuadro mientras el contenedor ya se había
  //    desmontado. Medido: frames 3336–3348 con cero contenido nítido
  //
  // Sacarlo cierra el agujero **por construcción**: sin contenedor, el vuelo a
  // `suppliers-rows` sale de `rail-2`, no recorre 1050 unidades y no gira. Ver
  // `docs/09-bugs.md` → bug 5.
  //
  // La parada va DESPUÉS de `rail-2`, que es el que abre Administración: primero se abre
  // el módulo, después se lee una fila de su pantalla.
  "p7-erp": stack([
    RAIL("Servicios", ENTRY_TRAVEL, ENTRY_PULLBACK),
    {
      // Era un tile retrato de 420×640 con `focusH: 501`, o sea con el 21,7 % del final
      // afuera de cuadro. Pasa a la pantalla real, que dibuja el mismo contenido ya
      // apaisado y **entra entera**: sin `focusH` ni `focusDy`. Ver `erpPlanes.tsx`
      // → `ErpSalePlane` para la medición del ancho de render.
      id: "sale",
      label: "09.E · La venta del bar baja el stock por receta",
      w: ERP_SALE_W,
      h: ERP_SALE_H,
      bodyFontSize: ERP_SALE_BODY,
      travelFrames: 16,
      holdFrames: 100,
      flight: { rollDeg: -11, zoomDip: 0.61, arc: -290 },
    },
    { ...RAIL("Administración", 14), id: "rail-2", label: "Rail del PMS · el cobro entra por Administración", holdFrames: 62, flight: { rollDeg: 9, zoomDip: 0.72, arc: 250 } },
    {
      id: "suppliers-rows",
      label: "09.B · Tres filas, con el saldo en rojo · ÉNFASIS",
      w: ERP_ROWS_W,
      h: ERP_ROWS_H,
      bodyFontSize: ERP_ROWS_BODY,
      // Vuelo **normal**, sin rotación, como el resto del video. Antes eran 44 frames de
      // contra-rotación desde el contenedor rotado, y ahí estaba el agujero: ver
      // `docs/09-bugs.md` → bug 5.
      travelFrames: 16,
      holdFrames: 66,
      flight: { zoomDip: 0.47, arc: -390 },
    },
    {
      // Era `09.A · Caja del día` con una tarjeta genérica del repo: cuatro filas
      // simplificadas —Efectivo, Tarjeta, Mercado Pago, LINK— que no salían de ningún
      // `.dc`. Pasa a la pantalla real, con sus doce cuentas y los tres logos oficiales.
      // Ver `erpPlanes.tsx` para por qué es la 09.D y no la 09.A.
      id: "cash",
      label: "09.D · Cuentas Recaudadoras: los medios de pago · ÉNFASIS",
      w: ERP_ACCOUNTS_W,
      h: ERP_ACCOUNTS_H,
      bodyFontSize: ERP_ACCOUNTS_BODY,
      travelFrames: 14,
      holdFrames: 91,
      flight: { rollDeg: 12, zoomDip: 0.59, arc: 254 },
    },
    { id: "fiscal", label: "Facturación electrónica · ARCA, SII, Siigo, TRA, Factura-Lista", w: BOARD_W, h: BOARD_H, bodyFontSize: BOARD_BODY, travelFrames: 14, holdFrames: 134, flight: { rollDeg: -11, zoomDip: 0.62, arc: -250 } },
  ]),

  // ── Agentes de IA ─────────────────────────────────────────────────────
  //
  // El cierre. El log del sistema es el mejor plano que tenemos: un agente
  // solo cruzando PMS, Motor, Promociones y Channel Manager.
  //
  // ⚠️ **Es el único producto con `flight` en sus regiones internas** (19 ago
  // 2026). Se pidió vuelos más complejos —giro en Z de hasta 90°, cambios de
  // zoom grandes, trayectorias curvas— y que se aplicara a un producto primero.
  // Los otros siete tienen solo el `ENTRY_PULLBACK`, que hace falta por el pulso
  // mensajero. Comparar el tramo de Agentes con cualquier otro es comparar las dos
  // versiones lado a lado.
  //
  // El vuelo de ENTRADA es el que lleva el giro más grande, y por tres razones que se
  // apoyan entre sí: es el más largo (38 frames), es el que cruza más mundo (3000 px), y
  // es el que baja más el zoom — así que el pico de velocidad angular cae donde hay
  // **menos detalle fino en cuadro**.
  //
  // ⚠️ **Los cinco rolls bajaron el 19 ago 2026, y bastante.** El de entrada iba en 90° y
  // los internos hasta 22°, y el chequeo 4 de `npm run recorrido` —nuevo— midió un pico de
  // **13,3°/frame** contra el tope de 5 que fijó Diseño. El tope es físico: por encima de
  // ~5°/frame un giro sin motion blur estroboscopia en un televisor.
  //
  // Y el tope y el pedido original de *"rotación en Z de hasta 90°"* no se pueden cumplir
  // los dos: 90° de ida y vuelta en 38 frames son 180° de recorrido, o sea 13,3°/frame en
  // el pico. Para 90° a 5°/frame haría falta un vuelo de **101 frames** (3,4 s), que es
  // seis veces la doctrina de 12-25 frames del propio spec. Ganó el tope, porque el otro
  // camino se ve mal en el destino que importa: la pantalla del stand.
  //
  // La regla que salió de medirlo: **rollDeg ≤ 0,89 × travelFrames**.
  "p8-agentes": stack([
    // ⚠️ El arco bajó de 1020 a 988 con el reflow a apaisado, y **no es un
    // cambio de vuelo**: es la compensación exacta del cambio de zoom.
    //
    // El tope de `cameraPath.ts` mide el arco en píxeles de PANTALLA, o sea
    // `arc × midZoom`, y `midZoom` depende del zoom de la parada de destino.
    // Al entrar la tarjeta entera el zoom del rail subió de 1,876 a 2,00, así
    // que el mismo arco de mundo pasó de 374,3 a 386,4 px de pantalla y cruzó
    // el tope de 378. Con 988 el arco vuelve a medir **374,3 px**, idéntico al
    // de antes del reflow: la trayectoria que se ve es la misma.
    //
    // Este vuelo viene al 99 % del tope desde que existe, así que cualquier
    // cambio de zoom en esta parada lo vuelve a disparar. Es el chequeo
    // haciendo su trabajo, no un número frágil de más.
    RAIL("Pxsol IA", ENTRY_TRAVEL, { rollDeg: 32, zoomDip: 0.16, arc: 988 }),
    { id: "team", label: "04.A · Los 7 agentes, los 7 enteros — apaisada", w: TEAM_W, h: TEAM_H, bodyFontSize: 16, travelFrames: 16, holdFrames: 87, flight: { rollDeg: -12, zoomDip: 0.55, arc: -320 } },
    { id: "chat", label: "04.B · La conversación del Agente de Reservas", w: CHAT_W, h: CHAT_H, bodyFontSize: 16.5, travelFrames: 14, holdFrames: 118, flight: { rollDeg: 10, zoomDip: 0.7, arc: 240 } },
    { id: "log", label: "04.B · Lo que hizo en el sistema · ÉNFASIS (cierra)", w: LOG_W, h: LOG_H, bodyFontSize: 16, travelFrames: 16, holdFrames: 131, flight: { rollDeg: -13, zoomDip: 0.45, arc: -420 } },
    {
      // Las dos paradas de la rutina son **dos ventanas sobre la misma tarjeta** de la
      // 04.D transpilada. Esta encuadra la tarjeta entera con sus dos primeros pasos; la
      // que sigue entra por abajo. Ver `agentesPlanes.tsx`.
      //
      // ⚠️ El rótulo dice 04.C y el contenido es 04.D: el `.dc` numera así la región del
      // workflow. Se deja hasta decidir si se renumera, porque toca `docs/03-beats.md`.
      id: "routine-a",
      label: "04.C · Rutina — el disparador y la condición",
      w: ROUTINE_A_W,
      h: ROUTINE_A_H,
      bodyFontSize: ROUTINE_BODY,
      travelFrames: 14,
      holdFrames: 70,
      flight: { rollDeg: 11, zoomDip: 0.62, arc: 300 },
    },
    {
      // Era un tile retrato de 420×598 con `focusH: 501` —y con el `h` subdeclarado en 38,
      // o sea con la ventana más chica que el contenido, que es el peor de los 17 casos—.
      // Pasa al tramo de abajo de la tarjeta de la 04.D: los tres pasos de acción y el pie.
      id: "routine-b",
      label: "04.C · Rutina — las tres acciones",
      w: ROUTINE_B_W,
      h: ROUTINE_B_H,
      bodyFontSize: ROUTINE_BODY,
      travelFrames: 12,
      holdFrames: 83,
      flight: { rollDeg: -9, zoomDip: 0.72, arc: -240 },
    },
  ]),
};

/**
 * **El chequeo que corta el build.**
 *
 * Las tres reglas juntas: el elemento entra entero con los márgenes del
 * manual, el cuerpo llega a 30px en cuadro, y el zoom no pasa de 3,0.
 */
export const assertRegionsFrameWell = (): void => {
  const fallas: string[] = [];
  for (const [node, regions] of Object.entries(NODE_REGIONS)) {
    for (const r of regions) {
      const c = checkFraming(r);
      if (!c.ok) fallas.push(`  ${node} · ${r.id} (${r.label})\n    ${c.problems.join("\n    ")}`);
    }
  }
  if (fallas.length > 0) {
    throw new Error(
      `[world/regions] ${fallas.length} región(es) mal encuadrada(s):\n${fallas.join("\n")}\n\n` +
        `Regla: el elemento entra entero en la zona segura, el cuerpo llega a 30px en cuadro ` +
        `y el zoom no pasa de 3,0. Si una región no puede cumplir las tres, hay que partirla en dos.`,
    );
  }
};

/** El reporte que se le muestra a Diseño: una fila por parada. */
export const framingReport = (): string => {
  const filas: string[] = [];
  filas.push(
    "NODO         REGIÓN     ZOOM   CUERPO  EN CUADRO  ENTERO  QUÉ ENCUADRA",
  );
  for (const [node, regions] of Object.entries(NODE_REGIONS)) {
    for (const r of regions) {
      const c = checkFraming(r);
      filas.push(
        `${node.padEnd(12)} ${r.id.padEnd(10)} ${c.zoom.toFixed(2).padStart(4)}   ` +
          `${String(r.bodyFontSize).padStart(4)}px  ${c.bodyPx.toFixed(1).padStart(6)}px  ` +
          `${(c.fitsWidth && c.fitsHeight ? "sí" : "NO").padEnd(6)}  ${r.label}`,
      );
    }
  }
  return filas.join("\n");
};

import { Easing, interpolate } from "remotion";
import { WIDE_SHOT_ZOOM, WORLD_CENTER, nodeById } from "./coords";
import type { WorldPoint } from "./coords";
import { arcMidpoint, flightMidZoom, LOD_FLOOR_ZOOM } from "./flight";
import type { FlightSpec } from "./flight";
import { NODE_REGIONS } from "./nodes/regions";
import { FRAME_H, zoomToFrame } from "./framing";
import { productById } from "./nodes/products";
import { VIDEO_DURATION_FRAMES } from "./idle";

/**
 * **Capa 1 · Cámara** (`docs/11-motion-spec.md`).
 *
 * La cámara es lo que **estructura** el movimiento: decide qué se mira y
 * cuándo. Es la única capa con easing narrativo — el idle y los pulsos son
 * continuos y periódicos.
 *
 * ## Cada parada son DOS keyframes, no uno
 *
 * Es lo que hace que la cámara **nunca se detenga**. Con un solo keyframe por
 * parada, el easing la deja clavada en cada nodo y el resultado es un
 * stop-motion de paradas suaves. Con dos:
 *
 *   LLEGADA   → desacelera fuerte y aterriza en el nodo
 *   HOLD      → la cámara queda **completamente quieta**
 *   SALIDA    → acelera hacia la parada siguiente
 *
 * ## Por qué el hold es estático (y antes no lo era)
 *
 * Hubo dos versiones previas de este tramo, las dos descartadas **con
 * medición**, no por gusto:
 *
 * 1. **Deriva lateral de 40 px.** Sacaba el contenido de centro. Descartada
 *    porque el dato venía de la referencia, que es cámara en mano — textura
 *    de rodaje, no composición.
 * 2. **Push-in de zoom del 2-4 %.** Parecía inocuo: 0,025 % por frame, muy
 *    por debajo de lo perceptible. **Y sin embargo era la causa principal del
 *    temblor.**
 *
 * El motivo del 2: escalar de forma continua mueve **cada borde de la imagen
 * una fracción de píxel en cada frame**, y todo el antialiasing se recalcula.
 * Con texto chico y filetes finos eso se lee como que las letras vibran. Está
 * medido, comparando frames consecutivos de un hold:
 *
 * | Configuración | Píxeles que cambian |
 * |---|---|
 * | Con push-in, contenido completo | 28.028 (1,56 %) |
 * | Con push-in, con nivel de detalle | 17.062 (0,95 %) |
 * | **Sin push-in** | **0** |
 *
 * Y el dato que cerró la discusión: **con el idle apagado del todo, el push-in
 * solo seguía dando 16.434 píxeles de ruido.** No era la Capa 2: era la
 * cámara.
 *
 * Un hold estático da cero, garantizado, y sigue dando cero cuando entren las
 * pantallas reales — que tienen mucho más borde fino que estas cajas.
 *
 * ## Y entonces, ¿la cámara "nunca se detiene"?
 *
 * Se cumple a nivel del **video**, no de cada frame. La sensación de vida
 * viene de tres cosas que sí son movimiento intencional:
 *
 * - El contraste de ritmo: vuelos violentos cada pocos segundos
 * - Los pulsos de los caminos (Capa 3), que no paran nunca
 * - El motion de UI dentro de las pantallas — un agente tipeando, una tarifa
 *   sincronizando. Eso es motion *deliberado*, que es justo lo que un temblor
 *   sub-píxel no es.
 *
 * Para volver a activar el push-in, ver `HOLD_PUSH_IN` abajo.
 *
 * ## La energía viene del CONTRASTE, no de la velocidad
 *
 * Es el hallazgo del 18 ago 2026, medido sobre la referencia. Ver la sección
 * "Duración de los planos" de `docs/11-motion-spec.md`: en ClickUp los planos
 * van de **12 a 309 frames** — un rango de 25×. Y el pass-through cubre 53×
 * de zoom en 45 frames.
 *
 * Una primera versión de este recorrido era casi **uniforme** (vuelos de
 * 60-70 frames, holds de 25-40, zoom de 0,1 a 2,5) y se sentía prudente. El
 * arreglo no es acelerar todo: es **separar los dos regímenes**.
 *
 * | | Rango | Por qué |
 * |---|---|---|
 * | **Vuelo** | 12–25 frames | Cubrir distancias enormes en medio segundo |
 * | **Hold** | 30–180 frames | Ahí se lee el contenido. La cámara está quieta |
 * | **Ratio** | ≥ 4:1 a favor del hold | Lo verifica `PATH_STATS` |
 *
 * ⚠️ **Con vuelos de 12-25 frames el motion blur deja de ser opcional.** Sin
 * él, un vuelo así se lee como un corte de edición y no como cámara. Va solo
 * en los tramos de vuelo, nunca en los 90 s (F6).
 */

/**
 * Interruptor del push-in durante los holds. **Apagado a propósito.**
 *
 * Ver el bloque "Por qué el hold es estático" arriba: encendido produce
 * ~17.000 píxeles de cambio por frame en una parada donde nada debería
 * moverse, y se lee como que las letras vibran.
 *
 * Si alguna vez se quiere volver a probar, poner en `true` y **medir**, no
 * juzgar a ojo: renderizar dos frames consecutivos de un hold y compararlos.
 * Un hold sano da cero píxeles de diferencia.
 */
const HOLD_PUSH_IN = false;

/** Cuánto se acercaría la cámara en un hold, si `HOLD_PUSH_IN` estuviera activo. */
const pushInFactor = (holdFrames: number): number => {
  if (!HOLD_PUSH_IN) return 1;
  const t = Math.min(1, Math.max(0, (holdFrames - 30) / (300 - 30)));
  return 1.02 + 0.02 * t;
};

/**
 * Curva de vuelo: **acelera y después desacelera**.
 *
 * Un solo tramo tiene que hacer las dos cosas — la salida de una parada es la
 * llegada a la siguiente. Los dos beziers que el spec propone por separado
 * (0.4,0,1,1 de salida y 0.16,1,0.3,1 de llegada) se combinan en este.
 */
const EASE_TRAVEL = Easing.bezier(0.4, 0, 0.3, 1);

/**
 * Las dos mitades de un vuelo **con punto medio** (ver `FlightSpec`).
 *
 * Cuando el vuelo tiene un keyframe intermedio, `EASE_TRAVEL` ya no sirve:
 * aplicado a los dos tramos daría una desaceleración en el medio del vuelo, o
 * sea la cámara frenando justo donde tiene que estar más rápida. Se parte en
 * las dos mitades que el spec describe por separado:
 *
 * - **Salida**: acelera desde el reposo y sigue acelerando al pasar por el medio
 * - **Llegada**: entra rápido y aterriza con una desaceleración fuerte
 */
const EASE_OUT_OF_STOP = Easing.bezier(0.42, 0, 0.9, 0.62);
const EASE_INTO_STOP = Easing.bezier(0.18, 0.44, 0.28, 1);

/** El tramo del hold. Con `HOLD_PUSH_IN` apagado, une dos valores idénticos. */
const EASE_PUSH_IN = Easing.linear;

/**
 * Una parada del recorrido.
 *
 * **El vuelo es explícito, no una resta.** La versión anterior declaraba
 * `arriveFrame` absoluto y la duración del vuelo salía de restar contra la
 * parada anterior — imposible de controlar, y por eso el recorrido terminó
 * siendo uniforme sin que se notara. Acá se declaran las dos duraciones y el
 * frame absoluto se calcula.
 */
/**
 * A dónde apunta la cámara.
 *
 * - `"p1-pms"` — el **centro** del nodo
 * - `{ node: "p1-pms", dy: -1300 }` — un **punto interno** del nodo
 * - `{ x, y }` — un punto suelto del mundo
 *
 * La forma con offset es la que hacen falta los productos: un nodo de producto
 * apila el nombre arriba y la tarjeta abajo, y cada zoom mira una parte
 * distinta. Apuntando siempre al centro, el plano de detalle encuadraba el
 * hueco entre las dos.
 */
export type CameraTarget =
  | string
  | { readonly node: string; readonly dx?: number; readonly dy?: number }
  | { readonly x: number; readonly y: number };

export type CameraStop = {
  readonly at: CameraTarget;
  readonly zoom: number;
  /** Frames de **vuelo** desde la parada anterior. 12–25 entre nodos. */
  readonly travelFrames: number;
  /** Frames de **permanencia**. Es donde se lee el contenido. */
  readonly holdFrames: number;
  /** Cómo se vuela HASTA esta parada. Ver `FlightSpec`. */
  readonly flight?: FlightSpec;
  /**
   * Si el movimiento hacia esta parada **es** el evento narrativo y no un traslado.
   *
   * Solo lo usan las cinco paradas de la convergencia (F5). Existe para que
   * `PATH_STATS.holdToTravelRatio` siga midiendo lo que quiere medir: el ritmo del
   * recorrido por los quince nodos. Con los 380 frames de F5 contados como vuelo, el
   * ratio bajaba de 4,2 a 2,96 sin que el recorrido hubiera cambiado en nada.
   */
  readonly narrative?: boolean;
  /**
   * Rotación de cámara **durante el hold**, en grados. Solo 0 o ±90 exactos.
   *
   * Rompe la regla de "toda parada vale rot 0" que traía `FlightSpec`, y la reemplaza por
   * una más precisa: **toda parada vale un múltiplo exacto de 90°**. El motivo de la
   * regla original —que un ángulo intermedio remuestrea el texto y lo hace hervir— se
   * cumple igual en 90° que en 0°, porque ahí cada píxel del contenido sigue cayendo
   * sobre un píxel del cuadro. Ver `Region.holdRotDeg` en `framing.ts`.
   */
  readonly holdRotDeg?: 0 | 90 | -90;
  readonly note?: string;
};

const resolvePoint = (at: CameraTarget): { x: number; y: number } => {
  if (typeof at === "string") return nodeById(at);
  if ("node" in at) {
    const n = nodeById(at.node);
    return { x: n.x + (at.dx ?? 0), y: n.y + (at.dy ?? 0) };
  }
  return at;
};

/** El id de nodo de una parada, si apunta a uno. */
const nodeIdOf = (at: CameraTarget): string | null =>
  typeof at === "string" ? at : "node" in at ? at.node : null;

export type CameraKeyframes = {
  readonly frames: number[];
  readonly xs: number[];
  readonly ys: number[];
  readonly zooms: number[];
  /** Rotación en Z, en grados. Vale 0 en toda parada. Ver `FlightSpec`. */
  readonly rots: number[];
  /** Un easing por tramo: `frames.length - 1` entradas. */
  readonly easings: ((t: number) => number)[];
};

/**
 * Expande las paradas a keyframes, acumulando vuelo + hold.
 *
 * Cada parada aporta dos keyframes —la llegada y el final del push-in— y un
 * vuelo con `flight` aporta **un tercero en su medio**, que es donde vive toda
 * la complejidad del movimiento (`FlightSpec`).
 *
 * El keyframe del medio **no agrega frames**: cae dentro de los `travelFrames`
 * que la parada ya declaraba. Por eso ni `firstArrivalFrame`, ni
 * `REGION_WINDOWS`, ni `getHoldRanges()` cambian al agregarle un `flight` a una
 * parada — los tres cuentan paradas, no keyframes.
 */
export const buildKeyframes = (stops: readonly CameraStop[]): CameraKeyframes => {
  const frames: number[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  const zooms: number[] = [];
  const rots: number[] = [];
  const easings: ((t: number) => number)[] = [];

  let cursor = 0;

  stops.forEach((stop, i) => {
    const p = resolvePoint(stop.at);
    const departFrame = cursor;

    cursor += stop.travelFrames;

    if (i > 0) {
      const prev = stops[i - 1];
      const prevPoint = resolvePoint(prev.at);
      const f = stop.flight;
      // El punto medio solo existe si hay algo que poner en él y si el vuelo
      // dura lo suficiente para que quede un frame a cada lado.
      const midFrame = departFrame + Math.round(stop.travelFrames / 2);
      const hasMid =
        f != null && midFrame > departFrame && midFrame < cursor;

      if (hasMid && f) {
        const mid = arcMidpoint(prevPoint, p, f.arc ?? 0);
        frames.push(midFrame);
        xs.push(mid.x);
        ys.push(mid.y);
        // Media **geométrica** de los dos zooms, no aritmética: el zoom vive en
        // espacio logarítmico (ver `cameraAt`), así que el punto medio
        // perceptual de 0,07 y 2,0 es 0,37 y no 1,03.
        zooms.push(flightMidZoom(prev.zoom, stop.zoom, f));
        // El `rollDeg` es un desvío **sobre la recta** entre las dos rotaciones de hold,
        // no un valor absoluto: si el vuelo va de −90° a 0°, el medio es −45° más el
        // desvío. Con las dos puntas en 0 —el caso de casi todo el video— el medio es
        // el `rollDeg` puro, como antes.
        rots.push(
          ((prev.holdRotDeg ?? 0) + (stop.holdRotDeg ?? 0)) / 2 + (f.rollDeg ?? 0),
        );
        easings.push(EASE_OUT_OF_STOP);
        easings.push(EASE_INTO_STOP);
      } else {
        easings.push(EASE_TRAVEL);
      }
    }

    frames.push(cursor);
    xs.push(p.x);
    ys.push(p.y);
    zooms.push(stop.zoom);
    // Un múltiplo exacto de 90°, siempre. Ver `holdRotDeg`.
    rots.push(stop.holdRotDeg ?? 0);

    if (stop.holdFrames > 0) {
      easings.push(EASE_PUSH_IN);
      cursor += stop.holdFrames;
      frames.push(cursor);
      // Mismo punto, mismo zoom y misma rotación: durante el hold la cámara
      // está quieta.
      xs.push(p.x);
      ys.push(p.y);
      zooms.push(stop.zoom * pushInFactor(stop.holdFrames));
      rots.push(stop.holdRotDeg ?? 0);
    }
  });

  return { frames, xs, ys, zooms, rots, easings };
};

export type CameraState = {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
  /**
   * Rotación en Z de la cámara, en grados.
   *
   * **Vale 0 en toda parada**, por construcción (`FlightSpec`). Solo tiene
   * valor durante un vuelo, y es lo que le da el giro que se pidió sin
   * tocar un solo frame de hold.
   */
  readonly rot: number;
  /**
   * Si la cámara está **parada sobre un plano** en este frame.
   *
   * Lo consume `Node.tsx` para apagar el idle: con texto de 16px, una deriva
   * de medio píxel es shimmer, y shimmer sobre texto chico es lo que hace que
   * la pantalla se lea "movida". Ver `HOLD_RANGES`.
   */
  readonly holding: boolean;
};

/** Por encima de este zoom, un hold apaga el idle. Igual a `detail.ts` → `FAR_BELOW`. */
export const IDLE_OFF_ABOVE_ZOOM = 0.25;

/**
 * **Los tramos en que la cámara está quieta**, en frames absolutos.
 *
 * El plano general no cuenta como parada a estos efectos: ahí el idle **sí**
 * tiene que correr, porque es lo que le da vida al mundo visto de lejos y no
 * hay texto chico que proteger. El corte es el mismo umbral que usa el LOD
 * (`detail.ts` → `FAR_BELOW`), y no es casualidad: por debajo de ese zoom no
 * se está leyendo nada.
 *
 * Se calcula perezosamente porque `CAMERA_PATH` se declara más abajo en el
 * archivo: leerlo acá directamente sería usarlo antes de inicializarlo.
 */
let holdRanges: readonly { from: number; to: number }[] | null = null;

export const getHoldRanges = (): readonly { from: number; to: number }[] => {
  if (holdRanges) return holdRanges;
  const out: { from: number; to: number }[] = [];
  let cursor = 0;
  for (const stop of CAMERA_PATH) {
    cursor += stop.travelFrames;
    if (stop.holdFrames > 0) {
      if (stop.zoom >= IDLE_OFF_ABOVE_ZOOM) out.push({ from: cursor, to: cursor + stop.holdFrames });
      cursor += stop.holdFrames;
    }
  }
  holdRanges = out;
  return out;
};

const isHolding = (frame: number): boolean =>
  getHoldRanges().some((r) => frame >= r.from && frame <= r.to);

/**
 * Estado de la cámara en un frame.
 *
 * ⚠️ **El zoom se interpola en espacio logarítmico**, con
 * `output: "perceptual-scale"`. Interpolarlo lineal se ve como que la cámara
 * frena al acercarse: acercarse a un objeto a velocidad constante lo hace
 * crecer exponencialmente, no linealmente. Con esto, la "aceleración
 * exponencial" que pide el spec sale del sistema de coordenadas y no hay que
 * inventarle un easing aparte — que es justo lo que salva a los vuelos de 12
 * frames de verse como un salto de escala.
 */
export const cameraAt = (frame: number, kf: CameraKeyframes): CameraState => {
  const common = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  return {
    x: interpolate(frame, kf.frames, kf.xs, { ...common, easing: kf.easings }),
    y: interpolate(frame, kf.frames, kf.ys, { ...common, easing: kf.easings }),
    zoom: interpolate(frame, kf.frames, kf.zooms, {
      ...common,
      easing: kf.easings,
      output: "perceptual-scale",
    }),
    rot: interpolate(frame, kf.frames, kf.rots, { ...common, easing: kf.easings }),
    holding: isHolding(frame),
  };
};

// ─────────────────────────────────────────────────────────────────────────
// El recorrido
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Ya no hay zooms constantes.**
 *
 * Hasta el 18 ago 2026 acá vivían cuatro: `Z_NAME 0.35`, `Z_CARD 1.1`,
 * `Z_SCENE 0.66` y `Z_DETAIL 4.4`. Los cuatro elegidos a ojo, y los cuatro
 * mal — medidos contra el contenido que encuadraban:
 *
 * | | Cuerpo en cuadro | Veredicto |
 * |---|---|---|
 * | `Z_CARD 1.1` × 16px | 17,6px | ilegible a 3-4 m |
 * | `Z_SCENE 0.66` × 16px | 10,6px | ilegible en un monitor |
 * | `Z_DETAIL 4.4` sobre 720px | — | mostraba 1/3,8 del ancho |
 *
 * Ahora cada parada sale de `regionStops()`, y su zoom lo calcula
 * `framing.ts` a partir del ancho y el alto de la región. El número no se
 * elige: se deduce, y se verifica.
 */

/**
 * El recorrido.
 *
 * ⚠️ **Los holds de la intro se acortaron dos veces y se devolvieron en parte.**
 *
 * | | Original | Tras pagar ERP | Tras la 09.B | **Ahora** |
 * |---|---|---|---|---|
 * | Plano general | 60 | 41 | 50 | **50** |
 * | Sistemas sueltos | 70 | 52 | 58 | **63** |
 * | Planillas | 77 | 49 | 55 | **60** |
 * | Cada canal | 70 | 52 | 58 | **63** |
 * | Contexto perdido | 32 | 30 | 34 | **39** |
 * | **Es hora de terminar con el caos** | 105 | 57 | 90 | **90** |
 * | Conocé | 21 | 20 | 22 | **26** |
 * | **Reveal de marca** | 122 | 72 | 108 | **108** |
 *
 * El recorte pagó las tres paradas nuevas de ERP. La devolución de 102 frames vino de
 * **sacar el plano contenedor rotado de la 09.B** (`docs/09-bugs.md` → bug 5): 30 de su
 * hold, 44 de su vuelo de entrada y 28 de haber tenido que alargar el de contra-rotación
 * para respetar el tope de velocidad angular.
 *
 * Los dos planos de énfasis se llevaron 69 de los 102 y llegaron a los topes que fijó
 * Diseño —3,6 s el reveal de marca y 3,0 s el pivot—, y los 33 restantes se repartieron en
 * los otros seis, que es de donde habían salido. `b4` y `b6` quedaron **por encima** de su
 * duración original: son los planos de una o dos palabras, los que menos toleraban el
 * recorte, así que se los compensó primero.
 *
 * ⚠️ **Segunda devolución, 20 ago 2026: 54 frames, y NINGUNO al reveal de marca.**
 * Salieron de sacar el **plano contenedor de Channel** (`nodes/regions.ts` → p4-channel):
 * 40 de su hold y 16 de su vuelo, menos 2 que le costó al push-in de logos pasar su
 * vuelo de entrada de 14 a 16. Motivo del recorte: la regla del 20 ago 2026 —*ninguna
 * parada puede quedarse sobre una pantalla que no se lee*—, y ese contenedor dejaba la
 * cámara 1,3 s sobre la 03.A con el cuerpo en 7 px.
 *
 * El reparto se decidió, y el criterio es que **los dos planos de énfasis ya están
 * en su tope y no se tocan**: el pivot en 90 frames (3,0 s) y el reveal en 108 (3,6 s).
 * Una primera versión les metía los 54 al reveal y lo dejaba en 5,4 s — se descartó por
 * eso. Los 54 fueron:
 *
 * - **30 al hold de los logos de OTAs** (138 → 168). Con el contenedor afuera ese es el
 *   plano protagonista del beat, el que tiene que frenar a alguien que pasa caminando
 * - **24 a los cinco holds cortos de la intro**, parejo: `b1` +5, `b2` +5, `b3` +5,
 *   `b4` +5, `b6` +4. Ninguno queda por encima del hold de énfasis (90)
 *
 * ⚠️ **Los holds de la intro se acortaron un 30 % el 18 ago 2026.** Se leía
 * lenta: el texto se lee en menos tiempo del que se le estaba dando. Los
 * vuelos entre beats subieron un 30 % para compensar — el plano dura menos,
 * pero llegar a él cuesta un poco más, así que el ritmo no se siente apurado.
 * La mecánica de revelado por color **no se tocó**.
 *
 * Los `holdFrames` **no son todos iguales a propósito**. Los momentos de
 * énfasis son largos (pivot, reveal de marca, PMS que abre, Agentes de IA que
 * cierra); los planos de una palabra son cortísimos; "Contexto perdido." es
 * corto y seco, como pide el guion.
 *
 * El ritmo fino es F6. Lo que ya es definitivo es la **forma**: abre y cierra
 * en el plano general, mismo encuadre y mismo zoom, para que el loop empalme
 * sin costura.
 */

/**
 * **Las paradas de un producto, generadas desde su tabla de regiones.**
 *
 * El zoom **no se elige**: sale de `zoomToFrame()` con el ancho y el alto de
 * la región. Es lo que garantiza las dos cosas que fallaban cuando cada
 * parada traía su número a mano — que el elemento entre entero y que el
 * cuerpo llegue a 30px en cuadro.
 *
 * El plano del nombre va aparte porque su restricción es otra: no encuadra una
 * caja, encuadra una palabra. Ver `NAME_ZOOM`.
 */
const regionStops = (node: string): readonly CameraStop[] =>
  (NODE_REGIONS[node] ?? []).map((r) => ({
    // `focusDy` corre el punto al que apunta la cámara dentro de la pieza. Sin esta
    // suma el campo era inerte: `focusH` cambiaba el zoom pero el encuadre quedaba
    // centrado en la pieza, así que toda pieza recortada perdía su título por arriba
    // y su última fila por abajo a la vez. El mundo tiene y positiva hacia abajo
    // (`Node.tsx` → `top: node.y`), así que un `focusDy` negativo sube el encuadre.
    at: { node, dy: r.dy + (r.focusDy ?? 0) },
    zoom: zoomToFrame(r),
    travelFrames: r.travelFrames,
    holdFrames: r.holdFrames,
    flight: r.flight,
    holdRotDeg: r.holdRotDeg,
    note: `${productById(node).name} — ${r.label}`,
  }));

export const CAMERA_PATH: readonly CameraStop[] = [
  // ── Apertura ────────────────────────────────────────────────────────
  { at: WORLD_CENTER, zoom: WIDE_SHOT_ZOOM, travelFrames: 0, holdFrames: 50, note: "Plano general — abre el loop" },

  // ── Intro: los cuatro dolores ───────────────────────────────────────
  { at: "b1-sistemas", zoom: 1.0, travelFrames: 26, holdFrames: 63, note: "Sistemas sueltos." },
  { at: "b2-planillas", zoom: 1.0, travelFrames: 22, holdFrames: 60, note: "Planillas que no se hablan" },
  { at: "b3-canales", zoom: 1.0, travelFrames: 22, holdFrames: 63, note: "Cada canal, un mundo aparte" },
  { at: "b4-contexto", zoom: 1.1, travelFrames: 18, holdFrames: 39, note: "Contexto perdido. — corto y seco" },

  // ── Intro: pivot y reveal ───────────────────────────────────────────
  // ⚠️ El `zoomDip` **no es decoración: es lo que hace posible el mapa nuevo.**
  //
  // Desde el 16 sep 2026 el eje del pivot está en x 3000 y `b4` en x 21000
  // (`coords.ts` → INTRO_NODES), así que este vuelo cruza 18.080 px de mundo en
  // 28 frames. A zoom ~1,0 eso barre **1566 px de pantalla por frame** —el cuadro
  // entero, casi dos veces— y se ve como un borrón, no como un movimiento.
  //
  // Con la cámara abierta a 0,30 en el medio del vuelo el pico baja a 986, que es
  // exactamente el que ya tenía el video en su clavado de apertura: el vuelo más
  // rápido sigue siendo aquél y éste no agrega un techo nuevo. Medido con
  // `scripts/paneo.ts`.
  //
  // El piso es **0,24**: por debajo el medio del vuelo cae bajo `LOD_FLOOR_ZOOM`
  // y el cierre de este archivo tira error con el número exacto. 0,22 lo rechaza.
  //
  // ⚠️ **Este `zoomDip` NO muestra el mapa, y no hay que venderlo como si lo hiciera.**
  // Una versión anterior de este comentario decía que la cámara "se abre y se ve la
  // maraña entera de nodos". Es falso, medido: a zoom 0,30 el cuadro abarca 6400×3600
  // px de mundo sobre un mundo de 30.120×17.140, o sea el **4,5 % del área**. Y en 13
  // de los 28 frames de este vuelo **no hay ningún nodo en cuadro**: la cámara cruza
  // vacío. Es compensación de un barrido, nada más — ver la deuda anotada al final de
  // los principios de motion en CLAUDE.md.
  { at: "b5-pivot", zoom: 0.95, travelFrames: 28, holdFrames: 90, flight: { zoomDip: 0.3 }, note: "Es hora de terminar con el caos — ÉNFASIS" },
  { at: "b6-puente", zoom: 1.2, travelFrames: 16, holdFrames: 26, note: "Conocé — una palabra, cortísimo" },
  { at: "b7-reveal", zoom: 1.0, travelFrames: 16, holdFrames: 108, note: "Reveal de marca — ÉNFASIS" },

  // ── Los 8 productos ────────────────────────────────────────────────
  // Cada uno: nombre (lejos) → tarjeta (lectura) → y los dos de énfasis
  // suman un plano de detalle. Los offsets apuntan a partes del nodo, no
  ...regionStops("p1-pms"),

  ...regionStops("p2-motor"),

  ...regionStops("p3-web"),

  ...regionStops("p4-channel"),

  // RMS · abre en el rail del PMS y sigue por sus 4 regiones del `.dc`.
  //
  // El plano del nombre gigante **se saca**: el rail con "RMS" encendido dice
  // lo mismo y además dice dónde estamos. Un cartel con el nombre del producto
  // es lo que hace cualquier video de software; el rail es lo que solo puede
  // hacer un all-in-one.
  ...regionStops("p5-rms"),

  ...regionStops("p6-crm"),

  ...regionStops("p7-erp"),

  // Agentes de IA · el cierre. 04.A equipo → 04.B conversación → 04.B log
  // del sistema (el mejor plano del video) → 04.C rutina.
  ...regionStops("p8-agentes"),

  // ── Convergencia y cierre · F5 ──────────────────────────────────────
  //
  // Estas cinco paradas NO son vuelos entre nodos: son la convergencia, donde el
  // mundo se reorganiza a la vista. Por eso no respetan la regla de 12-25 frames —
  // el movimiento acá **es** el evento narrativo, no un traslado.
  //
  // Hasta el 19 ago 2026 esto era **una sola parada de 522 frames** reservada para
  // una convergencia que no existía: 17,4 segundos de gris casi negro en un loop de
  // stand. La coreografía y el reparto de frames están en `converge.ts`; acá va solo
  // lo que hace la cámara, que es su otra mitad.
  //
  // ⚠️ Las duraciones tienen que coincidir con `PHASES` de `converge.ts`. No se
  // importan de allá porque `converge.ts` importa `coords.ts` e `idle.ts` y meterlo
  // en la cadena de `cameraPath.ts` cierra un ciclo; en cambio `assertConvergeMatches
  // Camera()` verifica que los dos digan lo mismo.

  // T1 · la cámara se abre y aparece la red entera.
  //
  // El zoom es **el del plano general**, no uno intermedio: el pedido es que *"los
  // caminos se vean TODOS a la vez"*, y con 0,115 —que fue el primer valor— entraba
  // el 60 % del mundo y los tramos de los bordes quedaban cortados. Que coincida con
  // el encuadre de apertura y de cierre no es repetición: es lo que convierte a la
  // convergencia en un paréntesis que abre y cierra sobre la misma imagen.
  {
    at: WORLD_CENTER,
    zoom: WIDE_SHOT_ZOOM,
    travelFrames: 58,
    holdFrames: 0,
    // ⚠️ **El arco bajó de −1250 a −1200 el 17 sep 2026, y no por una decisión de motion.**
    // El arco se mide en **píxeles de pantalla**, o sea `arc × zoom medio del vuelo`, y el
    // zoom medio lo fija en parte la parada anterior — `p8-agentes.routine-b`. Al pasar esa
    // parada a la pantalla real su zoom subió de 1,876 a 2,10, el zoom medio de este vuelo
    // pasó de 0,30 a 0,31 y los −1250 quedaron en 392 px de pantalla contra un tope de 378.
    //
    // Es exactamente lo que dejó anotado B1 —*cada pieza que deja de estar recortada mueve
    // su zoom y puede mover otras cosas*— y la segunda vez que pasa: el vuelo a Agentes ya
    // había tenido que bajar de 1020 a 988 por lo mismo. **Ajuste forzado, no elegido**: el
    // chequeo tira error y sin esto el repo no renderiza. Revisar cuando se trabaje el
    // motion en serio.
    flight: { zoomDip: 0.92, arc: -1200 },
    narrative: true,
    note: "F5·T1 — se abre y se revela la red: los 17 tramos con sus pulsos",
  },

  // T2 · el mazo se forma en el centro, y la cámara entra a verlo.
  {
    at: WORLD_CENTER,
    zoom: 0.42,
    travelFrames: 72,
    holdFrames: 0,
    narrative: true,
    note: "F5·T2 — los ocho afiches convergen y se apilan en mazo",
  },

  // T3 · el mazo se abre en roseta. La cámara se afloja para que entren enteros.
  {
    at: WORLD_CENTER,
    zoom: 0.3,
    travelFrames: 46,
    holdFrames: 0,
    narrative: true,
    note: "F5·T3 — el mazo se abre en pétalo",
  },

  // T4 · los pétalos se contraen y se apagan, y el mundo se lava a blanco.
  // Etapa propia: el logo NO comparte cuadro con la formación (`converge.ts`).
  {
    at: WORLD_CENTER,
    zoom: 0.34,
    travelFrames: 30,
    holdFrames: 0,
    narrative: true,
    note: "F5·T4 — el pétalo se contrae a 0 y el mundo se lava a #F9F9F9",
  },

  // T5 · el logotipo solo, sobre blanco.
  {
    at: WORLD_CENTER,
    zoom: 0.36,
    travelFrames: 42,
    holdFrames: 0,
    narrative: true,
    note: "F5·T5 — el logotipo en negro grafito sobre #F9F9F9",
  },

  // T6 · el blanco se va, los afiches vuelven, la cámara se abre al plano general.
  // **El último keyframe del video**: tiene que ser idéntico al primero.
  {
    at: WORLD_CENTER,
    zoom: WIDE_SHOT_ZOOM,
    travelFrames: 31,
    holdFrames: 0,
    narrative: true,
    note: "F5·T6 — vuelve el mapa · cierra el loop",
  },
];

export const CAMERA_KEYFRAMES = buildKeyframes(CAMERA_PATH);

/**
 * Frame en que la cámara **llega por primera vez** a cada nodo.
 *
 * Es lo que le dice al contenido cuándo revelarse: el texto de un plano no se
 * oscurece en el frame 0 del video, sino cuando la cámara aterriza ahí. Los
 * productos tienen varias paradas (nombre, tarjeta, detalle); acá va la
 * primera, que es cuando el plano entra en cuadro.
 */
export const firstArrivalFrame: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  let cursor = 0;
  for (const stop of CAMERA_PATH) {
    cursor += stop.travelFrames;
    const id = nodeIdOf(stop.at);
    if (id && !(id in out)) {
      out[id] = cursor;
    }
    cursor += stop.holdFrames;
  }
  return out;
})();

/**
 * **La ventana de una región en la línea de tiempo.**
 *
 * Todo lo que otra capa puede necesitar saber sobre una parada de contenido, en
 * un solo lugar: cuándo llega la cámara, cuánto se queda, a qué punto del mundo
 * apunta, con qué zoom, y si es la primera o la última región de su producto.
 *
 * Existe porque tres capas distintas lo necesitaban y cada una se lo estaba
 * recalculando: el contenido de la región (su reloj propio), el **fondo
 * desenfocado** (`Backdrop.tsx`, que tiene que saber qué pantalla poner y con
 * qué paralaje) y el **pulso mensajero** (`LivePath.tsx`, que sale del nodo
 * antes de que arranque el vuelo). Tres fuentes de verdad para la misma cuenta
 * es exactamente cómo se desincronizaron antes el encuadre y el contenido.
 *
 * ## Las ventanas de un mismo producto son contiguas
 *
 * `[arrival - travelFrames, arrival + holdFrames]` de una región termina justo
 * donde arranca la de la siguiente. Es lo que le permite al fondo quedarse
 * puesto durante todo el producto en vez de parpadear entre regiones.
 */
export type RegionWindow = {
  readonly node: string;
  readonly region: string;
  /** Frame en que la cámara aterriza. El reloj de la región cuenta desde acá. */
  readonly arrival: number;
  readonly travelFrames: number;
  readonly holdFrames: number;
  /** El punto del mundo al que apunta la cámara en esta parada. */
  readonly point: WorldPoint;
  /** El zoom del hold, que es el que calculó `framing.ts`. */
  readonly zoom: number;
  /** Índice de la región dentro de su producto, desde 0. */
  readonly indexInNode: number;
  /** Si es la primera región del producto (el plano del rail). */
  readonly isFirstOfNode: boolean;
  /** Si es la última: después de esta, la cámara se va a otro producto. */
  readonly isLastOfNode: boolean;
};

export const REGION_WINDOWS: readonly RegionWindow[] = (() => {
  const out: RegionWindow[] = [];
  const seenPerNode: Record<string, number> = {};
  let cursor = 0;

  for (const stop of CAMERA_PATH) {
    cursor += stop.travelFrames;
    const node = nodeIdOf(stop.at);
    const regions = node == null ? undefined : NODE_REGIONS[node];

    if (node && regions) {
      // Las paradas de un producto salen de `regionStops()`, así que llegan en
      // el orden de la tabla. El chequeo de `dy` es el cinturón: si alguien
      // agrega una parada suelta a mano sobre un nodo de producto, la desalinea
      // y conviene que se note acá y no tres capas más abajo.
      //
      // ⚠️ El punto tiene que reconstruirse **igual que en `regionStops()`**, con el
      // `focusDy` incluido. Al cablear el focusDy esta línea quedó comparando contra el
      // centro de la pieza, y las 26 regiones recortadas se caían del array **sin ruido**:
      // el render moría recién en `Wash.tsx`, tres capas más abajo, que es justo lo que
      // el cinturón quería evitar.
      const i = seenPerNode[node] ?? 0;
      const r = regions[i];
      const expectedY = nodeById(node).y + (r?.dy ?? 0) + (r?.focusDy ?? 0);
      if (r && Math.abs(resolvePoint(stop.at).y - expectedY) < 1) {
        seenPerNode[node] = i + 1;
        out.push({
          node,
          region: r.id,
          arrival: cursor,
          travelFrames: stop.travelFrames,
          holdFrames: stop.holdFrames,
          point: resolvePoint(stop.at),
          zoom: stop.zoom,
          indexInNode: i,
          isFirstOfNode: i === 0,
          isLastOfNode: i === regions.length - 1,
        });
      }
    }

    cursor += stop.holdFrames;
  }

  // **Ninguna región puede caerse del array en silencio.** El `if` de arriba descarta la
  // parada cuando el punto no coincide, y ese descarte no tenía voz: el síntoma aparecía
  // como un beat sin fondo, sin animación o sin lavado, según quién la buscara primero.
  // Si esta cuenta no cierra, el problema está en el `if`, no en el consumidor.
  const totalRegions = Object.values(NODE_REGIONS).reduce((n, rs) => n + rs.length, 0);
  if (out.length !== totalRegions) {
    throw new Error(
      `[world/cameraPath] REGION_WINDOWS quedó con ${out.length} de ${totalRegions} ` +
        `regiones. Alguna parada de producto no coincide con su fila de NODE_REGIONS y ` +
        `se descartó.`,
    );
  }

  return out;
})();

/**
 * Frame en que la cámara llega a **cada región**, con clave `"nodo.region"`.
 *
 * Cada plano arranca su animación cuando se lo está mirando, no cuando la
 * cámara entró al nodo: si las cuatro regiones de RMS contaran desde la
 * llegada al nodo, la última terminaría de animarse antes de que la cámara
 * llegue a verla.
 */
export const regionArrivalFrame: Record<string, number> = Object.fromEntries(
  REGION_WINDOWS.map((w) => [`${w.node}.${w.region}`, w.arrival]),
);

/**
 * La región que la cámara está mirando (o volando hacia) en este frame.
 *
 * Devuelve `null` en la intro, en el plano general y en la convergencia — los
 * tramos donde no hay una pieza de producto como sujeto.
 */
export const regionWindowAt = (frame: number): RegionWindow | null =>
  REGION_WINDOWS.find(
    (w) => frame >= w.arrival - w.travelFrames && frame <= w.arrival + w.holdFrames,
  ) ?? null;

// ─────────────────────────────────────────────────────────────────────────
// Verificación del recorrido
// ─────────────────────────────────────────────────────────────────────────

const travelTotal = CAMERA_PATH.reduce((a, s) => a + s.travelFrames, 0);
const holdTotal = CAMERA_PATH.reduce((a, s) => a + s.holdFrames, 0);

/**
 * Frames de vuelo **entre nodos**, sin contar la convergencia.
 *
 * Se filtra por `narrative` y no por posición: la convergencia pasó de una parada a
 * cinco el 19 ago 2026, y un `slice(0, -1)` habría seguido contando cuatro de ellas
 * como si fueran traslados.
 */
const nodeTravelTotal = CAMERA_PATH.filter((s) => !s.narrative).reduce(
  (a, s) => a + s.travelFrames,
  0,
);

export const PATH_STATS = {
  stops: CAMERA_PATH.length,
  totalFrames: travelTotal + holdTotal,
  travelTotal,
  holdTotal,
  /** Ratio hold:vuelo entre nodos. La referencia pide ≥ 4:1. */
  holdToTravelRatio: holdTotal / nodeTravelTotal,
  minZoom: Math.min(...CAMERA_PATH.map((s) => s.zoom)),
  maxZoom: Math.max(...CAMERA_PATH.map((s) => s.zoom)),
  /** Rango de zoom del video. La referencia mide 53×. */
  zoomRange: Math.max(...CAMERA_PATH.map((s) => s.zoom)) / Math.min(...CAMERA_PATH.map((s) => s.zoom)),
} as const;

/**
 * El recorrido tiene que durar exactamente lo que dura el video.
 *
 * Si sobra, la cámara se queda clavada en la última parada — y como el último
 * keyframe es el que empalma con el frame 0, el loop se rompe sin que se note
 * hasta verlo repetir. Si falta, la convergencia queda cortada.
 */
if (PATH_STATS.totalFrames !== VIDEO_DURATION_FRAMES) {
  throw new Error(
    `[world/cameraPath] El recorrido dura ${PATH_STATS.totalFrames} frames y el video ${VIDEO_DURATION_FRAMES}. ` +
      `Sobran/faltan ${PATH_STATS.totalFrames - VIDEO_DURATION_FRAMES}. Ajustá travelFrames/holdFrames.`,
  );
}

/**
 * **Los vuelos complejos, verificados.** Tres reglas, las tres con síntoma
 * conocido si se rompen:
 *
 * 1. **El medio del vuelo no baja del piso de detalle.** Si baja, `ProductNode`
 *    cambia la región por el afiche del producto dos o tres frames y parpadea
 * 2. **`rollDeg` no pasa de 90.** Más que eso el cuadro pasa por el "de cabeza"
 * 3. **Un vuelo con `flight` dura al menos 10 frames.** Con menos, el keyframe
 *    del medio queda pegado a una punta y el giro se convierte en un salto
 * 4. **El arco no saca el contenido del cuadro.** Un `arc` está en unidades de
 *    mundo, así que lo que se ve depende del zoom del medio del vuelo: 2600 px de
 *    arco a zoom 0,32 son 832 px de pantalla, o sea que el desvío es más grande
 *    que media pantalla y el cuadro queda vacío. Pasó exactamente eso en el primer
 *    vuelo de entrada a Agentes de IA, y el still lo mostró: el mundo girado 90°,
 *    correcto, y los afiches asomando cortados por el borde izquierdo. El tope es
 *    35 % del alto del cuadro
 */
/** Cuánto puede desviar un arco en píxeles de cuadro. 35 % del alto. */
const MAX_ARC_SCREEN_PX = FRAME_H * 0.35;

const FLIGHT_PROBLEMS: readonly string[] = (() => {
  const out: string[] = [];
  CAMERA_PATH.forEach((stop, i) => {
    const f = stop.flight;
    if (!f || i === 0) return;
    const prev = CAMERA_PATH[i - 1];
    const midZoom = flightMidZoom(prev.zoom, stop.zoom, f);
    const where = `parada ${i} (${stop.note ?? stop.at})`;

    if (midZoom < LOD_FLOOR_ZOOM) {
      out.push(
        `${where}: el medio del vuelo cae a zoom ${midZoom.toFixed(3)}, por debajo del piso de ` +
          `detalle (${LOD_FLOOR_ZOOM}). Subí zoomDip a ≥ ${(LOD_FLOOR_ZOOM / Math.sqrt(prev.zoom * stop.zoom)).toFixed(2)}.`,
      );
    }
    if (Math.abs(f.rollDeg ?? 0) > 90) {
      out.push(`${where}: rollDeg ${f.rollDeg}° pasa el tope de 90°.`);
    }
    if (stop.travelFrames < 10) {
      out.push(
        `${where}: ${stop.travelFrames} frames de vuelo son pocos para un vuelo con flight. ` +
          `El keyframe del medio queda pegado a una punta y el giro se lee como un salto.`,
      );
    }
    const arcPx = Math.abs(f.arc ?? 0) * midZoom;
    if (arcPx > MAX_ARC_SCREEN_PX) {
      out.push(
        `${where}: el arco de ${f.arc} px de mundo son ${Math.round(arcPx)} px de pantalla a ` +
          `zoom ${midZoom.toFixed(2)}, sobre un tope de ${Math.round(MAX_ARC_SCREEN_PX)}. ` +
          `El contenido se va de cuadro a mitad de vuelo. Bajá arc a ` +
          `≤ ${Math.round(MAX_ARC_SCREEN_PX / midZoom)}.`,
      );
    }
  });
  return out;
})();

/**
 * **Toda parada aterriza en 0° o ±90° exactos.**
 *
 * El tipo ya lo restringe, pero el tipo no cubre el caso de un `holdRotDeg` que llegue de
 * datos —de la tabla de regiones, por ejemplo— así que se verifica igual. Un hold en 43°
 * remuestrea cada glifo y el texto hierve durante los segundos que dura la parada.
 */
const ROT_PROBLEMS: readonly string[] = CAMERA_PATH.flatMap((stop, i) => {
  const rot = stop.holdRotDeg ?? 0;
  return rot === 0 || rot === 90 || rot === -90
    ? []
    : [`parada ${i} (${stop.note ?? ""}): holdRotDeg ${rot}° no es 0 ni ±90 exactos.`];
});

if (ROT_PROBLEMS.length > 0) {
  throw new Error(
    `[world/cameraPath] ${ROT_PROBLEMS.length} parada(s) con rotación de hold inválida:` +
      `
  ` +
      ROT_PROBLEMS.join(`
  `),
  );
}

if (FLIGHT_PROBLEMS.length > 0) {
  throw new Error(
    `[world/cameraPath] ${FLIGHT_PROBLEMS.length} vuelo(s) mal declarado(s):\n  ` +
      FLIGHT_PROBLEMS.join("\n  "),
  );
}

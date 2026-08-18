import { Easing, interpolate } from "remotion";
import { WIDE_SHOT_ZOOM, WORLD_CENTER, nodeById } from "./coords";
import { NAME_DY, NAME_FONT_SIZE, NODE_REGIONS } from "./nodes/regions";
import { USABLE_H, USABLE_W, zoomToFrame } from "./framing";
import { productById } from "./nodes/products";
import { VIDEO_DURATION_FRAMES } from "./idle";
import { PRODUCT_LAYOUT } from "./nodes/ProductNode";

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
  /** Un easing por tramo: `frames.length - 1` entradas. */
  readonly easings: ((t: number) => number)[];
};

/**
 * Expande las paradas a keyframes, acumulando vuelo + hold.
 *
 * Cada parada aporta dos: la llegada y el final del push-in.
 */
export const buildKeyframes = (stops: readonly CameraStop[]): CameraKeyframes => {
  const frames: number[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  const zooms: number[] = [];
  const easings: ((t: number) => number)[] = [];

  let cursor = 0;

  stops.forEach((stop, i) => {
    const p = resolvePoint(stop.at);

    cursor += stop.travelFrames;

    if (i > 0) {
      easings.push(EASE_TRAVEL);
    }

    frames.push(cursor);
    xs.push(p.x);
    ys.push(p.y);
    zooms.push(stop.zoom);

    if (stop.holdFrames > 0) {
      easings.push(EASE_PUSH_IN);
      cursor += stop.holdFrames;
      frames.push(cursor);
      // Mismo punto y mismo zoom: durante el hold la cámara está quieta.
      xs.push(p.x);
      ys.push(p.y);
      zooms.push(stop.zoom * pushInFactor(stop.holdFrames));
    }
  });

  return { frames, xs, ys, zooms, easings };
};

export type CameraState = {
  readonly x: number;
  readonly y: number;
  readonly zoom: number;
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
    holding: isHolding(frame),
  };
};

// ─────────────────────────────────────────────────────────────────────────
// El recorrido
// ─────────────────────────────────────────────────────────────────────────

/**
 * Zoom de los planos de **una sola palabra** — el nombre del producto, enorme
 * (`docs/11-motion-spec.md`). La cámara lo ve de lejos y de refilón: son los
 * holds más cortos del video.
 */
const Z_NAME = 0.35;

/** Zoom de lectura: la tarjeta del producto entera, legible. */
const Z_CARD = 1.1;

/**
 * Zoom de **detalle**: una fila, un número. Es el extremo alto del rango.
 *
 * Con el plano general en ~0,107, esto da un rango de ~41× — el de la
 * referencia es 53×. El extremo bajo no se elige: sale de cuánto mide el
 * mundo (`WIDE_SHOT_ZOOM` en `coords.ts`).
 */
const Z_DETAIL = 4.4;

/**
 * Zoom de **escena**: las regiones intermedias del `.dc` — calendarios,
 * modales, gráficos, flujos.
 *
 * Más abierto que la tarjeta porque son piezas anchas: el selector de rango de
 * Channel mide 1200 px con sus dos calendarios y el panel de propagación al
 * lado. A 0,82 entra completo dentro de la zona segura.
 */
const Z_SCENE = 0.66;

/**
 * El recorrido.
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
    at: { node, dy: r.dy },
    zoom: zoomToFrame(r),
    travelFrames: r.travelFrames,
    holdFrames: r.holdFrames,
    note: `${productById(node).name} — ${r.label}`,
  }));

/**
 * **El plano de una sola palabra.**
 *
 * Se calcula para que la línea más larga entre **completa** con los márgenes
 * del manual. Las que mandan son "Motor de Reservas" y "Channel Manager"; si
 * el zoom se calibra con una corta, esas dos se salen de cuadro y se ven dos
 * letras, que es exactamente lo que pasaba.
 *
 * El ancho de una línea se estima con el factor de avance de Work Sans en
 * SemiBold. La estimación es **deliberadamente generosa**: sobrar margen en un
 * plano de una palabra no se nota, faltar se nota siempre.
 *
 * ⚠️ El primer valor fue 0,54 em y **estaba mal**. Es el avance de la minúscula
 * media; los nombres de producto van en mayúsculas, y una mayúscula de Work
 * Sans SemiBold mide ~0,72 em. Con 0,54, "RMS" salía a zoom 1,30 y se comía la
 * S contra el borde derecho — el mismo síntoma de "solo se ven dos letras" que
 * se reportó de "Reservas". Medido sobre el still: el ancho real daba ≥0,67 em
 * por carácter. 0,80 deja margen por encima de eso.
 */
const CHAR_ADVANCE = 0.8;

export const nameZoom = (nameLines: readonly string[]): number => {
  const longest = Math.max(...nameLines.map((l) => l.length));
  const widthWorld = longest * CHAR_ADVANCE * NAME_FONT_SIZE;
  const heightWorld = nameLines.length * NAME_FONT_SIZE * 1.02;
  return Math.min(USABLE_W / widthWorld, USABLE_H / heightWorld);
};

const nameStop = (node: string, travelFrames: number, holdFrames: number): CameraStop => {
  const p = productById(node);
  return {
    at: { node, dy: NAME_DY },
    zoom: nameZoom(p.nameLines),
    travelFrames,
    holdFrames,
    note: `${p.name} — nombre`,
  };
};

export const CAMERA_PATH: readonly CameraStop[] = [
  // ── Apertura ────────────────────────────────────────────────────────
  { at: WORLD_CENTER, zoom: WIDE_SHOT_ZOOM, travelFrames: 0, holdFrames: 60, note: "Plano general — abre el loop" },

  // ── Intro: los cuatro dolores ───────────────────────────────────────
  { at: "b1-sistemas", zoom: 1.0, travelFrames: 20, holdFrames: 100, note: "Sistemas sueltos." },
  { at: "b2-planillas", zoom: 1.0, travelFrames: 16, holdFrames: 110, note: "Planillas que no se hablan" },
  { at: "b3-canales", zoom: 1.0, travelFrames: 16, holdFrames: 100, note: "Cada canal, un mundo aparte" },
  { at: "b4-contexto", zoom: 1.1, travelFrames: 14, holdFrames: 45, note: "Contexto perdido. — corto y seco" },

  // ── Intro: pivot y reveal ───────────────────────────────────────────
  { at: "b5-pivot", zoom: 0.95, travelFrames: 22, holdFrames: 150, note: "Es hora de terminar con el caos — ÉNFASIS" },
  { at: "b6-puente", zoom: 1.2, travelFrames: 12, holdFrames: 30, note: "Conocé — una palabra, cortísimo" },
  { at: "b7-reveal", zoom: 1.0, travelFrames: 12, holdFrames: 175, note: "Reveal de marca — ÉNFASIS" },

  // ── Los 8 productos ────────────────────────────────────────────────
  // Cada uno: nombre (lejos) → tarjeta (lectura) → y los dos de énfasis
  // suman un plano de detalle. Los offsets apuntan a partes del nodo, no
  // a su centro: ver PRODUCT_LAYOUT en nodes/ProductNode.tsx.
  { at: { node: "p1-pms", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 25, holdFrames: 45, note: "PMS — nombre" },
  { at: { node: "p1-pms", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 85, note: "PMS — tarjeta" },
  { at: { node: "p1-pms", dy: PRODUCT_LAYOUT.detailDy }, zoom: Z_DETAIL, travelFrames: 14, holdFrames: 110, note: "PMS — detalle · ÉNFASIS (abre)" },

  { at: { node: "p2-motor", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 20, holdFrames: 35, note: "Motor de Reservas — nombre" },
  { at: { node: "p2-motor", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 82, note: "Motor de Reservas — tarjeta" },
  { at: { node: "p2-motor", dy: PRODUCT_LAYOUT.sceneDy }, zoom: Z_SCENE, travelFrames: 14, holdFrames: 173, note: "Motor — escenarios, el agente cotizando y el flujo · ÉNFASIS" },

  { at: { node: "p3-web", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 22, holdFrames: 30, note: "Página Web — nombre" },
  { at: { node: "p3-web", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 95, note: "Página Web — tarjeta" },
  { at: { node: "p3-web", dy: PRODUCT_LAYOUT.sceneDy }, zoom: Z_SCENE, travelFrames: 14, holdFrames: 180, note: "Página Web — el sitio por módulos, el embudo y el flujo" },

  { at: { node: "p4-channel", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 20, holdFrames: 30, note: "Channel Manager — nombre" },
  { at: { node: "p4-channel", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 72, note: "Channel Manager — tarjeta" },
  { at: { node: "p4-channel", dy: PRODUCT_LAYOUT.sceneDy }, zoom: Z_SCENE, travelFrames: 14, holdFrames: 201, note: "Channel Manager — sincronizar masivamente y el flujo · ÉNFASIS" },

  // RMS · abre en el rail del PMS y sigue por sus 4 regiones del `.dc`.
  //
  // El plano del nombre gigante **se saca**: el rail con "RMS" encendido dice
  // lo mismo y además dice dónde estamos. Un cartel con el nombre del producto
  // es lo que hace cualquier video de software; el rail es lo que solo puede
  // hacer un all-in-one.
  ...regionStops("p5-rms"),

  { at: { node: "p6-crm", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 20, holdFrames: 30, note: "CRM Hotelero — nombre" },
  { at: { node: "p6-crm", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 95, note: "CRM Hotelero — tarjeta" },
  { at: { node: "p6-crm", dy: PRODUCT_LAYOUT.sceneDy }, zoom: Z_SCENE, travelFrames: 14, holdFrames: 145, note: "CRM — se abre el hilo, se asigna, se elige plantilla" },

  { at: { node: "p7-erp", dy: PRODUCT_LAYOUT.nameDy }, zoom: Z_NAME, travelFrames: 22, holdFrames: 30, note: "ERP — nombre" },
  { at: { node: "p7-erp", dy: PRODUCT_LAYOUT.cardDy }, zoom: Z_CARD, travelFrames: 12, holdFrames: 90, note: "ERP y POS — las dos tarjetas: saldos e inventario del bar" },
  { at: { node: "p7-erp", dy: PRODUCT_LAYOUT.sceneDy }, zoom: Z_SCENE, travelFrames: 14, holdFrames: 175, note: "ERP y POS — la venta baja el stock y cae en la caja" },

  // Agentes de IA · el cierre. 04.A equipo → 04.B conversación → 04.B log
  // del sistema (el mejor plano del video) → 04.C rutina.
  nameStop("p8-agentes", 20, 40),
  ...regionStops("p8-agentes"),

  // ── Convergencia y cierre ───────────────────────────────────────────
  // Este NO es un vuelo entre nodos: es la convergencia (F5), donde el mundo
  // se reorganiza a la vista. Por eso su travel es largo y no respeta la
  // regla de 12-25 frames — el movimiento acá es el evento narrativo, no un
  // traslado.
  {
    at: WORLD_CENTER,
    zoom: WIDE_SHOT_ZOOM,
    travelFrames: 344,
    holdFrames: 0,
    note: "Convergencia → plano general · cierra el loop",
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
 * Frame en que la cámara llega a **cada región**, con clave `"nodo.region"`.
 *
 * Cada plano arranca su animación cuando se lo está mirando, no cuando la
 * cámara entró al nodo: si las cuatro regiones de RMS contaran desde la
 * llegada al nodo, la última terminaría de animarse antes de que la cámara
 * llegue a verla.
 */
export const regionArrivalFrame: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  let cursor = 0;
  for (const stop of CAMERA_PATH) {
    cursor += stop.travelFrames;
    const node = nodeIdOf(stop.at);
    if (node) {
      const regions = NODE_REGIONS[node];
      if (regions) {
        // El primer stop de un nodo con regiones es el nombre; los que siguen
        // van en el orden de la tabla.
        const seen = Object.keys(out).filter((k) => k.startsWith(`${node}.`)).length;
        const r = regions[seen];
        if (r && Math.abs(resolvePoint(stop.at).y - (nodeById(node).y + r.dy)) < 1) {
          out[`${node}.${r.id}`] = cursor;
        }
      }
    }
    cursor += stop.holdFrames;
  }
  return out;
})();

// ─────────────────────────────────────────────────────────────────────────
// Verificación del recorrido
// ─────────────────────────────────────────────────────────────────────────

const travelTotal = CAMERA_PATH.reduce((a, s) => a + s.travelFrames, 0);
const holdTotal = CAMERA_PATH.reduce((a, s) => a + s.holdFrames, 0);

/** Frames de vuelo entre nodos, sin contar la convergencia final. */
const nodeTravelTotal = CAMERA_PATH.slice(0, -1).reduce((a, s) => a + s.travelFrames, 0);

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

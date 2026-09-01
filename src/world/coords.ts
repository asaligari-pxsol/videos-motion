import { productRamps, videoConfig } from "../tokens";
import type { ProductKey } from "../tokens";

/**
 * **El mundo** — dónde vive cada nodo (`docs/11-motion-spec.md`, ARQUITECTURA).
 *
 * El video no son escenas encadenadas: es un lienzo donde todos los nodos
 * coexisten y la cámara los recorre. Este archivo es el mapa, y es la única
 * fuente de verdad de las posiciones — `camera.ts` apunta acá por id, nunca
 * repite coordenadas.
 *
 * ## Sistema de coordenadas
 *
 * Origen arriba-izquierda, `x` a la derecha, `y` hacia abajo. Un nodo se
 * ancla por su **centro**: la cámara que apunta a `(x, y)` deja ese punto en
 * el centro del cuadro.
 *
 * A zoom 1 un nodo ocupa el cuadro completo (1080×1920), así que la
 * separación entre nodos vecinos (~2400 px) es un poco más que el ancho de
 * dos cuadros: se ven separados en el plano general y no se pisan.
 *
 * ## Por qué el mundo mide ~9800 × ~8300 y no 20000 × 20000
 *
 * El spec tiraba 20000 como orden de magnitud. Con 15 nodos y 2400 de
 * separación no hace falta tanto, y conviene que sea chico: Chrome tilea o
 * descarta capas compositadas de más de ~16384 px. Mientras el contenedor de
 * la cámara no pinte nada (tamaño cero, hijos en absoluto — ver `Camera.tsx`)
 * el límite no aplica, pero no tiene sentido acercarse al borde sin motivo.
 */

/** Un punto del mundo. */
export type WorldPoint = {
  readonly x: number;
  readonly y: number;
};

export type WorldNode = WorldPoint & {
  readonly id: string;
  /** Etiqueta legible — se usa en el preview del rig y en el Studio. */
  readonly label: string;
  /** Color de referencia, solo para el preview de cajas del rig (F1). */
  readonly previewColor: string;
};

// ─────────────────────────────────────────────────────────────────────────
// Separaciones base
// ─────────────────────────────────────────────────────────────────────────

/** Separación horizontal típica entre nodos vecinos. */
const STEP_X = 2400;

/**
 * Separación vertical entre filas.
 *
 * ⚠️ **Tiene que ser mayor que el alto de un nodo (1920).** Con 2200 quedan
 * 280 px de aire entre filas. La primera versión de este mapa usaba pasos de
 * 600–1100 y los nodos 5, 6 y 7 se montaban unos encima de otros — invisible
 * mirando un nodo de cerca, obvio en el plano general.
 */
const STEP_Y = 2200;

// ─────────────────────────────────────────────────────────────────────────
// Los 7 nodos de intro
// ─────────────────────────────────────────────────────────────────────────

/**
 * Los cuatro dolores bajan en diagonal hacia la derecha — el recorrido se
 * siente como que se va enredando, que es exactamente lo que dice el copy
 * ("sistemas sueltos", "no se hablan entre sí"). El pivot rompe la diagonal
 * y baja en vertical hacia el logo: el relato se endereza.
 */
const AXIS_X = STEP_X * 2;

export const INTRO_NODES = [
  { id: "b1-sistemas", label: "Sistemas sueltos.", x: 0, y: 0, previewColor: "#1A1A1A" },
  { id: "b2-planillas", label: "Planillas que no se hablan.", x: STEP_X, y: 300, previewColor: "#1A1A1A" },
  { id: "b3-canales", label: "Cada canal, un mundo aparte.", x: STEP_X * 2, y: 900, previewColor: "#1A1A1A" },
  { id: "b4-contexto", label: "Contexto perdido.", x: STEP_X * 3, y: 1500, previewColor: "#000000" },
  { id: "b5-pivot", label: "Es hora de terminar con el caos.", x: AXIS_X, y: STEP_Y * 2, previewColor: "#D20A11" },
  { id: "b6-puente", label: "Conocé", x: AXIS_X, y: STEP_Y * 3, previewColor: "#1A1A1A" },
  { id: "b7-reveal", label: "PXSOL", x: AXIS_X, y: STEP_Y * 4, previewColor: "#F9F9F9" },
] as const satisfies readonly WorldNode[];

// ─────────────────────────────────────────────────────────────────────────
// Los 8 nodos de producto
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Una sola fila de ocho**, de izquierda a derecha.
 *
 * El orden es el narrativo de Edición (`docs/03-beats.md` §2), intacto:
 * PMS → Motor → Web → Channel → RMS → CRM → ERP → Agentes de IA.
 *
 * ## Por qué dejó de ser dos filas en serpentina (cuadro horizontal)
 *
 * La serpentina —dos filas de cuatro, la segunda de derecha a izquierda— existía
 * para que el recorrido fuera una S continua en un cuadro **vertical**. En 1920×1080
 * ese layout es justo el problema: apilaba `PRODUCT_ROW_GAP` (7600 px) de alto sobre
 * un mundo que ya era más del doble de alto que ancho, y el plano general —que abre y
 * cierra el loop— quedaba con el contenido en el 21,3 % del ancho y 39 % de cuadro
 * vacío **de cada lado**. Medido sobre el frame 0 del primer render horizontal.
 *
 * Con una fila el mundo pasa de 11.760×24.740 a 30.480×17.140, o sea de relación
 * 0,475 a **1,778 — la del cuadro**, y el plano general usa 87,7 % de los dos ejes.
 * `WIDE_SHOT_ZOOM` sube de 0,0383 a 0,0553: los nodos se ven **44 % más grandes**.
 *
 * El orden de las paradas de `CAMERA_PATH` no cambia. Lo que cambia es que la cámara
 * ya no vuelve: va a la derecha los ocho productos, y el regreso al centro pasa a ser
 * parte del vuelo de convergencia (F5·T1), que ya era el movimiento más grande del
 * video.
 */
/**
 * Separación horizontal entre productos — **más ancha que la de la intro**.
 *
 * Los nombres son enormes (400 px de mundo), así que a zoom 0,35 el nombre del
 * producto vecino asomaba por el borde del cuadro y se leía como una letra
 * suelta cortada. Con 3000 quedaba fuera con margen, y 3960 más todavía.
 *
 * ## Por qué 3960 y no un número redondo (cuadro horizontal)
 *
 * Sale de resolver, no de elegir. Con los ocho productos en **una fila** el mundo
 * mide `2760 + 7 × PRODUCT_STEP_X` de ancho por 17.140 de alto, y el valor que
 * iguala esa relación con la del cuadro (1920/1080 = 1,778) es 3960. A ese número
 * el plano general usa **87,7 % de los dos ejes**.
 */
const PRODUCT_STEP_X = 3960;
/**
 * La primera fila de productos arranca **bien lejos del bloque de intro**.
 *
 * A zoom 0,35 el cuadro abarca ~5500 px de mundo de alto, así que el nodo del
 * reveal de marca (`b7`) entraba por el borde superior cortado al mitad
 * mientras la cámara miraba el nombre de un producto. Se leía como un error,
 * no como "se ve el mapa".
 */
const PRODUCT_ROW_1_Y = STEP_Y * 5 + 3000;
const PRODUCT_X0 = 600;

export type ProductNode = WorldNode & {
  readonly product: ProductKey;
};

export const PRODUCT_NODES = [
  { id: "p1-pms", product: "pms", label: "PMS", x: PRODUCT_X0, y: PRODUCT_ROW_1_Y },
  { id: "p2-motor", product: "motor", label: "Motor de Reservas", x: PRODUCT_X0 + PRODUCT_STEP_X, y: PRODUCT_ROW_1_Y },
  { id: "p3-web", product: "web", label: "Página Web", x: PRODUCT_X0 + PRODUCT_STEP_X * 2, y: PRODUCT_ROW_1_Y },
  { id: "p4-channel", product: "channel", label: "Channel Manager", x: PRODUCT_X0 + PRODUCT_STEP_X * 3, y: PRODUCT_ROW_1_Y },
  { id: "p5-rms", product: "rms", label: "RMS", x: PRODUCT_X0 + PRODUCT_STEP_X * 4, y: PRODUCT_ROW_1_Y },
  { id: "p6-crm", product: "crm", label: "CRM Hotelero", x: PRODUCT_X0 + PRODUCT_STEP_X * 5, y: PRODUCT_ROW_1_Y },
  { id: "p7-erp", product: "erp", label: "ERP", x: PRODUCT_X0 + PRODUCT_STEP_X * 6, y: PRODUCT_ROW_1_Y },
  { id: "p8-agentes", product: "agentes", label: "Agentes de IA", x: PRODUCT_X0 + PRODUCT_STEP_X * 7, y: PRODUCT_ROW_1_Y },
].map((n) => ({ ...n, previewColor: productRamps[n.product as ProductKey].base })) as readonly ProductNode[];

/** Todos los nodos del mundo, en orden de recorrido. */
export const ALL_NODES: readonly WorldNode[] = [...INTRO_NODES, ...PRODUCT_NODES];

/** Índice de un nodo por id — la fase del idle motion sale de acá. */
export const nodeIndex = (id: string): number =>
  ALL_NODES.findIndex((n) => n.id === id);

/** Un nodo por id. Explota si no existe: un id mal escrito es un bug, no un caso. */
export const nodeById = (id: string): WorldNode => {
  const found = ALL_NODES.find((n) => n.id === id);
  if (!found) {
    throw new Error(`[world] No existe el nodo "${id}". Ids válidos: ${ALL_NODES.map((n) => n.id).join(", ")}`);
  }
  return found;
};

// ─────────────────────────────────────────────────────────────────────────
// El plano general — abre y cierra el video
// ─────────────────────────────────────────────────────────────────────────

/**
 * Cuánto aire dejar alrededor del mapa en el plano general, como fracción
 * del lado. Sin esto los nodos de los bordes quedan pegados al cuadro.
 */
const WIDE_SHOT_PADDING = 0.14;

/**
 * Media caja de cada tipo de nodo.
 *
 * ⚠️ **No son iguales.** Un plano de intro ocupa un cuadro (1080×1920); un
 * nodo de producto apila el nombre sobre la tarjeta y mide 2400×2900. Usar la
 * medida del de intro para los dos dejaba el plano general recortando los
 * productos, y corría el centro del mundo.
 */
const INTRO_HALF = { w: videoConfig.width / 2, h: videoConfig.height / 2 };
const PRODUCT_HALF = { w: 1200, h: 2600 };

const halfOf = (id: string) =>
  id.startsWith("p") ? PRODUCT_HALF : INTRO_HALF;

export const worldBounds = {
  minX: Math.min(...ALL_NODES.map((n) => n.x - halfOf(n.id).w)),
  maxX: Math.max(...ALL_NODES.map((n) => n.x + halfOf(n.id).w)),
  minY: Math.min(...ALL_NODES.map((n) => n.y - halfOf(n.id).h)),
  maxY: Math.max(...ALL_NODES.map((n) => n.y + halfOf(n.id).h)),
} as const;

export const worldSize = {
  width: worldBounds.maxX - worldBounds.minX,
  height: worldBounds.maxY - worldBounds.minY,
} as const;

/** El centro del mapa. Es a donde apunta el plano general y la convergencia. */
export const WORLD_CENTER: WorldPoint = {
  x: (worldBounds.minX + worldBounds.maxX) / 2,
  y: (worldBounds.minY + worldBounds.maxY) / 2,
};

/**
 * Zoom que hace entrar el mapa completo en el cuadro.
 *
 * **Este es el encuadre del frame 0 y del último frame** — el video abre y
 * cierra acá para que el loop empalme sin costura (`docs/03-beats.md` §1,
 * decisión del 18 ago 2026). Se calcula, no se hardcodea: si mañana se mueve
 * un nodo, el plano general sigue encuadrando bien solo.
 */
export const WIDE_SHOT_ZOOM = Math.min(
  videoConfig.width / (worldSize.width * (1 + WIDE_SHOT_PADDING)),
  videoConfig.height / (worldSize.height * (1 + WIDE_SHOT_PADDING)),
);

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
 * A zoom 1 un nodo ocupa el cuadro completo (1920×1080). Las separaciones no
 * son una sola: la diagonal de la intro va de a `INTRO_STEP_X` 7000 (3,6
 * cuadros), la columna del pivot baja de a 1900 (1,8 altos de cuadro) y los
 * productos se reparten de a `PRODUCT_STEP_X` 3960 (2,1 cuadros). En los tres
 * casos alcanza para que se vean separados en el plano general y no se pisen.
 *
 * ## Cuánto mide el mundo, y por qué no se elige el número
 *
 * **30.120 × 17.140** — relación 1,757, casi la del cuadro (1,778). No está
 * escrito en ningún lado: sale de `worldBounds`, o sea de dónde quedaron los
 * nodos, y por eso conviene leerlo de ahí y no de este comentario. Los dos
 * bordes los fijan nodos de producto: `p1-pms` por izquierda (600 − 1200 =
 * −600) y `p8-agentes` por derecha (28.320 + 1200 = 29.520).
 *
 * ⚠️ **Este párrafo decía "~9800 × ~8300" y quedó viejo en el reflow a
 * apaisado del 16 sep 2026**, cuando los productos pasaron a una sola fila de
 * ocho y la diagonal de la intro se abrió a 7000. La cifra vieja no era
 * inofensiva: sugiere que el centro del mundo está cerca de x 4900 cuando en
 * realidad está en **x 14.460**, y con ese número a la vista "correr la
 * columna del pivot al centro-derecha" se traduce a valores que la corren a la
 * izquierda. Si se vuelve a mover un nodo, este bloque se actualiza o se borra.
 *
 * El spec tiraba 20000 como orden de magnitud y la primera versión de este mapa
 * se quedaba corta a propósito, porque Chrome tilea o descarta capas
 * compositadas de más de ~16384 px. **El ancho de hoy pasa ese límite**, así
 * que la excepción dejó de ser un margen y pasó a ser la razón por la que esto
 * funciona: mientras el contenedor de la cámara no pinte nada (tamaño cero,
 * hijos en absoluto — ver `Camera.tsx`), el límite no aplica. Si alguna vez ese
 * contenedor pinta algo, el síntoma va a aparecer acá primero.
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
 *
 * ## La diagonal se abrió al ancho del mundo (16 sep 2026)
 *
 * Los pasos eran `STEP_X` (2400) y el eje vertical caía en `STEP_X * 2`, o sea
 * que los siete nodos vivían entre x 0 y 7200 de un mundo de 30.480 de ancho.
 * **Medido sobre el frame 0:** los siete caían entre x 171 y 569 del cuadro
 * —el 21 % izquierdo—, cinco de las ocho columnas de una grilla 8×4 daban
 * cobertura 0,00 exacto, y la banda del medio (media pantalla de alto) daba
 * 0,07 %, que era sólo la línea del camino pasando.
 *
 * Ahora el bloque arranca en `INTRO_X0` 3000, el paso de la diagonal es **7000**
 * y el eje del pivot cae en **6000**: la intro abarca del x 327 al 1487 del
 * cuadro —1160 px en vez de 398— y la distancia media de un punto cualquiera del
 * cuadro al contenido más cercano baja de **163 a 96 px**.
 *
 * El `INTRO_X0` no es cosmético. Con el bloque pegado al borde (x0 = 0) el mismo
 * reparto daba 103 px de media en vez de 96, porque la intro quedaba encimada
 * sobre el arranque de la fila de productos y desperdiciaba la franja derecha.
 * Correrlo 3000 no cuesta velocidad de vuelo —los pasos no cambian— y deja el
 * vuelo de cierre en 6720 px, prácticamente el de antes de todo esto (6700).
 *
 * ⚠️ **El eje del pivot vuelve a la izquierda, y eso es deliberado.** Con la
 * columna a la derecha (o sea siguiendo a la diagonal) el reparto daba casi
 * igual, pero el vuelo que cierra la intro —`b7` → `p1-pms`— pasaba a barrer
 * **1906 px de pantalla por frame**. Acá el tirón cae en el vuelo del pivot,
 * que es el beat de ÉNFASIS y el único que puede permitírselo: se paga con un
 * `zoomDip` en su parada de `cameraPath.ts`, que abre la cámara mientras cruza.
 *
 * ⚠️ Ese `zoomDip` **es compensación, no una decisión de motion**, y no muestra el
 * mapa: a 0,30 el cuadro abarca el 4,5 % del área del mundo y 13 de los 28 frames
 * del vuelo no tienen ningún nodo adentro. Ver la deuda anotada en CLAUDE.md.
 *
 * ⚠️ **El techo real es `y = 10860`**, no `STEP_Y`: los productos ocupan
 * y 11400–16600 a lo ancho de todo el mundo, así que un nodo de intro más abajo
 * se le monta a uno de producto. `b7` queda en 10000, con 860 px de aire.
 */
const INTRO_X0 = 3000;
const INTRO_STEP_X = 7000;
const INTRO_STEP_Y = 1500;
const PIVOT_AXIS_X = 6000;

export const INTRO_NODES = [
  // Los cuatro dolores: diagonal de paso constante hacia la derecha y hacia abajo.
  { id: "b1-sistemas", label: "Sistemas sueltos.", x: INTRO_X0, y: 0, previewColor: "#1A1A1A" },
  { id: "b2-planillas", label: "Planillas que no se hablan.", x: INTRO_X0 + INTRO_STEP_X, y: INTRO_STEP_Y, previewColor: "#1A1A1A" },
  { id: "b3-canales", label: "Cada canal, un mundo aparte.", x: INTRO_X0 + INTRO_STEP_X * 2, y: INTRO_STEP_Y * 2, previewColor: "#1A1A1A" },
  { id: "b4-contexto", label: "Contexto perdido.", x: INTRO_X0 + INTRO_STEP_X * 3, y: INTRO_STEP_Y * 3, previewColor: "#000000" },
  // El pivot rompe la diagonal: vuelve al eje y de ahí baja recto hasta el logo.
  { id: "b5-pivot", label: "Es hora de terminar con el caos.", x: PIVOT_AXIS_X, y: 6200, previewColor: "#D20A11" },
  { id: "b6-puente", label: "Conocé", x: PIVOT_AXIS_X, y: 8100, previewColor: "#1A1A1A" },
  { id: "b7-reveal", label: "PXSOL", x: PIVOT_AXIS_X, y: 10000, previewColor: "#F9F9F9" },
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
 *
 * ⚠️ **Desde el 16 sep 2026 el mundo mide 30.120, no 30.480, y la relación es
 * 1,757.** Al correr el bloque de intro a `INTRO_X0` 3000, el borde izquierdo
 * dejó de fijarlo `b1` (que estaba en x 0, o sea −960 con su media caja) y pasó a
 * fijarlo `p1-pms` (−600). **No se tocó `PRODUCT_STEP_X` y no hace falta:**
 * `WIDE_SHOT_ZOOM` es un `min()` de los dos ejes y lo manda el alto en las dos
 * versiones, así que pasó de 0,05526 a 0,05527 — un cambio de 20 px de mundo en
 * el encuadre, invisible. Lo único que cambia es que el aire horizontal del plano
 * general es un pelo mayor al 14 % de `WIDE_SHOT_PADDING`.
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

import { checkFraming, type Region } from "../framing";
import type { FlightSpec } from "../flight";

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
 * `focusH` corta el sidebar por el borde de abajo: entra el rail con su ítem
 * encendido y el panel abierto, y el resto sigue fuera de cuadro. Un sidebar
 * que entra completo y flotando se lee como una tarjeta a medio llenar; uno
 * cortado por el borde se lee como una interfaz que sigue. Ver `framing.ts`.
 */
const RAIL = (
  item: string,
  travelFrames: number,
  flight?: FlightSpec,
): Omit<NodeRegion, "dy"> => ({
  id: "rail",
  label: `Rail del PMS · clic en ${item} y se abre su panel`,
  w: 420,
  h: 1020,
  focusH: 700,
  focusDy: -160,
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
    { id: "today", label: "01.A · El día de hoy: ocupación, llegadas, salidas", w: 420, h: 700, bodyFontSize: 16, displayFontSize: 34, travelFrames: 16, holdFrames: 87 },
    { id: "plan", label: "01.B · Plano de ocupación · ÉNFASIS (abre el bloque)", w: 420, h: 610, bodyFontSize: 16, travelFrames: 14, holdFrames: 105 },
  ]),

  // ── Motor de Reservas ─────────────────────────────────────────────────
  "p2-motor": stack([
    RAIL("Reservas", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "rates", label: "02.D · Tarifas y Disponibilidad: se elige el rango", w: 420, h: 620, bodyFontSize: 16, travelFrames: 16, holdFrames: 91 },
    { id: "scenarios", label: "02.F · Escenarios: la regla del intervalo", w: 420, h: 540, bodyFontSize: 16, travelFrames: 14, holdFrames: 83 },
    { id: "chat", label: "02.G · El agente cotiza y cierra reserva directa", w: 420, h: 660, bodyFontSize: 16, travelFrames: 14, holdFrames: 113 },
  ]),

  // ── Página Web y Publicidad ───────────────────────────────────────────
  "p3-web": stack([
    RAIL("Marketing", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "pages", label: "08.A · Gestor de sitios: las páginas publicadas", w: 420, h: 620, bodyFontSize: 16, travelFrames: 16, holdFrames: 87 },
    { id: "funnel", label: "08.D · Del buscador al pago, con eventos GA4", w: 420, h: 560, bodyFontSize: 16, travelFrames: 14, holdFrames: 96 },
  ]),

  // ── Channel Manager ───────────────────────────────────────────────────
  "p4-channel": stack([
    RAIL("Reservas · Canales de venta", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "channels", label: "03.A · Canales de venta sincronizando en cascada", w: 420, h: 620, bodyFontSize: 16, travelFrames: 16, holdFrames: 91 },
    { id: "bulk", label: "03.C · Sincronizar masivamente · ÉNFASIS (la joya)", w: 420, h: 600, bodyFontSize: 16, travelFrames: 14, holdFrames: 122 },
  ]),

  // ── RMS ───────────────────────────────────────────────────────────────
  //
  // Las cuatro regiones del `.dc`, en el orden del argumento: de dónde saca
  // los datos → cómo va contra el año pasado → cuánto deja sobre la mesa →
  // quién decide. La última es la que importa: el modelo no publica solo.
  "p5-rms": stack([
    RAIL("RMS", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "kpis", label: "05.A · Ocupación, ADR, RevPAR y Revenue contando", w: 420, h: 713, bodyFontSize: 16, displayFontSize: 34, travelFrames: 16, holdFrames: 83 },
    { id: "pace", label: "05.B · Pace contra el año pasado — el +25,2 %", w: 420, h: 522, bodyFontSize: 16, travelFrames: 14, holdFrames: 78 },
    { id: "chart", label: "05.C · Tu tarifa contra la sugerida — el gap", w: 420, h: 443, bodyFontSize: 17, travelFrames: 14, holdFrames: 96 },
    { id: "decision", label: "05.D · Se aceptan las sugerencias · ÉNFASIS", w: 420, h: 609, bodyFontSize: 16, travelFrames: 16, holdFrames: 113 },
  ]),

  // ── CRM ───────────────────────────────────────────────────────────────
  "p6-crm": stack([
    RAIL("CRM", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "inbox", label: "06.A · Bandeja: correo, WhatsApp y OTA en una sola", w: 420, h: 620, bodyFontSize: 16, travelFrames: 16, holdFrames: 96 },
    { id: "templates", label: "06.B · Se asigna y se responde con plantilla", w: 420, h: 590, bodyFontSize: 16, travelFrames: 14, holdFrames: 96 },
  ]),

  // ── ERP y POS ─────────────────────────────────────────────────────────
  // ERP cruza dos módulos, y ese cruce ES el argumento: la venta se carga en
  // Servicios y el dinero cae en Administración. Por eso tiene dos railes.
  "p7-erp": stack([
    RAIL("Servicios", ENTRY_TRAVEL, ENTRY_PULLBACK),
    { id: "sale", label: "09.E · La venta del bar baja el stock por receta", w: 420, h: 640, bodyFontSize: 16, travelFrames: 16, holdFrames: 100 },
    { ...RAIL("Administración", 14), id: "rail-2", label: "Rail del PMS · el cobro entra por Administración", holdFrames: 62 },
    { id: "cash", label: "09.A · Caja del día: cada cobro en su cuenta", w: 420, h: 610, bodyFontSize: 16, travelFrames: 14, holdFrames: 91 },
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
  // El vuelo de ENTRADA es el que lleva el giro de 90°, y por tres razones que se
  // apoyan entre sí: es el más largo (38 frames), es el que cruza más mundo
  // (3000 px), y es el que baja más el zoom — así que el pico de velocidad angular
  // cae donde hay **menos detalle fino en cuadro**, que es lo que importa mientras
  // el repo no tenga motion blur.
  "p8-agentes": stack([
    RAIL("Pxsol IA", ENTRY_TRAVEL, { rollDeg: 90, zoomDip: 0.16, arc: 1100 }),
    { id: "team", label: "04.A · Los 7 agentes, cada uno con su módulo", w: 420, h: 759, bodyFontSize: 16, travelFrames: 16, holdFrames: 87, flight: { rollDeg: -14, zoomDip: 0.55, arc: -320 } },
    { id: "chat", label: "04.B · La conversación del Agente de Reservas", w: 420, h: 674, bodyFontSize: 16.5, travelFrames: 14, holdFrames: 118, flight: { rollDeg: 10, zoomDip: 0.7, arc: 240 } },
    { id: "log", label: "04.B · Lo que hizo en el sistema · ÉNFASIS (cierra)", w: 420, h: 630, bodyFontSize: 16, travelFrames: 16, holdFrames: 131, flight: { rollDeg: -22, zoomDip: 0.45, arc: -420 } },
    { id: "routine-a", label: "04.C · Rutina — el disparador y la condición", w: 420, h: 430, bodyFontSize: 16, travelFrames: 14, holdFrames: 70, flight: { rollDeg: 16, zoomDip: 0.62, arc: 300 } },
    { id: "routine-b", label: "04.C · Rutina — las tres acciones", w: 420, h: 560, bodyFontSize: 16, travelFrames: 12, holdFrames: 83, flight: { rollDeg: -12, zoomDip: 0.72, arc: -240 } },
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

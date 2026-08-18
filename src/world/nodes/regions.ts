import { checkFraming, type Region } from "../framing";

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
};

/**
 * Separación vertical entre regiones de un mismo nodo.
 *
 * Tiene que superar el alto de la pieza más alta (≈880) para que dos regiones
 * no se pisen, y sobrar lo suficiente para que el vuelo entre ellas no muestre
 * la de al lado entrando en cuadro.
 */
export const REGION_STEP_Y = 1150;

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
const stack = (
  rows: readonly Omit<NodeRegion, "dy">[],
): readonly NodeRegion[] =>
  rows.map((r, i) => ({ ...r, dy: NAME_DY + REGION_STEP_Y * (i + 1) }));

export const NODE_REGIONS: Readonly<Record<string, readonly NodeRegion[]>> = {
  // ── RMS ───────────────────────────────────────────────────────────────
  //
  // Las cuatro regiones del `.dc`, en el orden del argumento: de dónde saca
  // los datos → cómo va contra el año pasado → cuánto deja sobre la mesa →
  // quién decide. La última es la que importa: el modelo no publica solo.
  "p5-rms": stack([
    // El beat abre en el rail: se ve que esto es un módulo DENTRO del PMS de
    // Pxsol, no una pantalla suelta. El cursor hace clic, el ítem se enciende
    // en rojo y baja el submenú. Recién después se entra al contenido.
    { id: "rail", label: "Rail del PMS · clic en RMS y se despliega el submenú", w: 420, h: 620, bodyFontSize: 16, travelFrames: 20, holdFrames: 85 },
    { id: "kpis", label: "05.A · Ocupación, ADR, RevPAR y Revenue contando", w: 420, h: 713, bodyFontSize: 16, displayFontSize: 34, travelFrames: 16, holdFrames: 95 },
    { id: "pace", label: "05.B · Pace contra el año pasado — el +25,2 %", w: 420, h: 522, bodyFontSize: 16, travelFrames: 14, holdFrames: 90 },
    { id: "chart", label: "05.C · Tu tarifa contra la sugerida — el gap", w: 420, h: 443, bodyFontSize: 17, travelFrames: 14, holdFrames: 110 },
    { id: "decision", label: "05.D · Se aceptan las sugerencias · ÉNFASIS", w: 420, h: 609, bodyFontSize: 16, travelFrames: 16, holdFrames: 130 },
  ]),

  // ── Agentes de IA ─────────────────────────────────────────────────────
  //
  // El cierre del video. El log del sistema es el mejor plano que tenemos:
  // un agente solo cruzando PMS, Motor, Promociones y Channel Manager.
  "p8-agentes": stack([
    { id: "team", label: "04.A · Los 7 agentes, cada uno con su módulo", w: 420, h: 759, bodyFontSize: 16, travelFrames: 20, holdFrames: 100 },
    { id: "chat", label: "04.B · La conversación del Agente de Reservas", w: 420, h: 674, bodyFontSize: 16.5, travelFrames: 14, holdFrames: 135 },
    { id: "log", label: "04.B · Lo que hizo en el sistema · ÉNFASIS (cierra)", w: 420, h: 630, bodyFontSize: 16, travelFrames: 16, holdFrames: 150 },
    { id: "routine-a", label: "04.C · Rutina — el disparador y la condición", w: 420, h: 430, bodyFontSize: 16, travelFrames: 14, holdFrames: 80 },
    { id: "routine-b", label: "04.C · Rutina — las tres acciones", w: 420, h: 560, bodyFontSize: 16, travelFrames: 12, holdFrames: 95 },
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

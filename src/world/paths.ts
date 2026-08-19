import { ALL_NODES } from "./coords";
import type { WorldNode } from "./coords";

/**
 * **Los tramos que unen los nodos del mundo.**
 *
 * Vivían en `LivePath.tsx`, que es quien los dibuja. Salieron de ahí el 19 ago
 * 2026 porque `courier.ts` también los necesita —para saber por qué tramo manda el
 * pulso que guía a la cámara— y `LivePath.tsx` a su vez necesita a `courier.ts`
 * para dibujarlo. Con la tabla en un módulo sin React el ciclo desaparece.
 *
 * No es una malla completa —16 tramos cruzados serían ruido—: es el recorrido de la
 * cámara hecho línea, más cuatro travesaños que cierran la serpentina de productos
 * en una red.
 *
 * Los travesaños son los que hacen la diferencia entre "una fila de cosas" y "un
 * sistema": sin ellos el mapa se lee como una lista larga.
 */
export const PATH_SEGMENTS: readonly (readonly [string, string])[] = [
  // La intro, en cadena.
  ["b1-sistemas", "b2-planillas"],
  ["b2-planillas", "b3-canales"],
  ["b3-canales", "b4-contexto"],
  ["b4-contexto", "b5-pivot"],
  ["b5-pivot", "b6-puente"],
  ["b6-puente", "b7-reveal"],

  // Del reveal de marca al primer producto: es la costura entre las dos mitades
  // del video, y conviene que se vea que hay una.
  ["b7-reveal", "p1-pms"],

  // La serpentina de productos.
  ["p1-pms", "p2-motor"],
  ["p2-motor", "p3-web"],
  ["p3-web", "p4-channel"],
  ["p4-channel", "p5-rms"],
  ["p5-rms", "p6-crm"],
  ["p6-crm", "p7-erp"],
  ["p7-erp", "p8-agentes"],

  // Los travesaños entre filas. Convierten la serpentina en red.
  ["p1-pms", "p8-agentes"],
  ["p2-motor", "p7-erp"],
  ["p3-web", "p6-crm"],
];

/**
 * Período del pulso ambiental, en frames.
 *
 * Subió de 90 a 150 el 19 ago 2026: *"en el plano general siguen corriendo pulsos
 * ambientales por todos los caminos, **más lentos**"*. Ahora que el pulso mensajero
 * es el que lleva la intención, el ambiente tiene que ser fondo.
 *
 * 150 divide 4500 exacto (30 ciclos) y **también divide 4050**, que es la duración a
 * la que el proyecto quiere volver (`idle.ts`). Si no dividiera la duración, en el
 * empalme del loop los pulsos saltarían de golpe a otra posición — lo verifica
 * `assertLoopCloses()`.
 *
 * ## Por qué vive acá y no en `LivePath.tsx`, que es quien lo usa
 *
 * Por un ciclo de imports, y vale anotarlo porque el síntoma no se parece a la
 * causa. `idle.ts` necesita este número para verificar el loop; `LivePath.tsx`
 * necesita `courier.ts`, que necesita `cameraPath.ts`, que necesita `idle.ts`. Con
 * la constante en `LivePath.tsx` el ciclo se cierra y el bundle explota con
 * *"Cannot access 'VIDEO_DURATION_FRAMES' before initialization"* — un error que no
 * menciona ni los pulsos ni los caminos.
 */
export const PULSE_PERIOD_FRAMES = 150;

/** Clave estable de un tramo, para emparejarlo entre capas. */
export const segmentKey = (from: string, to: string): string => `${from}→${to}`;

export const nodeAt = (id: string): WorldNode => {
  const n = ALL_NODES.find((x) => x.id === id);
  if (!n) {
    throw new Error(
      `[world/paths] El tramo apunta al nodo "${id}", que no existe en coords.ts.`,
    );
  }
  return n;
};

/**
 * El tramo que une dos nodos, en cualquier orden, o `null` si no hay ninguno.
 *
 * `reversed` dice si el tramo está declarado al revés del sentido en que se lo
 * quiere recorrer: el pulso mensajero viaja del nodo que la cámara abandona al que
 * va, y eso no siempre coincide con cómo quedó escrita la tabla.
 */
export const findSegment = (
  from: string,
  to: string,
): { readonly key: string; readonly reversed: boolean } | null => {
  for (const [a, b] of PATH_SEGMENTS) {
    if (a === from && b === to) return { key: segmentKey(a, b), reversed: false };
    if (a === to && b === from) return { key: segmentKey(a, b), reversed: true };
  }
  return null;
};

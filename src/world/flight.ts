import type { WorldPoint } from "./coords";

/**
 * **La complejidad de un vuelo, declarada en su punto medio.**
 *
 * Pedido (19 ago 2026): *"más riqueza de movimiento en los vuelos:
 * rotación en Z de hasta 90°, cambios de zoom grandes, trayectorias que no sean
 * línea recta entre dos puntos. PERO con una regla dura: cuando la cámara llega
 * a una parada y la tarjeta es protagonista, la tarjeta NO SE MUEVE. Ni idle, ni
 * deriva, ni zoom lento. Cero."*
 *
 * ## Por qué se declara en el MEDIO y no en las puntas
 *
 * Es lo que hace que las dos mitades del pedido no se peleen. Un vuelo con
 * `FlightSpec` tiene **tres** keyframes en vez de dos, y el del medio es el
 * único que lleva rotación, arco y desvío de zoom. Los de las puntas —que son
 * las paradas— siguen valiendo exactamente lo que valían: `rot = 0`, el zoom
 * que calculó `framing.ts`, el punto del contenido.
 *
 * Así la regla dura sale **por construcción, no por disciplina**: la rotación
 * interpola de 0 a `rollDeg` y vuelve a 0 antes de aterrizar, y durante el hold
 * los dos keyframes son idénticos. No hay forma de que un roll se filtre a una
 * parada, ni de que alguien lo rompa sin darse cuenta al agregar un producto.
 *
 * ## Dónde vive el número
 *
 * En la tabla de regiones (`nodes/regions.ts`), al lado de `travelFrames` y
 * `holdFrames`. Es la misma decisión que ya tomó el repo con el encuadre: el
 * movimiento de un producto es **una fila de una tabla**, no código nuevo. Los
 * ocho se replican llenando una columna.
 */
export type FlightSpec = {
  /**
   * Rotación en Z, en grados, en el punto medio del vuelo. Vuelve a 0 al
   * aterrizar. Positivo = sentido horario.
   *
   * El tope práctico es 90: más que eso y el cuadro pasa por el "de cabeza", que
   * no es giro sino desorientación.
   */
  readonly rollDeg?: number;
  /**
   * Zoom del punto medio, como **factor** de la media geométrica entre las dos
   * paradas.
   *
   * `0,30` es un tirón hacia atrás —se ve el mapa y el camino que une los dos
   * nodos—; `1,8` es un pass-through, se atraviesa el contenido.
   *
   * ⚠️ **Piso duro.** `detail.ts` cambia de nivel por debajo de zoom 0,25: si el
   * medio del vuelo baja de ahí, `ProductNode` reemplaza la región por el
   * **afiche** del producto durante dos o tres frames y eso se lee como un
   * parpadeo. Lo verifica `assertFlightsAreSane()`.
   */
  readonly zoomDip?: number;
  /**
   * Cuánto se arquea la trayectoria, en unidades de mundo, **perpendicular** a
   * la recta entre las dos paradas. Es lo que la convierte en curva en vez de
   * "línea recta entre dos puntos".
   *
   * El signo elige de qué lado se abre el arco. Alternar el signo entre vuelos
   * consecutivos da una serpentina; repetirlo da un círculo.
   */
  readonly arc?: number;
};

/**
 * Zoom por debajo del cual `detail.ts` cambia el contenido por la silueta.
 * Duplicado a propósito de `detail.ts` → `FAR_BELOW`, para que este módulo no
 * dependa de uno de React.
 */
export const LOD_FLOOR_ZOOM = 0.25;

/**
 * El punto medio de un vuelo, arqueado perpendicular a la recta.
 *
 * El desvío se aplica a la **normal** del segmento, así que su magnitud está en
 * unidades de mundo y es comparable con las distancias de `coords.ts`. Si las
 * dos paradas están en el mismo punto —pasa cuando un producto mira dos veces la
 * misma región— no hay recta que normalizar y el arco se ignora en vez de
 * dividir por cero.
 */
export const arcMidpoint = (a: WorldPoint, b: WorldPoint, arc: number): WorldPoint => {
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  if (arc === 0) return mid;

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len < 1) return mid;

  return { x: mid.x + (-dy / len) * arc, y: mid.y + (dx / len) * arc };
};

/** El zoom del punto medio de un vuelo entre dos paradas. */
export const flightMidZoom = (
  fromZoom: number,
  toZoom: number,
  spec: FlightSpec,
): number => Math.sqrt(fromZoom * toZoom) * (spec.zoomDip ?? 1);

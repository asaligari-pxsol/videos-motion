import { Easing } from "remotion";
import { CAMERA_PATH } from "./cameraPath";
import { findSegment } from "./paths";

/**
 * **El pulso mensajero: el dato que la cámara sigue.**
 *
 * Pedido (19 ago 2026):
 *
 * > *"Hoy los pulsos corren en loop continuo, independientes de la cámara. Son
 * > decorativos. Cambiá a esto: cuando la cámara está por salir de un producto
 * > hacia el siguiente, un pulso SALE de ese nodo y viaja por el camino que los
 * > conecta. La cámara arranca su vuelo un poco después y lo SIGUE. El pulso llega
 * > al nodo destino y la cámara llega detrás."*
 *
 * ## Por qué esto cambia el video y no es un efecto
 *
 * Un vuelo de cámara sin causa se lee como edición: el plano cambia porque alguien
 * decidió cambiarlo. Un vuelo que **persigue algo** se lee como cámara: hay un
 * motivo en el mundo y la cámara reacciona a él.
 *
 * Y el motivo, acá, **es el argumento del producto**. El pulso no es un adorno que
 * viaja: es el dato pasando del PMS al Motor de Reservas, del Motor al Channel
 * Manager. *"Los módulos se hablan entre sí"* deja de estar dicho en un cartel y
 * pasa a estar demostrado por el movimiento de la cámara.
 *
 * ## Se deriva del recorrido, no se declara
 *
 * Las transiciones salen de `CAMERA_PATH`: no hay una tabla de pulsos que se pueda
 * desincronizar del recorrido. Si mañana se reordenan los productos o se cambia un
 * `travelFrames`, los mensajeros se recalculan solos.
 */

/**
 * Cuántos frames antes de que arranque el vuelo sale el pulso.
 *
 * El número es de Diseño (*"el pulso sale ~10 frames antes"*). Es lo que hace que
 * se lea como causa y no como coincidencia: si salieran juntos, el pulso sería un
 * pasajero de la cámara en vez de la razón por la que se mueve.
 */
const LEAD_FRAMES = 10;

/**
 * Cuántos frames antes que la cámara llega el pulso a destino.
 *
 * *"El pulso llega al nodo destino y la cámara llega detrás."* Con 6 frames el
 * pulso se apaga en el nodo justo cuando la cámara está aterrizando, así que se ve
 * el relevo: llegó el dato, y ahora se mira lo que ese dato produjo.
 */
const TRAIL_FRAMES = 6;

/**
 * La curva del mensajero: **la misma que la del vuelo de la cámara.**
 *
 * Es lo que pide *"su velocidad acompaña la de la cámara"*. Con una velocidad
 * constante el pulso se despegaría al principio y la cámara lo pasaría al final;
 * compartiendo la curva, la distancia entre los dos se mantiene y se lee como
 * persecución.
 */
const EASE_COURIER = Easing.bezier(0.4, 0, 0.3, 1);

export type Courier = {
  /** Tramo de `PATH_SEGMENTS` por el que viaja. */
  readonly key: string;
  /** Si viaja en sentido contrario al que declara la tabla. */
  readonly reversed: boolean;
  readonly fromFrame: number;
  readonly toFrame: number;
};

/**
 * **Las transiciones de nodo a nodo del recorrido.**
 *
 * Un producto tiene varias paradas (rail, y sus 2-5 regiones) y entre ellas la
 * cámara no cambia de nodo: ahí no hay mensajero, porque no hay dato viajando de un
 * módulo a otro. Solo cuentan los cambios de nodo.
 *
 * Se descartan además:
 *
 * - Las paradas que no apuntan a un nodo (el plano general, la convergencia): no
 *   son un módulo, así que no hay nada que mande un dato
 * - Los pares sin tramo declarado en `PATH_SEGMENTS`. Hoy no hay ninguno, pero un
 *   reordenamiento de productos podría crear uno, y es mejor que se quede sin pulso
 *   que dibujar una línea que no existe
 */
export const COURIERS: readonly Courier[] = (() => {
  const out: Courier[] = [];

  // Recorrido de las paradas, anotando en qué frame la cámara **abandona** el nodo
  // en el que está y en qué frame **llega** al siguiente.
  let cursor = 0;
  let lastNode: string | null = null;
  let leftAt = 0;

  for (const stop of CAMERA_PATH) {
    const arrive = cursor + stop.travelFrames;
    const nodeId =
      typeof stop.at === "string" ? stop.at : "node" in stop.at ? stop.at.node : null;

    if (nodeId && lastNode && nodeId !== lastNode) {
      const seg = findSegment(lastNode, nodeId);
      if (seg) {
        out.push({
          key: seg.key,
          reversed: seg.reversed,
          fromFrame: leftAt - LEAD_FRAMES,
          toFrame: arrive - TRAIL_FRAMES,
        });
      }
    }

    if (nodeId) lastNode = nodeId;
    cursor = arrive + stop.holdFrames;
    // `leftAt` es el fin del hold de esta parada: si el nodo tiene varias, se va
    // sobrescribiendo y queda el de la última, que es cuando la cámara se va de
    // verdad.
    leftAt = cursor;
  }

  return out;
})();

export type CourierState = {
  readonly key: string;
  /** Avance sobre el tramo tal como lo declara `PATH_SEGMENTS`, de 0 a 1. */
  readonly t: number;
  /**
   * Hacia dónde avanza `t`: `+1` si el viaje va en el sentido de la tabla, `-1` si
   * va al revés.
   *
   * Hace falta para dibujar la cola: una cola que apunta al lado contrario del
   * movimiento convierte al mensajero en algo que **retrocede**, y ahí se pierde lo
   * único que el efecto tiene que comunicar. Hoy los 14 mensajeros viajan en el
   * sentido de la tabla, así que este campo no cambia nada — existe para que
   * reordenar los productos no rompa la cola en silencio.
   */
  readonly dir: 1 | -1;
};

/**
 * El mensajero activo en este frame, o `null`.
 *
 * Devuelve como máximo uno: dos mensajeros a la vez serían dos causas compitiendo,
 * y las ventanas no se solapan porque cada una vive dentro de un vuelo.
 */
export const courierAt = (frame: number): CourierState | null => {
  for (const c of COURIERS) {
    if (frame < c.fromFrame || frame > c.toFrame) continue;
    const raw = (frame - c.fromFrame) / Math.max(c.toFrame - c.fromFrame, 1);
    const eased = EASE_COURIER(Math.min(1, Math.max(0, raw)));
    return {
      key: c.key,
      t: c.reversed ? 1 - eased : eased,
      dir: c.reversed ? -1 : 1,
    };
  }
  return null;
};

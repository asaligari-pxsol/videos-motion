import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { REGION_WINDOWS } from "./cameraPath";
import { colors } from "../tokens";

/**
 * **El lavado a blanco al salir del beat de Channel Manager.**
 *
 * Pedido (19 ago 2026), en la misma instrucción que puso los logos de las
 * OTAs en cuadro: *"Al salir del beat se lava todo hacia #F9F9F9."*
 *
 * ## Por qué existe, y por qué solo acá
 *
 * El push-in de los logos termina en un plano que es **casi todo blanco**: una columna
 * de papel con tres logos de OTA grandes. Cortar de ahí a un vuelo sobre el mundo
 * oscuro es el contraste más duro del video. El lavado convierte ese corte en un
 * gesto: la pieza no se abandona, se disuelve en el blanco de la marca y del blanco
 * sale el producto siguiente.
 *
 * Y el blanco no es un efecto elegido: `#F9F9F9` es uno de los **dos pilares** del
 * manual (CLAUDE.md §2), el mismo que pinta las tarjetas. Lavar hacia el pilar es una
 * transición de marca, no una cortina.
 *
 * ⚠️ **Es del beat de Channel y de ningún otro.** La instrucción fue explícita —*"No
 * toques Página Web, Motor, ERP ni los otros productos"*— y este componente lo cumple
 * por construcción: la ventana la deriva de `REGION_WINDOWS` buscando `p4-channel`, así
 * que no hay forma de que se filtre a otro beat.
 *
 * Lo que sí conviene tener presente: el vuelo de salida de Channel **es** el vuelo de
 * entrada a RMS. Son el mismo tramo. Así que el lavado, que es de Channel, se ve
 * también como la entrada de RMS. No hay manera de separarlos sin partir el vuelo en
 * dos, y no hace falta: entrar a un producto desde blanco funciona.
 */

/** El beat que se lava. Un solo nodo, a propósito. */
const WASHED_NODE = "p4-channel";

/**
 * Opacidad máxima del velo.
 *
 * 0,92 y no 1: con 1 el cuadro queda blanco puro dos frames y se lee como un corte a
 * negro invertido. Con 0,92 queda un fantasma del mundo detrás, y el ojo entiende que
 * la cámara siguió moviéndose en vez de que el video cortó.
 */
const PEAK = 0.92;

/**
 * En qué punto del vuelo está el pico, de 0 a 1.
 *
 * 0,45 y no 0,5: el lavado tiene que **entrar** un poco más rápido de lo que sale. Al
 * entrar tapa el final del plano de los logos, que ya se leyó durante 4,6 segundos; al
 * salir descubre el mundo, y eso conviene que se tome su tiempo.
 */
const PEAK_AT = 0.45;

/**
 * La ventana del lavado: el vuelo que sale del beat.
 *
 * Arranca cuando termina el hold de la última región de Channel y dura lo que dura el
 * vuelo hasta la parada siguiente. Los dos números salen de `REGION_WINDOWS`, así que
 * si mañana cambian los `holdFrames` o los `travelFrames` del beat, el lavado se
 * recalcula solo.
 */
const WASH = (() => {
  const i = REGION_WINDOWS.findIndex(
    (w) => w.node === WASHED_NODE && w.isLastOfNode,
  );
  const last = REGION_WINDOWS[i];
  const next = REGION_WINDOWS[i + 1];

  if (!last || !next) {
    throw new Error(
      `[world/Wash] No encontré la salida del beat "${WASHED_NODE}" en REGION_WINDOWS. ` +
        `Si el beat se reordenó o se le sacó la última región, hay que revisar acá.`,
    );
  }

  const from = last.arrival + last.holdFrames;
  return { from, to: from + next.travelFrames };
})();

export const Wash: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < WASH.from || frame > WASH.to) return null;

  const peakFrame = WASH.from + (WASH.to - WASH.from) * PEAK_AT;
  const opacity = interpolate(
    frame,
    [WASH.from, peakFrame, WASH.to],
    [0, PEAK, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (opacity <= 0.001) return null;

  return (
    <AbsoluteFill
      data-anim="wash"
      style={{ background: colors.white, opacity, pointerEvents: "none" }}
    />
  );
};

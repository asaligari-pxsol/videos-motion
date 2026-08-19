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
 * ⚠️ **Las ventanas se derivan, no se declaran.** Salen de `REGION_WINDOWS` buscando la
 * última región de cada beat de la lista, así que si mañana cambia un `holdFrames` o se
 * reordena una parada, los lavados se recalculan solos y no hay forma de que se filtren a
 * un beat que no está en la lista.
 *
 * Lo que sí conviene tener presente: el vuelo de salida de Channel **es** el vuelo de
 * entrada a RMS. Son el mismo tramo. Así que el lavado, que es de Channel, se ve
 * también como la entrada de RMS. No hay manera de separarlos sin partir el vuelo en
 * dos, y no hace falta: entrar a un producto desde blanco funciona.
 */

/**
 * **Los beats que se lavan.**
 *
 * Dos, y por el mismo motivo: los dos terminan en un plano que es **casi todo blanco** —la
 * columna de logos de OTAs en Channel, el mosaico de tres webs en Página Web— y cortar de
 * ahí a un vuelo sobre el mundo oscuro es el contraste más duro del video.
 *
 * En Página Web el lavado hace además un trabajo de marca que no hace en Channel: las
 * paletas de los hoteles —el dorado del Diplomatic, el marrón del Internacional— son
 * **contenido de cliente**, válidas dentro del beat porque son las webs reales, pero no
 * pueden filtrarse al resto del video. Lavar hacia `#F9F9F9` al salir las cierra en su
 * beat y devuelve el cuadro a un pilar del manual.
 *
 * ⚠️ No es una lista para ir creciendo. Un lavado por beat sería una cortinilla, y el
 * manual no tiene cortinillas: son dos porque hay dos planos que terminan en blanco.
 */
const WASHED_NODES = ["p3-web", "p4-channel"] as const;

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
const WASHES: readonly { readonly from: number; readonly to: number }[] =
  WASHED_NODES.map((node) => {
    const i = REGION_WINDOWS.findIndex((w) => w.node === node && w.isLastOfNode);
    const last = REGION_WINDOWS[i];
    const next = REGION_WINDOWS[i + 1];

    if (!last || !next) {
      throw new Error(
        `[world/Wash] No encontré la salida del beat "${node}" en REGION_WINDOWS. ` +
          `Si el beat se reordenó o se le sacó la última región, hay que revisar acá.`,
      );
    }

    const from = last.arrival + last.holdFrames;
    return { from, to: from + next.travelFrames };
  });

export const Wash: React.FC = () => {
  const frame = useCurrentFrame();
  const wash = WASHES.find((w) => frame >= w.from && frame <= w.to);
  if (!wash) return null;

  const peakFrame = wash.from + (wash.to - wash.from) * PEAK_AT;
  const opacity = interpolate(
    frame,
    [wash.from, peakFrame, wash.to],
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

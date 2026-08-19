import { interpolate, useCurrentFrame } from "remotion";
import { useCamera } from "./Camera";
import { pathBoostAt, pathVisibilityAt } from "./converge";
import { courierAt } from "./courier";
import type { CourierState } from "./courier";
import { PATH_SEGMENTS, PULSE_PERIOD_FRAMES, nodeAt, segmentKey } from "./paths";
import { colors } from "../tokens";

/**
 * **Capa 3 · Los caminos vivos** (`docs/11-motion-spec.md`).
 *
 * Los tramos que unen los nodos del mundo, dibujados siempre, con dos clases de
 * pulso rojo circulando por ellos.
 *
 * ## Por qué están siempre dibujados, y no se dibujan al pasar la cámara
 *
 * Decisión (18 ago 2026), y tiene dos razones. La primera es que un trazo
 * que se dibuja al pasar **es incompatible con el loop**: el último frame tendría
 * todos los caminos hechos y el primero ninguno, y el empalme saltaría. La segunda
 * es la que importa de verdad:
 *
 * > *"El plano general es el primer Y el último frame del video, o sea la imagen que
 * > más se ve en el loop. Hoy son tarjetas blancas sueltas sobre gris — parece un
 * > Figma abierto."*
 *
 * Ocho tarjetas sueltas son un tablero. Ocho tarjetas **conectadas**, con algo
 * circulando entre ellas, son un sistema.
 *
 * ## Los dos pulsos, y por qué hacen falta los dos
 *
 * | | Cuándo | Qué dice |
 * |---|---|---|
 * | **Mensajero** (`courier.ts`) | Cuando la cámara cambia de producto | *Este dato está viajando, y la cámara lo sigue* |
 * | **Ambiente** | Siempre, por los 17 tramos | *La red está viva, aunque no la estemos mirando* |
 *
 * Hasta el 19 ago 2026 solo existía el ambiente, con `frame % 90`, y Diseño lo
 * describió exactamente: *"corren en loop continuo, independientes de la cámara. Son
 * decorativos."* El mensajero es el que le da causa al movimiento; el ambiente pasa
 * a ser lo que su nombre dice, y por eso ahora es **más lento y se atenúa de cerca**.
 *
 * ## El trazo es neutro y el pulso es el acento
 *
 * El manual es textual: *"No usar el rojo como color de fondo o dominante"*.
 * Diecisiete tramos en rojo serían rojo dominante. El trazo va en gris muy tenue y
 * el rojo `#D20A11` viaja **puntualmente** por él: un acento que se mueve, que es
 * exactamente el rol que el manual le da.
 */

// El período del pulso ambiental vive en `paths.ts` — ver el comentario de allá
// para el ciclo de imports que lo puso ahí.
export { PULSE_PERIOD_FRAMES } from "./paths";

/** Cuántos pulsos ambientales viajan a la vez por cada tramo. */
const PULSES_PER_SEGMENT = 2;

/**
 * Radio del pulso ambiental, en unidades de mundo.
 *
 * Se calibra **para el plano general**, que es donde los caminos cuentan: a zoom
 * 0,067 estos 52 px de mundo son ~3,5 px de pantalla. Con 26 daban 1,7 px y
 * desaparecían justo en el frame que más se ve del loop.
 */
const PULSE_R = 52;

/**
 * El mensajero es más grande que el ambiente: es el que hay que poder seguir.
 *
 * 110 px de mundo son 35 px de pantalla en el punto más abierto del vuelo de
 * entrada (zoom 0,32), que es donde se lo tiene que poder seguir. Con 78 daban 25 px
 * y en el still se leía como un pulso ambiental más.
 */
const COURIER_R = 110;

/**
 * Largo de la cola de cometa, como fracción del tramo.
 *
 * La cola es lo que le da **dirección**: un punto solo no dice hacia dónde va, y
 * todo el efecto depende de que se entienda que la cámara está siguiendo algo.
 *
 * Se dibuja como un trazo con puntas redondeadas y no como cinco círculos: cinco
 * círculos a esta escala se superponen y se leen como una mancha, y además cuestan
 * cinco nodos SVG por frame.
 */
const COURIER_TAIL = 0.09;

/** Grosor del trazo, en unidades de mundo. */
const STROKE_W = 9;

/**
 * **Cuánto se ve el pulso ambiental según el zoom.**
 *
 * De lejos es el que hace que el mapa se lea como una red y va a opacidad casi
 * plena. De cerca, en un hold de producto, un punto rojo cruzando por detrás de la
 * tarjeta compite con el contenido — y ahora ni hace falta, porque el mensajero ya
 * ocupa ese rol cuando corresponde.
 *
 * Los dos extremos coinciden con los umbrales de `detail.ts` a propósito: el cambio
 * pasa donde ya cambia el nivel de detalle, o sea durante un vuelo.
 */
const ambientOpacity = (camZoom: number): number =>
  interpolate(camZoom, [0.25, 0.7], [0.9, 0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

/**
 * Grosor del trazo durante la convergencia, como factor.
 *
 * En F5 los caminos dejan de ser el telón del mapa y pasan a ser el sujeto:
 *
 * > *"Los caminos tienen que verse TODOS a la vez con sus pulsos: es el momento donde
 * > se revela que los 8 productos siempre estuvieron conectados. Eso es 'Software
 * > Hotelero all-in-one' demostrado, no dicho."*
 *
 * El refuerzo lo dosifica `pathBoostAt()`, que también se encarga de volver a 0 antes
 * del último frame para que el loop empalme.
 */
const BOOST_STROKE = 2.2;
const BOOST_OPACITY = 0.55;

/**
 * Un tramo: su propio SVG, del tamaño justo del rectángulo que lo contiene.
 *
 * ⚠️ **No hay un SVG global del mundo.** El mundo mide ~28.000 px y Chrome tilea o
 * descarta capas de más de ~16.384 px: un `<svg>` de ese tamaño es una superficie
 * pintada gigante que el navegador no puede rasterizar. Cada tramo es su propio SVG
 * chico, posicionado en absoluto.
 */
const Segment: React.FC<{
  readonly from: string;
  readonly to: string;
  readonly index: number;
  /** El mensajero, si está viajando por ESTE tramo en este frame. */
  readonly courier: CourierState | null;
  readonly ambient: number;
  /** Refuerzo de F5, de 0 a 1. Ver `pathBoostAt()`. */
  readonly boost: number;
}> = ({ from, to, index, courier, ambient, boost }) => {
  const frame = useCurrentFrame();
  const a = nodeAt(from);
  const b = nodeAt(to);

  const pad = Math.max(PULSE_R, COURIER_R);
  const minX = Math.min(a.x, b.x) - pad;
  const minY = Math.min(a.y, b.y) - pad;
  const w = Math.abs(b.x - a.x) + pad * 2;
  const h = Math.abs(b.y - a.y) + pad * 2;

  const x1 = a.x - minX;
  const y1 = a.y - minY;
  const x2 = b.x - minX;
  const y2 = b.y - minY;

  // La fase por tramo se deriva del índice, nunca se sortea: tiene que ser
  // determinista para que el render sea idéntico en cualquier worker de Remotion y
  // para que el loop cierre.
  const phase = (index / PATH_SEGMENTS.length) * PULSE_PERIOD_FRAMES;

  // La cola queda DETRÁS de la cabeza en el sentido del viaje, no siempre a la
  // izquierda: ver `CourierState.dir`.
  const tailT =
    courier == null
      ? 0
      : Math.max(0, Math.min(1, courier.t - COURIER_TAIL * courier.dir));

  return (
    <svg
      width={w}
      height={h}
      style={{
        position: "absolute",
        left: minX,
        top: minY,
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      <line
        data-anim="path"
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#FFFFFF"
        // El tramo por el que viaja el mensajero se enciende: la cámara está
        // siguiendo ESE camino, y conviene que se vea cuál es. Y en la convergencia
        // se encienden los diecisiete.
        strokeOpacity={(courier == null ? 0.2 : 0.42) + BOOST_OPACITY * boost}
        strokeWidth={STROKE_W * (1 + (BOOST_STROKE - 1) * boost)}
        strokeLinecap="round"
      />

      {Math.max(ambient, boost) > 0.01 &&
        Array.from({ length: PULSES_PER_SEGMENT }, (_, k) => {
          const offset = (k / PULSES_PER_SEGMENT) * PULSE_PERIOD_FRAMES;
          // `t` recorre 0→1 y vuelve a empezar. El módulo es lo que hace que el
          // pulso no tenga principio ni fin — si esto fuera un `interpolate` con
          // extremos, el loop tendría una costura visible.
          const t = ((frame + phase + offset) % PULSE_PERIOD_FRAMES) / PULSE_PERIOD_FRAMES;
          // Se desvanece en las dos puntas: el pulso "sale" de un nodo y "entra" al
          // otro, en vez de aparecer y desaparecer de golpe.
          const fade = Math.sin(t * Math.PI);
          return (
            <circle
              key={k}
              data-anim="path-pulse"
              cx={x1 + (x2 - x1) * t}
              cy={y1 + (y2 - y1) * t}
              r={PULSE_R * (1 + boost * 0.6)}
              fill={colors.red}
              opacity={fade * Math.max(ambient, boost * 0.95)}
            />
          );
        })}

      {/* El mensajero: una cola que dice de dónde viene y una cabeza que dice
          dónde está. Ver `COURIER_TAIL`. */}
      {courier != null && (
        <>
          <line
            data-anim="path-courier-tail"
            x1={x1 + (x2 - x1) * tailT}
            y1={y1 + (y2 - y1) * tailT}
            x2={x1 + (x2 - x1) * courier.t}
            y2={y1 + (y2 - y1) * courier.t}
            stroke={colors.red}
            strokeOpacity={0.5}
            strokeWidth={COURIER_R * 1.1}
            strokeLinecap="round"
          />
          <circle
            data-anim="path-courier"
            cx={x1 + (x2 - x1) * courier.t}
            cy={y1 + (y2 - y1) * courier.t}
            r={COURIER_R}
            fill={colors.red}
          />
        </>
      )}
    </svg>
  );
};

/**
 * Todos los tramos del mundo. Va **dentro** de `<Camera>`, antes de los nodos, para
 * que las tarjetas queden por encima de los trazos.
 */
export const LivePaths: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = useCamera();
  const courier = courierAt(frame);
  const ambient = ambientOpacity(cam.zoom);
  const boost = pathBoostAt(frame);
  // Los caminos se apagan mientras los nodos no están en su lugar: un tramo dibujado
  // entre dos coordenadas vacías es una línea que no une nada. Ver `converge.ts`.
  const visibility = pathVisibilityAt(frame);
  if (visibility <= 0.001) return null;

  return (
    <div style={{ opacity: visibility }}>
      {PATH_SEGMENTS.map(([from, to], i) => (
        <Segment
          key={`${from}-${to}`}
          from={from}
          to={to}
          index={i}
          courier={courier?.key === segmentKey(from, to) ? courier : null}
          ambient={ambient}
          boost={boost}
        />
      ))}
    </div>
  );
};

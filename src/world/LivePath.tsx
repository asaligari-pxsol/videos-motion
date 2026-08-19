import { useCurrentFrame } from "remotion";
import { ALL_NODES } from "./coords";
import { colors } from "../tokens";

/**
 * **Capa 3 · Los caminos vivos** (`docs/11-motion-spec.md`).
 *
 * Los tramos que unen los nodos del mundo, **dibujados siempre** y con pulsos
 * rojos viajando de forma continua.
 *
 * ## Por qué están siempre dibujados, y no se dibujan al pasar la cámara
 *
 * Decisión (18 ago 2026), y tiene dos razones. La primera es que un
 * trazo que se dibuja al pasar **es incompatible con el loop**: el último
 * frame tendría todos los caminos hechos y el primero ninguno, y el empalme
 * saltaría. La segunda es la que importa de verdad:
 *
 * > *"El plano general es el primer Y el último frame del video, o sea la
 * > imagen que más se ve en el loop. Hoy son tarjetas blancas sueltas sobre
 * > gris — parece un Figma abierto."*
 *
 * Ocho tarjetas sueltas son un tablero. Ocho tarjetas **conectadas**, con algo
 * circulando entre ellas, son un sistema. Los caminos son lo que convierte una
 * cosa en la otra, y por eso tienen que estar en el frame 0.
 *
 * ## El trazo es neutro y el pulso es el acento
 *
 * El manual es textual: *"No usar el rojo como color de fondo o dominante"*.
 * Dieciséis tramos en rojo serían rojo dominante. El trazo va en gris muy
 * tenue y el rojo `#D20A11` viaja **puntualmente** por él: un acento que se
 * mueve, que es exactamente el rol que el manual le da.
 *
 * ## El pulso cierra el loop por construcción
 *
 * `PULSE_PERIOD_FRAMES` divide exacto la duración del video, igual que el idle
 * (150), el mesh (450) y el grano (90). Si no lo hiciera, en el empalme los
 * pulsos saltarían de golpe a otra posición. Lo verifica `assertLoopCloses()`.
 */

/**
 * Período del pulso, en frames.
 *
 * 90 divide 4500 exacto (50 ciclos) y ya es el ciclo del grano, así que no
 * agrega un divisor nuevo a la restricción de duración del video.
 */
export const PULSE_PERIOD_FRAMES = 90;

/** Cuántos pulsos viajan a la vez por cada tramo. */
const PULSES_PER_SEGMENT = 2;

/**
 * Radio del pulso, en unidades de mundo.
 *
 * Se calibra **para el plano general**, que es donde los caminos cuentan: a
 * zoom 0,06 estos 52 px de mundo son ~3 px de pantalla. Con 26 daban 1,6 px y
 * desaparecían justo en el frame que más se ve del loop. De cerca los caminos
 * quedan detrás de las tarjetas, así que agrandarlos no molesta.
 */
const PULSE_R = 52;

/** Grosor del trazo, en unidades de mundo. */
const STROKE_W = 9;

/**
 * **Los tramos del mundo.**
 *
 * No es una malla completa —16 tramos cruzados serían ruido—: es el recorrido
 * de la cámara hecho línea, más cuatro travesaños que cierran la serpentina de
 * productos en una red.
 *
 * Los travesaños son los que hacen la diferencia entre "una fila de cosas" y
 * "un sistema": sin ellos el mapa se lee como una lista larga.
 */
export const PATH_SEGMENTS: readonly (readonly [string, string])[] = [
  // La intro, en cadena.
  ["b1-sistemas", "b2-planillas"],
  ["b2-planillas", "b3-canales"],
  ["b3-canales", "b4-contexto"],
  ["b4-contexto", "b5-pivot"],
  ["b5-pivot", "b6-puente"],
  ["b6-puente", "b7-reveal"],

  // Del reveal de marca al primer producto: es la costura entre las dos
  // mitades del video, y conviene que se vea que hay una.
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

const nodeAt = (id: string) => {
  const n = ALL_NODES.find((x) => x.id === id);
  if (!n) {
    throw new Error(
      `[world/LivePath] El tramo apunta al nodo "${id}", que no existe en coords.ts.`,
    );
  }
  return n;
};

/**
 * Un tramo: su propio SVG, del tamaño justo del rectángulo que lo contiene.
 *
 * ⚠️ **No hay un SVG global del mundo.** El mundo mide ~28.000 px y Chrome
 * tilea o descarta capas de más de ~16.384 px: un `<svg>` de ese tamaño es una
 * superficie pintada gigante que el navegador no puede rasterizar. Cada tramo
 * es su propio SVG chico, posicionado en absoluto.
 */
const Segment: React.FC<{
  readonly from: string;
  readonly to: string;
  readonly index: number;
}> = ({ from, to, index }) => {
  const frame = useCurrentFrame();
  const a = nodeAt(from);
  const b = nodeAt(to);

  const minX = Math.min(a.x, b.x) - PULSE_R;
  const minY = Math.min(a.y, b.y) - PULSE_R;
  const w = Math.abs(b.x - a.x) + PULSE_R * 2;
  const h = Math.abs(b.y - a.y) + PULSE_R * 2;

  const x1 = a.x - minX;
  const y1 = a.y - minY;
  const x2 = b.x - minX;
  const y2 = b.y - minY;

  // La fase por tramo se deriva del índice, nunca se sortea: tiene que ser
  // determinista para que el render sea idéntico en cualquier worker de
  // Remotion y para que el loop cierre.
  const phase = (index / PATH_SEGMENTS.length) * PULSE_PERIOD_FRAMES;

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
        strokeOpacity={0.2}
        strokeWidth={STROKE_W}
        strokeLinecap="round"
      />

      {Array.from({ length: PULSES_PER_SEGMENT }, (_, k) => {
        const offset = (k / PULSES_PER_SEGMENT) * PULSE_PERIOD_FRAMES;
        // `t` recorre 0→1 y vuelve a empezar. El módulo es lo que hace que el
        // pulso no tenga principio ni fin — si esto fuera un `interpolate`
        // con extremos, el loop tendría una costura visible.
        const t = ((frame + phase + offset) % PULSE_PERIOD_FRAMES) / PULSE_PERIOD_FRAMES;
        const cx = x1 + (x2 - x1) * t;
        const cy = y1 + (y2 - y1) * t;
        // Se desvanece en las dos puntas: el pulso "sale" de un nodo y "entra"
        // al otro, en vez de aparecer y desaparecer de golpe.
        const fade = Math.sin(t * Math.PI);
        return (
          <circle
            key={k}
            data-anim="path-pulse"
            cx={cx}
            cy={cy}
            r={PULSE_R}
            fill={colors.red}
            opacity={fade * 0.9}
          />
        );
      })}
    </svg>
  );
};

/**
 * Todos los tramos del mundo. Va **dentro** de `<Camera>`, antes de los nodos,
 * para que las tarjetas queden por encima de los trazos.
 */
export const LivePaths: React.FC = () => (
  <>
    {PATH_SEGMENTS.map(([from, to], i) => (
      <Segment key={`${from}-${to}`} from={from} to={to} index={i} />
    ))}
  </>
);

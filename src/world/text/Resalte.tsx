import { interpolate, useCurrentFrame } from "remotion";
import { colors, EASE_PXS } from "../../tokens";

/**
 * **La caja de resalte, dibujándose de izquierda a derecha.**
 *
 * Es el recurso que el playbook de motion llama **«resalte»** y la adenda de
 * diseño **«caja grafito»**: una palabra o un remate encerrado en un bloque
 * sólido, con el texto en negativo. En las piezas de Pxsol Agencias la caja es
 * blanca sobre navy; acá el fondo es claro (`#F9F9F9`), así que **se invierte**:
 * caja grafito, texto blanco.
 *
 * ## Cómo se dibuja, y por qué no se anima el ancho
 *
 * La tentación es animar `width`. No se hace: cambiar el ancho de un elemento
 * en flujo **recompagina la línea en cada frame**, y en un titular centrado eso
 * mueve todas las palabras vecinas — exactamente el temblor que el repo viene
 * evitando.
 *
 * Lo que se anima es un **`clip-path`** sobre una capa superpuesta. Debajo está
 * la palabra en su color normal; encima, la misma palabra sobre la caja
 * grafito, recortada por la izquierda. A medida que el recorte se abre, la caja
 * y su texto en negativo **aparecen sobre el texto que ya estaba**, en su misma
 * posición exacta.
 *
 * Consecuencias prácticas:
 *
 * - **El layout no se mueve un píxel** durante la animación: la caja ya ocupa
 *   su lugar desde el frame 0, sólo que recortada a cero.
 * - `clip-path` no dispara layout ni paint, sólo composición.
 * - Cuando `progress` llega a 1 el estado es idéntico a una caja estática, así
 *   que el hold queda **absolutamente quieto** (principio de motion 1).
 *
 * ⚠️ **Esto es un desvío deliberado del playbook.** Su §4 hace entrar el
 * resalte con **escala 0,90 → 1 con resorte**, no dibujándose. El dibujado se
 * agrega acá porque se pidió y porque la técnica está sancionada en el
 * addendum —*"`WIDTH` es animable: el efecto de tipeo real"*—; lo que cambia es
 * que se resuelve por recorte y no por ancho, que es más barato y no
 * recompagina.
 */

/** Cuánto tarda en dibujarse. 16 frames = 0,53 s, el ritmo del resalte del playbook. */
export const RESALTE_FRAMES = 16;

export const Resalte: React.FC<{
  readonly word: string;
  /** Frame en que empieza a dibujarse. */
  readonly startFrame: number;
  /** Color de la caja. Por defecto el grafito de marca. */
  readonly box?: string;
  /** Color del texto sobre la caja. */
  readonly on?: string;
}> = ({ word, startFrame, box = colors.black, on = colors.white }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + RESALTE_FRAMES], [0, 1], {
    easing: EASE_PXS,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // El padding de la caja va en `em` para que acompañe al cuerpo del titular.
  // Los valores salen de medir la referencia de Pxsol Agencias: la caja abraza
  // el texto sin holgura arriba y abajo, y respira un poco a los costados.
  const pad = { y: "0.08em", x: "0.14em" };

  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {/* La palabra tal cual, debajo. Es la que se ve antes de que pase la caja. */}
      <span style={{ padding: `${pad.y} ${pad.x}`, display: "inline-block" }}>{word}</span>

      {/* La capa de la caja, recortada desde la derecha hacia la izquierda. */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: box,
          color: on,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: `${pad.y} ${pad.x}`,
          boxSizing: "border-box",
          // `inset(top right bottom left)`: se abre la derecha de 100% a 0.
          clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)`,
        }}
      >
        {word}
      </span>
    </span>
  );
};

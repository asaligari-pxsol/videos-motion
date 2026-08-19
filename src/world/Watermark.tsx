import { Img, staticFile } from "remotion";
import { WORLD_CENTER, worldBounds } from "./coords";

/**
 * **La X gigante del isotipo, como marca de agua del mundo.**
 *
 * Es uno de los tres elementos gráficos que el manual autoriza (CLAUDE.md
 * §2d), textual: *"la X gigante de fondo — el isotipo ampliado en gris muy
 * claro, como marca de agua. Excelente activo de transición y 100 % de marca"*.
 * Estaba disponible desde el principio y no se usaba.
 *
 * ## Por qué va en el mundo y no fija a la pantalla
 *
 * Si estuviera fija al cuadro sería una viñeta pegada encima del video, y se
 * notaría como tal: un elemento que no participa de la escena. Puesta **en el
 * mundo**, la cámara la recorre igual que a los nodos — en el plano general se
 * ve entera detrás de la red, y en un plano de producto es una textura enorme
 * y fuera de foco que pasa por detrás. Deja de ser un adorno y pasa a ser el
 * lugar donde ocurre todo.
 *
 * ## Por qué es tan tenue
 *
 * A 3 % de opacidad sobre el grafito del fondo. Más que eso compite con las
 * tarjetas, y el manual es claro en que blanco y negro **dominan** la
 * composición: la X es marca de agua, no un cuarto pilar. En el plano general
 * se lee como una estructura apenas insinuada detrás de la red; de cerca no se
 * ve, que es exactamente lo que tiene que pasar.
 *
 * ⚠️ Usa el **vector oficial** (`_ds/assets/pxsol-isotipo.svg`). El README del
 * design system: *"Never recreate the logo by hand"*.
 */

/** El isotipo, en su versión clara para fondo oscuro. */
const ISOTIPO = staticFile("ds/pxsol-isotipo-white.svg");

/**
 * Cuánto del mundo ocupa, de lado.
 *
 * Se deriva de los límites reales del mapa en vez de ser un número fijo: si
 * mañana se mueve un nodo, la marca de agua sigue cubriendo el mundo sin que
 * nadie tenga que acordarse de ajustarla.
 */
const SIZE = Math.max(
  worldBounds.maxX - worldBounds.minX,
  worldBounds.maxY - worldBounds.minY,
) * 0.72;

export const Watermark: React.FC = () => (
  <Img
    src={ISOTIPO}
    alt=""
    data-anim="watermark"
    style={{
      position: "absolute",
      left: WORLD_CENTER.x - SIZE / 2,
      top: WORLD_CENTER.y - SIZE / 2,
      width: SIZE,
      height: SIZE,
      opacity: 0.03,
      // Sin transform propio: cualquier rotación o escala acá crearía un
      // contexto de composición sobre una superficie enorme, y el navegador
      // la rasterizaría a textura. Ver la nota de `idle.ts`.
      pointerEvents: "none",
    }}
  />
);

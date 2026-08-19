import { Img, staticFile } from "remotion";
import { dcCardSurface } from "../../screens/shared/dcSurface";

/**
 * **El mosaico de tres sitios de hotel hechos con Pxsol.**
 *
 * Pedido explícito de Marketing, y el único de sus tres que había quedado sin hacer: *"mostrar
 * que Pxsol hace las páginas web de los hoteles e integra el motor de reserva"*.
 *
 * Reemplaza la parada 08.A, que era la tabla **Gestor de sitios** — filas con un slug y un
 * chip "Publicada". La tabla *afirma* que hay páginas publicadas; el mosaico las muestra.
 * Es la misma afirmación con el material real, y no cuesta un frame: el beat sigue en 325.
 *
 * ## El buscador es el mensaje, así que manda el recorte
 *
 * Las tres capturas son 1919×922 y traen tres flotantes que a tamaño chico son manchas más
 * notorias que el logo del hotel: el widget de WhatsApp (verde saturado), el badge de
 * reCAPTCHA y un avatar de chat. **Se recortan por abajo**, que es lo que pidió el brief —
 * *"si hay que sacrificar algo, sacrificá el pie, no el buscador"*.
 *
 * Las posiciones se **midieron** buscando el verde de WhatsApp por color sobre las capturas
 * a tamaño nativo, no a ojo sobre un still reducido:
 *
 * | Captura | WhatsApp | Buscador |
 * |---|---|---|
 * | `diplomatic-home` | x 1801–1875, y 825–899 | y 185–315 |
 * | `diplomatic-habitaciones` | x 1801–1875, y 825–899 | — (scrolleada) |
 * | `internacional-home` | x 1826–1894, **y 752–820** | y 140–215 |
 *
 * El más alto es el del Internacional en 752, y su avatar de chat arranca todavía antes. El
 * recorte a **730** los saca los tres en las tres capturas y deja los dos buscadores
 * enteros, con sus campos y su botón: quedan a 400 px del borde del recorte.
 *
 * ## Por qué no se recortan también los costados
 *
 * Sería tentador: tres capturas apaisadas apiladas no llenan un cuadro vertical, y
 * recortarlas más cuadradas haría un mosaico más alto. Pero el botón del buscador
 * —`BUSCAR` en el Diplomatic, `VER TARIFAS` en el Internacional— está **pegado al borde
 * derecho** de la barra, así que cualquier recorte por la derecha se lo come. Y sin el
 * botón el bloque deja de leerse como un buscador y pasa a ser una fila de campos.
 *
 * Se prefiere el mosaico centrado con aire arriba y abajo antes que un buscador mutilado.
 */

/** El lienzo nativo de las tres capturas. */
const NATIVE_W = 1919;
const NATIVE_H = 922;

/**
 * El recorte de cada captura, en px nativos. La esquina de arriba a la izquierda.
 *
 * **Los dos números están medidos, no estimados.**
 *
 * `730` de alto queda por encima del flotante más alto de las tres (el WhatsApp del
 * Internacional, en y 752) y muy por debajo de los dos buscadores (y 315 el más bajo).
 *
 * `1900` de ancho saca la **barra de scroll del navegador**, que el brief prohíbe junto con
 * el chrome. Se midió por columnas: de x 1901 a 1918 la columna es uniforme en vertical
 * —desvío de 0,1 sobre 640 filas muestreadas— porque es el riel de la barra. El contenido
 * de la web termina en 1900.
 *
 * Y 1900 tiene una propiedad útil: con `SHOT_W` en 760 la escala de la imagen queda en
 * **0,4 exacto**, así que todas las medidas de abajo son redondas.
 */
// El contenido termina en 1900 y el riel del scroll ocupa 1901–1918, medido columna por
// columna: track uniforme a 252 en 1901–1904 y 1916–1918, pulgar a 240 en 1905–1915.
const CROP_W = 1900;
const CROP_H = 730;

/** Ancho **visible** de cada captura en unidades de mundo. */
const SHOT_W = 760;

/** El factor con que se dibuja la imagen nativa. 760 / 1900 = 0,4. */
const SHOT_K = SHOT_W / CROP_W;

/** Alto del recorte, derivado: nunca se declara a mano para que no se deforme. */
const SHOT_H = CROP_H * SHOT_K;

/** Tamaño de la imagen completa, de la que la ventana muestra la esquina de arriba. */
const SHOT_FULL_W = NATIVE_W * SHOT_K;
const SHOT_FULL_H = NATIVE_H * SHOT_K;

const PAD = 44;
const GAP = 36;

/**
 * El marco del mosaico, en unidades de mundo.
 *
 * `MOSAIC_W` da **exactamente 840 px de cuadro** al zoom que calcula `framing.ts`, o sea
 * la zona segura completa: los 120 px de margen horizontal del manual, ni uno menos.
 */
export const MOSAIC_W = SHOT_W + PAD * 2;
export const MOSAIC_H = SHOT_H * 3 + GAP * 2 + PAD * 2;

/**
 * El cuerpo declarado de la región, en px de componente.
 *
 * Es el texto de una web de hotel —~15 px nativos— reducido a la escala del mosaico. Da
 * ~5,9 px en cuadro, o sea ilegible, y **está bien**: la región va declarada
 * `establishing` (ver `framing.ts`). Estos planos son de **reconocimiento**, no de lectura:
 * lo que se lee es forma y color, y que hay un buscador de disponibilidad arriba.
 */
export const MOSAIC_BODY = Math.round(((15 * SHOT_W) / NATIVE_W) * 100) / 100;

/**
 * Las tres capturas. Dos homes con buscador protagónico y un listado de habitaciones.
 *
 * Son webs **públicas** de hoteles clientes, y por eso pueden estar acá: la regla dura #3
 * protege datos operativos —reservas, huéspedes, tarifas, contactos—, no la portada que el
 * hotel publica para que la vean. Decisión.
 */
const SHOTS = [
  { file: "webs/diplomatic-home.jpg", alt: "Diplomatic Hotel — home con buscador" },
  { file: "webs/internacional-home.jpg", alt: "Hotel Internacional Mendoza — home con buscador" },
  { file: "webs/diplomatic-habitaciones.jpg", alt: "Diplomatic Hotel — listado de habitaciones" },
] as const;

/**
 * ⚠️ **El orden no es el del brief, y es a propósito.** Las dos homes van juntas arriba
 * porque sus buscadores quedan alineados a la misma altura del mosaico, y dos barras de
 * búsqueda una sobre otra se leen como un patrón —"esto lo hace Pxsol en los dos"— en vez
 * de como dos capturas sueltas. El listado de habitaciones cierra abajo, que es además el
 * orden en que se navega un sitio.
 */

export const WebMosaicPlane: React.FC = () => (
  <div
    data-anim="web-mosaic"
    style={{
      ...dcCardSurface,
      width: MOSAIC_W,
      height: MOSAIC_H,
      padding: PAD,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: GAP,
    }}
  >
    {SHOTS.map((s) => (
      <div
        key={s.file}
        data-anim="web-shot"
        style={{
          width: SHOT_W,
          height: SHOT_H,
          overflow: "hidden",
          borderRadius: 10,
          // Hairline y no sombra: §7 permite uno de los dos, nunca los dos, y la sombra ya
          // la lleva el marco.
          border: "1px solid #E4E4E7",
          boxSizing: "border-box",
          flex: "none",
        }}
      >
        <Img
          src={staticFile(s.file)}
          alt={s.alt}
          // Tamaño **completo**, con la caja de arriba recortando abajo y a la derecha. Así
          // la imagen conserva su proporción nativa exacta: no hay `objectFit` que pueda
          // estirarla ni recortarla de un lado imprevisto.
          //
          // ⚠️ **`maxWidth: "none"` no es decorativo.** `src/index.css` importa Tailwind, y
          // su Preflight trae `img { max-width: 100% }`. Un `width` inline **no** vence a un
          // `max-width` de hoja de estilos: la imagen se comprimía a los 758 px de la caja
          // en vez de desbordar 767,6 y ser recortada, así que entraba el ancho completo
          // del archivo —incluida la barra de scroll del navegador— solo más chico.
          //
          // El síntoma era un sliver claro de altura completa en el borde derecho de las
          // tres capturas. Se vio midiendo columnas sobre el still: x 909 con desvío 0,1 en
          // 90 filas muestreadas, o sea una franja uniforme, que es exactamente la firma de
          // un riel de scroll y no de contenido.
          style={{
            width: SHOT_FULL_W,
            height: SHOT_FULL_H,
            maxWidth: "none",
            display: "block",
          }}
        />
      </div>
    ))}
  </div>
);

/**
 * A qué escala de su resolución nativa se muestra cada captura, para el reporte.
 *
 * El zoom de la parada sale de `zoomToFrame` con `MOSAIC_W`/`MOSAIC_H`; se recalcula acá
 * con los mismos números para no importar `framing.ts` desde un módulo de contenido.
 */
export const shotScaleAtHold = (): {
  readonly zoom: number;
  readonly frameW: number;
  readonly scale: number;
} => {
  const zoom = Math.min(840 / MOSAIC_W, 1720 / MOSAIC_H);
  const frameW = SHOT_W * zoom;
  // Contra los 1900 px de la captura que efectivamente se ven, no contra los 1919 del
  // archivo: los 19 de la barra de scroll no se muestran.
  return { zoom, frameW, scale: frameW / CROP_W };
};

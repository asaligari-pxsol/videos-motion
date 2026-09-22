import { Img, staticFile } from "remotion";
import { dcCardSurface } from "../../screens/shared/dcSurface";

/**
 * **El mosaico de seis sitios de hotel hechos con Pxsol.** Cuatro hoteles, dos paraguayos.
 *
 * Pedido explícito de Marketing, y el único de sus tres que había quedado sin hacer: *"mostrar
 * que Pxsol hace las páginas web de los hoteles e integra el motor de reserva"*.
 *
 * **Eran tres, todas argentinas, y pasaron a seis el 22 sep 2026** con Zielo Hotel
 * (Asunción) y Parque Hotel Manantial (Encarnación) — que es el punto, porque el video se
 * proyecta en FITPAR, en Paraguay. La grilla pasó de una columna a dos **sin perder zoom**:
 * ver el bloque de `MOSAIC_W`.
 *
 * Reemplaza la parada 08.A, que era la tabla **Gestor de sitios** — filas con un slug y un
 * chip "Publicada". La tabla *afirma* que hay páginas publicadas; el mosaico las muestra.
 * Es la misma afirmación con el material real, y no cuesta un frame: el beat sigue en 325.
 *
 * ## El buscador es el mensaje, así que manda el recorte
 *
 * Las capturas traen tres flotantes que a tamaño chico son manchas más notorias que el logo
 * del hotel: el widget de WhatsApp (verde saturado), el badge de reCAPTCHA y un avatar de
 * chat. **Se recortan por abajo**, que es lo que pidió el brief — *"si hay que sacrificar
 * algo, sacrificá el pie, no el buscador"*. Las tres originales se recortan en la ventana;
 * las tres nuevas ya vienen recortadas en el archivo (ver `SHOTS`).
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

/**
 * **El lienzo nativo por defecto**, el de las tres capturas originales.
 *
 * ⚠️ **Ya no es global.** Las tres capturas paraguayas que entraron el 22 sep 2026 vienen
 * **recortadas en el archivo** a 1900×730 —ver `SHOTS`—, así que declaran su propio nativo
 * y la ventana no les recorta nada. La fórmula de abajo es la misma para los dos casos: una
 * imagen ya recortada llena la caja exacta y una sin recortar la desborda.
 */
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

/**
 * Tamaño al que se dibuja la imagen completa, del que la ventana muestra la esquina de
 * arriba. **Por captura**, porque no todas comparten lienzo — ver `SHOTS`.
 */
const shotFull = (n: { readonly w: number; readonly h: number }) => ({
  w: n.w * SHOT_K,
  h: n.h * SHOT_K,
});

const PAD = 44;
const GAP = 36;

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
 * Las seis capturas: **cuatro hoteles, dos de ellos paraguayos.**
 *
 * Son webs **públicas** de hoteles clientes, y por eso pueden estar acá: la regla dura #3
 * protege datos operativos —reservas, huéspedes, tarifas, contactos—, no la portada que el
 * hotel publica para que la vean. Decisión.
 *
 * **Zielo Hotel (Asunción) y Parque Hotel Manantial (Encarnación) entraron el 22 sep 2026**,
 * y son la razón de ser de la tanda: el video se proyecta en FITPAR, en Paraguay, y hasta
 * ahora las tres webs eran argentinas.
 *
 * ## Las nuevas vienen recortadas en el archivo, las viejas no
 *
 * Las tres originales son capturas de viewport a 1919×922 y la ventana de `WebMosaicPlane`
 * les recorta el pie. Las tres nuevas llegaron como PNG de 1917×927 y 1917×925 —o sea **ni
 * el mismo formato ni el mismo lienzo**—, así que se recortaron y convirtieron una sola vez,
 * al entrar, con `npx remotion ffmpeg -vf "crop=1900:730:0:0" -q:v 2`:
 *
 * - **1900 de ancho** saca el riel de la barra de scroll, igual que en las viejas.
 * - **730 de alto** saca los tres flotantes —WhatsApp, reCAPTCHA, avatar de chat— y deja el
 *   buscador entero con su botón. Verificado en el still de cada una: el WhatsApp más alto
 *   de las tres está en y≈781 y el buscador más bajo termina en y≈240.
 *
 * Por eso declaran `native: {w: 1900, h: 730}`: para ellas la ventana no recorta nada, la
 * imagen llena la caja exacta. **Preferir esto a recortar en el componente**, porque el
 * recorte de una captura es una propiedad del archivo y no del layout.
 */
type Shot = {
  readonly file: string;
  readonly alt: string;
  /** Lienzo del archivo. Sin esto, el de las capturas originales. */
  readonly native?: { readonly w: number; readonly h: number };
};

const RECORTADA = { w: CROP_W, h: CROP_H } as const;

const SHOTS: readonly Shot[] = [
  { file: "webs/diplomatic-home.jpg", alt: "Diplomatic Hotel — home con buscador" },
  { file: "webs/internacional-home.jpg", alt: "Hotel Internacional Mendoza — home con buscador" },
  { file: "webs/diplomatic-habitaciones.jpg", alt: "Diplomatic Hotel — listado de habitaciones" },
  { file: "webs/zielo-home.jpg", alt: "Zielo Hotel, Asunción — home con buscador", native: RECORTADA },
  { file: "webs/manantial-home.jpg", alt: "Parque Hotel Manantial, Encarnación — home con buscador", native: RECORTADA },
  { file: "webs/zielo-habitaciones.jpg", alt: "Zielo Hotel — habitaciones y servicios", native: RECORTADA },
];

/**
 * **El mosaico va en dos columnas de tres**, y el porqué está medido.
 *
 * Al pasar de 3 capturas a 6 la pregunta era dónde ponerlas sin que se desplomara el zoom.
 * Las tres variantes, **medidas sobre still** y coincidiendo al píxel con el cálculo:
 *
 * | Variante | Marco | Zoom | Manda | Captura en cuadro | vs. las 3 de antes |
 * |---|---|---|---|---|---|
 * | 1 columna | 848 × 1692* | 0,556 | alto | 422 px | **−39 %** |
 * | **2 columnas** | **1644 × 1036** | **0,907** | alto | **690 px** | **igual** |
 * | 3 columnas | 2440 × 708* | 0,689 | ancho | 523 px | −24 % |
 *
 * \* medidas con 5 capturas, que es como se probó; con 6 la de 1 columna crece todavía más.
 *
 * **Dos columnas mete el doble de capturas sin costar un solo punto de zoom.** El alto no se
 * mueve porque la columna más alta sigue teniendo tres, y 1644 todavía entra en los 1680 de
 * zona útil. Cada captura se sigue viendo a 690 px de cuadro, el 36,3 % de su nativo.
 *
 * ⚠️ **Quedan 36 px de margen contra el límite de ancho.** Una séptima captura obliga a tres
 * columnas y ahí el zoom cae a 0,689, porque pasa a mandar el ancho. Si hay que sumar más,
 * el camino no es agregar una columna sino bajar `SHOT_W`.
 *
 * ⚠️ **Al mosaico no le aplica la caja de 896×501.** Esa es la de los planos de *lectura*,
 * y sale de exigir 30 px de cuerpo; el mosaico va declarado `establishing` (ver
 * `framing.ts`) justamente porque es **reconocimiento, no lectura**. Lo que sí tiene que
 * cumplir es entrar en la zona útil de 1680×940, que es contra lo que se calculó la tabla.
 */
const COLS = 2;
const ROWS = Math.ceil(SHOTS.length / COLS);

export const MOSAIC_W = SHOT_W * COLS + GAP * (COLS - 1) + PAD * 2;
export const MOSAIC_H = SHOT_H * ROWS + GAP * (ROWS - 1) + PAD * 2;

/**
 * ⚠️ **El orden no es el del brief, y es a propósito.** La grilla llena **por filas**, así
 * que el orden del arreglo es el orden de lectura: las dos homes argentinas comparten la
 * primera fila, y sus buscadores quedan alineados a la misma altura. Dos barras de búsqueda
 * una al lado de la otra se leen como un patrón —"esto lo hace Pxsol en las dos"— en vez de
 * como dos capturas sueltas, que era la razón original y se conserva al pasar a dos
 * columnas.
 *
 * **Cinco de las seis muestran el buscador** (la excepción es `diplomatic-habitaciones`,
 * que está scrolleada). Antes eran dos de tres.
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
      display: "grid",
      gridTemplateColumns: `repeat(${COLS}, ${SHOT_W}px)`,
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
            width: shotFull(s.native ?? { w: NATIVE_W, h: NATIVE_H }).w,
            height: shotFull(s.native ?? { w: NATIVE_W, h: NATIVE_H }).h,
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
  // ⚠️ Iba con 840×1720, que es la zona útil del cuadro **vertical**: quedó de la rama
  // `arquitectura-lienzo-camara` y sobrevivió al pasaje a 1920×1080. Reportaba 0,488 de
  // zoom donde el encuadre real usa 0,907, o sea que subestimaba la escala casi a la
  // mitad. Ahora son los 1680×940 de esta rama, los mismos que usa `framing.ts`.
  const zoom = Math.min(1680 / MOSAIC_W, 940 / MOSAIC_H);
  const frameW = SHOT_W * zoom;
  // Contra los 1900 px de la captura que efectivamente se ven, no contra los 1919 del
  // archivo: los 19 de la barra de scroll no se muestran.
  return { zoom, frameW, scale: frameW / CROP_W };
};

import { Img } from "remotion";
import { ChannelListScreen } from "../../screens/channel/ChannelListScreen";
import { cardChannels } from "../../screens/channel/data";
import { uiFontFamily } from "../../screens/fonts";

/**
 * **Los dos planos de Channel Manager que muestran los logos reales de las OTAs.**
 *
 * Pedido (19 ago 2026): *"hacer que el beat de Channel muestre los logos
 * reales de OTAs. ChannelListScreen.tsx ya dibuja los logos, pero nadie lo importa. El
 * video muestra ChannelListTile con un ícono genérico de globo. Esto es conectar, no
 * producir."*
 *
 * Exacto: los cuatro PNG de `public/otas/` estaban validados en `docs/06-fuentes.md`,
 * referenciados desde `screens/channel/data.ts`, y **no aparecían en un solo frame** del
 * video. El beat mostraba `ChannelListTile`, que dibuja un globo para las ocho filas.
 *
 * ## Los dos planos
 *
 * | | Qué es | Qué dice |
 * |---|---|---|
 * | **contenedor** | `ChannelListScreen` (03.A) al 65 % | Que los logos están **dentro del producto** |
 * | **push-in** | La columna de logos, dibujada acá | Que son **estas** marcas, reconocibles a tres metros |
 *
 * El contenedor envuelve la pantalla transpilada sin tocarla (regla dura #1): la escala
 * desde afuera, que es como el repo anima todo lo que viene del `.dc`. El push-in **se
 * dibuja acá** y no recorta la tarjeta transpilada — el motivo está en `logoBox()`, y es
 * una sola línea de CSS que no se puede alcanzar desde afuera.
 *
 * ## Por qué el push-in no usa `ChannelListScreen`
 *
 * Porque no tiene los logos que hacen falta. La 03.A tiene 8 filas y solo 3 con logo real
 * (ROOMFARES, Booking, Expedia): **Airbnb y Despegar no están ahí**, viven en
 * `cardChannels`. Y el reconocimiento de marca depende del color —el azul de Booking, el
 * coral de Airbnb—, así que el plano que los vende necesita esa lista.
 */

// ─────────────────────────────────────────────────────────────────────────
// Plano contenedor · 03.A
// ─────────────────────────────────────────────────────────────────────────

/** El lienzo nativo de la pantalla transpilada. */
const SCREEN_W = 1920;
const SCREEN_H = 1000;

/**
 * **Cuánto se encoge la pantalla para el plano contenedor.**
 *
 * No es una preferencia: sale de un techo. `ProductNode` reemplaza la región por el
 * afiche del producto cuando el zoom baja de `NEAR_ABOVE` (0,6), y el zoom de una región
 * sale de `zoomToFrame`, o sea `840 / ancho`. Para que no baje de 0,6 el ancho no puede
 * pasar de 1400 unidades de mundo — y la pantalla mide 1920.
 *
 * 0,65 la deja en 1248 de ancho, o sea zoom 0,673: con margen sobre el 0,6 y con la
 * pantalla entera en cuadro.
 *
 * ⚠️ El cuerpo queda en 7 px en cuadro. **Es correcto y es el punto**: nadie lee esta
 * tabla, se lee su forma. Por eso la región se declara `establishing` (ver `framing.ts`),
 * que exime de la regla de legibilidad y solo de esa.
 */
export const SCREEN_SCALE = 0.65;

export const CHANNEL_SCREEN_W = SCREEN_W * SCREEN_SCALE; // 1248
export const CHANNEL_SCREEN_H = SCREEN_H * SCREEN_SCALE; // 650

/** El cuerpo de la 03.A, ya escalado: es lo que tiene que declarar la región. */
export const CHANNEL_SCREEN_BODY = 16 * SCREEN_SCALE; // 10,4

export const ChannelScreenPlane: React.FC<{ readonly rowsIn?: number }> = ({ rowsIn }) => (
  <div
    style={{
      width: CHANNEL_SCREEN_W,
      height: CHANNEL_SCREEN_H,
      overflow: "hidden",
      borderRadius: 20 * SCREEN_SCALE,
    }}
  >
    <div
      style={{
        width: SCREEN_W,
        height: SCREEN_H,
        transformOrigin: "0 0",
        transform: `scale(${SCREEN_SCALE})`,
      }}
    >
      <ChannelListScreen rowsIn={rowsIn} />
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// Push-in · la columna de logos
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Cuántos logos entran en el push-in.** El número que manda.
 *
 * La primera versión fijaba los píxeles del logo (220, el 20 % del ancho) y dejaba que la
 * cantidad saliera de ahí. Estaba al revés, y el still lo mostró: entraban **dos**
 * —Booking y Expedia— y Airbnb quedaba afuera.
 *
 * Airbnb es uno de los tres que nombró *"el reconocimiento de Booking, Airbnb y
 * Expedia depende del color (azul, coral, amarillo)"*. Un encuadre que deja el coral fuera
 * de cuadro no cumple el pedido aunque cumpla el número.
 *
 * **Está en 4 desde el 19 ago 2026**, confirmado, y así entra también Despegar
 * — o sea los cuatro logos reales que tiene el repo.
 *
 * ⚠️ Y con la columna dibujada acá subir de 3 a 4 **no encoge el logo**: el tamaño lo fija
 * `SQUARE_LOGO_FRAME_H` y lo que se acorta es la fila (de 540 a 405 px de cuadro). Cuando
 * el push-in era un recorte de la tarjeta transpilada sí lo encogía —de 171 a 128 px—
 * porque la escala del recorte tenía que crecer para que entrara una fila más.
 */
const LOGOS_WANTED = 4;

/** Alto de un isotipo cuadrado, en píxeles de cuadro. Es la medida de referencia. */
const SQUARE_LOGO_FRAME_H = 171;

/**
 * La ventana del push-in, en unidades de mundo.
 *
 * El alto de 860 es `TILE_MAX_H` (`framing.ts`) y es el eje que manda: da `zoomToFrame` =
 * **exactamente 2,0**, el mismo zoom que las otras 21 paradas de contenido. El push-in
 * cambia de escala agrandando **el contenido**, no acercando la cámara, así que no hay que
 * pelear con el tope de zoom de 3,0 ni con el piso de nivel de detalle de `detail.ts`.
 *
 * El ancho de 248 deja entrar el logo más ancho —Expedia, 321 px de cuadro— con 87 px de
 * aire a cada lado.
 */
export const LOGO_WINDOW_W = 248;
export const LOGO_WINDOW_H = 860;
const LOGO_WINDOW_ZOOM = 2.0;

/**
 * Un píxel de cuadro, en unidades de mundo.
 *
 * Todo lo de abajo se declara en **píxeles de cuadro** y se multiplica por esto. Es lo que
 * permite escribir "171" y que signifique 171 px en el televisor, sin rehacer la cuenta
 * del zoom en cada línea.
 */
const PX = 1 / LOGO_WINDOW_ZOOM;

/** Alto de fila: las cuatro enteras más 50 de asomo, que dice que la lista sigue. */
const ROW_H = (LOGO_WINDOW_H - 50) / LOGOS_WANTED;

/** El aspecto nativo de cada logo de `public/otas/`. */
const OTA_NATIVE: Readonly<Record<string, { readonly w: number; readonly h: number }>> = {
  "booking.png": { w: 2500, h: 2445 },
  "expedia.png": { w: 2500, h: 708 },
  "airbnb.png": { w: 512, h: 512 },
  // El **isotipo cuadrado** de 225, no el wordmark de 1280 de `assets/Logos externos`: a
  // 171 px de objetivo el cuadrado da 0,76× de su nativo, o sea que no se interpola.
  "despegar.png": { w: 225, h: 225 },
  "roomcloud.png": { w: 800, h: 514 },
  "roomfares.png": { w: 433, h: 756 },
};

export const OTA_NATIVE_WIDTHS: Readonly<Record<string, number>> = Object.fromEntries(
  Object.entries(OTA_NATIVE).map(([k, v]) => [k, v.w]),
);

/**
 * **Compensación por área visual**, y por qué esta columna no recorta la tarjeta
 * transpilada.
 *
 * El push-in era un recorte de `ChannelModuleCard` y funcionaba, salvo en una cosa:
 * **Expedia se veía a un tercio del tamaño de Booking y Airbnb.**
 *
 * La causa es una línea del transpilado:
 *
 *     <Img style={{ width: size * 0.62, height: size * 0.62, objectFit: "contain" }} />
 *
 * Una caja **cuadrada** con `contain`. Booking (2500×2445) y Airbnb (512×512) son isotipos
 * cuadrados y la llenan. Expedia es un lockup horizontal de 2500×708: entra por el ancho y
 * queda al **29 % de la altura**. Y bajo `contain` el alto renderizado depende **solo** del
 * aspecto del archivo, así que no se arregla desde afuera:
 *
 * | Intento | Por qué no |
 * |---|---|
 * | Usar el isotipo de Expedia | **No existe.** Los dos archivos del repo son el mismo lockup horizontal de 2500×708 |
 * | Recortar el relleno del PNG | **No hay relleno.** La tinta ocupa el 100 % del lienzo en los cuatro archivos, medido |
 * | Lienzo cuadrado con el wordmark adentro | `contain` da lo mismo: el alto sigue siendo ancho/3,53 |
 * | Dejar que desborde el badge | El badge tiene `overflow: hidden` |
 *
 * La única palanca es el estilo del `<Img>`, y vive dentro del transpilado, que no se toca.
 * Así que la columna se dibuja acá, **con los mismos datos** (`cardChannels`) y el mismo
 * filete, y la compensación se aplica donde se puede.
 *
 * ## La cuenta
 *
 * Un isotipo cuadrado ocupa 171 × 171 = 29.241 px². Un wordmark de aspecto `a` con la misma
 * **área aparente** mide `√(área/a)` de alto y eso por `a` de ancho. Para Expedia, con
 * a = 3,53: **321 × 91**.
 *
 * Igualar el **alto** en vez del área sería peor: Expedia quedaría en 171 de alto y 604 de
 * ancho, o sea el 56 % del cuadro y tres veces el peso visual de Booking. El área es la
 * medida que hace que dos formas distintas se lean con el mismo énfasis.
 *
 * Y para un logo cuadrado la fórmula devuelve 171 × 171 exacto, así que **Booking y Airbnb
 * no cambian** — que es lo que se pidió.
 *
 * Efecto lateral bueno de dibujar la columna acá: se fueron las tres constantes que había
 * que medir sobre un still para recortar la tarjeta (alto de fila 82, tope de filas 118,
 * arranque del nombre 96). Eran exactamente el tipo de número que queda viejo sin que nadie
 * se entere.
 */
const logoBox = (file: string): { readonly w: number; readonly h: number } => {
  const nat = OTA_NATIVE[file];
  if (!nat) return { w: SQUARE_LOGO_FRAME_H, h: SQUARE_LOGO_FRAME_H };
  const aspect = nat.w / nat.h;
  const h = Math.sqrt((SQUARE_LOGO_FRAME_H * SQUARE_LOGO_FRAME_H) / aspect);
  return { w: h * aspect, h };
};

/** El nombre de archivo de un logo, sacado de la URL que armó `staticFile()`. */
const fileOf = (img: string): string => img.split("/").pop() ?? "";

/**
 * A qué escala de su resolución nativa queda cada logo en el hold.
 *
 * Un logo por encima de 1,0 se interpola y se ve blando en un televisor. Se compara el
 * **ancho renderizado** contra el nativo, que es el eje que manda en un wordmark.
 */
export const otaScaleAtHold = (file: string): number =>
  logoBox(file).w / (OTA_NATIVE[file]?.w ?? 1);

/** Alto y ancho en píxeles de cuadro de cada logo. Es lo que se reporta. */
export const otaBoxAtHold = (file: string): { readonly w: number; readonly h: number } =>
  logoBox(file);

/** Los logos que entran en cuadro con la cantidad de filas elegida. */
export const LOGOS_IN_FRAME: readonly string[] = cardChannels
  .slice(0, LOGOS_WANTED)
  .map((c) => fileOf(c.brand.img))
  .filter(Boolean);

/**
 * El elemento más chico que tiene que leerse en este plano es **el logo**, y su alto en
 * unidades de mundo es lo que la región declara como `bodyFontSize`: en cuadro no hay
 * texto, así que declarar un cuerpo sería mentir en el reporte de encuadre.
 */
export const LOGO_PLANE_BODY = SQUARE_LOGO_FRAME_H * PX;

/**
 * El push-in: la columna de logos de las OTAs.
 *
 * ⚠️ **Estático a propósito.** *"Hold LARGO en la parada, 4-5 segundos, absolutamente
 * quieto. Es el frame que tiene que frenar a alguien que pasa caminando, y el video no
 * tiene sonido: lo que engancha es la quietud, no el tamaño."* No hay una sola prop de
 * animación acá, y `npm run recorrido` verifica que el plano dé cero píxeles de cambio.
 */
export const ChannelLogoPlane: React.FC = () => (
  <div
    style={{
      width: LOGO_WINDOW_W,
      height: LOGO_WINDOW_H,
      overflow: "hidden",
      borderRadius: 26 * PX,
      background: "#FFFFFF",
    }}
  >
    {cardChannels.map((c) => {
      const box = logoBox(fileOf(c.brand.img));
      return (
        <div
          key={c.name}
          data-anim="module-row"
          style={{
            height: ROW_H,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            // El mismo filete que la tarjeta módulo, en el mismo tono.
            borderTop: `${PX}px solid rgba(0,0,23,.09)`,
            boxSizing: "border-box",
          }}
        >
          {c.brand.img ? (
            <Img
              src={c.brand.img}
              style={{ width: box.w * PX, height: box.h * PX, objectFit: "contain" }}
            />
          ) : (
            // Las marcas de letra del `.dc`, con su color propio. Hoy caen en la cuarta
            // fila y más abajo, o sea fuera de cuadro con `LOGOS_WANTED` en 3.
            <span
              style={{
                width: SQUARE_LOGO_FRAME_H * PX,
                height: SQUARE_LOGO_FRAME_H * PX,
                borderRadius: 46 * PX,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: uiFontFamily,
                fontSize: 68 * PX,
                fontWeight: 700,
                background: c.brand.logoBg,
                color: c.brand.logoFg,
              }}
            >
              {c.brand.mark}
            </span>
          )}
        </div>
      );
    })}
  </div>
);

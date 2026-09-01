/**
 * **El encuadre sale del contenido, no del criterio.**
 *
 * Antes cada parada de `cameraPath.ts` llevaba un zoom elegido a mano
 * (`Z_CARD = 1.1`, `Z_SCENE = 0.66`, `Z_DETAIL = 4.4`). Dos fallas, las dos
 * reportadas mirando el video y confirmadas después por medición:
 *
 * | Síntoma | Causa |
 * |---|---|
 * | Texto ilegible a 3-4 metros | `Z_SCENE 0.66` × cuerpo 16px = **10,6px en cuadro** |
 * | Planos que encuadran fragmentos ("de IA", "atbot", dos letras de "Reservas") | `Z_DETAIL 4.4` sobre una tarjeta de 720px muestra **1/3,8 de su ancho** |
 *
 * Ninguna de las dos se arregla ajustando el número: las dos vienen de que el
 * zoom no sabía nada del elemento que estaba mirando. Acá el zoom **se calcula**
 * a partir del tamaño del elemento, y las tres reglas se verifican por medición
 * en `cameraPath.ts`, con `throw` a nivel de módulo si alguna falla.
 *
 * ## Las tres reglas
 *
 * 1. **Cobertura.** El elemento entra **entero** con los márgenes del manual.
 *    Si no entra, o se abre el zoom o la región se parte en dos paradas.
 * 2. **Legibilidad.** Cuerpo ≥ 30px en cuadro, cifras de display ≥ 60px.
 * 3. **Tope de zoom.** Ninguna parada por encima de 3,0. Si algo necesita más
 *    para leerse, el elemento es demasiado chico y hay que encuadrar otra cosa.
 *    El 8× de la referencia es un **pass-through de 12-20 frames**, no una
 *    parada — en un hold no existe.
 */

import { safeZone, videoConfig } from "../tokens";

/**
 * El cuadro. **El número no se escribe acá**: sale de `videoConfig`
 * (`src/tokens.ts`), que es lo mismo que declaran las composiciones. Tenerlo
 * duplicado es lo que permitía que las dos fuentes se desincronizaran.
 */
export const FRAME_W = videoConfig.width;
export const FRAME_H = videoConfig.height;

/** Zona segura del manual de marca (CLAUDE.md → "Zona segura"), vía `tokens.safeZone`. */
export const SAFE_MARGIN_X = safeZone.marginHorizontalPx;
export const SAFE_MARGIN_Y = safeZone.marginVerticalPx;

/** Lo que queda para el contenido, en píxeles de cuadro. */
export const USABLE_W = FRAME_W - 2 * SAFE_MARGIN_X; // 1680
export const USABLE_H = FRAME_H - 2 * SAFE_MARGIN_Y; // 880

/**
 * Tope duro de zoom en una parada.
 *
 * Por encima de 3,0 no se está encuadrando un elemento: se está encuadrando un
 * pedazo de uno.
 */
export const MAX_HOLD_ZOOM = 3.0;

/** Cuerpo mínimo legible a 3-4 metros, en píxeles del cuadro final. */
export const MIN_BODY_PX = 30;

/** Cifras y titulares, en píxeles del cuadro final. */
export const MIN_DISPLAY_PX = 60;

/**
 * Un elemento encuadrable: su tamaño en unidades de mundo y el cuerpo de texto
 * que usa. `bodyFontSize` es el tamaño **en el componente**, antes del zoom.
 */
export type Region = {
  /** Ancho del elemento en unidades de mundo. */
  readonly w: number;
  /** Alto del elemento en unidades de mundo. */
  readonly h: number;
  /** El texto de cuerpo del componente, en px de componente. */
  readonly bodyFontSize: number;
  /** La cifra o titular más chico que tiene que leerse. Opcional. */
  readonly displayFontSize?: number;
  /**
   * **Cuánto alto tiene que entrar en cuadro**, si no es el elemento entero.
   *
   * Existe para una sola figura, y es una figura deliberada: el sidebar
   * **cortado por el borde**. Un sidebar que entra completo, flotando, con la
   * mitad de abajo en blanco, no se lee como sidebar — se lee como una tarjeta
   * a medio llenar. Cortado por el borde del cuadro, se lee como lo que es:
   * una interfaz que sigue más allá.
   *
   * Recortar la tarjeta para que no sobre blanco sería la otra salida, y es
   * peor: el manual define el espacio en blanco como recurso gráfico esencial,
   * no como espacio a eliminar.
   *
   * ⚠️ Es la única forma legítima de que un elemento no entre entero. La regla
   * de cobertura sigue en pie: lo que se ve tiene que ser una unidad con
   * sentido. Acá lo es —el rail con su ítem encendido y el submenú abierto—, y
   * lo que queda afuera no aporta.
   */
  readonly focusH?: number;
  /** Dónde está el centro de esa parte, respecto del centro del elemento. */
  readonly focusDy?: number;
  /**
   * **Plano contenedor**: encuadra una pantalla entera para decir *dónde vive*
   * algo, no para leerla.
   *
   * Exime de la regla 2 (legibilidad) y **solo de esa**. Cobertura y tope de zoom
   * siguen valiendo.
   *
   * ## Por qué hacía falta una categoría nueva
   *
   * Las tres reglas de arriba asumen que toda parada es un plano de **lectura**, y
   * hasta el 19 ago 2026 eso era cierto. La parada 03.A del Channel Manager rompe
   * el supuesto: su trabajo es mostrar la pantalla de "Canales de venta" completa
   * para que se entienda que los logos de las OTAs están **dentro del producto**,
   * y recién después el push-in los agranda hasta que se reconocen.
   *
   * Una pantalla de 1920 px de ancho metida en 840 px de zona segura queda a 0,44
   * de escala: su cuerpo de 16 px da 7 px en cuadro. Es ilegible, y está bien que
   * lo sea — nadie tiene que leer esa tabla. Lo que se lee es la **forma**: un rail
   * oscuro, una tabla, una columna de logos de colores.
   *
   * ⚠️ **No es una válvula de escape para bajar el zoom.** Si un plano tiene texto
   * que el espectador debería poder leer, no es un contenedor: es una parada mal
   * encuadrada, y hay que partirla en regiones como hizo el resto del video. El
   * reporte de `npm run encuadre` marca estos planos con `CONT` justamente para que
   * se vea de un vistazo cuántos hay — si son más de dos o tres, algo se está
   * usando mal.
   */
  readonly establishing?: boolean;
  /**
   * **Con qué rotación de cámara se sostiene esta parada.** Solo 0 o ±90 exactos.
   *
   * Un cuadro vertical y una pantalla apaisada no se llevan: 1920 px de pantalla en 840
   * de zona segura son 0,44 de escala y un cuerpo de 7 px. Girar la cámara 90° cambia
   * cuál lado del cuadro recibe cuál lado del contenido, y **la zona segura se
   * intercambia con él**: el largo del elemento pasa a medirse contra los 1720 px de
   * alto en vez de contra los 840 de ancho.
   *
   * Eso es lo que `usableFor()` resuelve, y es la única razón por la que este campo vive
   * en `framing.ts` y no solo en la cámara: sin intercambiar los ejes, `zoomToFrame()`
   * calcularía el zoom de un encuadre que no es el que se va a ver.
   *
   * ## Por qué solo 0 y ±90, y por qué exactos
   *
   * Regla dura (19 ago 2026): *"los holds solo aterrizan en 0° o ±90° EXACTOS.
   * Ningún hold en ángulo intermedio (produce resampleo y temblor de texto)."*
   *
   * Y tiene la misma causa que el push-in que se descartó en `cameraPath.ts`: en un
   * múltiplo de 90° cada píxel del contenido cae sobre un píxel del cuadro, así que no
   * hay interpolación. En 43° cada glifo se remuestrea, y sobre texto chico eso se lee
   * como que hierve — con el agravante de que en un hold hay segundos para notarlo.
   */
  readonly holdRotDeg?: 0 | 90 | -90;
};

/**
 * **La zona segura de una región, según cómo se la mira.**
 *
 * Con la cámara a ±90° el ancho del elemento se mide contra el **alto** del cuadro. No es
 * un detalle de conveniencia: es la diferencia entre una pantalla de 1920 px a 0,44 de
 * escala (cuerpo 7 px, ilegible) y a 0,90 (cuerpo 14 px, el doble).
 */
export const usableFor = (r: Region): { readonly w: number; readonly h: number } =>
  Math.abs(r.holdRotDeg ?? 0) === 90
    ? { w: USABLE_H, h: USABLE_W }
    : { w: USABLE_W, h: USABLE_H };

/** El alto que tiene que entrar: el declarado, o el elemento entero. */
export const framedHeight = (r: Region): number => r.focusH ?? r.h;

/**
 * **El zoom que deja el elemento entero dentro de la zona segura.**
 *
 * Es un `min` de los dos ejes: gana el que aprieta. No se redondea ni se
 * ajusta después — si el número que sale no sirve, lo que hay que cambiar es
 * el elemento, no el número.
 */
export const zoomToFrame = (r: Region): number => {
  const u = usableFor(r);
  return Math.min(u.w / r.w, u.h / framedHeight(r));
};

/** Ancho máximo de un elemento que quiere leerse con cuerpo `bodyFontSize`. */
export const maxWidthForLegibility = (bodyFontSize: number): number =>
  (USABLE_W * bodyFontSize) / MIN_BODY_PX;

/** El veredicto de una región, con los tres números que lo justifican. */
export type FramingCheck = {
  readonly zoom: number;
  readonly bodyPx: number;
  readonly displayPx: number | null;
  readonly fitsWidth: boolean;
  readonly fitsHeight: boolean;
  readonly legible: boolean;
  readonly underZoomCap: boolean;
  readonly ok: boolean;
  /** Qué falló, en castellano, para el mensaje de error. */
  readonly problems: readonly string[];
};

export const checkFraming = (r: Region): FramingCheck => {
  const zoom = zoomToFrame(r);
  const bodyPx = r.bodyFontSize * zoom;
  const displayPx = r.displayFontSize == null ? null : r.displayFontSize * zoom;

  // El elemento entra por construcción en el eje que manda; el otro sobra.
  // Se verifican los dos igual, porque el día que alguien fije el zoom a mano
  // este chequeo es lo único que lo agarra.
  const u = usableFor(r);
  const fitsWidth = r.w * zoom <= u.w + 0.5;
  const fitsHeight = framedHeight(r) * zoom <= u.h + 0.5;
  // Un plano contenedor no se lee: ver `Region.establishing`.
  const legible =
    r.establishing === true ||
    (bodyPx >= MIN_BODY_PX && (displayPx == null || displayPx >= MIN_DISPLAY_PX));
  const underZoomCap = zoom <= MAX_HOLD_ZOOM;

  const problems: string[] = [];
  if (!fitsWidth) problems.push(`no entra a lo ancho (${Math.round(r.w * zoom)}px sobre ${u.w})`);
  if (!fitsHeight)
    problems.push(`no entra a lo alto (${Math.round(framedHeight(r) * zoom)}px sobre ${u.h})`);
  if (r.establishing !== true && bodyPx < MIN_BODY_PX)
    problems.push(
      `cuerpo ilegible: ${bodyPx.toFixed(1)}px en cuadro, mínimo ${MIN_BODY_PX}. ` +
        `El elemento no puede pasar de ${Math.round(maxWidthForLegibility(r.bodyFontSize))}px de ancho`,
    );
  if (r.establishing !== true && displayPx != null && displayPx < MIN_DISPLAY_PX)
    problems.push(`cifra chica: ${displayPx.toFixed(1)}px en cuadro, mínimo ${MIN_DISPLAY_PX}`);
  if (!underZoomCap)
    problems.push(`zoom ${zoom.toFixed(2)} sobre el tope de ${MAX_HOLD_ZOOM} — encuadrá otro elemento`);

  return {
    zoom,
    bodyPx,
    displayPx,
    fitsWidth,
    fitsHeight,
    legible,
    underZoomCap,
    ok: problems.length === 0,
    problems,
  };
};

/**
 * **El ancho estándar de una pieza de producto.**
 *
 * Sale del cálculo, no de una preferencia: con cuerpo de 16px hace falta zoom
 * ≥ 1,88 para llegar a 30px en cuadro, y a ese zoom entran 840/1,88 = 448px de
 * ancho. 420 deja margen para que una pieza un poco más alta no baje el zoom
 * por debajo del umbral.
 *
 * Es lo que convierte "una pantalla = una parada" en "una pantalla = 2-4
 * paradas": a este ancho no entra una pantalla apaisada del `.dc`, entra una
 * **región** suya.
 */
export const TILE_W = 420;

/**
 * Alto máximo de una pieza antes de que el eje vertical empiece a mandar.
 *
 * A 420 de ancho el zoom es 2,0; el alto puede llegar a 1720/2,0 = 860 sin
 * bajarlo. Más alto que eso y el zoom cae, y con él la legibilidad.
 */
export const TILE_MAX_H = 860;

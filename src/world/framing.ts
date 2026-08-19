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

/** El cuadro. */
export const FRAME_W = 1080;
export const FRAME_H = 1920;

/** Zona segura del manual de marca (CLAUDE.md → "Zona segura"). */
export const SAFE_MARGIN_X = 120;
export const SAFE_MARGIN_Y = 100;

/** Lo que queda para el contenido, en píxeles de cuadro. */
export const USABLE_W = FRAME_W - 2 * SAFE_MARGIN_X; // 840
export const USABLE_H = FRAME_H - 2 * SAFE_MARGIN_Y; // 1720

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
};

/** El alto que tiene que entrar: el declarado, o el elemento entero. */
export const framedHeight = (r: Region): number => r.focusH ?? r.h;

/**
 * **El zoom que deja el elemento entero dentro de la zona segura.**
 *
 * Es un `min` de los dos ejes: gana el que aprieta. No se redondea ni se
 * ajusta después — si el número que sale no sirve, lo que hay que cambiar es
 * el elemento, no el número.
 */
export const zoomToFrame = (r: Region): number =>
  Math.min(USABLE_W / r.w, USABLE_H / framedHeight(r));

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
  const fitsWidth = r.w * zoom <= USABLE_W + 0.5;
  const fitsHeight = framedHeight(r) * zoom <= USABLE_H + 0.5;
  const legible = bodyPx >= MIN_BODY_PX && (displayPx == null || displayPx >= MIN_DISPLAY_PX);
  const underZoomCap = zoom <= MAX_HOLD_ZOOM;

  const problems: string[] = [];
  if (!fitsWidth) problems.push(`no entra a lo ancho (${Math.round(r.w * zoom)}px sobre ${USABLE_W})`);
  if (!fitsHeight)
    problems.push(`no entra a lo alto (${Math.round(framedHeight(r) * zoom)}px sobre ${USABLE_H})`);
  if (bodyPx < MIN_BODY_PX)
    problems.push(
      `cuerpo ilegible: ${bodyPx.toFixed(1)}px en cuadro, mínimo ${MIN_BODY_PX}. ` +
        `El elemento no puede pasar de ${Math.round(maxWidthForLegibility(r.bodyFontSize))}px de ancho`,
    );
  if (displayPx != null && displayPx < MIN_DISPLAY_PX)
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

/**
 * El lenguaje de guion de la serie. Un video es una lista de **pasos**; cada paso es un estado
 * real del PMS (una captura de `public/cap/`) que se sostiene quieto mientras se lee.
 *
 * Reglas de movimiento que este modelo impone (y por las que existe):
 * - **La cámara sólo se mueve al empezar un paso**, y sólo si el encuadre cambió. Después queda
 *   absolutamente quieta hasta el paso siguiente: los holds son estáticos.
 * - **El cambio de estado es consecuencia de un clic.** El cursor llega, clickea al final del
 *   paso, y el paso siguiente arranca con la transición de la interfaz.
 * - Nunca dos efectos en el mismo instante: transición de UI → cámara → cursor, en ese orden.
 */

export type Rect = { x: number; y: number; w: number; h: number };
export type Punto = [number, number];

export type Transicion =
  | "fade"
  | "corte"
  /** Un panel que entra deslizando desde la derecha (drawers del PMS). `rect` en px de UI. */
  | { panel: Rect };

/** Qué parte del cuadro ocupa la interfaz. «der»/«izq» deja lugar para una pieza complementaria. */
export type Lado = "todo" | "izq" | "der";

export type Paso = {
  /** Nombre de la captura sin extensión, p. ej. `plano-base`. `null` = sólo placa. */
  img: string | null;
  /** Duración en frames. */
  dur: number;
  /** Encuadre en px de UI (1920×1080). `"full"` = la ventana entera. Si falta, se mantiene. */
  cam?: Rect | "full";
  /** Encuadre propio para el cuadrado, si el de 16:9 no entra legible. */
  camSq?: Rect | "full";
  lado?: Lado;
  /**
   * La cámara puede dejar ver el borde de la ventana. Para los avisos (toasts) que el PMS muestra
   * pegados al borde de abajo: sin esto el límite los empuja debajo del subtítulo.
   */
  sinLimite?: boolean;
  /** Texto del subtítulo (= la locución). `undefined` mantiene el anterior, `null` lo oculta. */
  sub?: string | null;
  /** Adonde va el cursor en este paso (px de UI). */
  cur?: Punto | Rect;
  /** Frame del paso en que el cursor llega. Por defecto, 8 frames antes del final. */
  curAt?: number;
  /** Si clickea al llegar. */
  click?: boolean;
  trans?: Transicion;
  /**
   * Foto de la situación real que la pantalla resuelve (sólo en la versión «situaciones y
   * personas»). La interfaz se corre a `lado` (por defecto «der») y la foto va en tarjeta del
   * otro lado. `cam`/`camSq` reemplazan el encuadre SÓLO en ese paso y sólo en esa versión.
   */
  foto?: { k: string; lado?: "izq" | "der"; cam?: Rect; camSq?: Rect };
  /** Pieza complementaria activa durante el paso (ver `piezas.tsx`). */
  pieza?: string;
  /** Rótulo de sección arriba a la izquierda. `null` lo oculta. */
  seccion?: string | null;
  /** Placa de marca a cuadro completo. */
  placa?: Placa;
  /**
   * Titular de venta al costado de la ventana (assets del Motor, 05/10/2026): reemplaza al
   * subtítulo cuando el video va sin locución. Va del lado opuesto a `lado`. Se hereda como `sub`.
   */
  tit?: { k?: string; t: string; e?: string } | null;
  /**
   * Módulo a resaltar (px de UI) sin cortar la pantalla (corrección, 05/10/2026): el
   * resto se oscurece y el módulo se levanta agrandado sobre la ventana completa.
   */
  foco?: Rect;
};

export type Placa =
  | {
      tipo: "intro"; titulo: string; enfasis: string; kicker?: string;
      /**
       * Animación al costado de la portada (pedido, 24/09): estados reales del PMS en una
       * ventana, que se funden uno en otro. `r` en px de UI de la captura. Sólo sin personas.
       */
      anim?: { img: string; r: Rect }[];
    }
  | { tipo: "cierre"; titulo: string; enfasis?: string }
  | { tipo: "ademas"; titulo: string; items: { t: string; d: string }[] };

export type Video = {
  id: string; titulo: string; pasos: Paso[];
  /** false: el texto de `sub` es sólo locución (voz en off + SRT), no se dibuja en pantalla. */
  subEnPantalla?: boolean;
};

export const s = (seg: number) => Math.round(seg * 30);

export const centro = (r: Punto | Rect): Punto =>
  Array.isArray(r) ? r : [r.x + r.w / 2, r.y + r.h / 2];

/** Resuelve el guion a frames absolutos, arrastrando lo que se mantiene de un paso al otro. */
export type PasoResuelto = Paso & {
  i: number;
  desde: number;
  hasta: number;
  camR: Rect | "full";
  camSqR: Rect | "full";
  subR: string | null;
  seccionR: string | null;
  ladoR: Lado;
  titR: { k?: string; t: string; e?: string } | null;
};

export const resolver = (pasos: Paso[], personas = false): PasoResuelto[] => {
  let t = 0;
  let cam: Rect | "full" = "full";
  let camSq: Rect | "full" = "full";
  let sub: string | null = null;
  let sec: string | null = null;
  let tit: PasoResuelto["titR"] = null;
  return pasos.map((p, i) => {
    if (p.cam !== undefined) { cam = p.cam; camSq = p.camSq ?? p.cam; }
    else if (p.camSq !== undefined) camSq = p.camSq;
    if (p.sub !== undefined) sub = p.sub;
    if (p.seccion !== undefined) sec = p.seccion;
    if (p.tit !== undefined) tit = p.tit;
    const foto = personas ? p.foto : undefined;
    const r: PasoResuelto = {
      ...p, i, desde: t, hasta: t + p.dur, subR: p.placa ? null : sub,
      camR: foto?.cam ?? cam, camSqR: foto?.camSq ?? foto?.cam ?? camSq,
      seccionR: p.placa ? null : sec, titR: p.placa ? null : tit, ladoR: foto ? foto.lado ?? "der" : p.lado ?? "todo",
      foto,
    };
    t += p.dur;
    return r;
  });
};

export const duracion = (pasos: Paso[]) => pasos.reduce((a, p) => a + p.dur, 0);

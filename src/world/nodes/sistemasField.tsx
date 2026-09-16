import { interpolate, useCurrentFrame } from "remotion";
import { colors, ds } from "../../tokens";
import { safeZone } from "../../tokens";
import { useCamera } from "../Camera";
import { FAR_BELOW, NEAR_ABOVE } from "../detail";
import { TWINKLE_PERIOD_FRAMES, phaseByIndex } from "../idle";

/**
 * **La gráfica del beat 1 · "Sistemas sueltos."**
 *
 * Un campo de circulitos que titilan en tiempos distintos: sistemas que existen pero no
 * se hablan. Es una capa **detrás** del texto, hermana suya y no ancestro, así que la
 * mecánica de revelado por color no la toca ni se enteran una de la otra.
 *
 * ⚠️ **Esta gráfica está en tensión con la regla dura #6 de CLAUDE.md**, que prohíbe
 * *"puntos ornamentales"* y limita el apoyo gráfico a tres elementos del manual: la
 * viñeta `<`, la píldora de título y la X gigante del isotipo. Se hace igual por pedido
 * explícito de Diseño (20 ago 2026). Si la regla gana, la versión compatible con el
 * manual es la misma grilla de fases con viñetas `<` en vez de círculos — el archivo
 * cambia en una línea, el `CIRCLES` de abajo pasa a llevar glifos.
 *
 * ## Nada toca el texto, y no depende de la suerte
 *
 * El bloque de texto se **midió sobre el render** (still del frame 130, a zoom 1,0, donde
 * las coordenadas del cuadro son las del nodo):
 *
 *     node scripts/pixeles.mjs bbox still.png --tinta=oscura --umbral=90 --nodo=1920x1080
 *
 * | | y | x |
 * |---|---|---|
 * | **bbox** | **423–653** | **696–1227** |
 *
 * ⚠️ **La separación dejó de ser solo vertical** al pasar el nodo a 1920×1080 (16 sep
 * 2026). En el cuadro vertical el texto cruzaba el nodo de lado a lado y lo único que
 * quedaba libre eran dos bandas, arriba y abajo; acá el titular ocupa 531 px de los 1920
 * y **lo que sobra es sobre todo espacio a los costados**. Seguir con dos bandas dejaba
 * los círculos apretados en 213 px de alto mientras 872 px de ancho quedaban vacíos.
 *
 * Así que la regla es de **rectángulo**: ningún círculo puede tocar el bbox del texto
 * dilatado por `TEXT_CLEARANCE` en los dos ejes. Es la misma garantía —*"nada se
 * superpone con el texto NUNCA, ni lo roza"*— expresada sobre las dos dimensiones que
 * ahora importan. Lo verifica `assertFieldClearsText()` a nivel de módulo.
 *
 * ## El color
 *
 * Gama de grises entre el papel `#F9F9F9` y el Negro Grafito `#1A1A1A`, más el rojo
 * `#D20A11` en **dos** de los catorce. Dos y no más porque el manual es textual sobre el
 * rojo: *"acento únicamente… un trazo, un subrayado, una viñeta"*. La intro es superficie
 * de marca, así que no aparece ningún acento de producto.
 *
 * Los grises salen de `tokens.ts` → `ds`, los neutrales del design system. Cuál le toca a
 * cada círculo está en `TONE`, y el criterio —peso al revés del tamaño— también.
 *
 * ## Por qué discos y no anillos (20 ago 2026)
 *
 * La primera versión eran anillos de 2 px. Se cambió por pedido, y el motivo es
 * de significado, no de gusto: **un contorno se lee como hueco**, y el beat dice lo
 * contrario — son sistemas que *existen* y no se hablan. Un disco lleno afirma que la cosa
 * está ahí.
 *
 * Lo que costó el cambio es mancha: un disco tiene 3,5 veces la tinta de su anillo. Se
 * compensa con el tono (ver `TONE`) y con la banda de opacidad (ver `OPACITY_MIN`), no
 * bajando radios. El espacio en blanco sigue siendo el recurso, no el relleno.
 */

/** El cuadro del nodo de intro. Mismo tamaño que la tarjeta de `introNodes.tsx`. */
const W = 1920;
const H = 1080;

/**
 * **El bounding box del texto, medido.** Ver la tabla de arriba.
 *
 * ⚠️ Si cambia el copy, el `fontSize` o el `lineHeight` del beat 1, estos números quedan
 * viejos. Se vuelven a medir con un still del hold, no se estiman.
 */
const TEXT_BOX = { x0: 696, x1: 1227, y0: 423, y1: 653 } as const;

/**
 * Cuánto aire se le deja al texto, en px del nodo. Se dilata el bbox en los **dos** ejes.
 *
 * 140 es holgado a propósito —el pedido era "margen generoso" y en este plano hay lugar
 * de sobra—. El rectángulo prohibido queda en **x 556–1367 · y 283–793**, y alrededor de
 * él sobran cuatro zonas de trabajo, todas dentro de la zona segura:
 *
 * | Zona | x | y |
 * |---|---|---|
 * | columna izquierda | 120–556 | 70–1010 |
 * | columna derecha | 1367–1800 | 70–1010 |
 * | banda de arriba | 120–1800 | 70–283 |
 * | banda de abajo | 120–1800 | 793–1010 |
 */
const TEXT_CLEARANCE = 140;

/** Zona segura del manual, en px del nodo. */
const SAFE_X0 = safeZone.marginHorizontalPx;
const SAFE_X1 = W - safeZone.marginHorizontalPx;
const SAFE_Y0 = safeZone.marginVerticalPx;
const SAFE_Y1 = H - safeZone.marginVerticalPx;

/**
 * **La gama de pesos.** Neutrales del design system, más el rojo de marca.
 *
 * Los grises no son inventados: son los neutrales tokenizados en `tokens.ts` → `ds`, que
 * es el mismo lugar de donde el revelado por color saca su gris de arranque. Van de
 * `stroke3` (una veladura que apenas se separa del papel) a `ink350` (gris medio-oscuro),
 * y esa distancia **es** lo que hace que se lean como sistemas distintos y no como una trama.
 *
 * ## El peso va al revés del tamaño, y el techo está medido
 *
 * El círculo más grande lleva el tono más claro y el más chico el más oscuro. Sin eso, un
 * disco de 18 px de radio en un gris oscuro es una mancha de 1018 px² que le compite al
 * titular. Emparejando grande↔claro y chico↔oscuro, los grandes son veladuras y los
 * chicos son acentos nítidos: hay variedad de peso sin que ninguno pese demasiado.
 *
 * ⚠️ **`inkBody` (#2B2B33) estaba en esta rampa y se sacó el 20 ago 2026.** Medido sobre el
 * render: los dos círculos que lo llevaban daban **73 % y 78 % del contraste del titular**,
 * y en el pico del titileo llegaban al 82 %. Eran las marcas más oscuras del cuadro después
 * del texto y le robaban el ojo. Bajaron un escalón a `ink350`, y el techo de opacidad bajó
 * de 0,78 a 0,62: con eso **ninguna marca pasa del ~52 %** del contraste del texto.
 *
 * Es exactamente la palanca que pide la regla del pedido —*si alguno queda demasiado
 * presente, bajale el valor, no el tamaño*—. Los radios no se tocaron.
 */
const TONE = {
  velo: ds.stroke3,   // #ECECF1 · los dos más grandes
  claro: ds.stroke,   // #E4E4E7
  medio: ds.ink400,   // #999999
  oscuro: ds.ink350,  // #555555
  rojo: colors.red,   // #D20A11 · dos, y en los chicos
} as const;

/**
 * **La banda del titileo.** Nunca llega a 0 ni a 1: nada de on/off.
 *
 * ⚠️ Subió de 0,10–0,40 al pasar de anillo a relleno, y bajó de 0,78 a 0,62 al medir el
 * contraste. No es gusto: un anillo de 2 px de un disco de radio 14 tiene 176 px² de tinta
 * y el disco lleno tiene 616, o sea 3,5 veces. Con la banda vieja los tonos claros
 * desaparecían del todo y la variedad de peso no se leía; con 0,78 los oscuros competían.
 *
 * Medido sobre la suma de (área × opacidad × distancia al papel) de los catorce: con esta
 * banda el campo pesa **1,65 veces** lo que pesaba en anillos. Es más presencia —que es el
 * punto, son sistemas que existen— sin acercarse al titular, que es tinta plena.
 */
const OPACITY_MIN = 0.26;
const OPACITY_MAX = 0.62;

type Circle = {
  readonly x: number;
  readonly y: number;
  readonly r: number;
  /** Su peso. Ver `TONE`. */
  readonly tone: string;
};

/**
 * **Los círculos, dispersos a mano.**
 *
 * No es una grilla ni un sorteo. Una grilla se lee como patrón decorativo; un sorteo no
 * es determinista y rompe el render reproducible. Están puestos uno por uno, irregulares,
 * que es lo que hace que se lean como "sistemas dispersos" y no como una textura.
 *
 * ⚠️ **Los catorce pares (radio, tono) son exactamente los de la versión vertical.** Al
 * pasar a 1920×1080 se movieron de lugar y **nada más**: el reparto de pesos —dos velos
 * grandes, dos rojos chicos, el peso al revés del tamaño— está medido (ver `TONE` y
 * `OPACITY_MAX`), y cambiar un radio o un tono obligaría a rehacer esa medición. Mover un
 * círculo no la toca.
 *
 * Ahora ocupan las cuatro zonas de la tabla de `TEXT_CLEARANCE`, no dos bandas: el cuadro
 * apaisado tiene el aire a los costados del titular, no arriba y abajo.
 */
const CIRCLES: readonly Circle[] = [
  // ── Banda de arriba ────────────────────────────────────────────────────
  { x: 300, y: 150, r: 14, tone: TONE.claro },
  { x: 700, y: 210, r: 18, tone: TONE.velo },
  { x: 1150, y: 130, r: 9, tone: TONE.rojo },
  { x: 1560, y: 195, r: 11, tone: TONE.medio },
  // ── Columna izquierda ──────────────────────────────────────────────────
  { x: 230, y: 400, r: 8, tone: TONE.oscuro },
  { x: 430, y: 560, r: 13, tone: TONE.claro },
  { x: 300, y: 720, r: 8, tone: TONE.oscuro },
  // ── Columna derecha ────────────────────────────────────────────────────
  { x: 1620, y: 380, r: 10, tone: TONE.oscuro },
  { x: 1450, y: 545, r: 16, tone: TONE.velo },
  { x: 1700, y: 690, r: 10, tone: TONE.rojo },
  // ── Banda de abajo ─────────────────────────────────────────────────────
  { x: 520, y: 880, r: 11, tone: TONE.medio },
  { x: 900, y: 930, r: 13, tone: TONE.claro },
  { x: 1280, y: 850, r: 9, tone: TONE.oscuro },
  { x: 1650, y: 940, r: 12, tone: TONE.medio },
];

/**
 * **Falla ruidosamente si algún círculo toca el texto o se sale de la zona segura.**
 *
 * Es la regla dura del pedido —*"nada se superpone con el texto NUNCA, ni lo roza"*— y por
 * eso se verifica en vez de confiar en que los números de arriba estén bien. El día que
 * alguien agregue un círculo o mueva uno, esto explota en el render y no en el televisor
 * del stand.
 */
const assertFieldClearsText = (): void => {
  const forbiddenX0 = TEXT_BOX.x0 - TEXT_CLEARANCE;
  const forbiddenX1 = TEXT_BOX.x1 + TEXT_CLEARANCE;
  const forbiddenY0 = TEXT_BOX.y0 - TEXT_CLEARANCE;
  const forbiddenY1 = TEXT_BOX.y1 + TEXT_CLEARANCE;
  const problems: string[] = [];

  CIRCLES.forEach((c, i) => {
    const left = c.x - c.r;
    const right = c.x + c.r;
    const top = c.y - c.r;
    const bottom = c.y + c.r;

    // El círculo entero tiene que quedar **fuera del rectángulo** del texto dilatado, o
    // sea a un costado o en una de las bandas. Basta con que se separe en un eje: dos
    // cajas no se tocan si están separadas en x **o** en y. No alcanza con "no intersecta
    // el bbox" pelado — el margen es parte de la regla, por eso se compara contra el
    // rectángulo dilatado y no contra `TEXT_BOX`.
    if (right > forbiddenX0 && left < forbiddenX1 && bottom > forbiddenY0 && top < forbiddenY1) {
      problems.push(
        `el círculo ${i} (x ${left}–${right} · y ${top}–${bottom}) invade el rectángulo del ` +
          `texto (x ${forbiddenX0}–${forbiddenX1} · y ${forbiddenY0}–${forbiddenY1}, o sea el ` +
          `bbox x ${TEXT_BOX.x0}–${TEXT_BOX.x1} · y ${TEXT_BOX.y0}–${TEXT_BOX.y1} más ` +
          `${TEXT_CLEARANCE}px de margen)`,
      );
    }
    if (c.x - c.r < SAFE_X0 || c.x + c.r > SAFE_X1) {
      problems.push(
        `el círculo ${i} (x ${c.x - c.r}–${c.x + c.r}) se sale de la zona segura horizontal ` +
          `(${SAFE_X0}–${SAFE_X1})`,
      );
    }
    if (top < SAFE_Y0 || bottom > SAFE_Y1) {
      problems.push(
        `el círculo ${i} (y ${top}–${bottom}) se sale de la zona segura vertical ` +
          `(${SAFE_Y0}–${SAFE_Y1})`,
      );
    }
  });

  if (problems.length > 0) {
    throw new Error(
      `[world/sistemasField] La gráfica del beat 1 pisa el texto o la zona segura:\n  ` +
        problems.join("\n  "),
    );
  }
};

assertFieldClearsText();

/**
 * **Cuánto se ve el campo, según el zoom.** De 0 a 1.
 *
 * Existe por la misma razón que `detail.ts`: en el plano general el nodo mide 115 px de
 * ancho, así que un anillo de 2 px es sub-píxel y titilar sub-píxeles es exactamente el
 * "puré que hierve" que documenta ese archivo.
 *
 * Se apaga con una **interpolación continua** —no con un `if`— entre los dos umbrales que
 * ya usa `detail.ts`, que están elegidos para caer siempre dentro de un vuelo y nunca
 * dentro de un hold. O sea: el campo aparece mientras la cámara viaja hacia el beat, y
 * durante el hold ya está en 1 y no cambia más.
 *
 * Y como el titileo tiene período 90 —divisor de 450— el frame 0 y el 4500 lo encuentran
 * en la misma fase, así que esta capa no le agrega costura al loop.
 */
const fieldVisibility = (camZoom: number): number =>
  interpolate(camZoom, [FAR_BELOW, NEAR_ABOVE], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const SistemasField: React.FC = () => {
  const frame = useCurrentFrame();
  const { zoom } = useCamera();

  const visibility = fieldVisibility(zoom);
  if (visibility <= 0) {
    return null;
  }

  const t = (frame / TWINKLE_PERIOD_FRAMES) * Math.PI * 2;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden
    >
      {CIRCLES.map((c, i) => {
        // Mismo período, distinta fase: el mecanismo de `idle.ts`. Con el período
        // compartido los catorce pertenecen al mismo sistema; con la fase corrida por
        // índice, ningún par titila sincronizado.
        const wave = 0.5 + 0.5 * Math.sin(t + phaseByIndex(i, CIRCLES.length));
        const opacity =
          (OPACITY_MIN + (OPACITY_MAX - OPACITY_MIN) * wave) * visibility;

        return (
          <circle
            key={i}
            data-anim="sistemas-twinkle"
            cx={c.x}
            cy={c.y}
            r={c.r}
            fill={c.tone}
            opacity={opacity.toFixed(4)}
          />
        );
      })}
    </svg>
  );
};

import { useCurrentFrame } from "remotion";
import { colors, safeZone } from "../../tokens";
import { introFontFamily, workSansWeight } from "../../scenes/intro/fonts";
import { useCamera } from "../Camera";
import { detailFade } from "../detail";
import { WORD_STAGGER_FRAMES } from "../text/ColorRevealWord";

/**
 * **La gráfica del beat 5 · "Es hora de terminar con el caos."**
 *
 * Una maraña de píldoras con fragmentos de texto, unidas por cables ortogonales finos.
 * Cuando la tachadura roja completa su trazo, todo **se cae** y el cuadro queda limpio: el
 * tachado no acompaña a la caída, la causa.
 *
 * ## El caos es SEMÁNTICO, no decorativo
 *
 * Es la corrección del 20 ago 2026, y viene de mirar bien la referencia (ClickUp 4.0,
 * frames 0:01 y 0:11). Lo que había acá antes eran **formas sueltas flotando** —viñetas,
 * diagonales, rectángulos vacíos— y eso es decoración: no dice nada y no se enreda con
 * nada.
 *
 * En la referencia el caos son **cajas con frases cortas conectadas entre sí**: los
 * problemas del trabajo diario, enredados. Lo que se lee no es "hay formas", es "hay
 * quilombo". Por eso el reemplazo no es cosmético — cambia lo que el plano afirma.
 *
 * | Versión de la referencia | Qué usa | Cuál aplica acá |
 * |---|---|---|
 * | Clara | Cajas + flechas finas rojas en todas direcciones | — |
 * | **Oscura** | **Píldoras con preguntas + líneas ortogonales finas, tipo circuito** | **Esta**: el beat va sobre Negro Grafito |
 *
 * Los cables van en blanco fino y no en rojo porque el fondo es oscuro. El rojo queda de
 * acento en dos píldoras, que es lo que pide el manual (*"acento únicamente"*).
 *
 * ## El texto tiene su propio rectángulo, y además va por encima
 *
 * Dos garantías distintas, y hacen falta las dos:
 *
 * 1. **Ningún elemento se DETIENE sobre el texto.** El caos rodea al titular por los
 *    cuatro lados y ninguno de los dieciséis toca, en reposo, el rectángulo del texto más
 *    su margen. Lo verifica `assertCaosClearsText()`.
 * 2. **Durante la caída pasan POR DETRÁS.** El titular está en una capa superior
 *    (`introNodes.tsx` → el `zIndex: 1` del contenedor de contenido), así que aunque un
 *    elemento lo cruce en tránsito, el texto se dibuja encima y queda 100 % legible.
 *
 * ⚠️ **Eran dos franjas de ancho completo hasta el 16 sep 2026**, y la garantía 1 se
 * verificaba **solo en el eje y**. Tenía sentido en el nodo vertical, donde el titular
 * cruzaba el lienzo de lado a lado. En 1920×1080 el titular ocupa 534 px de ancho y deja
 * dos columnas de ~510 px libres a los costados: seguir con franjas metía las píldoras en
 * 275 px de alto y desperdiciaba justo el espacio que el cuadro apaisado regala. Ahora la
 * regla es de **rectángulo** —hay que separarse del texto en x **o** en y— y los dieciséis
 * elementos arman dos cadenas laterales más una píldora arriba y otra abajo.
 *
 * Las píldoras siguen siendo de ancho real y no los corredores laterales de 100 px que
 * hubo alguna vez: en 100 px no entra una píldora con texto, y sin píldoras con texto esto
 * no se parece a la referencia.
 *
 * El bloque de texto se midió sobre el render y se convirtió a coordenadas del nodo — el
 * beat va a zoom 0,95, así que el cuadro y el nodo no coinciden:
 *
 *     node scripts/pixeles.mjs bbox still.png --tinta=clara --umbral=200 \
 *       --nodo=1920x1080 --zoom=0.95
 *
 *     bbox del texto, en coordenadas del nodo:  x 692–1226 · y 405–671
 *
 * ## Nada de datos reales
 *
 * Regla dura #3 de CLAUDE.md: el video se proyecta en público. Los fragmentos son preguntas
 * genéricas de operación hotelera — ninguna menciona una marca, un huésped, un hotel ni un
 * número que pueda salir de una cuenta real.
 */

/** El cuadro del nodo de intro. */
const W = 1920;
const H = 1080;

/**
 * **El bounding box del texto, medido.** En coordenadas del nodo.
 *
 * ⚠️ Si cambia el copy, el `fontSize` o el `lineHeight` del beat 5, estos números quedan
 * viejos. Se vuelven a medir con un still del hold, no se estiman.
 */
const TEXT_BOX = { x0: 692, x1: 1226, y0: 405, y1: 671 } as const;

/**
 * Aire entre el texto y el elemento de caos más cercano, en px del nodo. Dilata el bbox en
 * los **dos** ejes.
 *
 * Con 60, el rectángulo prohibido va de **x 632–1286 · y 345–731**, y deja cuatro zonas de
 * trabajo dentro de la zona segura:
 *
 * | Zona | x | y |
 * |---|---|---|
 * | columna izquierda | 120–632 | 70–1010 |
 * | columna derecha | 1286–1800 | 70–1010 |
 * | banda de arriba | 120–1800 | 70–345 |
 * | banda de abajo | 120–1800 | 731–1010 |
 *
 * Las columnas dan 512 px de ancho, que es lo que hace que la píldora más larga —«¿Se
 * confirmó esa reserva?», 436 px— entre entera con margen. Ese número es el que manda el
 * reparto: si una frase creciera más allá de 512 px habría que acortarla o mover la
 * píldora a una de las bandas, no meterla a presión.
 */
const TEXT_CLEARANCE = 60;

/** Zona segura del manual. */
const SAFE_X0 = safeZone.marginHorizontalPx;
const SAFE_X1 = W - safeZone.marginHorizontalPx;
const SAFE_Y0 = safeZone.marginVerticalPx;
const SAFE_Y1 = H - safeZone.marginVerticalPx;

/**
 * **Cuándo completa su trazo la tachadura roja.** Es el frame que dispara todo.
 *
 * No se declara: se **deriva** de la llegada del nodo y de las dos constantes del tachado en
 * `introNodes.tsx`, que es quien manda. Si alguien mueve el tachado, la caída lo sigue sin
 * que haya que tocar nada acá — que es exactamente lo que la regla "el tachado CAUSÓ la
 * caída" necesita para no desincronizarse nunca.
 */
export const FALL_FROM = (strikeDone: number): number => strikeDone;

/**
 * Cuánto tarda un elemento en salir del cuadro.
 *
 * **Todos comparten la duración**, igual que las palabras comparten `WORD_DARKEN_FRAMES`:
 * lo único que varía es cuándo arranca cada uno.
 */
const FALL_FRAMES = 16;

/**
 * **Cuántos elementos caen por tanda.**
 *
 * El desfase entre tandas es `WORD_STAGGER_FRAMES` — los mismos 4 frames que separan una
 * palabra de la siguiente, importados de `ColorRevealWord` y no retipeados.
 *
 * Con 16 elementos y tandas de 3 quedan 6 tandas, o sea 20 frames de escalonado: la última
 * arranca en el 435 y, con `FALL_FRAMES` en 16, termina en el 451 — sobran **exactamente 30
 * frames** de cuadro limpio antes del corte. Tandas de 2 darían 8 tandas y se comerían el
 * cuadro limpio; una caída de 20 frames lo dejaría en 26.
 */
const FALL_GROUP_SIZE = 3;

/** Grosor de los trazos: borde de píldora y cable. */
const STROKE = 2;

/**
 * **Cuánto pesa el caos frente al titular.**
 *
 * El titular es blanco pleno a 92 px sobre Negro Grafito. Si las píldoras y los cables van
 * también en blanco pleno, el cuadro se lee como quince cosas del mismo peso y el titular
 * deja de ser el titular. A 0,55 el caos queda claramente presente y claramente secundario,
 * que es la jerarquía que el plano necesita.
 */
const CHAOS_OPACITY = 0.55;

/** Cuerpo del texto de las píldoras, en px del nodo. */
const PILL_FONT = 26;

/** Alto de una píldora. Fijo: lo que varía es el ancho, según el largo de la frase. */
const PILL_H = 60;

type Pill = {
  readonly kind: "pill";
  readonly text: string;
  /** Centro, en coordenadas del nodo. */
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  /** Acento. Dos de las nueve. */
  readonly red?: boolean;
  /** Caja redondeada en vez de píldora completa: la referencia mezcla las dos. */
  readonly boxy?: boolean;
};

type Wire = {
  readonly kind: "wire";
  /** La caja que ocupa el cable. El codo se dibuja adentro, de esquina a esquina. */
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly h: number;
  /** Espeja el codo en vertical, para que la maraña no sea toda igual. */
  readonly flip?: boolean;
};

type CaosElement = Pill | Wire;

/** El alto de cualquier elemento, que es lo que la caída y el assert necesitan. */
const heightOf = (e: CaosElement): number => (e.kind === "pill" ? PILL_H : e.h);

/**
 * **Los dieciséis elementos, ordenados de arriba hacia abajo.**
 *
 * El orden **es** el orden de la caída, y va por altura a propósito: el caos se desarma de
 * arriba hacia abajo, como una pila que se vence, en vez de desaparecer por partes sueltas.
 *
 * Cada cable va **de borde a borde de las dos píldoras que une**: su caja arranca en el borde
 * inferior de una y termina en el borde superior de la otra, y los extremos del codo caen
 * dentro del ancho de cada píldora. Es lo que hace que las conexiones aterricen sobre las
 * cajas en vez de terminar en el aire — la primera versión de esta maraña ponía los cables
 * por coordenada y varios flotaban.
 *
 * Los anchos de las píldoras están dimensionados para su frase, con `whiteSpace: nowrap` y
 * `overflow: hidden`, así que **el texto no puede desbordar la caja** — que es lo que hace
 * que el `w` declarado acá sea la geometría real y el assert diga la verdad. Verificado
 * además sobre el render: ninguna frase queda cortada.
 *
 * **El reparto en el cuadro apaisado:** una cadena de cuatro píldoras en la columna
 * izquierda, otra de tres en la derecha, y dos píldoras sueltas —una arriba y una abajo—
 * que cierran el anillo alrededor del titular. Las dos cadenas están corridas en vertical
 * a propósito (la izquierda arranca en cy 300, la derecha en 420): alineadas se leían como
 * dos columnas de tabla, que es lo contrario de una maraña.
 *
 * Las frases, sus anchos, los dos acentos rojos y las tres cajas `boxy` son **los mismos
 * dieciséis de la versión vertical**. Lo único que cambió es dónde está cada uno.
 */
// ⚠️ El array va ordenado por `cy`, **no** agrupado por cadena: el orden ES el orden de la
// caída. Con dos cadenas corridas en vertical las dos cosas ya no coinciden, así que cada
// elemento lleva anotado a qué grupo pertenece.
const ELEMENTS: readonly CaosElement[] = [
  { kind: "pill", text: "Se duplicó la habitación", cx: 960, cy: 170, w: 420 },      // norte
  { kind: "wire", cx: 640, cy: 235, w: 480, h: 70, flip: true },                     // norte → izq
  { kind: "pill", text: "¿Se confirmó esa reserva?", cx: 376, cy: 300, w: 436 },     // izq 1
  { kind: "wire", cx: 370, cy: 360, w: 220, h: 60 },                                 // izq 1 → 2
  { kind: "pill", text: "¿Quién cargó esto?", cx: 1520, cy: 420, w: 328, red: true },// der 1
  { kind: "pill", text: "El canal no sincronizó", cx: 350, cy: 420, w: 390, boxy: true }, // izq 2
  { kind: "wire", cx: 385, cy: 480, w: 270, h: 60 },                                 // izq 2 → 3
  { kind: "wire", cx: 1560, cy: 495, w: 280, h: 90 },                                // der 1 → 2
  { kind: "pill", text: "Falta la tarifa de hoy", cx: 405, cy: 540, w: 390, boxy: true }, // izq 3
  { kind: "pill", text: "¿Dónde está el reporte?", cx: 1550, cy: 570, w: 406 },      // der 2
  { kind: "wire", cx: 385, cy: 600, w: 310, h: 60, flip: true },                     // izq 3 → 4
  { kind: "wire", cx: 1540, cy: 645, w: 300, h: 90, flip: true },                    // der 2 → 3
  { kind: "pill", text: "Sin respuesta desde ayer", cx: 365, cy: 660, w: 420, red: true }, // izq 4
  { kind: "pill", text: "¿Cerraron la caja?", cx: 1485, cy: 720, w: 328 },           // der 3
  { kind: "wire", cx: 1175, cy: 800, w: 550, h: 100, flip: true },                   // der 3 → sur
  { kind: "pill", text: "¿Qué cupo quedó libre?", cx: 960, cy: 880, w: 390, boxy: true }, // sur
]

/**
 * **Falla ruidosamente si algún elemento se detiene sobre el texto o se sale de la zona
 * segura.**
 *
 * Verifica la **posición de reposo**, que es la garantía 1 del encabezado. La garantía 2
 * —que en tránsito pasen por detrás— no es geométrica: la da el `zIndex` de
 * `introNodes.tsx`, y por eso está documentada allá y no se chequea acá.
 */
const assertCaosClearsText = (): void => {
  const fx0 = TEXT_BOX.x0 - TEXT_CLEARANCE;
  const fx1 = TEXT_BOX.x1 + TEXT_CLEARANCE;
  const fy0 = TEXT_BOX.y0 - TEXT_CLEARANCE;
  const fy1 = TEXT_BOX.y1 + TEXT_CLEARANCE;
  const problems: string[] = [];

  ELEMENTS.forEach((e) => {
    const h = heightOf(e);
    const left = e.cx - e.w / 2;
    const right = e.cx + e.w / 2;
    const top = e.cy - h / 2;
    const bottom = e.cy + h / 2;
    const label = e.kind === "pill" ? `«${e.text}»` : "cable";

    // En reposo, el elemento entero tiene que quedar fuera del rectángulo del texto
    // dilatado: separado en x **o** en y. Dos cajas no se tocan si se separan en un eje.
    if (right > fx0 && left < fx1 && bottom > fy0 && top < fy1) {
      problems.push(
        `${label} (x ${left}–${right} · y ${top}–${bottom}) se detiene sobre el rectángulo ` +
          `del texto (x ${fx0}–${fx1} · y ${fy0}–${fy1}, o sea el bbox ` +
          `x ${TEXT_BOX.x0}–${TEXT_BOX.x1} · y ${TEXT_BOX.y0}–${TEXT_BOX.y1} más ` +
          `${TEXT_CLEARANCE}px)`,
      );
    }
    if (left < SAFE_X0 || right > SAFE_X1) {
      problems.push(
        `${label} (x ${left}–${right}) se sale de la zona segura horizontal (${SAFE_X0}–${SAFE_X1})`,
      );
    }
    if (top < SAFE_Y0 || bottom > SAFE_Y1) {
      problems.push(
        `${label} (y ${top}–${bottom}) se sale de la zona segura vertical (${SAFE_Y0}–${SAFE_Y1})`,
      );
    }
  });

  if (problems.length > 0) {
    throw new Error(
      `[world/caosField] La gráfica del beat 5 pisa el texto o la zona segura:\n  ` +
        problems.join("\n  "),
    );
  }
};

assertCaosClearsText();

/**
 * **Cuánto bajó un elemento en este frame.**
 *
 * `t²` y no un bezier: es caída libre literal (`d = ½gt²`), no easing narrativo. Las
 * convenciones de CLAUDE.md piden `EASE_PXS` en todo el video **salvo física explícita**, y
 * esto es exactamente esa excepción — `EASE_PXS` es un out-quart, o sea que desacelera al
 * final, y un objeto que cae frenando antes de tocar el piso se lee al revés de la gravedad.
 *
 * La distancia se calcula para que el elemento **salga del cuadro entero**: al terminar la
 * caída no hay nada que ver, que es lo que deja el cuadro limpio.
 */
const fallOffset = (frame: number, index: number, e: CaosElement, from: number): number => {
  const start = from + Math.floor(index / FALL_GROUP_SIZE) * WORD_STAGGER_FRAMES;
  const raw = (frame - start) / FALL_FRAMES;
  const t = raw < 0 ? 0 : raw > 1 ? 1 : raw;
  const distance = H + heightOf(e) / 2 + 60 - e.cy;
  return distance * t * t;
};

/**
 * **El cable ortogonal**: un codo con dos ángulos rectos y esquinas redondeadas, de una
 * esquina de su caja a la opuesta, con el salto vertical en el medio.
 *
 * Ortogonal y no diagonal porque es lo que hace la versión oscura de la referencia, y lo que
 * le da la lectura de **circuito** en vez de la de telaraña. El radio se dibuja con curvas
 * cuadráticas: `stroke-linejoin: round` sobre una polilínea solo redondea la mitad del
 * grosor del trazo, o sea 1 px, y no se ve.
 */
const elbowPath = (w: number, h: number, flip: boolean): string => {
  const r = Math.min(12, h / 2, w / 2);
  const mx = w / 2;
  const y0 = flip ? h : 0;
  const y1 = flip ? 0 : h;
  const dir = flip ? -1 : 1;
  return [
    `M 0 ${y0}`,
    `H ${mx - r}`,
    `Q ${mx} ${y0} ${mx} ${y0 + dir * r}`,
    `V ${y1 - dir * r}`,
    `Q ${mx} ${y1} ${mx + r} ${y1}`,
    `H ${w}`,
  ].join(" ");
};

const Mark: React.FC<{ readonly e: CaosElement }> = ({ e }) => {
  if (e.kind === "wire") {
    return (
      <svg width="100%" height="100%" viewBox={`0 0 ${e.w} ${e.h}`} aria-hidden>
        <path
          d={elbowPath(e.w, e.h, e.flip === true)}
          fill="none"
          stroke={colors.black}
          strokeWidth={STROKE}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // ⚠️ El tono del campo **va atado al fondo de la tarjeta del beat 5**, que pasó
  // a `colors.white` el 16 sep 2026. En blanco sobre tarjeta clara el campo entero
  // desaparecía, y con él la caída que el tachado causa.
  const tint = e.red === true ? colors.red : colors.black;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        border: `${STROKE}px solid ${tint}`,
        // Píldora completa o caja redondeada: la referencia mezcla las dos.
        borderRadius: e.boxy === true ? 16 : PILL_H / 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 20px",
        // El texto no puede desbordar: es lo que hace que el `w` declarado sea la geometría
        // real que verifica el assert.
        overflow: "hidden",
        whiteSpace: "nowrap",
        fontFamily: introFontFamily,
        fontWeight: workSansWeight.regular,
        fontSize: PILL_FONT,
        letterSpacing: "-0.01em",
        color: tint,
      }}
    >
      {e.text}
    </div>
  );
};

export const CaosField: React.FC<{
  /** El frame en que la tachadura completa su trazo. Lo pasa `introNodes.tsx`. */
  readonly strikeDone: number;
}> = ({ strikeDone }) => {
  const frame = useCurrentFrame();
  const { zoom } = useCamera();

  const visibility = detailFade(zoom);
  if (visibility <= 0) {
    return null;
  }

  const from = FALL_FROM(strikeDone);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {ELEMENTS.map((e, i) => {
        const h = heightOf(e);
        return (
          <div
            key={i}
            data-anim="caos-fall"
            style={{
              position: "absolute",
              left: e.cx - e.w / 2,
              top: e.cy - h / 2,
              width: e.w,
              height: h,
              // ⚠️ **Las marcas rojas van a opacidad plena; las neutras no.**
              // `CHAOS_OPACITY` compone contra la tarjeta, y desde que la tarjeta
              // del beat 5 es `colors.white` (16 sep 2026) el rojo a 0,55 daba
              // rgb(228,118,121) — un rosa lavado, a ΔE 47 del Rojo Tráfico. El
              // manual admite el rojo sólo como acento, y un rosa no es ese acento.
              // Medido sobre papel: hace falta opacidad ≥ 0,98 para bajar de ΔE 2
              // (imperceptible), así que se va a 1,00 y da el #D20A11 exacto.
              // Las neutras se quedan en 0,55: ese número tiene medida propia
              // —la jerarquía contra el titular— y no lo toca este arreglo.
              // (`red` sólo existe en las píldoras: un cable es siempre neutro,
              // así que hay que estrechar la unión antes de preguntar por él.)
              opacity: (e.kind !== "wire" && e.red === true ? 1 : CHAOS_OPACITY) * visibility,
              transform: `translateY(${fallOffset(frame, i, e, from).toFixed(1)}px)`,
            }}
          >
            <Mark e={e} />
          </div>
        );
      })}
    </div>
  );
};

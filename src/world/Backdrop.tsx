import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useCamera } from "./Camera";
import { REGION_WINDOWS, regionWindowAt } from "./cameraPath";
import type { RegionWindow } from "./cameraPath";
import { FRAME_H, FRAME_W } from "./framing";
import { NATIVE_H, NATIVE_W, backdropScreenFor } from "./backdropScreens";
import { colors } from "../tokens";

/**
 * **La pantalla de Pxsol detrás de la pieza, desenfocada.**
 *
 * Pedido original de Diseño (18 ago 2026): que detrás de cada tarjeta esté la
 * pantalla real del producto, borrosa, para que la pieza *sobresalga* de la
 * pantalla verdadera. **El fondo dice "esto sale de acá" y la pieza dice "y esto
 * es lo que importa".**
 *
 * ## El cambio del 19 ago: el fondo sale de la cámara
 *
 * La primera versión vivía **dentro del nodo**, como una caja de 760×430 unidades
 * de mundo detrás de la pieza. Tres de los cuatro problemas que se reportó
 * salían todos de esa decisión, y ninguno se arreglaba ajustando números:
 *
 * | Síntoma | Causa |
 * |---|---|
 * | Huecos grises arriba y abajo | 430 unidades a zoom 2,0 son 860 px sobre un cuadro de **1920**. No llegaba ni a la mitad |
 * | El desenfoque no se podía calibrar | Dentro de la cámara un `blur(7px)` se multiplica por el zoom, y el JPG horneado además se escalaba 1,65× |
 * | Se veía "la pantalla entera chiquita" | Una fuente apaisada dentro de una caja apaisada entra completa por definición |
 *
 * Afuera de la cámara los tres desaparecen de una vez: el "cover" se calcula
 * contra los 1080×1920 **reales**, el blur se aplica en píxeles finales y el
 * fragmento se elige a mano. Y de paso muere el `zIndex: -1` que hacía falta para
 * que el fondo no tapara la pieza.
 *
 * Lo que sí hay que devolver a mano es lo que se perdió al salir de la cámara: el
 * fondo ya no se mueve con el mundo. Se reconstruye abajo — y esa reconstrucción
 * es exactamente lo que pedía el punto 4, **paralaje**.
 */

/**
 * Desenfoque, en píxeles de cuadro.
 *
 * El medio del rango que se pidió (*"bajalo a 6-8px"*). Es exacto porque la
 * capa ya está a escala final: no hay zoom de cámara ni reescalado de imagen
 * multiplicándolo, que era el problema de la versión anterior.
 */
const BLUR_PX = 7;

/**
 * **Cuánta saturación conserva el fondo.**
 *
 * Dos motivos, y el segundo es una regla del proyecto.
 *
 * El primero es de profundidad: un plano fuera de foco pierde saturación además de
 * definición —es perspectiva atmosférica— así que desaturarlo lo empuja hacia
 * atrás mucho más que agregarle blur.
 *
 * El segundo apareció mirando un still. El modal de "Editar agente" tiene una fila
 * de **swatches de color de pelo**: negro, marrón, amarillo, rojo, azul, verde. A
 * `blur(7px)` y 2,7× son seis círculos saturados grandes en el borde de abajo del
 * cuadro, y eso es exactamente lo que §2a de CLAUDE.md llama decoración: colores
 * que no nombran ningún módulo, en el beat de un producto que no es el suyo. Con la
 * saturación al 55 % el rojo de Pxsol se sigue leyendo como rojo —que es parte de
 * lo que hace reconocible la pantalla— y el azul y el verde dejan de competir.
 *
 * Se aplica a **todos** los productos, no solo a Agentes: las ocho pantallas tienen
 * algún color propio del producto, y revisarlo caso por caso es lo que se olvida al
 * sexto.
 */
const SATURATION = 0.55;

/**
 * **Cuánto se agranda la pantalla nativa.** Es el "más zoom en el fondo".
 *
 * A 2,7× la pantalla se dibuja a 5184×2700 px sobre un cuadro de 1080×1920, o sea
 * que se ve el **21 % de su ancho** (≈400 px nativos) y el 71 % de su alto. Su UI
 * queda a 2,7× su tamaño nativo, más grande que el texto de la tarjeta enfocada a
 * zoom 2,0 — que es literalmente *"el fondo puede estar a un zoom bastante mayor
 * que la tarjeta"*.
 *
 * ## Por qué 2,7 y no 3,4
 *
 * El primer valor de este número fue 3,4, y se veía mal por el motivo contrario al
 * del bug original: a 3,4× entran 317 px nativos de ancho, o sea **apenas más que
 * el rail**. El fondo dejaba de leerse como una interfaz y pasaba a ser dos losas
 * de gris y blanco.
 *
 * Reconocer una pantalla necesita varios elementos a la vez —una tarjeta, unas
 * filas de tabla, unos chips—, y eso son ~400 px nativos. Por debajo de 1,92 el
 * fondo directamente no cubre el cuadro (`assertCovers()`), y el margen entre 1,92
 * y 2,7 es lo que se gasta en paralaje y giro. 2,7 es donde las tres restricciones
 * se cruzan.
 */
const BG_SCALE = 2.7;

/**
 * **Piso de escala ARTÍSTICO.** El piso real es `BG_MIN_SCALE`, que se **deriva** de la
 * cobertura y toma el mayor de los dos — ver `assertCovers()`.
 *
 * Este número existe porque un fondo demasiado chico deja de leerse como una interfaz y
 * pasa a ser dos losas de gris (el razonamiento de `BG_SCALE`). El otro piso, el de
 * cobertura, existe porque un fondo que no tapa el cuadro deja huecos.
 *
 * ⚠️ **Estaban fundidos en un solo 2,4 y eso era el bug latente.** Un número que sirve a
 * dos restricciones distintas no avisa cuál de las dos se rompió cuando alguien lo baja, ni
 * sube solo cuando la otra restricción crece.
 */
const BG_MIN_SCALE_ART = 2.4;

/**
 * **En vertical el foco no se elige.**
 *
 * La fuente es apaisada (1920×1000) y el cuadro es vertical (1080×1920): para
 * taparlo hace falta escala ≥ 1,92 **solo por el alto**, y todo lo que sobra por
 * encima de eso lo consume la cobertura con giro y paralaje. A 2,5× queda 1,15 % de
 * margen vertical por lado. Correr el foco en vertical destaparía un borde.
 *
 * Por suerte centrado es donde queríamos estar igual: con el 77 % centrado se ve
 * del 11 % al 88 % de la pantalla, o sea **el topbar queda casi fuera de cuadro** —
 * que es donde viven el avatar y el saludo al usuario.
 */
const FOCUS_Y = 0.5;

/** Cuánto se corre el fragmento entre regiones consecutivas de un producto. */
const FOCUS_X_SWING = 0.05;

/**
 * **Paralaje.** Qué fracción del desplazamiento de la cámara acompaña el fondo.
 *
 * Un plano lejano se mueve menos que el sujeto: eso es todo el efecto. El
 * desplazamiento se mide del punto de la región al punto de la cámara, así que
 * durante un hold vale **exactamente cero** —la cámara está clavada en el punto de
 * la región— y durante el vuelo se abre solo.
 *
 * Que sea cero en el hold no es un ajuste afortunado: es la regla dura
 * saliendo de la geometría. Lo único que queda moviéndose en una parada es la
 * deriva de abajo.
 *
 * ## Los topes son distintos por eje, y no es un descuido
 *
 * Una fuente apaisada dentro de un cuadro vertical tiene mucho margen sobrante a
 * lo ancho y casi nada a lo alto (ver `FOCUS_Y`). Un tope único tendría que ser el
 * del eje pobre, y desperdiciaría el del eje rico: sobre 2160 px de sobra
 * horizontales usaríamos 110. Los dos salen de `assertCovers()`.
 */
const PARALLAX = 0.1;
const PARALLAX_CAP_X = 150;
const PARALLAX_CAP_Y = 120;

/**
 * **La deriva del hold.** Lo único que se mueve cuando la tarjeta es protagonista.
 *
 * > *"Lo que sí puede moverse durante el hold es el FONDO: una deriva muy lenta de
 * > la capa desenfocada da profundidad sin afectar la legibilidad, porque está
 * > fuera de foco. Eso es paralaje, y es exactamente lo que hace que se sienta con
 * > profundidad real."*
 *
 * Es seguro justamente por estar desenfocado. El temblor sub-píxel que documenta
 * `cameraPath.ts` —el que mató al push-in— es un problema de **bordes finos y texto
 * chico** recalculando su antialiasing en cada frame. Una capa con `blur(7px)` no
 * tiene bordes finos, así que puede desplazarse y escalar de forma continua sin que
 * nada hierva.
 *
 * ## Va sobre el frame ABSOLUTO, no sobre el reloj de la región
 *
 * Las dos primeras versiones usaban el reloj local de la región, y las dos estaban
 * mal por el mismo motivo. El reloj se reinicia en cada región, así que en el frame
 * exacto en que una ventana termina y arranca la siguiente la deriva salta de su
 * valor final al inicial de la próxima — **51 px en un frame**, medidos. Sobre una
 * capa grande y borrosa eso no se lee como deriva: se lee como un corte.
 *
 * Con el frame absoluto la continuidad sale por construcción, y de paso desaparece
 * la necesidad de alternar la dirección a mano: cada hold agarra un tramo distinto
 * del ciclo, así que dos regiones consecutivas derivan distinto sin que nadie lo
 * pida.
 *
 * ## Los números
 *
 * Un ciclo de 420 frames (14 s) da una velocidad de pico de 0,6 px por frame. En un
 * hold de 130 frames el fondo recorre hasta ~75 px: suficiente para que se sienta
 * que el plano de atrás está vivo, muy por debajo de lo que distraería.
 *
 * La primera versión tenía el ciclo en 900 frames y se movía 3,5 px cada medio
 * segundo — o sea nada. Medido con `node scripts/pixeles.mjs diff`: delta máximo 7
 * sobre 15 frames, que es del orden del grano de película.
 *
 * No hace falta que el ciclo divida la duración del video: el fondo solo existe
 * durante las paradas de producto, y el empalme del loop es el plano general, donde
 * esta capa no está montada.
 */
const DRIFT_PX_X = 40;
const DRIFT_PX_Y = 22;
const DRIFT_PERIOD_FRAMES = 420;

/** Respiración de escala del fondo. Ciclo propio para que no lata con la deriva. */
const DRIFT_SCALE_GAIN = 0.018;
const DRIFT_SCALE_PERIOD_FRAMES = 660;

/**
 * **Contra-giro.** Cuánto del alabeo de la cámara acompaña el fondo.
 *
 * Menos que 1 y con tope: un plano lejano gira menos, y además **cada grado cuesta
 * cobertura vertical** (`assertCovers()`), que es el recurso escaso. 8° alcanzan
 * para que en un vuelo de 90° el fondo se lea como otro plano y no como parte del
 * mismo objeto — con el contra-giro el mundo gira 90° y el fondo 8, y ese
 * diferencial es todo el efecto.
 */
const ROLL_FACTOR = 0.09;
const ROLL_CAP_DEG = 8;

/**
 * Cuánto acompaña el fondo los cambios de zoom del vuelo.
 *
 * El exponente es bajo (0,12) para que el fondo casi no cambie de escala: un
 * `zoomDip` a la mitad lo mueve un 9 %. Es lo que se espera de algo lejano, y
 * además es lo que lo mantiene por encima de `BG_MIN_SCALE` sin recortar.
 */
const ZOOM_COUPLING_EXP = 0.12;

/** Cuántos frames tarda el fondo en entrar y en salir. */
const FADE_FRAMES = 10;

/**
 * El velo: **un viñeteado, no un velo parejo.**
 *
 * Resuelve la tensión del pedido, que es real y no un malentendido: *"subí la
 * opacidad"* (que el fondo se vea) contra *"que la tarjeta blanca siga teniendo
 * contraste suficiente"*. Una tarjeta `#FFFFFF` sobre una pantalla de Pxsol —que
 * es casi toda blanca— no contrasta con nada. Pero un velo parejo lo bastante
 * oscuro para dar ese contraste tapa la interfaz, que es lo que Diseño no quiere.
 *
 * El viñeteado hace las dos cosas: más oscuro detrás de la tarjeta, más claro en
 * los bordes, donde no hay tarjeta y la interfaz se sigue leyendo. La elipse está
 * dimensionada sobre la pieza: 62 % × 40 % del cuadro son los ~670×770 px que ocupa
 * una región.
 *
 * ## Los tres números salen de medir, no de mirar
 *
 * Con `node scripts/pixeles.mjs luz`, sobre un still del hold del PMS:
 *
 * | Velo | Luz del fondo | Contraste con la tarjeta |
 * |---|---|---|
 * | El de antes (plano, 0,36) | 28–42 | **13–15:1** — el fondo no existía |
 * | Primer intento (0,72 → 0,34) | 117–168 | **2,3–4,5:1** — la tarjeta no se despegaba |
 * | **El de ahora** | ~90 | **~7:1** |
 *
 * 7:1 es el punto donde las dos cosas se cumplen a la vez: la tarjeta blanca tiene
 * un borde claro contra el fondo, y el fondo sigue siendo una pantalla de Pxsol
 * reconocible en vez de un gris.
 *
 * El tinte es ink (`#0A0A17`), nunca negro puro — la misma regla que las sombras de
 * §7 de CLAUDE.md.
 */
const VEIL = [
  "radial-gradient(ellipse 62% 40% at 50% 50%,",
  "rgba(10,10,23,0.76) 0%,",
  "rgba(10,10,23,0.72) 55%,",
  "rgba(10,10,23,0.56) 100%)",
].join(" ");

const clamp = (v: number, cap: number) => Math.max(-cap, Math.min(cap, v));

/**
 * **La cobertura, resuelta como un rango en vez de un chequeo.**
 *
 * Es el pedido literal —*"CERO gris visible en ninguna parada de producto"*— y no
 * conviene dejarlo a criterio: falla en el medio de un vuelo, en un producto, y no
 * se ve revisando stills de holds.
 *
 * ## La cuenta
 *
 * Un cuadro de 1080×1920 girado `r` grados necesita una superficie de
 * `1080·|sin r| + 1920·|cos r|` de alto —y la simétrica de ancho— para quedar
 * tapado. A eso se le suma, en cada eje, todo lo que el fondo se puede correr de su
 * centro: paralaje y deriva.
 *
 * ## Por qué es un rango y no un `if`
 *
 * La primera versión era una aserción que **adivinaba** el peor foco posible
 * (`0,5 − swing`) en vez de mirar los que se usan de verdad. Pasaba en verde
 * mientras el fondo del PMS, con foco en 0,08, se salía por el borde izquierdo de
 * la fuente y dejaba ver el mesh a través — el mismo hueco gris de antes, con otra
 * causa y con una aserción diciendo que todo estaba bien.
 *
 * Ahora la restricción se **invierte**: en vez de verificar un foco, se calcula el
 * rango de focos que la cobertura permite y `focusXFor()` recorta ahí. Un foco
 * inválido dejó de ser posible, así que no hay nada que verificar en cada valor —
 * solo que el rango exista.
 */
/**
 * **El margen que se come el blur, por lado.**
 *
 * Un `blur(Npx)` gaussiano toma muestras hasta ~3σ del píxel que está calculando. En el
 * borde de la capa no hay muestras que tomar, así que los últimos ~3N píxeles salen
 * mezclados con la nada y se leen como una franja más clara. Taparlos no alcanza: **hay que
 * taparlos con 3N de sobra.**
 *
 * ⚠️ Esto es lo que `coverageNeeds()` **no** contemplaba hasta el 20 ago 2026. Verificaba
 * que el fondo llegara al borde del cuadro y se daba por satisfecho, o sea que validaba
 * exactamente la condición insuficiente. El fondo pasaba igual —le sobran cientos de px—
 * pero la garantía no estaba escrita, así que nadie iba a enterarse el día que dejara de
 * sobrar.
 */
const BLUR_MARGIN = 3 * BLUR_PX;

/**
 * Cuánto tiene que medir el fondo para tapar el cuadro **en el peor caso combinado**.
 *
 * El peor caso no es el nominal: es giro al tope, paralaje al tope, deriva al tope y el
 * margen del blur, todo a la vez. Sumarlos en vez de tomar el mayor es deliberado — se
 * pueden dar juntos y no hay nada que lo impida.
 */
const coverageNeeds = () => {
  const r = (ROLL_CAP_DEG * Math.PI) / 180;
  const slackY = PARALLAX_CAP_Y + DRIFT_PX_Y + BLUR_MARGIN;
  const slackX = PARALLAX_CAP_X + DRIFT_PX_X + BLUR_MARGIN;
  return {
    h: FRAME_W * Math.abs(Math.sin(r)) + FRAME_H * Math.abs(Math.cos(r)) + 2 * slackY,
    w: FRAME_W * Math.abs(Math.cos(r)) + FRAME_H * Math.abs(Math.sin(r)) + 2 * slackX,
  };
};

/**
 * **El piso de escala que exige la cobertura. Derivado, no elegido.**
 *
 * Es el punto 1 del pedido: la escala mínima no se declara, se **calcula** como
 * la que hace que el fondo siga excediendo el cuadro por `BLUR_MARGIN` en los cuatro lados
 * cuando el giro, el paralaje y la deriva están todos en su tope.
 *
 * En vertical el foco está clavado en el centro (`FOCUS_Y`), así que la cuenta es directa:
 * el alto disponible es `2 · min(FOCUS_Y, 1−FOCUS_Y) · NATIVE_H · escala`, y se despeja la
 * escala. En horizontal no hace falta piso porque sobra ancho: lo que se recorta ahí es el
 * rango del foco (`FOCUS_X_MIN`).
 *
 * Que sea derivado es lo que lo vuelve a prueba de futuro: si mañana alguien sube
 * `ROLL_CAP_DEG` o `PARALLAX_CAP_Y`, el piso **sube solo** en vez de que el fondo empiece
 * a destapar bordes.
 */
const SCALE_FLOOR_FOR_COVERAGE =
  coverageNeeds().h / (2 * Math.min(FOCUS_Y, 1 - FOCUS_Y) * NATIVE_H);

/**
 * **El piso de escala real: el mayor de los dos.** El artístico y el de cobertura.
 *
 * Hoy manda el artístico (2,4 contra 2,38), o sea que la cobertura entra con margen. Si la
 * relación se invierte, manda la cobertura y el fondo se agranda — nunca al revés.
 */
const BG_MIN_SCALE = Math.max(BG_MIN_SCALE_ART, SCALE_FLOOR_FOR_COVERAGE);

/**
 * Hasta dónde puede acercarse el foco al borde de la fuente, en fracción del ancho
 * nativo. Se calcula con `BG_MIN_SCALE` porque es el caso peor: cuanto más chico
 * el fondo, más margen nativo hace falta.
 */
const FOCUS_X_MIN = coverageNeeds().w / 2 / BG_MIN_SCALE / NATIVE_W;
const FOCUS_X_MAX = 1 - FOCUS_X_MIN;

const assertCovers = (): void => {
  const need = coverageNeeds();
  const fallas: string[] = [];

  // En vertical no hay grados de libertad: el foco está clavado en el centro
  // (`FOCUS_Y`), así que esto se cumple o no se cumple.
  // El eje vertical es el escaso: la fuente es apaisada (1920x1000) y el cuadro es
  // vertical. Es donde la cobertura se decide, y donde `BLUR_MARGIN` pesa de verdad.
  const haveH = 2 * Math.min(FOCUS_Y, 1 - FOCUS_Y) * NATIVE_H * BG_MIN_SCALE;
  if (haveH < need.h) {
    fallas.push(
      `alto: hacen falta ${Math.round(need.h)}px —incluidos ${BLUR_MARGIN}px por lado de ` +
        `margen de blur— y hay ${Math.round(haveH)}px, o sea ${Math.round(need.h - haveH)}px ` +
        `de menos. Subí BG_MIN_SCALE_ART a >= ${SCALE_FLOOR_FOR_COVERAGE.toFixed(3)}, o baja ` +
        `ROLL_CAP_DEG / PARALLAX_CAP_Y.`,
    );
  }

  // En horizontal alcanza con que quede rango donde poner el foco.
  if (FOCUS_X_MIN >= FOCUS_X_MAX) {
    fallas.push(
      `ancho: la cobertura pide ${FOCUS_X_MIN.toFixed(3)} de margen a cada lado y no queda ` +
        `rango para el foco. Bajá PARALLAX_CAP_X o ROLL_CAP_DEG, o subí BG_MIN_SCALE.`,
    );
  }

  if (BG_MIN_SCALE > BG_SCALE) {
    fallas.push(`BG_MIN_SCALE (${BG_MIN_SCALE}) no puede ser mayor que BG_SCALE (${BG_SCALE}).`);
  }

  if (fallas.length > 0) {
    // Los saltos de línea van dentro de template literals a propósito: el mensaje
    // lista una falla por renglón y así se lee igual en el código que en la consola.
    throw new Error(
      `[world/Backdrop] El fondo no cubre el cuadro en el peor caso — volverían los huecos ` +
        `grises que se reportó:
  ` +
        fallas.join(`
  `),
    );
  }
};

assertCovers();

/**
 * El fragmento que mira cada región, en fracción del ancho nativo.
 *
 * Se deriva del índice de la región dentro de su producto, nunca se sortea: tiene
 * que ser determinista para que el render sea idéntico en cualquier worker de
 * Remotion.
 *
 * Que dos regiones consecutivas miren fragmentos distintos hace dos cosas. La
 * chica es que el fondo no se repita idéntico en las cinco paradas de un producto.
 * La que importa es que el fondo **panea** durante el vuelo, así que el cambio de
 * plano se lee como que la cámara se movió dentro de una misma pantalla grande, y
 * no como que le cambiaron el fondo.
 */
const focusXFor = (w: RegionWindow): number => {
  const base = backdropScreenFor(w.node).focusX;
  // Alterna de lado y varía la amplitud, pero sin acumular: por más larga que sea
  // la tabla de regiones, ninguna se corre más de `FOCUS_X_SWING`.
  const side = w.indexInNode % 2 === 0 ? -1 : 1;
  const swing = (side * FOCUS_X_SWING * ((w.indexInNode % 4) + 1)) / 4;
  // El recorte lo pone la cobertura, no un número elegido: ver `FOCUS_X_MIN`.
  return Math.max(FOCUS_X_MIN, Math.min(FOCUS_X_MAX, base + swing));
};

/**
 * La región anterior del mismo producto, si existe: de dónde viene paneando el
 * fondo durante el vuelo.
 */
const previousInNode = (w: RegionWindow): RegionWindow | null =>
  w.indexInNode === 0
    ? null
    : (REGION_WINDOWS.find(
        (x) => x.node === w.node && x.indexInNode === w.indexInNode - 1,
      ) ?? null);

export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = useCamera();
  const win = regionWindowAt(frame);

  // Fuera de un producto —intro, plano general, convergencia— no hay fondo: el
  // sujeto de esos planos no es una pieza que salga de ninguna pantalla.
  if (!win) return null;

  // ⚠️ **El plano del rail SÍ lleva fondo desde el 19 ago 2026.**
  //
  // Hasta entonces se excluía, con el argumento de que "una pantalla detrás de una
  // pantalla sería una pantalla sobre una pantalla". El argumento es cierto y la
  // consecuencia era peor: el rail quedaba sobre el telón Negro Grafito, y medido sobre
  // un still el fondo daba **28 de luminancia** contra los 88 de una parada de contenido.
  //
  // Donde se volvió indefendible fue en ERP, que es el único beat con **dos** planos de
  // rail —uno abre Servicios y el otro Administración— y acumulaba 4,6 s de gris casi
  // negro. Decisión: darle fondo también al rail.
  //
  // El costo es el que decía el argumento viejo: hay una pantalla desenfocada detrás de
  // una pantalla. A `blur(7px)` y con el viñeteado encima se lee como profundidad y no
  // como duplicado, que es para lo que está el fondo en todos los demás planos.

  const { Screen } = backdropScreenFor(win.node);
  const t = frame - win.arrival;

  // ── Entrada y salida ────────────────────────────────────────────────────
  //
  // Las ventanas de un mismo producto son contiguas (ver `RegionWindow`), así que
  // el fondo se queda puesto de una región a la siguiente sin parpadear: solo se
  // funde al entrar al producto y al salir de él.
  const fadeIn = interpolate(t, [-win.travelFrames, -win.travelFrames + FADE_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = win.isLastOfNode
    ? interpolate(t, [win.holdFrames - FADE_FRAMES, win.holdFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const opacity = Math.min(fadeIn, fadeOut);
  if (opacity <= 0.001) return null;

  // ── Paralaje: cero en el hold, se abre en el vuelo ──────────────────────
  const parallaxX = clamp((win.point.x - cam.x) * cam.zoom * PARALLAX, PARALLAX_CAP_X);
  const parallaxY = clamp((win.point.y - cam.y) * cam.zoom * PARALLAX, PARALLAX_CAP_Y);

  // ── Deriva: lo único que se mueve en el hold ───────────────────────────
  //
  // Sobre `frame` y no sobre `t`: ver el bloque de `DRIFT_PX_X`. El eje Y usa un
  // múltiplo distinto de la fase que el X, así el fondo describe una elipse suave
  // en vez de una diagonal — la misma razón que `idle.ts`.
  const phase = (frame / DRIFT_PERIOD_FRAMES) * Math.PI * 2;
  const driftX = Math.sin(phase) * DRIFT_PX_X;
  const driftY = Math.cos(phase * 0.7) * DRIFT_PX_Y;
  const driftScale =
    1 +
    DRIFT_SCALE_GAIN *
      (1 + Math.sin((frame / DRIFT_SCALE_PERIOD_FRAMES) * Math.PI * 2)) *
      0.5;

  // ── Escala, giro y foco ────────────────────────────────────────────────
  const scale = Math.max(
    BG_MIN_SCALE,
    BG_SCALE * Math.pow(cam.zoom / win.zoom, ZOOM_COUPLING_EXP) * driftScale,
  );
  const roll = clamp(cam.rot * ROLL_FACTOR, ROLL_CAP_DEG);

  const prev = previousInNode(win);
  const focusX =
    prev == null
      ? focusXFor(win)
      : interpolate(t, [-win.travelFrames, 0], [focusXFor(prev), focusXFor(win)], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // ── El transform, y por qué el origen es (0, 0) ────────────────────────
  //
  // Con `transformOrigin: "0 0"` las tres operaciones se leen como matemática y no
  // como CSS: un punto `p` de la pantalla nativa termina en `R(scale · p) + t`.
  // Despejando `t` para que el punto focal caiga en el centro del cuadro (más los
  // desplazamientos) la cuenta cierra exacta, y no depende de cómo el navegador
  // resuelva un `translate(-50%, -50%)` sobre un elemento ya rotado y escalado —
  // que es justo donde esto se rompe.
  const rad = (roll * Math.PI) / 180;
  const fx = focusX * NATIVE_W * scale;
  const fy = FOCUS_Y * NATIVE_H * scale;
  const tx = FRAME_W / 2 + parallaxX + driftX - (fx * Math.cos(rad) - fy * Math.sin(rad));
  const ty = FRAME_H / 2 + parallaxY + driftY - (fx * Math.sin(rad) + fy * Math.cos(rad));

  return (
    <AbsoluteFill
      data-anim="backdrop"
      style={{ overflow: "hidden", pointerEvents: "none" }}
    >
      <AbsoluteFill>
        <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: NATIVE_W,
          height: NATIVE_H,
          transformOrigin: "0 0",
          transform: [
            `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`,
            `rotate(${roll.toFixed(3)}deg)`,
            `scale(${scale.toFixed(4)})`,
          ].join(" "),
          // El desenfoque y la desaturación van en ESTA capa y nada más. Envolver
          // el nodo entero costaría rasterizar la pieza enfocada también, y se
          // vería blanda.
          filter: `blur(${BLUR_PX}px) saturate(${SATURATION})`,
        }}
      >
        <Screen />
      </div>

        {/* El viñeteado que le devuelve el contraste a la tarjeta blanca. */}
        <div style={{ position: "absolute", inset: 0, background: VEIL }} />

        {/*
          ⚠️ **El fundido NO se hace con `opacity`.** Es un velo del color del telón que
          sube encima del fondo, y la capa del fondo queda en opacidad 1 siempre.

          El motivo está medido. Con `opacity` animada, el frame exacto en que baja de 1
          hace que Chrome promueva esta capa a compositada, y al promoverla **re-rasteriza
          el texto de la pieza enfocada, que es una hermana**. En el hold de la 09.D: 0
          píxeles de cambio durante 81 frames y de golpe **1.144 con delta 81** en el frame
          3538, que es justo cuando arrancaba el fundido de salida. La pieza no se movía ni
          un píxel — cambiaba cómo se dibujaba.

          Probado y descartado: mover la `opacity` a un envoltorio interno. Da exactamente
          el mismo número, la promoción ocurre igual.

          Es la misma familia que documentan `Camera.tsx` (nada de `will-change`) e
          `idle.ts` (sin contexto 3D cuando el idle es cero): una capa compositada que
          aparece cambia el rasterizado de lo que tiene al lado. Animar un **color** en vez
          de una opacidad no promueve nada, y el resultado visual es idéntico porque lo que
          hay detrás del fondo es justamente ese color.
        */}
        {opacity < 0.999 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: colors.black,
              opacity: 1 - opacity,
            }}
          />
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

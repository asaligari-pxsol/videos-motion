import { Easing, interpolate } from "remotion";
import { CAMERA_PATH } from "./cameraPath";
import { PRODUCT_NODES, WORLD_CENTER } from "./coords";
import { VIDEO_DURATION_FRAMES } from "./idle";

/**
 * **F5 · La convergencia.** Mazo → pétalo → logo → y de vuelta al mapa.
 *
 * ## Qué había acá antes
 *
 * Nada, y se veía. `CAMERA_PATH` terminaba con **una sola parada** de
 * `travelFrames: 522` —17,4 segundos— reservada para esto. El resultado, medido en
 * un still del frame 4250: un campo gris casi negro con una línea y un punto rojo.
 *
 * > *"Son los segundos reservados para la convergencia (F5), que todavía no existe.
 * > Prioridad ALTA: es el cierre del video y hoy son segundos muertos en un loop.
 * > Si por tiempo no llegás a la convergencia completa, recortá esos frames: mejor
 * > un video más corto que un hueco gris en un loop de stand."*
 *
 * De esos 522 frames, 142 se fueron a alargar los vuelos de entrada a cada producto
 * (`regions.ts` → `ENTRY_TRAVEL`, que los necesita el pulso mensajero) y 380 quedaron
 * acá. Nada de gris.
 *
 * ⚠️ **Bajaron a 279 el 19 ago 2026** (−27 %). El beat de Channel Manager necesitaba
 * 101 frames para su plano contenedor y su hold de 4,6 s sobre los logos de las OTAs,
 * y la instrucción era no tocar los otros productos. La convergencia es lo único del
 * recorrido que no es un producto, así que el costo salió de acá. Es una decisión de
 * Diseño, tomada con los números a la vista: el cierre se siente más apurado, y a
 * cambio los logos de las OTAs existen en el video.
 *
 * ## La coreografía
 *
 * | Tramo | Frames | Qué pasa |
 * |---|---|---|
 * | **T1 · revelación** | 58 | La cámara se abre desde Agentes hasta ver la grilla entera. Los 17 tramos encendidos con sus pulsos: es el momento en que se revela que los ocho siempre estuvieron conectados |
 * | **T2 · mazo** | 72 | Los ocho afiches convergen al centro del mundo y se apilan, con desfase y giro por índice |
 * | **T3 · pétalo** | 46 | El mazo se abre en roseta: ocho pétalos, cada uno inclinado según su posición |
 * | **T4 · colapso** | 30 | Los pétalos se contraen al centro y se apagan **hasta 0**, y el mundo se lava a blanco |
 * | **T5 · logo** | 42 | El logotipo, negro grafito con la X roja, sobre `#F9F9F9`. Nada más en cuadro |
 * | **T6 · vuelta** | 31 | El blanco se va, los afiches vuelven a su lugar, la cámara se abre al plano general |
 *
 * ## T4 existe porque el logo no puede compartir cuadro con los pétalos
 *
 * Hasta el 19 ago 2026 el colapso y el logo eran **la misma etapa**, y los pétalos
 * tenían un piso de opacidad de 0,1: quedaban visibles detrás del logotipo todo el
 * tramo. Se veía en el still del frame 4440 — ocho manchas grises detrás de la marca.
 *
 * Separarlos en dos etapas hace que la regla se cumpla por construcción: la opacidad
 * de la formación llega a **0 exacto** al final de T4, y T5 arranca recién ahí. No hay
 * solapamiento posible, ni un piso que alguien pueda subir sin darse cuenta.
 *
 * ## Por qué T5 existe, y no se cierra con el logo
 *
 * Porque el video es un **loop**, y la regla dura #4 de CLAUDE.md es que el último
 * frame empalma con el primero, *"sin placa final que corte el ciclo"*. Un cierre en
 * el logo sería exactamente esa placa: el corte de vuelta al plano general se vería
 * como que el video arranca de nuevo.
 *
 * Con T5, el frame 4500 tiene la formación en identidad, la cámara en
 * `WORLD_CENTER`/`WIDE_SHOT_ZOOM` con `rot` 0 y el logo en opacidad 0 — o sea, es
 * **idéntico al frame 0**. Y el arco cierra mejor de lo que cerraría con una placa:
 * el mapa se convierte en la marca, y la marca se vuelve a abrir en el mapa.
 */

/** Dónde arranca la convergencia: el fin del último hold de Agentes de IA. */
// 4221 + 450 desde el 28 sep 2026: los logos para FITPAR corren la convergencia entera.
export const CONVERGE_FROM = 4671;

/** Duración de cada tramo, en frames. Suman `VIDEO_DURATION_FRAMES - CONVERGE_FROM`. */
export const PHASES = {
  reveal: 58,
  deck: 72,
  petal: 46,
  collapse: 30,
  logo: 42,
  home: 31,
} as const;

/** Salto de línea para los mensajes multilinea. */
const NEWLINE = `
`;

const PHASE_ORDER = ["reveal", "deck", "petal", "collapse", "logo", "home"] as const;

/** Frame absoluto en que arranca cada tramo. */
export const PHASE_START: Record<(typeof PHASE_ORDER)[number], number> = (() => {
  const out = {} as Record<(typeof PHASE_ORDER)[number], number>;
  let cursor = CONVERGE_FROM;
  for (const name of PHASE_ORDER) {
    out[name] = cursor;
    cursor += PHASES[name];
  }
  return out;
})();

/**
 * La suma de los tramos tiene que dar exactamente lo que queda del video.
 *
 * Si sobra, el último frame no es el plano general y el loop salta. Si falta, la
 * convergencia queda cortada. Es la misma clase de verificación que ya protege al
 * recorrido en `cameraPath.ts` y al idle en `idle.ts`.
 */
const TOTAL = PHASE_ORDER.reduce((a, k) => a + PHASES[k], 0);
if (CONVERGE_FROM + TOTAL !== VIDEO_DURATION_FRAMES) {
  throw new Error(
    `[world/converge] La convergencia arranca en ${CONVERGE_FROM} y dura ${TOTAL} frames, ` +
      `o sea que termina en ${CONVERGE_FROM + TOTAL} y el video dura ${VIDEO_DURATION_FRAMES}. ` +
      `Sobran/faltan ${CONVERGE_FROM + TOTAL - VIDEO_DURATION_FRAMES} frames.`,
  );
}

/**
 * **Los dos lados de F5 tienen que decir lo mismo.**
 *
 * La coreografía vive acá y el movimiento de cámara vive en `CAMERA_PATH`, y las dos
 * mitades declaran las mismas duraciones por separado. Están separadas por una razón
 * de dependencias —`cameraPath.ts` no puede importar este módulo sin cerrar un ciclo,
 * porque este importa `coords.ts` e `idle.ts`— así que la sincronización se verifica
 * en vez de compartirse.
 *
 * Si alguien alarga el mazo de 110 a 130 frames y se olvida del otro lado, el mazo se
 * termina de formar mientras la cámara ya está mirando el pétalo. Eso no se ve en un
 * still: se ve mirando el video y sin entender por qué.
 */
const assertCameraAgrees = (): void => {
  // Las paradas de F5 son las últimas, una por tramo, en el mismo orden.
  const stops = CAMERA_PATH.slice(-PHASE_ORDER.length);
  const problems: string[] = [];

  PHASE_ORDER.forEach((name, i) => {
    const stop = stops[i];
    if (stop.travelFrames !== PHASES[name]) {
      problems.push(
        `el tramo "${name}" dura ${PHASES[name]} frames acá y ${stop.travelFrames} en ` +
          `CAMERA_PATH ("${stop.note ?? ""}")`,
      );
    }
    if (stop.holdFrames !== 0) {
      problems.push(`el tramo "${name}" tiene holdFrames ${stop.holdFrames} en CAMERA_PATH, y F5 no tiene holds`);
    }
  });

  let before = 0;
  for (const stop of CAMERA_PATH.slice(0, -PHASE_ORDER.length)) {
    before += stop.travelFrames + stop.holdFrames;
  }
  if (before !== CONVERGE_FROM) {
    problems.push(
      `CONVERGE_FROM es ${CONVERGE_FROM} y el recorrido llega a la convergencia en el frame ${before}`,
    );
  }

  if (problems.length > 0) {
    throw new Error(
      `[world/converge] La coreografía y la cámara no coinciden:` +
        `${NEWLINE}  ` +
        problems.join(`${NEWLINE}  `),
    );
  }
};

assertCameraAgrees();

/** El easing de todo el video (§8 de CLAUDE.md), y también el de esta capa. */
const EASE = Easing.bezier(0.22, 0.61, 0.36, 1);

/** Avance de 0 a 1 dentro de un tramo, con el easing del video. */
const phaseProgress = (
  frame: number,
  name: (typeof PHASE_ORDER)[number],
): number => {
  const from = PHASE_START[name];
  return interpolate(frame, [from, from + PHASES[name]], [0, 1], {
    easing: EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

/**
 * **Cuánto se encoge un afiche al entrar al mazo.**
 *
 * Un afiche mide 1080×1560 unidades de mundo. A 0,42 son 454×655, y a zoom de cámara
 * 0,42 eso es 190×275 px de pantalla: ocho de esos apilados con desfase llenan el
 * tercio central del cuadro sin desbordarlo.
 */
const DECK_SCALE = 0.42;

/** Radio de la roseta, en unidades de mundo. */
const PETAL_RADIUS = 1250;

/** Cuánto se desfasa cada carta del mazo, en unidades de mundo. */
const DECK_OFFSET = 46;

/**
 * **Giro máximo de una carta del mazo, en grados.**
 *
 * Es un tope, no un paso. Hasta el 20 ago 2026 el giro se calculaba
 * `DECK_TILT * (index + 1) / 2`, o sea **proporcional al índice**, y con ocho productos
 * eso dejaba a la última carta —`p8-agentes`, índice 7— en **−13,6°** contra los +1,7°
 * de la primera. Ocho veces más. Diseño lo reportó como *"la tarjeta de Agentes de IA
 * aparece rotada mientras las otras siete están derechas"*, y era exactamente eso: no
 * era Agentes, era la última.
 */
const DECK_TILT = 3.4;

/**
 * **La inclinación de un pétalo, sin que el nombre quede cabeza abajo.**
 *
 * Un pétalo "mirando hacia afuera" es `angle + 90`, y geométricamente es lo correcto:
 * las ocho cartas quedan radiales, como un vórtice. Se probó, y en el still los tres
 * de la mitad de abajo —Página Web, Motor de Reservas, Channel Manager— salían
 * **invertidos**. Con un nombre de producto adentro eso no se lee como diseño: se lee
 * como un bug.
 *
 * La normalización a [-90°, 90°] mantiene la inclinación radial —cada carta sigue
 * apuntando distinto, la roseta sigue leyéndose como roseta— y le saca el giro de
 * 180° que da vuelta el texto. El momento existe para que se lean los ocho nombres:
 * la legibilidad gana sobre la pureza geométrica.
 */
const petalTilt = (angleDeg: number): number => {
  let r = angleDeg + 90;
  while (r > 90) r -= 180;
  while (r < -90) r += 180;
  return r;
};

export type Formation = {
  /** El `transform` CSS del nodo, o `""` si está en su lugar. */
  readonly transform: string;
  /** Opacidad del nodo: los afiches se apagan cuando aparece el logo. */
  readonly opacity: number;
};

const IDENTITY: Formation = { transform: "", opacity: 1 };

/**
 * **La formación de un nodo de producto en este frame.**
 *
 * Devuelve `""` fuera de la convergencia, y eso importa más de lo que parece:
 * `Node.tsx` solo crea contexto 3D cuando hay transform, y un contexto 3D
 * permanente promueve el nodo a capa compositada — que es lo que hace temblar el
 * texto a cada zoom (ver `idle.ts` → `idleTransformCss`). O sea que durante los
 * primeros 4120 frames esta capa **no existe**, no es que valga identidad.
 */
export const formationAt = (frame: number, index: number): Formation => {
  if (frame < PHASE_START.deck) return IDENTITY;

  const node = PRODUCT_NODES[index];
  if (!node) return IDENTITY;

  // Lo que hay que desplazar para llevar el nodo al centro del mundo. Es en
  // coordenadas locales del nodo, que es donde `Node.tsx` aplica este transform.
  const toCenterX = WORLD_CENTER.x - node.x;
  const toCenterY = WORLD_CENTER.y - node.y;

  const total = PRODUCT_NODES.length;
  const angle = (index / total) * 360;
  const rad = (angle * Math.PI) / 180;

  // ── T2 · el mazo ──────────────────────────────────────────────────────
  const deck = phaseProgress(frame, "deck");

  // ── T3 · el pétalo ────────────────────────────────────────────────────
  const petal = frame < PHASE_START.petal ? 0 : phaseProgress(frame, "petal");

  // ── T4 · el colapso: la roseta se contrae y se apaga hasta 0 ──────────
  const collapse = frame < PHASE_START.collapse ? 0 : phaseProgress(frame, "collapse");

  // ── T6 · la vuelta a casa ─────────────────────────────────────────────
  const home = frame < PHASE_START.home ? 0 : phaseProgress(frame, "home");

  // El desplazamiento al centro se hace en T2 y se deshace en T5. `1 - home` es lo
  // que garantiza que en el último frame el transform sea identidad y el loop
  // empalme.
  const gather = deck * (1 - home);

  // El pétalo empuja hacia afuera desde el centro, y el colapso lo trae de vuelta.
  const spread = petal * (1 - collapse) * (1 - home);
  const radius = PETAL_RADIUS * spread;

  const x = toCenterX * gather + Math.cos(rad) * radius;
  const y = toCenterY * gather + Math.sin(rad) * radius;

  // En el mazo las cartas están casi alineadas, con un desfase que se lee como
  // "esto es una pila". En el pétalo cada una se inclina según su posición en la
  // roseta.
  // El desfase de giro **no crece con el índice**: la magnitud recorre tres pasos que se
  // repiten y el signo alterna, así que la pila se lee despareja —que es el punto— sin que
  // ninguna posición quede como la excepción. Es determinista porque el render tiene que
  // ser idéntico en cualquier worker de Remotion y el loop tiene que cerrar.
  const deckTilt =
    (index % 2 === 0 ? 1 : -1) * DECK_TILT * [1, 0.45, 0.75][index % 3];
  const rotation = deckTilt * gather * (1 - spread) + petalTilt(angle) * spread;

  const scale = 1 + (DECK_SCALE - 1) * gather;
  const offset = DECK_OFFSET * (index - (total - 1) / 2) * gather * (1 - spread);

  return {
    transform: [
      `translate(${(x + offset).toFixed(1)}px, ${(y + offset * 0.4).toFixed(1)}px)`,
      `rotate(${rotation.toFixed(2)}deg)`,
      `scale(${scale.toFixed(4)})`,
    ].join(" "),
    // **Llega a 0 exacto** al final de T4, que es cuando arranca T5. Sin piso: el
    // 0,9 que había acá era justamente lo que dejaba los pétalos visibles detrás del
    // logotipo. Y vuelve a 1 con `home`, así que el frame 4500 cierra el loop.
    opacity: 1 - collapse * (1 - home),
  };
};

/**
 * **El suelo blanco del logotipo.** De 0 a 1.
 *
 * ## El bug de marca que arregla
 *
 * El manual (CLAUDE.md §2) es explícito sobre cuál pilar hace qué: `#F9F9F9` es
 * **fondo y estructura**, `#1A1A1A` es **texto y contraste**. En la primera versión de
 * este cierre estaba al revés: el logotipo salía en su variante *blanco* sobre el suelo
 * Negro Grafito del mundo.
 *
 * Y el razonamiento que lo produjo era localmente correcto —"el suelo es oscuro, el
 * manual pide la variante que contraste"—, pero cambiaba lo que no debía. El logotipo
 * de Pxsol es `PXSOL` en Negro Grafito con la X roja: esa es la versión primaria, y la
 * blanca existe solo para cuando no hay otra opción. Con lo cual lo que había que
 * cambiar era **el suelo**, no el logo.
 *
 * ## Por qué es una capa y no un cambio en `MeshGradient`
 *
 * `MeshGradient` es el telón de los 4500 frames y su base es Negro Grafito, uno de los
 * dos pilares: no se toca por un tramo de 72 frames. El blanco entra como velo encima
 * de la cámara, sube mientras los pétalos se contraen —así el lavado y el colapso son
 * el mismo gesto— y se va en T6 para que el frame 4500 vuelva a ser el plano general
 * oscuro y el loop empalme.
 */
export const whiteGroundAt = (frame: number): number => {
  if (frame < PHASE_START.collapse) return 0;
  if (frame < PHASE_START.logo) return phaseProgress(frame, "collapse");
  if (frame < PHASE_START.home) return 1;
  return 1 - phaseProgress(frame, "home");
};

/**
 * **Cuánto se ven los siete nodos de la intro durante la convergencia.**
 *
 * Se apagan, y hace falta. El nodo `b7-reveal` es el reveal de marca: un plano con el
 * logotipo y *"Software Hotelero all-in-one"*. En el plano general es uno de los
 * quince nodos del mapa y está perfecto ahí, pero en T4 queda **arriba del logotipo
 * del cierre**, y son dos afirmaciones de marca compitiendo en el mismo cuadro. En el
 * still del frame 4440 se ve exactamente eso: "Software Hotelero all-in-one" arriba y
 * el PXSOL gigante abajo.
 *
 * Se van con el mazo y vuelven en T5, así que en el frame 4500 están en 1 y el loop
 * empalma.
 */
export const introOpacityAt = (frame: number): number => {
  if (frame < PHASE_START.deck) return 1;
  const out = phaseProgress(frame, "deck");
  const back = frame < PHASE_START.home ? 0 : phaseProgress(frame, "home");
  return 1 - out * (1 - back);
};

/**
 * **Cuánto se ve el logotipo**, y cuánto tiene dibujado el trazo de la X.
 *
 * El logo entra en T4 y se va en T5. Es una capa a cuadro completo y no un nodo del
 * mundo: es un momento de marca, alineado al cuadro, y no un objeto que la cámara
 * encuentre en el mapa. Además así no hereda el zoom de la cámara, que en T5 se está
 * abriendo 6× — el logo se deformaría en escala mientras se va.
 *
 * `xReveal` va más rápido que la opacidad a propósito: el trazo termina de dibujarse
 * cuando el logo está entrando, así se lee el gesto y no un logo que aparece ya
 * hecho. Ver `PxsolLogo` → `xRevealProgress`.
 */
export const logoAt = (frame: number): { readonly opacity: number; readonly xReveal: number } => {
  if (frame < PHASE_START.logo) return { opacity: 0, xReveal: 0 };

  const inP = phaseProgress(frame, "logo");
  const outP = frame < PHASE_START.home ? 0 : phaseProgress(frame, "home");

  return {
    // Sale más rápido de lo que entra: el logo cede el cuadro al mapa.
    opacity: inP * (1 - Math.min(1, outP * 1.6)),
    xReveal: Math.min(1, inP * 1.35),
  };
};

/**
 * **Cuánto se ven los caminos.** 1 normalmente, 0 cuando los nodos no están en su
 * lugar.
 *
 * Los tramos de `LivePath.tsx` se dibujan entre las **coordenadas** de los nodos, y
 * durante el mazo y el pétalo los nodos están en el centro por transform: las líneas
 * se quedan atrás, apuntando a posiciones vacías. En el still del frame 4380 se ven
 * como dos trazos sueltos cruzando las esquinas, sin nada en las puntas.
 *
 * La visibilidad se ata al **mismo `gather`** que mueve los nodos, así que no hay dos
 * curvas que mantener sincronizadas: si los nodos están en casa, los caminos están;
 * si se fueron al centro, no. Y de paso cumple el pedido tal como está escrito — *"los
 * caminos tienen que verse TODOS a la vez con sus pulsos"* es sobre **T1 y T5**, los
 * dos tramos en que la cámara abre sobre el mapa con los nodos en su lugar.
 */
export const pathVisibilityAt = (frame: number): number => {
  if (frame < PHASE_START.deck) return 1;
  const deck = phaseProgress(frame, "deck");
  const home = frame < PHASE_START.home ? 0 : phaseProgress(frame, "home");
  return 1 - deck * (1 - home);
};

/**
 * **Cuánto se encienden los caminos durante la convergencia.**
 *
 * > *"Y mientras la cámara vuelve al plano general en ese tramo final, los caminos
 * > tienen que verse TODOS a la vez con sus pulsos: es el momento donde se revela
 * > que los 8 productos siempre estuvieron conectados. Eso es 'Software Hotelero
 * > all-in-one' demostrado, no dicho."*
 *
 * Sube en T1 —cuando la cámara se abre y aparece la red— y se mantiene hasta que el
 * mazo ya está formado, momento en que los caminos ya no unen nada porque los ocho
 * nodos están en el mismo lugar. Vuelve a 0 antes del final para que el frame 4500
 * sea idéntico al 0.
 */
export const pathBoostAt = (frame: number): number => {
  if (frame < CONVERGE_FROM) return 0;
  if (frame < PHASE_START.deck) return phaseProgress(frame, "reveal");
  if (frame < PHASE_START.petal) return 1 - phaseProgress(frame, "deck") * 0.65;
  // Desde el colapso los caminos ya no unen nada —los ocho nodos están en el centro—
  // y además el blanco los taparía. Se apagan con el colapso.
  if (frame < PHASE_START.collapse) return 0.35;
  if (frame < PHASE_START.home) return 0.35 * (1 - phaseProgress(frame, "collapse"));
  return 0;
};

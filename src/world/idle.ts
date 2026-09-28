import { interpolate } from "remotion";
import { GRAIN_CYCLE_FRAMES } from "../components/Grain";
import { PULSE_PERIOD_FRAMES } from "./paths";
import { meshDrift, videoConfig } from "../tokens";

/**
 * **Capa 2 · Idle motion** (`docs/11-motion-spec.md`).
 *
 * Los nodos derivan **permanentemente**. No es una animación de entrada: no
 * tiene principio ni fin. Si congelás un frame al azar del video y no hay
 * nada moviéndose, está mal.
 *
 * ## Mismo período, distinta fase
 *
 * Es la regla que hace que funcione, y es contraintuitiva:
 *
 * - Si todos comparten fase, el mundo entero late al unísono y se lee como
 *   un solo objeto respirando — artificial.
 * - Si cada uno tiene su propio período, el conjunto se desarma y se lee
 *   como ruido.
 * - Con **mismo período y fases desplazadas** pasan las dos cosas: ningún par
 *   de nodos está sincronizado, pero todos pertenecen al mismo sistema. De
 *   ahí sale la sensación de simetría de la referencia.
 *
 * La fase se deriva del índice del nodo, nunca se sortea: tiene que ser
 * determinista para que el render sea idéntico en cualquier worker de
 * Remotion y para que el loop cierre.
 */

/**
 * Período del ciclo, en frames. El spec pide 4–6 s; a 30 fps son 120–180.
 *
 * ⚠️ **150 no es un número redondo cualquiera: divide exacto la duración del
 * video.** 2700 / 150 = 18 ciclos enteros, así que en el último frame cada
 * nodo está exactamente donde estaba en el frame 0 y el loop empalma sin
 * salto. Si cambia la duración del video, este número tiene que seguir
 * dividiéndola — lo verifica `assertIdleLoopsCleanly()`.
 */
export const IDLE_PERIOD_FRAMES = 150;

/**
 * **La fase de un elemento, derivada de su índice.** El mecanismo de la sección de
 * arriba, en una función, para que lo comparta todo lo que lo necesite.
 *
 * Vivía suelto dentro de `idleMotion`. Se extrajo el 20 ago 2026, sin cambiarle una
 * coma, cuando la gráfica del beat 1 (`nodes/sistemasField.tsx`) necesitó exactamente
 * esto: fases desplazadas y deterministas, derivadas del índice y nunca sorteadas.
 */
export const phaseByIndex = (index: number, total: number): number =>
  (index / Math.max(total, 1)) * Math.PI * 2;

/**
 * **Período del titileo de la gráfica del beat 1**, en frames. 3 s a 30 fps.
 *
 * ⚠️ **Vive acá y no en `nodes/sistemasField.tsx` a propósito.** Es la cuarta capa
 * periódica del video, y la nota de `assertLoopCloses()` pide que cada capa nueva se
 * sume a esa auditoría. Si la constante viviera en el componente, `idle.ts` tendría que
 * importarla de ahí y el componente importa `phaseByIndex` de acá — un ciclo.
 *
 * 90 divide a 450 (el mínimo común múltiplo de idle 150 · fondo 450 · grano 90), así que
 * en el frame 4500 cada círculo está en la misma fase que en el frame 0.
 */
export const TWINKLE_PERIOD_FRAMES = 90;

/** Amplitud de la flotación en px. El spec pide 8–15. */
const IDLE_AMPLITUDE_PX = 12;

/** Rotación máxima en grados. El spec pide ±1,5°. */
const IDLE_ROTATION_DEG = 1.5;

export type IdleMotion = {
  readonly x: number;
  readonly y: number;
  readonly rotateXDeg: number;
  readonly rotateYDeg: number;
};

/**
 * Deriva del nodo `index` en el frame dado.
 *
 * El eje Y usa un múltiplo distinto de la fase que el X, así el nodo describe
 * una elipse suave en vez de una diagonal — leído como flotación y no como un
 * vaivén recto.
 */
export const idleMotion = (index: number, frame: number, total: number): IdleMotion => {
  const phase = phaseByIndex(index, total);
  const t = (frame / IDLE_PERIOD_FRAMES) * Math.PI * 2;

  return {
    x: Math.sin(t + phase) * IDLE_AMPLITUDE_PX,
    y: Math.cos(t + phase * 1.7) * IDLE_AMPLITUDE_PX * 0.7,
    // Rotación 3D muy leve. Va sobre X e Y (no sobre Z): un giro en Z se lee
    // como "el cartel está torcido", uno en X/Y se lee como profundidad.
    rotateXDeg: Math.sin(t + phase * 1.3) * IDLE_ROTATION_DEG,
    rotateYDeg: Math.cos(t + phase) * IDLE_ROTATION_DEG,
  };
};

/**
 * **El idle es un efecto de LEJANÍA.** Cuánto se aplica, de 0 a 1.
 *
 * ## Por qué existe esta función
 *
 * Sin ella, dos reglas del spec se contradicen:
 *
 * - **Capa 2** pide que los nodos floten 8-15 px, siempre
 * - **El perfil de velocidad de cámara** pide traslación en x/y **cero**
 *   durante una parada, porque saca el contenido de centro y se lee como
 *   amateur (y con la zona segura de 120 px puede empujarlo fuera de cuadro)
 *
 * Las dos tienen razón, pero en momentos distintos. En el plano general, la
 * deriva es lo que hace que el mapa se sienta vivo. En un plano de lectura,
 * la misma deriva es un temblor.
 *
 * Peor: la deriva está en **coordenadas del mundo**, así que la cámara la
 * amplifica. 12 px de deriva son 1,3 px en pantalla en el plano general y
 * **53 px** a zoom 4,4 — o sea que empeora justo cuando más molesta.
 *
 * ## La regla
 *
 * Un nodo deriva **según qué tan lejos está de ser el protagonista del
 * cuadro**. Se combinan dos cosas, las dos continuas para que no haya saltos:
 *
 * - `magnification`: cuánto zoom hay. Cerca del plano general, idle completo
 * - `proximity`: qué tan centrado está el nodo. Los vecinos del borde siguen
 *   derivando aunque el del medio esté quieto
 *
 * Resultado: en el plano general el mapa entero respira; en un hold, el nodo
 * que se está leyendo queda **perfectamente quieto** y los de alrededor
 * siguen vivos.
 */
export const idleDamping = (params: {
  readonly nodeX: number;
  readonly nodeY: number;
  readonly camX: number;
  readonly camY: number;
  readonly camZoom: number;
  readonly frameHeight: number;
  /** Si la cámara está parada sobre un plano (`CameraState.holding`). */
  readonly holding: boolean;
}): number => {
  const { nodeX, nodeY, camX, camY, camZoom, frameHeight, holding } = params;

  // ── La regla que manda: en una parada, el idle es CERO ────────────────
  //
  // No "casi cero", no "amortiguado por cercanía": cero. Con cuerpo de 16px a
  // zoom 2,0, medio píxel de deriva es shimmer, y shimmer sobre texto chico es
  // lo que hace que una pantalla se lea movida y amateur.
  //
  // ⚠️ La amortiguación por distancia de abajo NO alcanzaba, y el motivo es
  // sutil: mide del **centro del nodo** al centro del cuadro. Desde que cada
  // producto apila sus regiones a ±2600px de su centro, un plano de región
  // está lejísimos del centro de su propio nodo — a zoom 2,0 son más de 5000px
  // de pantalla. `proximity` daba 0, la amortiguación daba 1, y el nodo que se
  // estaba leyendo derivaba con amplitud completa. Justo al revés de lo que
  // buscaba la fórmula.
  //
  // Con esto el idle queda donde tiene sentido: los vuelos y el plano general.
  if (holding) return 0;

  // Cuánto llena el cuadro.
  //
  // El techo es 0,30 y no 0,40 a propósito: el zoom más bajo en el que la
  // cámara se queda quieta a leer es 0,35 (el plano de nombre). Con el techo
  // en 0,40 ese hold conservaba un 23 % de deriva — poco, pero visible, y la
  // regla es que en una parada el contenido no se mueva. Con 0,30, cualquier
  // hold del recorrido queda en deriva **exactamente cero**.
  //
  // El piso en 0,12 deja el plano general (0,107) con idle completo.
  const magnification = interpolate(camZoom, [0.12, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Distancia del nodo al centro del cuadro, en px de pantalla.
  const screenDistance = Math.hypot(nodeX - camX, nodeY - camY) * camZoom;
  const proximity = interpolate(screenDistance, [0, frameHeight * 0.6], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return 1 - magnification * proximity;
};

/**
 * El transform CSS del idle, ya amortiguado.
 *
 * Cuando el amortiguamiento llega a cero devuelve **cadena vacía**, no un
 * transform identidad. No es una micro-optimización: un `rotateX/rotateY` —
 * aunque sea de 0° — más `perspective` crea un contexto 3D, y ahí el
 * navegador **rasteriza el nodo a una textura y la escala**, en vez de
 * redibujar el texto a cada zoom. Eso es exactamente el "glitch" de los
 * elementos moviéndose dentro de la tarjeta: bordes de 1 px y texto chico
 * temblando frame a frame.
 *
 * Sin transform no hay capa, y el texto se redibuja nítido a cada escala.
 */
export const idleTransformCss = (m: IdleMotion, damping: number): string => {
  if (damping < 0.01) {
    return "";
  }

  const x = (m.x * damping).toFixed(2);
  const y = (m.y * damping).toFixed(2);
  const rx = (m.rotateXDeg * damping).toFixed(3);
  const ry = (m.rotateYDeg * damping).toFixed(3);

  return `translate3d(${x}px, ${y}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
};

/**
 * Falla ruidosamente si el idle no cierra el loop con la duración dada.
 *
 * Un desfase acá no se ve mirando el video de corrido — solo se nota como un
 * micro-salto cada vez que el loop reinicia, en un stand, durante ocho horas.
 * Es exactamente el tipo de bug que conviene que explote en el render.
 */
export const assertIdleLoopsCleanly = (durationInFrames: number): void => {
  if (durationInFrames % IDLE_PERIOD_FRAMES !== 0) {
    throw new Error(
      `[world/idle] La duración del video (${durationInFrames} frames) no es múltiplo del período del idle (${IDLE_PERIOD_FRAMES}). ` +
        `El loop va a saltar. Ajustá la duración a un múltiplo, o cambiá IDLE_PERIOD_FRAMES por un divisor de ${durationInFrames}.`,
    );
  }
};

/**
 * Falla ruidosamente si el fondo animado no cierra el loop.
 *
 * Mismo razonamiento que `assertIdleLoopsCleanly`, sobre la otra capa
 * periódica del video. Este ya falló una vez: el ciclo estaba en 14 s y no
 * dividía los 90 s, así que el frame 0 y el último tenían el fondo en fases
 * distintas.
 */
export const assertMeshLoopsCleanly = (durationInFrames: number): void => {
  const cycle = meshDrift.cycleSeconds * videoConfig.fps;
  if (durationInFrames % cycle !== 0) {
    throw new Error(
      `[world/idle] La duración del video (${durationInFrames} frames) no es múltiplo del ciclo del fondo (${cycle}). ` +
        `El loop va a saltar. Ajustá meshDrift.cycleSeconds en src/tokens.ts.`,
    );
  }
};

/**
 * Audita **las tres capas periódicas** del video de una sola vez.
 *
 * Las tres tienen que cerrar el ciclo en la duración del video, o el loop
 * salta. Ya falló dos veces por descuido — el fondo (14 s) y el grano (seed =
 * frame crudo). Van juntas para que la próxima capa periódica que alguien
 * agregue se sume acá y no se olvide.
 */
export const assertLoopCloses = (durationInFrames: number): void => {
  assertIdleLoopsCleanly(durationInFrames);
  assertMeshLoopsCleanly(durationInFrames);
  if (durationInFrames % PULSE_PERIOD_FRAMES !== 0) {
    throw new Error(
      `[world/idle] La duración del video (${durationInFrames} frames) no es múltiplo del ciclo ` +
        `de los pulsos de los caminos (${PULSE_PERIOD_FRAMES}). En el empalme del loop los pulsos ` +
        `saltarían de golpe a otra posición.`,
    );
  }
  if (durationInFrames % GRAIN_CYCLE_FRAMES !== 0) {
    throw new Error(
      `[world/idle] La duración del video (${durationInFrames} frames) no es múltiplo del ciclo del grano (${GRAIN_CYCLE_FRAMES}). ` +
        `El loop va a saltar. Ajustá GRAIN_CYCLE_FRAMES en src/components/Grain.tsx.`,
    );
  }
  if (durationInFrames % TWINKLE_PERIOD_FRAMES !== 0) {
    throw new Error(
      `[world/idle] La duración del video (${durationInFrames} frames) no es múltiplo del ciclo del ` +
        `titileo de la gráfica del beat 1 (${TWINKLE_PERIOD_FRAMES}). Los círculos arrancarían el loop ` +
        `en otra fase. Ajustá TWINKLE_PERIOD_FRAMES acá arriba: tiene que dividir a 450.`,
    );
  }
};

/**
 * Duración total del video, en frames. Un solo lugar donde vive el número.
 *
 * **2:30 (4500 frames).** Tres subidas, todas por la misma razón: el material
 * del `.dc` necesita más planos de los que se habían presupuestado.
 *
 * | Fecha | De → a | Por qué |
 * |---|---|---|
 * | 18 ago 2026 | 1:30 → 2:00 | Cada producto pasó de "nombre + tarjeta" a usar también las regiones intermedias de su `.dc` |
 * | 18 ago 2026 | 2:00 → 2:15 | Los ocho `.dc` sumaron su **flujo de cinco pasos**, y seis de ellos una segunda pantalla de escena |
 * | 18 ago 2026 | 2:15 → 2:30 | RMS y Agentes pasaron de 3 paradas a 5, al encuadrar **una región por plano** en vez de una pantalla entera |
 *
 * ⚠️ **Este número es provisorio y va a BAJAR.** Los otros seis productos
 * siguen con el layout viejo (nombre + tarjeta + una escena apaisada). Cuando
 * se conviertan a regiones se recorta el material que hoy está de más, y el
 * objetivo es volver a 4050 o incluso 3600 — para un loop de stand, más corto
 * es mejor: más vueltas por hora y más gente que ve el arco completo.
 *
 * Con las ocho escenas completas, los seis productos que tienen región de
 * flujo necesitan ~50 frames más cada uno solo para leerlo. Recortar eso sería
 * poner el argumento del producto en pantalla y no dejarlo leer.
 *
 * ⚠️ **4050 no es un número redondo cualquiera: es múltiplo de 450**, que es
 * el mínimo común múltiplo de los ciclos de las tres capas periódicas
 * (idle 150 · fondo 450 · grano 90). Cualquier duración nueva tiene que
 * seguir siéndolo o el loop salta — lo verifica `assertLoopCloses()`.
 *
 * Múltiplos válidos cerca: 3600 (2:00) · 4050 (2:15) · 4500 (2:30) · 4950 (2:45).
 *
 * **28 sep 2026 · 2:30 → 2:45 (4950).** Entran los logos para FITPAR: la grilla de diez
 * OTAs (+30 de hold) y tres tableros nuevos —pasarelas, metabuscadores y facturación
 * electrónica— (+420 entre vuelos y holds). Se subió la duración en vez de recortar holds
 * porque los holds están aprobados y el siguiente múltiplo de 450 alcanzaba justo.
 */
export const VIDEO_DURATION_FRAMES = 4950;

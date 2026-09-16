import { CAMERA_KEYFRAMES, CAMERA_PATH, cameraAt } from "../src/world/cameraPath";
import { VIDEO_DURATION_FRAMES } from "../src/world/idle";

/**
 * `npm run paneo` — **cuánta pantalla barre la cámara por frame.**
 *
 * ## Por qué existe (16 sep 2026)
 *
 * Los otros tres chequeos no lo miran. `encuadre` mide zoom y cuerpo de letra,
 * `recorrido` mide el cierre del loop, los mensajeros y la velocidad **angular**
 * —o sea la rotación—, y `remotion compositions` evalúa el árbol. Ninguno mira
 * el traslado.
 *
 * El caso que lo fijó: al abrir la diagonal de la intro al ancho del mundo, el
 * vuelo del pivot pasó a barrer 1566 px de pantalla por frame y el de entrada al
 * PMS 1906 —el cuadro entero, dos veces, en un frame—. **Los cuatro chequeos
 * daban verde en los dos casos.** El defecto sólo aparecía mirando el video.
 *
 * ## Por qué píxeles de pantalla y no del mundo
 *
 * No es lo mismo un vuelo largo con la cámara abierta que uno corto con la
 * cámara encima: lo que se ve —y lo que se hace puré— es el producto de la
 * distancia por el zoom. Por eso el arreglo de un vuelo demasiado rápido suele
 * ser un `zoomDip` en su parada, no acortar la distancia.
 */

/**
 * El techo, en px de pantalla por frame.
 *
 * Sale del video, no del gusto: **el vuelo más rápido es el clavado de apertura**
 * —del plano general al beat 1, que cruza de zoom 0,055 a 1,0 en 26 frames— y
 * pica en 986. Ese es el movimiento más violento que el video se permite a
 * propósito, así que ningún otro vuelo puede pasarlo.
 *
 * Los 1000 dejan 14 px de margen para redondeo. Si alguna vez hace falta subirlo,
 * el número que hay que mirar primero es el del clavado: si ese no cambió, lo que
 * se está por aceptar es un segundo techo, y eso es una decisión, no un ajuste.
 */
const TOPE_PX_POR_FRAME = 1000;

/** En qué parada cae cada frame, para poder nombrar el pico. */
const notaDe = (): readonly string[] => {
  const out: string[] = [];
  let cursor = 0;
  for (const stop of CAMERA_PATH) {
    for (let i = 0; i < stop.travelFrames; i++) out[cursor + i] = `vuelo → ${stop.note ?? "?"}`;
    cursor += stop.travelFrames;
    for (let i = 0; i < stop.holdFrames; i++) out[cursor + i] = `hold · ${stop.note ?? "?"}`;
    cursor += stop.holdFrames;
  }
  return out;
};

const notas = notaDe();
const picoPorTramo = new Map<string, { pico: number; frame: number }>();

let prev = cameraAt(0, CAMERA_KEYFRAMES);
for (let f = 1; f < VIDEO_DURATION_FRAMES; f++) {
  const cur = cameraAt(f, CAMERA_KEYFRAMES);
  // El zoom del tramo es el promedio de los dos extremos: durante un vuelo cambia,
  // y tomar sólo uno de los dos subestima o exagera el barrido a la mitad.
  const zoom = (cur.zoom + prev.zoom) / 2;
  const px = Math.hypot(cur.x - prev.x, cur.y - prev.y) * zoom;

  const nota = notas[f] ?? "?";
  const ya = picoPorTramo.get(nota);
  if (!ya || px > ya.pico) picoPorTramo.set(nota, { pico: px, frame: f });

  prev = cur;
}

const vuelos = [...picoPorTramo.entries()]
  .filter(([nota]) => nota.startsWith("vuelo"))
  .sort((a, b) => b[1].pico - a[1].pico);

console.log(`── Velocidad de paneo · tope ${TOPE_PX_POR_FRAME} px de pantalla por frame ──\n`);
console.log("  PICO  FRAME  TRAMO");
for (const [nota, { pico, frame }] of vuelos.slice(0, 10)) {
  const marca = pico > TOPE_PX_POR_FRAME ? "✗" : " ";
  console.log(`${marca} ${pico.toFixed(0).padStart(5)}  ${String(frame).padStart(5)}  ${nota.replace("vuelo → ", "")}`);
}

const pasados = vuelos.filter(([, v]) => v.pico > TOPE_PX_POR_FRAME);
console.log("");
if (pasados.length > 0) {
  console.error(
    `✗ ${pasados.length} vuelo(s) pasan el tope:\n` +
      pasados
        .map(([nota, v]) => {
          // Cuánto habría que abrir la cámara para entrar: el barrido es lineal en el zoom.
          const factor = TOPE_PX_POR_FRAME / v.pico;
          return (
            `    ${nota.replace("vuelo → ", "")}\n` +
            `      ${v.pico.toFixed(0)} px/frame en el frame ${v.frame}. ` +
            `Multiplicá el zoomDip de esa parada por ${factor.toFixed(2)} o menos, ` +
            `o dale más travelFrames.`
          );
        })
        .join("\n"),
  );
  process.exitCode = 1;
} else {
  const [nombre, top] = vuelos[0];
  console.log(
    `✓ Los ${vuelos.length} vuelos entran en el tope. El más rápido es ` +
      `${top.pico.toFixed(0)} px/frame: ${nombre.replace("vuelo → ", "")}.`,
  );
}

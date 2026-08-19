import {
  CAMERA_KEYFRAMES,
  CAMERA_PATH,
  PATH_STATS,
  cameraAt,
  getHoldRanges,
} from "../src/world/cameraPath";
import { COURIERS } from "../src/world/courier";
import { formationAt, introOpacityAt, logoAt, pathVisibilityAt } from "../src/world/converge";
import { PRODUCT_NODES } from "../src/world/coords";
import { VIDEO_DURATION_FRAMES } from "../src/world/idle";

/**
 * `npm run recorrido` — el `CAMERA_PATH` de punta a punta, y **tres verificaciones
 * que no se pueden hacer a ojo.**
 *
 * Mirar el video sirve para juzgar el ritmo. No sirve para las tres cosas de abajo:
 * un temblor de medio píxel en una de cuarenta paradas, un roll que se filtró a un
 * hold, o un loop que salta cada 2:30. Esas se miden.
 */

const fmt = (n: number) => n.toFixed(4);

/** Salto de línea para los mensajes multilinea. */
const NEWLINE = `
`;

// ─────────────────────────────────────────────────────────────────────────
// El recorrido
// ─────────────────────────────────────────────────────────────────────────

let c = 0;
console.log("FRAMES        DUR    VUELO  ZOOM   GIRO   DIP    ARCO   QUÉ ENCUADRA");
for (const s of CAMERA_PATH) {
  const a = c + s.travelFrames;
  const b = a + s.holdFrames;
  const f = s.flight;
  console.log(
    `${String(a).padStart(4)}–${String(b).padEnd(5)} ${(s.holdFrames / 30).toFixed(1).padStart(5)}s  ` +
      `${String(s.travelFrames).padStart(4)}  ${s.zoom.toFixed(2).padStart(5)}  ` +
      `${(f?.rollDeg == null ? "·" : `${f.rollDeg}°`).padStart(5)}  ` +
      `${(f?.zoomDip == null ? "·" : f.zoomDip.toFixed(2)).padStart(5)}  ` +
      `${(f?.arc == null ? "·" : String(f.arc)).padStart(5)}  ${s.note ?? ""}`,
  );
  c = b;
}
console.log(`\nTOTAL ${c} frames · ${JSON.stringify(PATH_STATS)}`);

// ─────────────────────────────────────────────────────────────────────────
// 1 · En un hold, la cámara NO SE MUEVE
// ─────────────────────────────────────────────────────────────────────────

/**
 * La regla dura (19 ago 2026): *"cuando la cámara llega a una parada y la
 * tarjeta es protagonista, la tarjeta NO SE MUEVE. Ni idle, ni deriva, ni zoom lento.
 * Cero."*
 *
 * Se verifica sobre las **cuarenta paradas**, comparando el estado de la cámara al
 * principio y al final de cada hold. Mirando el video se puede confirmar en una o dos;
 * este chequeo las cubre todas, y sigue cubriéndolas cuando alguien agregue un producto.
 */
console.log("\n── 1 · La cámara está quieta en cada hold ──");
{
  const fails: string[] = [];
  for (const r of getHoldRanges()) {
    const a = cameraAt(r.from, CAMERA_KEYFRAMES);
    const b = cameraAt(r.to, CAMERA_KEYFRAMES);
    const deltas = {
      x: Math.abs(a.x - b.x),
      y: Math.abs(a.y - b.y),
      zoom: Math.abs(a.zoom - b.zoom),
      rot: Math.abs(a.rot - b.rot),
    };
    const worst = Math.max(...Object.values(deltas));
    if (worst > 1e-6) {
      fails.push(
        `  hold ${r.from}–${r.to}: Δx ${fmt(deltas.x)} · Δy ${fmt(deltas.y)} · ` +
          `Δzoom ${fmt(deltas.zoom)} · Δrot ${fmt(deltas.rot)}`,
      );
    }
    // La regla no es "rot 0" sino "un múltiplo exacto de 90". Un hold a −90° es válido
    // —la pantalla apaisada acostada sobre el alto del cuadro— y no remuestrea nada,
    // porque cada píxel del contenido sigue cayendo sobre un píxel del cuadro. Un hold a
    // 43° sí, y eso hace hervir el texto durante los segundos que dura la parada.
    const rot = Math.round(a.rot);
    if (Math.abs(a.rot - rot) > 1e-6 || (rot !== 0 && rot !== 90 && rot !== -90)) {
      fails.push(
        `  hold ${r.from}–${r.to}: rot ${fmt(a.rot)}° no es 0 ni ±90 exactos`,
      );
    }
  }
  if (fails.length === 0) {
    console.log(
      `✓ Las ${getHoldRanges().length} paradas dan delta exactamente 0 en x, y, zoom y rot, ` +
        `y todas aterrizan en 0° o ±90° exactos.`,
    );
  } else {
    console.log(`✗ ${fails.length} parada(s) con movimiento:\n${fails.join("\n")}`);
    process.exitCode = 1;
  }
}

// ─────────────────────────────────────────────────────────────────────────
// 2 · El loop cierra
// ─────────────────────────────────────────────────────────────────────────

/**
 * Regla dura #4 de CLAUDE.md: el último frame empalma con el primero.
 *
 * Con la convergencia (F5) esto dejó de ser solo la cámara: ahora también tienen que
 * volver a su estado inicial la **formación** de los ocho nodos, la opacidad de los
 * siete de la intro, el logotipo del cierre y la visibilidad de los caminos. Cualquiera
 * de las cinco que no cierre se ve como un parpadeo cada 2:30, en un stand, durante
 * ocho horas.
 */
console.log("\n── 2 · El loop cierra ──");
{
  const fails: string[] = [];
  const first = cameraAt(0, CAMERA_KEYFRAMES);
  const last = cameraAt(VIDEO_DURATION_FRAMES, CAMERA_KEYFRAMES);
  for (const k of ["x", "y", "zoom", "rot"] as const) {
    if (Math.abs(first[k] - last[k]) > 1e-6) {
      fails.push(`  cámara: ${k} vale ${fmt(first[k])} en el frame 0 y ${fmt(last[k])} en el ${VIDEO_DURATION_FRAMES}`);
    }
  }

  PRODUCT_NODES.forEach((n, i) => {
    const f = formationAt(VIDEO_DURATION_FRAMES, i);
    if (f.transform !== "" && !/translate\(0\.0px, 0\.0px\) rotate\(0\.00deg\) scale\(1\.0000\)/.test(f.transform)) {
      fails.push(`  formación de ${n.id}: no vuelve a identidad (${f.transform})`);
    }
    if (Math.abs(f.opacity - 1) > 1e-6) {
      fails.push(`  formación de ${n.id}: opacidad ${fmt(f.opacity)} en el último frame`);
    }
  });

  const intro = introOpacityAt(VIDEO_DURATION_FRAMES);
  if (Math.abs(intro - 1) > 1e-6) fails.push(`  nodos de intro: opacidad ${fmt(intro)} en el último frame`);

  const logo = logoAt(VIDEO_DURATION_FRAMES);
  if (logo.opacity > 1e-6) fails.push(`  logotipo del cierre: opacidad ${fmt(logo.opacity)} en el último frame`);

  const paths = pathVisibilityAt(VIDEO_DURATION_FRAMES);
  if (Math.abs(paths - 1) > 1e-6) fails.push(`  caminos: visibilidad ${fmt(paths)} en el último frame`);

  if (fails.length === 0) {
    console.log("✓ Cámara, formación, nodos de intro, logotipo y caminos vuelven a su estado del frame 0.");
  } else {
    console.log(`✗ ${fails.length} capa(s) que no cierran:\n${fails.join("\n")}`);
    process.exitCode = 1;
  }
}

// ─────────────────────────────────────────────────────────────────────────
// 3 · El pulso mensajero va ADELANTE de la cámara
// ─────────────────────────────────────────────────────────────────────────

/**
 * *"El pulso sale ~10 frames antes de que arranque el vuelo… el pulso llega al nodo
 * destino y la cámara llega detrás."*
 *
 * Es una relación de orden entre dos capas que se calculan por separado, o sea
 * exactamente la clase de cosa que se desincroniza al cambiar un `travelFrames`.
 */
console.log("\n── 3 · El mensajero sale antes y llega antes ──");
{
  const fails: string[] = [];
  let cursor = 0;
  const departures: number[] = [];
  const arrivals: number[] = [];
  let lastNode: string | null = null;
  for (const stop of CAMERA_PATH) {
    const arrive = cursor + stop.travelFrames;
    const nodeId =
      typeof stop.at === "string" ? stop.at : "node" in stop.at ? stop.at.node : null;
    if (nodeId && lastNode && nodeId !== lastNode) {
      departures.push(cursor);
      arrivals.push(arrive);
    }
    if (nodeId) lastNode = nodeId;
    cursor = arrive + stop.holdFrames;
  }

  COURIERS.forEach((c, i) => {
    if (c.fromFrame >= departures[i]) {
      fails.push(`  ${c.key}: sale en ${c.fromFrame} y el vuelo arranca en ${departures[i]} — no va adelante`);
    }
    if (c.toFrame >= arrivals[i]) {
      fails.push(`  ${c.key}: llega en ${c.toFrame} y la cámara en ${arrivals[i]} — no llega antes`);
    }
  });

  if (fails.length === 0) {
    console.log(`✓ Los ${COURIERS.length} mensajeros salen antes que su vuelo y llegan antes que la cámara.`);
  } else {
    console.log(`✗ ${fails.length} problema(s):\n${fails.join("\n")}`);
    process.exitCode = 1;
  }
}

// ─────────────────────────────────────────────────────────────────────────
// 4 · La cámara no gira tan rápido que estroboscopie
// ─────────────────────────────────────────────────────────────────────────

/**
 * Tope (19 ago 2026): *"Si el pico pasa de 5°/frame va a estroboscopiar en el
 * televisor — alargá el vuelo antes que meter motion blur"*, porque hoy no se instala
 * `@remotion/motion-blur`.
 *
 * Se mide **frame a frame sobre la interpolación real**, no sobre el promedio: un vuelo
 * con easing tiene un pico bastante más alto que su promedio, y el pico es el que se ve.
 */
console.log(NEWLINE + "── 4 · Velocidad angular de la cámara ──");
{
  const CAP = 5;
  let peak = 0;
  let peakAt = 0;
  for (let f = 0; f < VIDEO_DURATION_FRAMES; f++) {
    const d = Math.abs(
      cameraAt(f + 1, CAMERA_KEYFRAMES).rot - cameraAt(f, CAMERA_KEYFRAMES).rot,
    );
    if (d > peak) {
      peak = d;
      peakAt = f;
    }
  }
  if (peak <= CAP) {
    console.log(
      `✓ Pico de ${peak.toFixed(2)}°/frame en el frame ${peakAt}, bajo el tope de ${CAP}.`,
    );
  } else {
    console.log(
      `✗ Pico de ${peak.toFixed(2)}°/frame en el frame ${peakAt}, sobre el tope de ${CAP}. ` +
        `Alargá ese vuelo — no metas motion blur.`,
    );
    process.exitCode = 1;
  }
}

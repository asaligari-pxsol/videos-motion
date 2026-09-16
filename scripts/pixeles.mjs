import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

/**
 * `node scripts/pixeles.mjs <cmd> …` — **medir, no mirar.**
 *
 * Este repo ya razona en píxeles: `cameraPath.ts` descartó el push-in con una
 * tabla de "píxeles que cambian" y `detail.ts` justifica el nivel de detalle con
 * otra. Las dos mediciones se hicieron a mano y no quedó herramienta.
 *
 * Acá está. Decodifica un PNG con `zlib` —que viene con Node— y responde las dos
 * preguntas que aparecen todo el tiempo al ajustar el fondo desenfocado:
 *
 *     node scripts/pixeles.mjs luz  a.png            · luminancia media por zona
 *     node scripts/pixeles.mjs diff a.png b.png      · qué cambió entre dos frames
 *
 * `diff` acepta `--zona=x,y,w,h` para preguntar por un rectángulo: es lo que
 * permite verificar la regla dura —*"la tarjeta NO SE MUEVE"*—
 * midiendo **solo el rectángulo de la tarjeta** entre dos frames de un hold, sin
 * que el grano de película (que sí cambia en todo el cuadro) contamine la cuenta.
 */

const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];

/** Decodifica un PNG de 8 bits por canal a `{ width, height, rgba }`. */
const decodePng = (path) => {
  const buf = readFileSync(path);
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (buf[i] !== PNG_SIGNATURE[i]) throw new Error(`${path} no es un PNG`);
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let colorType = 6;
  let bitDepth = 8;
  const idat = [];

  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString("ascii", offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + length);

    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      if (bitDepth !== 8) throw new Error(`bitDepth ${bitDepth} no soportado`);
      if (colorType !== 6 && colorType !== 2) {
        throw new Error(`colorType ${colorType} no soportado (solo RGB y RGBA)`);
      }
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }

    offset += 12 + length;
  }

  const channels = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const out = Buffer.alloc(width * height * channels);

  // Deshacer los filtros por scanline. Es la parte del formato que no se puede
  // saltear: cada fila declara con qué predictor se codificó.
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const src = y * (stride + 1) + 1;
    const dst = y * stride;
    const up = dst - stride;

    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? out[dst + x - channels] : 0;
      const b = y > 0 ? out[up + x] : 0;
      const c = x >= channels && y > 0 ? out[up + x - channels] : 0;
      const v = raw[src + x];

      let value;
      switch (filter) {
        case 0:
          value = v;
          break;
        case 1:
          value = v + a;
          break;
        case 2:
          value = v + b;
          break;
        case 3:
          value = v + ((a + b) >> 1);
          break;
        case 4: {
          const p = a + b - c;
          const pa = Math.abs(p - a);
          const pb = Math.abs(p - b);
          const pc = Math.abs(p - c);
          value = v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
          break;
        }
        default:
          throw new Error(`filtro ${filter} desconocido en la fila ${y}`);
      }
      out[dst + x] = value & 0xff;
    }
  }

  return { width, height, channels, rgba: out };
};

/** Luminancia perceptual (Rec. 709), 0–255. */
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const regionStats = (img, x0, y0, w, h) => {
  let sum = 0;
  let min = 255;
  let max = 0;
  let n = 0;
  for (let y = y0; y < Math.min(y0 + h, img.height); y++) {
    for (let x = x0; x < Math.min(x0 + w, img.width); x++) {
      const i = (y * img.width + x) * img.channels;
      const l = luma(img.rgba[i], img.rgba[i + 1], img.rgba[i + 2]);
      sum += l;
      if (l < min) min = l;
      if (l > max) max = l;
      n++;
    }
  }
  return { mean: sum / n, min, max, n };
};

/**
 * Contraste WCAG entre dos luminancias 0–255. Es la cuenta que decide si "la
 * tarjeta blanca sigue teniendo contraste suficiente".
 */
const contrast = (l1, l2) => {
  const rel = (l) => {
    const s = l / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const a = rel(l1);
  const b = rel(l2);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

const cmd = process.argv[2];
const args = process.argv.slice(3).filter((a) => !a.startsWith("--"));
const flags = Object.fromEntries(
  process.argv
    .slice(3)
    .filter((a) => a.startsWith("--"))
    .map((a) => a.replace(/^--/, "").split("=")),
);

if (cmd === "luz") {
  const img = decodePng(args[0]);
  // Las zonas están pensadas para un cuadro vertical de 1080×1920 con una pieza
  // centrada: la tarjeta ocupa la banda del medio y el fondo se ve arriba, abajo
  // y en los costados.
  const zones = {
    "tarjeta (centro)": [400, 800, 280, 320],
    "fondo arriba": [0, 40, 1080, 260],
    "fondo abajo": [0, 1620, 1080, 260],
    "fondo izq (a la altura de la tarjeta)": [0, 860, 90, 200],
    "fondo der (a la altura de la tarjeta)": [990, 860, 90, 200],
    "cuadro entero": [0, 0, img.width, img.height],
  };
  console.log(`${args[0]} · ${img.width}×${img.height}`);
  const card = regionStats(img, ...zones["tarjeta (centro)"]);
  for (const [name, box] of Object.entries(zones)) {
    const s = regionStats(img, ...box);
    const extra =
      name.startsWith("fondo")
        ? `  contraste con la tarjeta: ${contrast(card.mean, s.mean).toFixed(2)}:1`
        : "";
    console.log(
      `  ${name.padEnd(38)} luz media ${s.mean.toFixed(1).padStart(6)}` +
        `  (min ${s.min.toFixed(0).padStart(3)} · max ${s.max.toFixed(0).padStart(3)})${extra}`,
    );
  }
} else if (cmd === "diff") {
  const a = decodePng(args[0]);
  const b = decodePng(args[1]);
  if (a.width !== b.width || a.height !== b.height) {
    throw new Error("los dos PNG tienen que medir lo mismo");
  }
  const box = flags.zona
    ? flags.zona.split(",").map(Number)
    : [0, 0, a.width, a.height];
  const [x0, y0, w, h] = box;
  const umbral = Number(flags.umbral ?? 2);

  let changed = 0;
  let total = 0;
  let maxDelta = 0;
  for (let y = y0; y < Math.min(y0 + h, a.height); y++) {
    for (let x = x0; x < Math.min(x0 + w, a.width); x++) {
      const i = (y * a.width + x) * a.channels;
      const d = Math.max(
        Math.abs(a.rgba[i] - b.rgba[i]),
        Math.abs(a.rgba[i + 1] - b.rgba[i + 1]),
        Math.abs(a.rgba[i + 2] - b.rgba[i + 2]),
      );
      if (d > maxDelta) maxDelta = d;
      if (d > umbral) changed++;
      total++;
    }
  }
  console.log(
    `zona ${x0},${y0} ${w}×${h} · umbral ${umbral}\n` +
      `  píxeles que cambian: ${changed} de ${total} (${((changed / total) * 100).toFixed(2)} %)\n` +
      `  delta máximo: ${maxDelta}`,
  );
} else if (cmd === "bbox") {
  // **El bounding box de la tinta.** Responde la pregunta que aparece cada vez que
  // hay que poner una gráfica alrededor de un texto: dónde termina el texto, de
  // verdad, en píxeles del render — no dónde el CSS dice que debería terminar.
  //
  // `--tinta=oscura` cuenta los píxeles por debajo del umbral de luz (texto negro
  // sobre papel) y `clara` los de arriba (texto blanco sobre grafito). El umbral
  // es lo que separa el texto de las gráficas que lo acompañan: en el beat 1 los
  // círculos más oscuros llegan a luz ~147 y el texto está en ~26, así que con 90
  // el bbox es del titular y de nadie más.
  const img = decodePng(args[0]);
  const [zx, zy, zw, zh] = flags.zona
    ? flags.zona.split(",").map(Number)
    : [0, 0, img.width, img.height];
  const oscura = (flags.tinta ?? "oscura") === "oscura";
  const umbral = Number(flags.umbral ?? (oscura ? 90 : 200));

  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, n = 0;
  for (let y = zy; y < Math.min(zy + zh, img.height); y++) {
    for (let x = zx; x < Math.min(zx + zw, img.width); x++) {
      const i = (y * img.width + x) * img.channels;
      const l = luma(img.rgba[i], img.rgba[i + 1], img.rgba[i + 2]);
      if (oscura ? l < umbral : l > umbral) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
        n++;
      }
    }
  }

  if (n === 0) {
    console.log(`sin tinta ${oscura ? "oscura" : "clara"} bajo el umbral ${umbral} en la zona pedida`);
    process.exitCode = 1;
  } else {
    // Y la conversión a coordenadas del nodo, que es lo que los campos necesitan:
    // el nodo se dibuja centrado en el cuadro y escalado por el zoom de la parada.
    const zoom = Number(flags.zoom ?? 1);
    const nw = Number(flags.nodo?.split("x")[0] ?? img.width);
    const nh = Number(flags.nodo?.split("x")[1] ?? img.height);
    const ox = (img.width - nw * zoom) / 2;
    const oy = (img.height - nh * zoom) / 2;
    const nodo = (v, o) => Math.round((v - o) / zoom);

    console.log(
      `${args[0]} · ${img.width}×${img.height} · tinta ${oscura ? "oscura" : "clara"} umbral ${umbral}
` +
        `  píxeles de tinta: ${n}
` +
        `  bbox en el cuadro: x ${x0}–${x1} · y ${y0}–${y1}  (${x1 - x0 + 1}×${y1 - y0 + 1})
` +
        `  bbox en el nodo (${nw}×${nh} a zoom ${zoom}): ` +
        `x ${nodo(x0, ox)}–${nodo(x1, ox)} · y ${nodo(y0, oy)}–${nodo(y1, oy)}`,
    );
  }
} else {
  console.log(
    [
      "uso: node scripts/pixeles.mjs luz  <png>",
      "     node scripts/pixeles.mjs diff <a.png> <b.png> [--zona=x,y,w,h] [--umbral=N]",
      "     node scripts/pixeles.mjs bbox <png> [--zona=x,y,w,h] [--tinta=oscura|clara]",
      "                                        [--umbral=N] [--zoom=N] [--nodo=WxH]",
    ].join("\n"),
  );
  process.exitCode = 1;
}

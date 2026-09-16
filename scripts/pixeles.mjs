import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

/**
 * `node scripts/pixeles.mjs <cmd> …` — **medir, no mirar.**
 *
 * Este repo ya razona en píxeles: `cameraPath.ts` descartó el push-in con una
 * tabla de "píxeles que cambian" y `detail.ts` justifica el nivel de detalle con
 * otra. Las dos mediciones se hicieron a mano y no quedó herramienta.
 *
 * Acá está. Decodifica un PNG con `zlib` —que viene con Node— y responde las
 * preguntas que aparecen todo el tiempo:
 *
 *     node scripts/pixeles.mjs luz       a.png          · luminancia media por zona
 *     node scripts/pixeles.mjs diff      a.png b.png    · qué cambió entre dos frames
 *     node scripts/pixeles.mjs bbox      a.png          · el bounding box de la tinta
 *     node scripts/pixeles.mjs contraste #AAA #BBB      · contraste WCAG entre dos colores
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

/**
 * Estadísticas de una zona. `mean/min/max` son de **luma** —sirven para "qué tan
 * clara es esta zona"— y `rgb` es el color medio por canal, que es lo que hay que
 * pasarle a `contrast()`: promediar luma y contrastar eso es justo el error que
 * documenta esa función.
 */
const regionStats = (img, x0, y0, w, h) => {
  let sum = 0;
  let min = 255;
  let max = 0;
  let n = 0;
  let sr = 0;
  let sg = 0;
  let sb = 0;
  for (let y = y0; y < Math.min(y0 + h, img.height); y++) {
    for (let x = x0; x < Math.min(x0 + w, img.width); x++) {
      const i = (y * img.width + x) * img.channels;
      const r = img.rgba[i];
      const g = img.rgba[i + 1];
      const b = img.rgba[i + 2];
      const l = luma(r, g, b);
      sum += l;
      if (l < min) min = l;
      if (l > max) max = l;
      sr += r;
      sg += g;
      sb += b;
      n++;
    }
  }
  return { mean: sum / n, min, max, n, rgb: [sr / n, sg / n, sb / n] };
};

/** Linealiza un canal 0–255 a su componente de luminancia relativa (sRGB → lineal). */
const linear = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
};

/** Luminancia relativa WCAG de un color `[r, g, b]`. */
const relLuminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

/**
 * Contraste WCAG entre dos colores `[r, g, b]`. Es la cuenta que decide si "la
 * tarjeta blanca sigue teniendo contraste suficiente".
 *
 * ## ⚠️ Esta función estuvo mal hasta el 16 sep 2026, y el error era invisible
 *
 * Recibía dos **lumas** —o sea `0,2126R + 0,7152G + 0,0722B`, ya ponderadas y
 * todavía en gamma— y linealizaba ese único número. WCAG pide lo contrario:
 * **linealizar cada canal y recién después ponderar.**
 *
 * En grises las dos cuentas dan **exactamente lo mismo**, porque con R = G = B la
 * suma ponderada devuelve el mismo valor del canal. Y en grises era todo lo que
 * se había usado: papel contra grafito, los círculos de `sistemasField` contra el
 * titular. Por eso nunca falló a la vista.
 *
 * En un color saturado se parte:
 *
 * | Par | Correcta | Como estaba | Error |
 * |---|---|---|---|
 * | papel vs grafito | 16,53:1 | 16,53:1 | 0 % |
 * | **rojo `#D20A11` vs grafito** | **3,14:1** | **1,42:1** | **−55 %** |
 * | **rojo `#D20A11` vs papel** | **5,26:1** | **11,65:1** | **+121 %** |
 * | rojo `#D20A11` vs negro | 3,79:1 | 1,71:1 | −55 % |
 *
 * El caso que lo fijó: se midió con esto el contraste del acento rojo de la intro
 * para decidir si las tarjetas pasaban de oscuras a claras. Daba 1,42 → 11,65, o
 * sea "casi ilegible" pasando a "excelente". Los valores reales son 3,14 → 5,26:
 * la mejora existe, pero es un tercio de la que el número decía. **Una decisión de
 * diseño se tomó sobre una premisa inflada 121 %.**
 *
 * ⚠️ Cualquier número de contraste anotado en el repo **antes** de esa fecha vale
 * sólo si los dos colores eran grises. Si alguno era el rojo de marca, un acento de
 * producto o el celeste, hay que volver a medirlo.
 */
const contrast = (rgb1, rgb2) => {
  const a = relLuminance(rgb1);
  const b = relLuminance(rgb2);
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
  // Las zonas se derivan del tamaño del PNG, no se hardcodean.
  //
  // ⚠️ Estaban fijas para un cuadro **vertical de 1080×1920** y quedaron viejas en
  // el pasaje a apaisado: "fondo abajo" pedía píxeles en y 1620–1880, que en un
  // cuadro de 1080 de alto no existen, y `regionStats` devolvía `NaN` sobre cero
  // píxeles — sin tirar error. Un medidor que devuelve NaN en silencio es peor que
  // uno que no existe. Derivadas, siguen valiendo para cualquier cuadro.
  const W = img.width;
  const H = img.height;
  const f = (a, b, c, d) => [Math.round(a * W), Math.round(b * H), Math.round(c * W), Math.round(d * H)];
  const zones = {
    "pieza (centro)": f(0.37, 0.42, 0.26, 0.17),
    "fondo arriba": f(0, 0.02, 1, 0.14),
    "fondo abajo": f(0, 0.84, 1, 0.14),
    "fondo izq (a la altura de la pieza)": f(0, 0.45, 0.083, 0.1),
    "fondo der (a la altura de la pieza)": f(0.917, 0.45, 0.083, 0.1),
    "cuadro entero": [0, 0, W, H],
  };
  console.log(`${args[0]} · ${img.width}×${img.height}`);
  const card = regionStats(img, ...zones["pieza (centro)"]);
  for (const [name, box] of Object.entries(zones)) {
    const s = regionStats(img, ...box);
    const extra =
      name.startsWith("fondo")
        ? `  contraste con la pieza: ${contrast(card.rgb, s.rgb).toFixed(2)}:1`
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
} else if (cmd === "contraste") {
  // **El contraste WCAG entre dos colores, preguntado directo.**
  //
  // Existe porque no existía: para decidir si el acento rojo de la intro se leía
  // sobre tarjeta oscura hubo que llamar a la función interna, que estaba mal para
  // colores saturados (ver `contrast`). Un comando propio es lo que evita que la
  // próxima medición de un color vuelva a salir por la puerta de atrás.
  const hex = (h) => {
    const s = h.replace(/^#/, "");
    if (!/^[0-9a-fA-F]{6}$/.test(s)) throw new Error(`"${h}" no es un color #RRGGBB`);
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
  };
  const a = hex(args[0]);
  const b = hex(args[1]);
  const c = contrast(a, b);
  // Los umbrales de WCAG 2.1. El video se mira a 3-4 m, así que el que manda es el
  // de texto grande — pero un acento que no llega a 3:1 no se lee de lejos.
  const veredicto = c >= 4.5 ? "pasa AA en texto normal" : c >= 3 ? "pasa AA sólo en texto grande (+24px)" : "NO llega ni a texto grande";
  console.log(
    `${args[0]} sobre ${args[1]}\n` +
      `  luminancia relativa: ${relLuminance(a).toFixed(4)} y ${relLuminance(b).toFixed(4)}\n` +
      `  contraste: ${c.toFixed(2)}:1 — ${veredicto}`,
  );
} else {
  console.log(
    [
      "uso: node scripts/pixeles.mjs luz       <png>",
      "     node scripts/pixeles.mjs diff      <a.png> <b.png> [--zona=x,y,w,h] [--umbral=N]",
      "     node scripts/pixeles.mjs bbox      <png> [--zona=x,y,w,h] [--tinta=oscura|clara]",
      "                                             [--umbral=N] [--zoom=N] [--nodo=WxH]",
      "     node scripts/pixeles.mjs contraste <#RRGGBB> <#RRGGBB>",
    ].join("\n"),
  );
  process.exitCode = 1;
}

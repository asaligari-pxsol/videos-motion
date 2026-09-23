// Stills de revisión: node scripts/stills.mjs <compId> <frame,frame,...|pasos> [escala]
// "pasos" = un still al final del hold de cada paso (el momento de lectura).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";

const [id, qué, escala = "0.5"] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id });
let frames;
if (qué === "pasos") {
  const pasos = comp.props.durs; let t = 0; frames = [];
  for (const d of pasos) { frames.push(t + d - 12); t += d; }
} else frames = qué.split(",").map(Number);
mkdirSync(".stills/" + id, { recursive: true });
for (const [i, frame] of frames.entries()) {
  const out = `.stills/${id}/${String(i).padStart(2, "0")}-f${frame}.jpg`;
  await renderStill({ serveUrl, composition: comp, frame, output: out, scale: Number(escala), imageFormat: "jpeg", jpegQuality: 85 });
  process.stdout.write(".");
}
console.log(" listo", frames.length);

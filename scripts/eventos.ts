// Línea de tiempo de cada asset del Motor para la música (05/10/2026): scripts/musica.py la lee y
// pone los efectos en el mismo frame que la imagen (cortes, clics, cajones, avisos, placas).
import { writeFileSync, mkdirSync } from "node:fs";
import { VIDEOS } from "../src/videos";
import { resolver, centro } from "../src/guion";

mkdirSync("public/musica", { recursive: true });
for (const id of process.argv.slice(2)) {
  const v = VIDEOS.find((x) => x.id === id);
  if (!v) throw new Error(`No existe ${id}`);
  const ps = resolver(v.pasos);
  const pasos = ps.map((p) => ({
    desde: p.desde, hasta: p.hasta, img: p.img, placa: p.placa?.tipo ?? null,
    trans: typeof p.trans === "object" ? "panel" : p.trans ?? null,
    clic: p.click && p.cur ? p.desde + (p.curAt ?? p.dur - 8) : null,
    x: p.cur ? centro(p.cur)[0] : null, tit: !!p.titR,
  }));
  writeFileSync(`public/musica/${id}.json`, JSON.stringify({ fps: 30, total: ps[ps.length - 1].hasta, pasos }, null, 1));
  console.log(id, ps[ps.length - 1].hasta);
}

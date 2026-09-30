// Genera, desde los mismos guiones que usa el video, la locución con tiempos:
// docs/LOCUCION.md y un .srt por video en out/.
import { writeFileSync, mkdirSync } from "node:fs";
import { VIDEOS } from "../src/videos";
import { resolver } from "../src/guion";

const tc = (f: number, srt = false) => {
  const ms = Math.round((f / 30) * 1000);
  const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000;
  const p = (n: number, l = 2) => String(n).padStart(l, "0");
  return srt ? `${p(h)}:${p(m)}:${p(s)},${p(r, 3)}` : `${p(m)}:${p(s)}`;
};

mkdirSync("out", { recursive: true });
let md = `# Locución de los videos del PMS y de producto\n\nPara Edición. Cada línea es el subtítulo que ya está en el video, con el tiempo en que aparece. Los videos se entregan **sin audio**: la voz y la música van encima.\n\nEspañol rioplatense, con voseo. Si una línea no entra leída con calma en su tramo, avisá y ajusto el tiempo del video — no al revés.\n`;
for (const v of VIDEOS) {
  const ps = resolver(v.pasos);
  const tramos: { d: number; h: number; t: string }[] = [];
  for (const p of ps) {
    const last = tramos[tramos.length - 1];
    if (p.subR && last && last.t === p.subR && last.h === p.desde) last.h = p.hasta;
    else if (p.subR) tramos.push({ d: p.desde, h: p.hasta, t: p.subR });
  }
  const total = ps[ps.length - 1].hasta;
  md += `\n## ${v.titulo} — ${tc(total)}\n\n| Desde | Hasta | Texto |\n|---|---|---|\n`;
  for (const p of ps) if (p.placa) {
    const pl = p.placa;
    const txt = pl.tipo === "ademas" ? pl.titulo : `${pl.titulo} ${pl.enfasis ?? ""}`.trim();
    tramos.push({ d: p.desde, h: p.hasta, t: `[placa] ${txt}${pl.tipo === "cierre" ? " · Hablá con tu asesor comercial." : ""}` });
  }
  tramos.sort((a, b) => a.d - b.d);
  for (const t of tramos) md += `| ${tc(t.d)} | ${tc(t.h)} | ${t.t} |\n`;
  const srt = tramos.filter((t) => !t.t.startsWith("[placa]")).map((t, i) => `${i + 1}\n${tc(t.d, true)} --> ${tc(t.h, true)}\n${t.t}\n`).join("\n");
  // Los 5 del PMS llevan «PXSOL PMS»; los de producto (30/09), «PXSOL» (igual que render.sh).
  const pms = ["General", "Plano", "Caja", "Inventario", "Facturacion"].includes(v.id);
  writeFileSync(`out/${pms ? "PXSOL PMS" : "PXSOL"} ${v.id}.srt`, srt, "utf8");
  if (!pms) { mkdirSync("out/4K", { recursive: true }); writeFileSync(`out/4K/PXSOL ${v.id}.srt`, srt, "utf8"); }
}
writeFileSync("docs/LOCUCION.md", md, "utf8");
console.log("ok");

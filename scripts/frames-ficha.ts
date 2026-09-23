import { PLANO } from "../src/videos";
import { resolver } from "../src/guion";
const ps = resolver(PLANO.pasos);
const i = ps.findIndex((p) => p.img === "fichaReserva-tarjeta");
const out: number[] = [ps[i - 1].hasta - 12];
for (const p of ps.slice(i, i + 5)) out.push(p.pieza ? p.desde + 30 : p.hasta - 12, ...(p.pieza ? [p.desde + 75, p.hasta - 12] : []));
console.log(out.join(","));

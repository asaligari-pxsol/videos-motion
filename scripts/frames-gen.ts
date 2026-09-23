import { GENERAL } from "../src/videos";
import { resolver } from "../src/guion";
const ps = resolver(GENERAL.pasos);
const i = ps.findIndex((p) => p.img === "fichaReserva-tarjeta");
const j = ps.findIndex((p) => p.img === "recreadas-ajustesOff");
console.log([ps[i - 1], ...ps.slice(i, i + 5), ps[j - 1], ps[j]].map((p) => p.hasta - 12).join(","));

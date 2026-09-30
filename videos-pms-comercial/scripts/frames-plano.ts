// Frames de revisión de las escenas nuevas del Plano: lectura de cada paso «planoEventos-» y el arrastre.
import { PLANO } from "../src/videos";
import { resolver } from "../src/guion";
const ps = resolver(PLANO.pasos);
console.log(ps.filter((p) => p.img?.startsWith("planoEventos-")).map((p) => p.hasta - 12).join(","));
const d = ps.find((p) => p.pieza === "arrastre")!;
console.log([0, 8, 14, 20, 26, 32].map((k) => d.desde + k).join(","));
console.log(ps[ps.length - 1].hasta);

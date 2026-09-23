// Imprime, por video, el frame de lectura de cada paso con foto: para revisar stills.
import { VIDEOS } from "../src/videos";
import { resolver } from "../src/guion";
for (const v of VIDEOS) {
  const fr = resolver(v.pasos, true).filter((p) => p.foto).map((p) => p.hasta - 12);
  console.log(`${v.id} ${fr.join(",")}`);
}

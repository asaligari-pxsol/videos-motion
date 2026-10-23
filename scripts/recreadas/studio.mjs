// Video Studio (06/10/2026): renombra el hotel demo a «Hotel Bahía Serena» (pedido: un
// nombre que no se haya usado) y limpia los textos del hotel real que quedaron en MyLinks y Redes.
// Sólo cambia textos; la interfaz es la del `11`.
const REEMPLAZOS = [
  ["Hospedate en Hotel Internacional Mendoza, sobre Av. Sarmiento y a pasos de Plaza Independencia.", "Hospedate en Hotel Bahía Serena, frente al mar y a pasos del centro."],
  ["Hospedate en Hotel Internacional, en pleno centro y a pasos de la plaza principal.", "Hospedate en Hotel Bahía Serena, frente al mar y a pasos del centro."],
  ["Av. Sarmiento 1240, Mendoza", "Av. Costanera 1240"],
  ["hinternacional.com.ar", "hoteldemo.com.ar"],
  ["Plaza Independencia a tres cuadras", "La playa, a una cuadra"],
  ["La plaza principal a tres cuadras", "La playa, a una cuadra"],
  ["Plaza Independencia", "el centro"],
  ["Vendimia 2027", "Verano 2027"],
  // Suite de marketing (07/10): campaña paraguas de verano → la promo de ejemplo es de verano.
  ["Escapada de primavera", "Escapada de verano"],
  ["primavera", "verano"],
  ["hotel.internacional", "hotel.bahiaserena"],
  ["Hotel Internacional Pxsol", "Hotel Bahía Serena"],
  ["Hotel Internacional", "Hotel Bahía Serena"],
];
const EXACTOS = [["INTERNACIONAL", "BAHÍA SERENA"], ["HOTEL INTERNACIONAL", "HOTEL BAHÍA SERENA"], ["H", "B"]];
export const renombrar = () => `(() => {
  const R = ${JSON.stringify(REEMPLAZOS)}, X = ${JSON.stringify(EXACTOS)};
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode; let t = n.textContent;
    for (const [a, b] of R) t = t.split(a).join(b);
    for (const [a, b] of X) if (t.trim() === a) t = t.replace(a, b);
    if (t !== n.textContent) n.textContent = t;
  }
  return true;
})()`;

// Corrección (06/10): las miniaturas de Redes Sociales estaban vacías (bloques grises del
// `11`) → se completan con las fotos de la serie (public/fotos, generadas para estos videos).
// No hay fotos de playa, terraza ni vinos: esos tres títulos de ejemplo se cambian por otros que
// coinciden con la foto. Sólo cambian datos de ejemplo; la interfaz es la del `11`.
import { readFileSync } from "node:fs";
import { join } from "node:path";
const foto = (n) => `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", "fotos", `${n}.jpg`)).toString("base64")}`;
export const fotosRrss = () => {
  const prox = ["desayuno", "housekeeping", "llegada"].map(foto);
  const pub = ["recepcionista", "frigobar", "mail"].map(foto);
  const titulos = [["La playa, a una cuadra", "Te esperamos en recepción"], ["Atardecer desde la terraza", "Bienvenida con una sonrisa"], ["Nuestra carta de vinos", "Tu frigobar, listo al llegar"]];
  return `(() => {
    const P = ${JSON.stringify(prox)}, Q = ${JSON.stringify(pub)}, T = ${JSON.stringify(titulos)};
    const pon = (el, src) => { el.style.background = 'url(' + src + ') center / cover no-repeat'; };
    document.querySelectorAll('[data-dc-tpl="2136"]').forEach((el, i) => P[i] && pon(el, P[i]));
    document.querySelectorAll('[data-dc-tpl="2149"]').forEach((el, i) => Q[i] && pon(el, Q[i]));
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; for (const [a, b] of T) if (n.textContent.trim() === a) n.textContent = b; }
    return true;
  })()`;
};

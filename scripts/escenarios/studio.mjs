// Studio · Ads + Redes Sociales + MyLinks (06/10/2026): pantallas reales del 11 con el hotel
// renombrado a «Hotel Bahía Serena». Sin adsdist ni adsfact (muestran comisión; la oferta actual
// es fee fijo y 0 % de comisión).
const PMS = "11%20Navegador%20PMS.dc.html";
const real = (k) => [["abrir", PMS, [`screen=${k}`]], ["js", "studio.mjs", "renombrar"], ["wait", 400]];
const dump = `(() => [...document.querySelectorAll('span,div,p,h1,h2,h3,button,a,td,th')].filter(e => e.children.length === 0 && e.textContent.trim()).map(e => { const r = e.getBoundingClientRect(); return Math.round(r.x) + ',' + Math.round(r.y) + ',' + Math.round(r.width) + ',' + Math.round(r.height) + ' ' + e.textContent.trim().slice(0, 70); }).join(String.fromCharCode(10)))()`;
export const ESCENARIOS = {
  studio: [
    ...real("adsinv"), ["dump", "adsinv", dump], ["shot", "adsinv"],
    ...real("analytics"), ["dump", "analytics", dump], ["shot", "analytics"],
    ...real("rrss"), ["js", "studio.mjs", "fotosRrss"], ["wait", 800], ["dump", "rrss", dump], ["shot", "rrss"],
    ...real("mylinks"), ["dump", "mylinks", dump], ["shot", "mylinks"],
  ],
};

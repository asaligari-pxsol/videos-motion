import { Rect, s, Video } from "../guion";
import { cierre, FLY, intro, Rects } from "./comun";
// ⚠️ Website Editor recreado del Jam 8ee0e5a2 (30/09): scripts/recreadas/web.mjs. El resto
// (Sitio Web, Analytics, Hotel Ads, Redes, MyLinks) son pantallas reales del 11.
import web from "../../public/cap/web.json";

const R = web.rects as Rects;
const FLY_MKT: Rect = { x: 0, y: 88, w: 470, h: 992 };
const PORTADA: Rect = { x: 112, y: 88, w: 1102, h: 760 };

/**
 * Página Web + Hotel Ads (~1:35). Del PMS al editor de la web (editar, sumar secciones,
 * asistente, publicar), Analytics, Hotel Ads, Redes Sociales y MyLinks.
 * ⚠️ Sin promesas de resultados ni cifras propias: las cifras son las de las pantallas.
 */
export const WEBADS: Video = {
  id: "WebAds", titulo: "Página Web y Hotel Ads",
  pasos: [
    intro("Página Web + Hotel Ads", "Tu web y tu publicidad,", "en tus manos.", [
      { img: "web-editor", r: { x: 360, y: 150, w: 1102, h: 760 } }, { img: "web-analytics", r: PORTADA }, { img: "web-mylinks", r: PORTADA },
    ]),
    { img: "web-inicio", cam: "full", dur: s(4), sub: "Tu web, tu publicidad y tus redes, desde el mismo PMS.", cur: R.railMkt, click: true },
    { img: "web-flyMkt", cam: FLY_MKT, dur: s(3), cur: R.flySitio, click: true },
    { img: "web-sitios", cam: { x: 112, y: 88, w: 1808, h: 440 }, camSq: { x: 112, y: 88, w: 1000, h: 440 }, dur: s(4), sub: "Ves todas las páginas de tu sitio y su estado.", cur: R.editarInicio, click: true },
    { img: "web-editor", cam: "full", dur: s(4.5), sub: "El editor abre tu web tal como la ven tus huéspedes." },
    { img: "web-seccion", trans: "fade", cam: "full", camSq: { x: 540, y: 120, w: 1180, h: 900 }, dur: s(3.5), sub: "Recorrés la página bloque por bloque…", cur: R.parrafo, click: true },
    { img: "web-editando", trans: "fade", cam: { x: 0, y: 120, w: 1760, h: 700 }, camSq: { x: 0, y: 120, w: 1100, h: 800 }, dur: s(4), sub: "…tocás un texto y lo editás ahí mismo.", cur: R.editorTexto, click: true },
    { img: "web-editado", trans: "corte", dur: s(4.5), sub: "El cambio se ve al instante en la vista previa." },
    { img: "web-editado", cam: { x: 0, y: 0, w: 1180, h: 300 }, camSq: { x: 0, y: 0, w: 820, h: 300 }, dur: s(3), sub: "Sumás secciones nuevas…", cur: R.btnAgregar, click: true },
    { img: "web-agregar", trans: "fade", cam: { x: 380, y: 60, w: 1160, h: 900 }, dur: s(4.5), sub: "…desde un catálogo de bloques listos para usar.", cur: R.bloqueFaq },
    { img: "web-editor", trans: "fade", cam: { x: 0, y: 0, w: 1180, h: 300 }, camSq: { x: 500, y: 0, w: 820, h: 300 }, dur: s(3), sub: "O se lo pedís al asistente.", cur: R.btnAsistente, click: true },
    { img: "web-asistente", trans: { panel: { x: 1502, y: 120, w: 418, h: 960 } }, cam: { x: 560, y: 60, w: 1360, h: 1020 }, camSq: { x: 1320, y: 120, w: 600, h: 960 }, dur: s(4), sub: "Escribís el pedido con tus palabras…", cur: R.inputIA, click: true },
    { img: "web-asistenteEscrito", trans: "corte", dur: s(4.5), sub: "…como «agregá una sección de preguntas frecuentes».", cur: R.enviarIA, click: true },
    { img: "web-editor", trans: "fade", cam: { x: 1300, y: 0, w: 620, h: 300 }, dur: s(3), sub: "Cuando está listo, lo publicás…", cur: R.btnPublicar, click: true },
    { img: "web-publicado", trans: "corte", cam: { x: 1100, y: 0, w: 820, h: 400 }, dur: s(3), sub: "…y tu web queda actualizada." },
    { img: "web-analytics", trans: "fade", cam: "full", dur: s(4), sub: "En Analytics ves cuántos visitan tu web…" },
    { img: "web-analytics", cam: { x: 112, y: 380, w: 1300, h: 420 }, camSq: { x: 450, y: 380, w: 960, h: 420 }, dur: s(4.5), sub: "…y cuántos llegan a reservar en tu motor." },
    { img: "web-analytics", cam: "full", dur: s(2.5), sub: "Con Hotel Ads…", cur: R.railAds, click: true },
    { img: "web-flyAds", cam: FLY, dur: s(2.5), cur: R.flyInv, click: true },
    { img: "web-adsinv", cam: { x: 112, y: 88, w: 1808, h: 800 }, camSq: { x: 112, y: 88, w: 1200, h: 800 }, dur: s(5.5), sub: "…ves lo que invertís en publicidad y las reservas que trae cada campaña." },
    { img: "web-adsdist", trans: "fade", cam: { x: 112, y: 88, w: 1808, h: 800 }, camSq: { x: 112, y: 88, w: 1200, h: 800 }, dur: s(5), sub: "Y comparás cuánto te cuesta cada canal de venta.", cur: R.railMkt, curAt: s(4.3), click: true },
    { img: "web-flyMktAds", cam: FLY_MKT, dur: s(2.5), cur: R.flyRedes2, click: true },
    { img: "web-rrss", cam: "full", camSq: { x: 112, y: 88, w: 1150, h: 900 }, dur: s(4.5), sub: "En Redes Sociales programás tus publicaciones…", cur: R.railMkt, curAt: s(3.8), click: true },
    { img: "web-flyMktRrss", cam: FLY_MKT, dur: s(2.5), cur: R.flyLinks2, click: true },
    { img: "web-mylinks", cam: "full", camSq: { x: 112, y: 88, w: 1150, h: 900 }, dur: s(5.5), sub: "…y en MyLinks reunís todos tus enlaces en una sola página." },
    cierre("Tu web y tu publicidad,", "en un solo lugar."),
  ],
};

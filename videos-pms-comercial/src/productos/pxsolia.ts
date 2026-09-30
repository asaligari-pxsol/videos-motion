import { Rect, s, Video } from "../guion";
import { cierre, FLY, intro, Rects } from "./comun";
// ⚠️ Pxsol IA recreada del Jam 077fa244 (30/09) dentro del cromo del 11: scripts/recreadas/pxsolia.mjs.
import ia from "../../public/cap/pxsolia.json";

const R = ia.rects as Rects;
const MODAL: Rect = { x: 560, y: 100, w: 920, h: 970 };
const PORTADA: Rect = { x: 112, y: 88, w: 1102, h: 760 };

/**
 * Pxsol IA (~1:30). Del PMS al chat, los agentes (crear uno), la Oficina, las rutinas con su
 * entrega y la base de conocimiento. Subtítulo = locución.
 */
export const PXSOLIA: Video = {
  id: "PxsolIA", titulo: "Pxsol IA",
  pasos: [
    intro("Pxsol IA", "Un equipo de IA", "en cada puesto de tu hotel.", [
      { img: "pxsolia-chat", r: { x: 360, y: 88, w: 1102, h: 760 } }, { img: "pxsolia-agentes", r: PORTADA }, { img: "pxsolia-rutinas", r: PORTADA },
    ]),
    { img: "pxsolia-inicioPms", cam: "full", dur: s(4), sub: "Pxsol IA suma agentes que trabajan dentro de tu PMS.", cur: R.railIA, click: true },
    { img: "pxsolia-fly", cam: FLY, dur: s(3), cur: R.flyIA, click: true },
    { img: "pxsolia-inicio", cam: "full", dur: s(3.5), sub: "Le pedís lo que necesitás, con tus palabras.", cur: R.input, click: true },
    { img: "pxsolia-texto", trans: "fade", cam: { x: 560, y: 170, w: 1300, h: 480 }, camSq: { x: 700, y: 330, w: 980, h: 320 }, dur: s(4), sub: "Por ejemplo, una rutina que revise los check-ins de la semana.", cur: R.selAgente2, click: true },
    { img: "pxsolia-menu", trans: "corte", cam: { x: 560, y: 330, w: 1300, h: 520 }, camSq: { x: 700, y: 330, w: 980, h: 520 }, dur: s(3.5), sub: "Elegís qué agente lo resuelve…", cur: R.menuOperaciones, click: true },
    { img: "pxsolia-escrito", trans: "corte", cam: { x: 560, y: 170, w: 1300, h: 480 }, camSq: { x: 700, y: 330, w: 980, h: 320 }, dur: s(3), sub: "…y lo enviás.", cur: R.enviar, click: true },
    { img: "pxsolia-chat", cam: { x: 112, y: 88, w: 1580, h: 640 }, camSq: { x: 740, y: 88, w: 960, h: 700 }, dur: s(5.5), sub: "El agente la arma y te muestra cómo quedó.", cur: R.latAgentes, curAt: s(5.2), click: true },
    { img: "pxsolia-agentes", cam: { x: 112, y: 88, w: 1808, h: 420 }, camSq: { x: 700, y: 88, w: 1220, h: 420 }, dur: s(5.5), sub: "Cada agente tiene su puesto, su misión y sus habilidades.", cur: R.btnCrear, click: true },
    { img: "pxsolia-crearLleno", cam: "full", camSq: MODAL, dur: s(4.5), sub: "Le ponés nombre y le elegís la cara…", cur: R.btnSiguiente, click: true },
    { img: "pxsolia-crearMision", trans: "corte", dur: s(4), sub: "…le definís la misión y el tono…", cur: R.btnSiguiente, click: true },
    { img: "pxsolia-crearHab", trans: "corte", dur: s(4), sub: "…y en qué partes del PMS puede trabajar.", cur: R.btnCrearAgente, click: true },
    { img: "pxsolia-agentesSofia", cam: "full", camSq: { x: 112, y: 88, w: 1150, h: 780 }, dur: s(3.5), sub: "Sofía ya es parte del equipo.", cur: R.btnOficina2, click: true },
    { img: "pxsolia-oficina", cam: { x: 112, y: 88, w: 1808, h: 480 }, camSq: { x: 112, y: 88, w: 900, h: 480 }, dur: s(5), sub: "En la Oficina ves qué está haciendo cada uno." },
    { img: "pxsolia-rutinas", cam: { x: 112, y: 88, w: 1808, h: 420 }, camSq: { x: 112, y: 88, w: 1000, h: 420 }, dur: s(5), sub: "Las rutinas son tareas programadas que tus agentes hacen por vos.", cur: R.hist1, click: true },
    { img: "pxsolia-ejecuciones", cam: { x: 112, y: 88, w: 1500, h: 700 }, camSq: { x: 560, y: 88, w: 920, h: 700 }, dur: s(3.5), sub: "Cada ejecución queda registrada…", cur: R.ej0, click: true },
    { img: "pxsolia-ejecucion", cam: { x: 112, y: 88, w: 1808, h: 680 }, camSq: { x: 440, y: 190, w: 1150, h: 560 }, dur: s(6), sub: "…con lo que hizo y lo que te entregó: las reservas con saldo antes de que lleguen." },
    { img: "pxsolia-base", cam: "full", camSq: { x: 112, y: 88, w: 1150, h: 900 }, dur: s(5), sub: "La base de conocimiento reúne todo lo que saben tus agentes.", cur: R.tabAuditar, click: true },
    { img: "pxsolia-auditar", trans: "corte", cam: { x: 112, y: 88, w: 1808, h: 560 }, camSq: { x: 112, y: 200, w: 1150, h: 440 }, dur: s(4.5), sub: "Y lo que no supieron contestar queda para que lo respondas.", cur: R.responder0, click: true },
    { img: "pxsolia-auditarResp", trans: "corte", camSq: { x: 780, y: 200, w: 1120, h: 440 }, dur: s(4.5), sub: "Lo respondés una vez y lo aprenden.", cur: R.guardar, click: true },
    cierre("Tu equipo de IA,", "trabajando en tu hotel."),
  ],
};

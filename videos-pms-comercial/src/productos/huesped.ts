import { s, Video } from "../guion";
import { CAJON, cierre, FLY, intro, Rects, VISTA } from "./comun";
import cap from "../../public/cap/huesped.json";
// Pantallas reales del 11 (directory, mensajes, hptareas, Housekeeping, llave). ⚠️ Recreados
// encima (scripts/recreadas/huesped.mjs): la sección Wi-Fi del Directory y su vista del huésped,
// el QR para compartir la guía, «Publicar cambios», los cajones Nuevo aviso, Nueva tarea y Nueva
// llave, y sus resultados en las listas. «Encuestas» (Próximamente) se saca del flyout.

const R = cap.rects as Rects;
const RAIL = R.railHp;

// ─────────────────────────────────────────────────────────────────────────────
// Huésped+ (~1:40 · 16:9 y 1:1)
// ─────────────────────────────────────────────────────────────────────────────
export const HUESPED: Video = {
  id: "Huesped", titulo: "Huésped+",
  pasos: [
    intro("Huésped+", "Tu hotel,", "en el celular del huésped.", [
      { img: "huesped-dirWifi", r: { x: 818, y: 88, w: 1102, h: 760 } }, { img: "huesped-llave", r: VISTA },
    ]),
    { img: "huesped-inicio", cam: "full", dur: s(3.8), sub: "Huésped+ conecta a tu hotel con cada huésped alojado.", cur: RAIL, click: true },
    { img: "huesped-fly", cam: FLY, dur: s(2.2), cur: R.fly0, click: true },
    // Hotel Directory
    { img: "huesped-dir", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 820 }, dur: s(5), sub: "Con Hotel Directory armás la guía digital de tu hotel, sección por sección.", cur: R.secWifi, click: true },
    { img: "huesped-dirWifi", trans: "fade", cam: "full", camSq: { x: 440, y: 88, w: 1000, h: 820 }, dur: s(4.8), sub: "Cargás el Wi-Fi, la guía local, los servicios, las actividades y las cartas…" },
    { img: "huesped-dirWifi", cam: { x: 1060, y: 88, w: 860, h: 992 }, camSq: { x: 1100, y: 88, w: 820, h: 820 }, dur: s(4.2), sub: "…y ves al instante cómo lo ve el huésped.", cur: R.btnQR, click: true },
    { img: "huesped-dirQR", cam: { x: 500, y: 170, w: 920, h: 740 }, camSq: { x: 560, y: 150, w: 800, h: 800 }, dur: s(4.5), sub: "Tus huéspedes la abren con un QR, sin descargar nada.", cur: R.btnDescargar, click: true },
    { img: "huesped-dirWifi", cam: { x: 1060, y: 88, w: 860, h: 560 }, camSq: { x: 1100, y: 88, w: 820, h: 820 }, dur: s(2.6), sub: "Publicás los cambios…", cur: R.btnPublicar, click: true },
    { img: "huesped-dirPublicado", dur: s(3.2), sub: "…y la guía queda actualizada.", cur: RAIL, click: true },
    { img: "huesped-flyDir", cam: FLY, dur: s(2.2), cur: R.fly1, click: true },
    // Mensajes
    { img: "huesped-mensajes", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 820 }, dur: s(5), sub: "En Mensajes avisás algo a todos los alojados, a un piso o a los que se van mañana.", cur: R.btnNuevoAviso, click: true },
    { img: "huesped-avisoLleno", trans: { panel: CAJON }, cam: CAJON, dur: s(5.2), sub: "Escribís el aviso, elegís a quién le llega y cuándo sale.", cur: R.btnProgramar, click: true },
    { img: "huesped-avisoCreado", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 820 }, dur: s(4.8), sub: "Llega a la guía y al WhatsApp, y las respuestas van a Conversaciones.", cur: RAIL, click: true },
    { img: "huesped-flyMensajes", cam: FLY, dur: s(2.2), cur: R.fly2, click: true },
    // Tareas
    { img: "huesped-tareas", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 820 }, dur: s(4.8), sub: "Tareas reúne las órdenes de trabajo: mantenimiento, limpieza y pedidos de huéspedes.", cur: R.btnNuevaTarea, click: true },
    { img: "huesped-tareaLlena", trans: { panel: CAJON }, cam: CAJON, dur: s(5.5), sub: "¿No enfría el aire en la 203? Cargás la tarea, la prioridad y quién la resuelve.", cur: R.btnCrearTarea, click: true },
    { img: "huesped-tareaCreada", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 820 }, dur: s(4), sub: "Queda asignada a Martín, de Mantenimiento, con su prioridad.", cur: RAIL, click: true },
    { img: "huesped-flyTareas", cam: FLY, dur: s(2.2), cur: R.fly3, click: true },
    // Housekeeping
    { img: "huesped-hk", cam: "full", camSq: { x: 420, y: 120, w: 1200, h: 940 }, dur: s(5), sub: "El equipo de pisos trabaja desde su app: habitaciones, tareas y pedidos.", cur: RAIL, click: true },
    { img: "huesped-flyHk", cam: FLY, dur: s(2.2), cur: R.fly5, click: true },
    // Llave digital
    { img: "huesped-llave", cam: "full", camSq: { x: 900, y: 88, w: 1000, h: 820 }, dur: s(5), sub: "Con la llave digital, cada huésped abre su habitación con un PIN o desde el celular.", cur: R.btnSync, click: true },
    { img: "huesped-llaveSync", dur: s(3.5), sub: "Sincronizás las cerraduras con un clic…", cur: R.libre105, click: true },
    { img: "huesped-llaveCajon", trans: { panel: CAJON }, cam: CAJON, dur: s(5.2), sub: "…y le mandás la llave a Martina Sosa para la 105, del 21 al 23.", cur: R.btnEnviarLlave, click: true },
    { img: "huesped-llaveCreada", cam: "full", camSq: { x: 900, y: 88, w: 1000, h: 820 }, dur: s(4.2), sub: "Le llega por WhatsApp y email, lista para usar." },
    cierre("Tu hotel,", "en el celular del huésped."),
  ],
};

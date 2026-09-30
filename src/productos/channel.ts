// Channel Manager (30/09/2026) — corto de producto. Capturas: escenario `channel`
// (scripts/escenarios/channel.mjs). ⚠️ Recreadas de la grabación del PMS real: Canales de venta,
// Nueva conexión, Edición múltiple, Aplicar escenario, Acuerdos de venta y Nuevo acuerdo
// (scripts/recreadas/channel.mjs). Reales del 11: inicio, flyout, Tarifas y Disponibilidad, Escenarios.
import { s, Video } from "../guion";
import cap from "../../public/cap/channel.json";
import { FLY, Rects, VISTA, cierre, intro } from "./comun";

const R = cap.rects as Rects;
const CAJON_AC = { x: 620, y: 88, w: 1300, h: 992 };

export const CHANNEL: Video = {
  id: "Channel", titulo: "Channel Manager",
  pasos: [
    intro("Channel Manager", "Un solo inventario,", "todos tus canales.", [{ img: "channel-canales", r: VISTA }, { img: "channel-tarifasOk", r: VISTA }]),
    { img: "channel-inicio", cam: "full", dur: s(4), sub: "Booking, Expedia, Airbnb, Despegar: todos conectados a tu PMS.", cur: R.railReservas, click: true },
    { img: "channel-fly", cam: FLY, dur: s(3), cur: R.flyCanales, click: true },
    { img: "channel-canales", cam: "full", dur: s(3.5), sub: "En Canales de venta ves cómo vende cada uno." },
    { img: "channel-canales", cam: { x: 140, y: 160, w: 720, h: 880 }, camSq: { x: 140, y: 160, w: 720, h: 540 }, dur: s(5), sub: "Revenue, tarifa promedio y cuánto aporta cada canal." },
    { img: "channel-canales", cam: { x: 840, y: 100, w: 1080, h: 900 }, camSq: { x: 850, y: 190, w: 1060, h: 790 }, dur: s(4.5), sub: "Y el estado de cada conexión, siempre a la vista.", cur: R.btnAgregar, click: true },
    { img: "channel-conexion", trans: "fade", cam: { x: 560, y: 180, w: 920, h: 780 }, camSq: { x: 600, y: 200, w: 840, h: 740 }, dur: s(4), sub: "¿Un canal nuevo? Lo sumás desde el mismo lugar…", cur: R.otaAgoda, click: true },
    { img: "channel-conexionSel", trans: "corte", dur: s(3), sub: "…y lo conectás.", cur: R.btnConectar, click: true },
    { img: "channel-canalesAgoda", trans: "fade", cam: "full", dur: s(4), sub: "Agoda ya sincroniza. Y la tarifa se carga una sola vez…", cur: R.railReservas, click: true },
    { img: "channel-fly2", cam: FLY, dur: s(2.8), cur: R.flyTarifas, click: true },
    { img: "channel-tarifas", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(5), sub: "…en Tarifas y Disponibilidad: cupo, estado y precio por día.", cur: R.btnEditar, click: true },
    { img: "channel-edicion1", trans: "fade", cam: { x: 390, y: 96, w: 1140, h: 960 }, camSq: { x: 400, y: 104, w: 1120, h: 830 }, dur: s(5), sub: "Con la edición múltiple elegís fechas y tarifarios de una vez…" },
    { img: "channel-edicion2", trans: "fade", dur: s(5), sub: "…subís la tarifa del fin de semana y pedís dos noches mínimo.", cur: R.btnRevisar, click: true },
    { img: "channel-tarifasOk", trans: "fade", cam: "full", sinLimite: true, dur: s(5.5), sub: "El cambio viaja solo a todos tus canales.", cur: R.railReservas, click: true },
    { img: "channel-fly3", cam: FLY, dur: s(3), sub: "Con escenarios, dejás armadas tus temporadas…", cur: R.flyEscenarios, click: true },
    { img: "channel-escenarios", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(3), cur: R.btnAplicarEsc, click: true },
    { img: "channel-aplicar", trans: "fade", cam: { x: 560, y: 220, w: 860, h: 660 }, dur: s(5), sub: "…y las aplicás a un rango de fechas en un clic.", cur: R.btnAplicar, click: true },
    { img: "channel-escenariosOk", trans: "fade", cam: "full", sinLimite: true, camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(4.5), sub: "Temporada alta para el fin de semana largo, lista.", cur: R.railReservas, click: true },
    { img: "channel-fly4", cam: FLY, dur: s(2.8), sub: "Y en Acuerdos de venta…", cur: R.flyAcuerdos, click: true },
    { img: "channel-acuerdos", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(4.5), sub: "…definís qué vende cada canal y cada agencia, y a qué comisión.", cur: R.btnNuevo, click: true },
    { img: "channel-nuevoAcuerdo", trans: { panel: CAJON_AC }, cam: { x: 620, y: 88, w: 1300, h: 992 }, camSq: { x: 640, y: 180, w: 1280, h: 900 }, dur: s(5), sub: "Elegís el equipo, el tipo de acuerdo y los planes tarifarios.", cur: R.btnCrear, click: true },
    { img: "channel-acuerdosOk", trans: "fade", cam: "full", camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(4), sub: "Andes Travel ya vende tu hotel, con sus condiciones.", cur: R.cardNueva },
    cierre("Un solo inventario,", "todos tus canales."),
  ],
};

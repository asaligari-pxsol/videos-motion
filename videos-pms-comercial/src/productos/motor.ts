// Motor de Reservas (30/09/2026) — corto de producto. Capturas: escenario `motor`
// (scripts/escenarios/motor.mjs). ⚠️ Recreadas: Promociones y Vouchers + «¿Qué quieres crear?»
// (de la grabación del PMS real), el formulario de Código promocional y el sitio del hotel con el
// motor (estructura de `02.C`), resultados, datos y confirmación (scripts/recreadas/motor.mjs).
// Reales del 11: inicio, flyout Reservas y Todas las Reservas (con la reserva nueva sumada arriba).
import { s, Video } from "../guion";
import cap from "../../public/cap/motor.json";
import { FLY, Rects, cierre, intro } from "./comun";

const R = cap.rects as Rects;
const CAJON_MO = { x: 490, y: 88, w: 1430, h: 992 };
const LLEGADA: [number, number] = [R.buscador.x + 120, R.buscador.y + 44];

export const MOTOR: Video = {
  id: "Motor", titulo: "Motor de Reservas",
  pasos: [
    intro("Motor de Reservas", "Reservas directas,", "en tu propia web.", [{ img: "motor-sitio", r: { x: 245, y: 94, w: 1430, h: 986 } }, { img: "motor-resultados", r: { x: 245, y: 94, w: 1430, h: 986 } }]),
    { img: "motor-inicio", cam: "full", dur: s(4), sub: "Tu motor de reservas vende con tus propias promociones.", cur: R.railReservas, click: true },
    { img: "motor-fly", cam: FLY, dur: s(3), cur: R.flyPromos, click: true },
    { img: "motor-promos", cam: "full", camSq: { x: 150, y: 120, w: 1000, h: 740 }, dur: s(5), sub: "En Promociones y Vouchers ves todo lo que está activo.", cur: R.btnCrear, click: true },
    { img: "motor-queCrear", trans: { panel: CAJON_MO }, cam: { x: 490, y: 88, w: 1430, h: 992 }, camSq: { x: 500, y: 180, w: 1180, h: 880 }, dur: s(5.5), sub: "Creás promociones, vouchers, anuncios o paquetes." },
    { img: "motor-plantillas", trans: "fade", camSq: { x: 500, y: 180, w: 1180, h: 880 }, dur: s(4.5), sub: "O arrancás desde una plantilla, como un código promocional.", cur: R.plCodigo, click: true },
    { img: "motor-codigo", trans: "fade", dur: s(5.5), sub: "Le ponés nombre, código, descuento y vigencia.", cur: R.btnGuardar, click: true },
    { img: "motor-promosOk", trans: "fade", cam: "full", sinLimite: true, camSq: { x: 150, y: 120, w: 1000, h: 740 }, dur: s(4.5), sub: "ESCAPADA15 queda activa en tu motor.", cur: R.filaNueva },
    { img: "motor-promosOk", cam: "full", dur: s(2.6), sub: "Y el motor vive en la web de tu hotel.", cur: R.railReservas, click: true },
    { img: "motor-fly2", cam: FLY, dur: s(2.8), cur: R.flyMotor, click: true },
    { img: "motor-sitio", trans: "fade", cam: "full", camSq: { x: 300, y: 94, w: 1320, h: 980 }, dur: s(5), sub: "Con tu marca, tus fotos y tus tarifas.", cur: LLEGADA, click: true },
    { img: "motor-sitioLleno", trans: "corte", cam: { x: 280, y: 520, w: 1360, h: 330 }, camSq: { x: 700, y: 480, w: 940, h: 700 }, dur: s(4.5), sub: "El huésped elige fechas y carga el código…", cur: R.btnTarifas, click: true },
    { img: "motor-resultados", trans: "fade", cam: "full", camSq: { x: 290, y: 330, w: 1340, h: 990 }, dur: s(5.5), sub: "…y ve cada habitación con el descuento aplicado." },
    { img: "motor-resultados", cam: { x: 980, y: 380, w: 660, h: 330 }, camSq: { x: 720, y: 360, w: 920, h: 680 }, dur: s(3.5), sub: "Elige su tarifa…", cur: R.btnReservar, click: true },
    { img: "motor-checkout", trans: "fade", cam: "full", camSq: { x: 290, y: 280, w: 1340, h: 990 }, dur: s(5), sub: "…completa sus datos y paga online, en el momento.", cur: R.btnConfirmar, click: true },
    { img: "motor-confirmada", trans: "fade", cam: { x: 280, y: 180, w: 1360, h: 720 }, camSq: { x: 380, y: 200, w: 1160, h: 860 }, dur: s(4.5), sub: "Reserva confirmada, directo con tu hotel." },
    { img: "motor-reservas", trans: "fade", cam: "full", sinLimite: true, camSq: { x: 112, y: 88, w: 1000, h: 740 }, dur: s(5.5), sub: "Y entra sola a tu PMS, lista para recibir a Julieta.", cur: R.filaNuevaRes },
    cierre("Reservas directas,", "en tu propia web."),
  ],
};

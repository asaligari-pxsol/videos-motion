// Motor de Reservas — 3 assets comerciales en 16:9 4K (pedido, 05/10/2026). Sin capturas
// nuevas: reusan el escenario `motor` del corto del 30/09 (mismas recreadas, declaradas en
// docs/ENTREGA-PRODUCTOS.md).
//
// Correcciones del 05/10:
// - Formato propio, distinto de la serie del PMS: ventana a un costado y titular grande del otro
//   (`tit`), sin renglón rojo.
// - Pantalla SIEMPRE completa (cam "full"): los módulos se muestran con `foco` (se oscurece el
//   resto y el módulo se levanta agrandado), nunca acercando hasta cortar la ventana.
// - Marketing: voz en off paso a paso. `sub` es la locución (LOCUCION.md + SRT) y va
//   también subtitulada en pantalla (05/10).
// - Música a 120 bpm (1 tiempo = 15 f, 1 compás = 2 s): cada paso dura compases enteros, así los
//   cortes caen en tiempos fuertes y el clic un tiempo antes del corte.
import { Paso, s, Video } from "../guion";
import cap from "../../public/cap/motor.json";
import { Rects, VISTA, cierre, intro } from "./comun";

const R = cap.rects as Rects;
const CAJON_MO = { x: 490, y: 88, w: 1430, h: 992 };
const LLEGADA: [number, number] = [R.buscador.x + 120, R.buscador.y + 44];
const SITIO = { x: 245, y: 94, w: 1430, h: 986 };

// Módulos a resaltar (px de UI de las capturas).
const F = {
  buscador: { x: 290, y: 705, w: 1340, h: 98 },
  habitacion: { x: 290, y: 357, w: 1340, h: 366 },
  tarifa: { x: 730, y: 470, w: 890, h: 110 },
  resumen: R.resumen,
  confirmada: { x: 500, y: 300, w: 920, h: 360 },
  filaReserva: R.filaNuevaRes,
  flyPromos: { x: 168, y: 630, w: 284, h: 44 },
  listaPromos: { x: 140, y: 380, w: 1740, h: 200 },
  tipos: { x: 515, y: 555, w: 1370, h: 260 },
  plantilla: R.plCodigo,
  datos: { x: 540, y: 225, w: 1350, h: 270 },
  filaPromo: R.filaNueva,
};

const T = 15;
const clic = (dur: number) => ({ dur, curAt: dur - T, click: true as const });
// La portada ya lleva la ventana del lado de la primera pantalla: si no, al fundirse la placa la
// ventana saltaba de centrada a su costado (glitch en el frame 120).
const introM = (lado: "izq" | "der", ...a: Parameters<typeof intro>): Paso => ({ ...intro(...a), dur: s(4), lado });
const cierreM = (...a: Parameters<typeof cierre>): Paso => ({ ...cierre(...a), dur: s(6) });
const ademas = (titulo: string, items: { t: string; d: string }[], dur = s(6)): Paso => ({ img: null, dur, placa: { tipo: "ademas", titulo, items } });

/** 1 · El huésped reserva — ventana a la derecha, titulares a la izquierda. */
export const MOTOR_HUESPED: Video = {
  id: "MotorHuesped", titulo: "Motor de Reservas · El huésped reserva",
  pasos: [
    introM("der", "Motor de Reservas", "Tu huésped reserva", "directo con vos.", [{ img: "motor-sitio", r: SITIO }, { img: "motor-confirmada", r: SITIO }]),
    { img: "motor-sitio", lado: "der", trans: "fade", cam: "full", ...clic(s(4)), tit: { k: "Tu web", t: "Tu marca, tus fotos,", e: "tus tarifas." }, sub: "Tu web, con tu marca, tus fotos y tus tarifas.", cur: LLEGADA },
    { img: "motor-sitioLleno", lado: "der", trans: "fade", ...clic(s(4)), foco: F.buscador, tit: { k: "01 · Busca", t: "Elige fechas", e: "y carga su código." }, sub: "El huésped elige las fechas y carga su código.", cur: R.btnTarifas },
    { img: "motor-resultados", lado: "der", trans: "fade", dur: s(4), foco: F.habitacion, tit: { k: "02 · Compara", t: "Ve cada habitación", e: "con su descuento." }, sub: "Ve cada habitación con el descuento ya aplicado." },
    { img: "motor-resultados", lado: "der", ...clic(s(4)), foco: F.tarifa, tit: { k: "03 · Elige", t: "Elige su tarifa", e: "y reserva." }, sub: "Elige la tarifa que prefiere y reserva.", cur: R.btnReservar },
    { img: "motor-checkout", lado: "der", trans: "fade", ...clic(s(4)), foco: F.resumen, tit: { k: "04 · Paga", t: "Paga online,", e: "en el momento." }, sub: "Completa sus datos y paga online, en el momento.", cur: R.btnConfirmar },
    { img: "motor-confirmada", lado: "der", trans: "fade", dur: s(4), foco: F.confirmada, tit: { k: "05 · Listo", t: "Reserva confirmada,", e: "directo con tu hotel." }, sub: "Reserva confirmada, directo con tu hotel." },
    { img: "motor-reservas", lado: "der", trans: "fade", sinLimite: true, dur: s(4), foco: F.filaReserva, tit: { k: "En Pxsol", t: "Y entra sola", e: "a tu PMS." }, sub: "Y la reserva entra sola a tu PMS.", cur: R.filaNuevaRes },
    ademas("Todo, en tu propia web.", [
      { t: "Tu marca", d: "Tus fotos, tus colores y tu dirección web." },
      { t: "Tus promociones", d: "El código se aplica solo en cada tarifa." },
      { t: "Pago online", d: "El huésped paga en el mismo paso." },
    ]),
    cierreM("Tu huésped reserva", "directo con vos."),
  ],
};

/** 2 · Tus promociones — ventana a la izquierda, titulares a la derecha. */
export const MOTOR_PROMOS: Video = {
  id: "MotorPromos", titulo: "Motor de Reservas · Tus promociones",
  pasos: [
    introM("izq", "Motor de Reservas", "Tus promociones,", "en tu propia web.", [{ img: "motor-promos", r: VISTA }, { img: "motor-promosOk", r: VISTA }]),
    { img: "motor-inicio", lado: "izq", cam: "full", ...clic(s(3)), tit: { k: "En Pxsol", t: "Armás tus promos", e: "en pocos clics." }, sub: "Desde Pxsol armás las promociones de tu motor.", cur: R.railReservas },
    { img: "motor-fly", lado: "izq", ...clic(s(3)), foco: F.flyPromos, cur: R.flyPromos },
    { img: "motor-promos", lado: "izq", trans: "fade", ...clic(s(4)), foco: F.listaPromos, tit: { k: "Promociones y Vouchers", t: "Todo lo activo,", e: "de un vistazo." }, sub: "En Promociones y Vouchers ves todo lo que está activo.", cur: R.btnCrear },
    { img: "motor-queCrear", lado: "izq", trans: { panel: CAJON_MO }, dur: s(4), foco: F.tipos, tit: { k: "¿Qué querés crear?", t: "Promos, vouchers,", e: "anuncios o paquetes." }, sub: "Creás promociones, vouchers, anuncios o paquetes." },
    { img: "motor-plantillas", lado: "izq", trans: "fade", ...clic(s(4)), foco: F.plantilla, tit: { k: "Plantillas", t: "O arrancás", e: "de una plantilla." }, sub: "O arrancás desde una plantilla, como un código promocional.", cur: R.plCodigo },
    { img: "motor-codigo", lado: "izq", trans: "fade", ...clic(s(4)), foco: F.datos, tit: { k: "Código promocional", t: "Nombre, descuento", e: "y vigencia." }, sub: "Le ponés nombre, descuento y vigencia.", cur: R.btnGuardar },
    { img: "motor-promosOk", lado: "izq", trans: "fade", sinLimite: true, dur: s(4), foco: F.filaPromo, tit: { k: "ESCAPADA15", t: "Activa", e: "en tu motor." }, sub: "Y queda activa en tu motor de reservas.", cur: R.filaNueva },
    { img: "motor-sitioLleno", lado: "izq", trans: "fade", ...clic(s(4)), foco: F.buscador, tit: { k: "En tu web", t: "El huésped", e: "carga el código…" }, sub: "En tu web, el huésped carga el código…", cur: R.btnTarifas },
    { img: "motor-resultados", lado: "izq", trans: "fade", dur: s(4), foco: F.habitacion, tit: { k: "−15 %", t: "…y ve el descuento", e: "en cada habitación." }, sub: "…y ve el descuento en cada habitación." },
    ademas("Una promo para cada momento.", [
      { t: "Promociones", d: "Descuentos y beneficios para reservar directo." },
      { t: "Vouchers", d: "Experiencias para comprar y canjear después." },
      { t: "Paquetes", d: "Estadía y servicios en una sola oferta." },
    ]),
    cierreM("Tus promociones,", "en tu propia web."),
  ],
};

/** 3 · Teaser — ritmo rápido; ventana siempre a la derecha (al cambiar de lado se cortaba). */
export const MOTOR_TEASER: Video = {
  id: "MotorTeaser", titulo: "Motor de Reservas · Teaser",
  pasos: [
    introM("der", "Motor de Reservas", "Reservas directas,", "en tu propia web.", [{ img: "motor-sitio", r: SITIO }, { img: "motor-resultados", r: SITIO }]),
    { img: "motor-codigo", lado: "der", trans: "fade", cam: "full", ...clic(s(3)), foco: F.datos, tit: { t: "Creás", e: "tu promo." }, sub: "Creás tu promoción en Pxsol…", cur: R.btnGuardar },
    { img: "motor-sitioLleno", lado: "der", trans: "fade", ...clic(s(3)), foco: F.buscador, tit: { t: "Tu huésped", e: "la usa." }, sub: "…tu huésped la usa en tu web…", cur: R.btnTarifas },
    { img: "motor-resultados", lado: "der", trans: "fade", dur: s(3), foco: F.habitacion, tit: { t: "Ve", e: "el descuento." }, sub: "…ve el descuento…" },
    { img: "motor-checkout", lado: "der", trans: "fade", ...clic(s(3)), foco: F.resumen, tit: { t: "Paga", e: "online." }, sub: "…paga online…", cur: R.btnConfirmar },
    { img: "motor-confirmada", lado: "der", trans: "fade", dur: s(3), foco: F.confirmada, tit: { t: "Reserva", e: "directo." }, sub: "…y reserva directo con tu hotel." },
    { img: "motor-reservas", lado: "der", trans: "fade", sinLimite: true, dur: s(3), foco: F.filaReserva, tit: { t: "Y entra sola", e: "a tu PMS." }, sub: "La reserva entra sola a tu PMS.", cur: R.filaNuevaRes },
    cierreM("Reservas directas,", "en tu propia web."),
  ],
};

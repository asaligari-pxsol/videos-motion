import { Paso, Rect, s, Video } from "./guion";
import plano from "../public/cap/plano.json";
import reservas from "../public/cap/reservas.json";
import habitaciones from "../public/cap/habitaciones.json";
import caja from "../public/cap/caja.json";
import factura from "../public/cap/factura.json";
import inventario from "../public/cap/inventario.json";
// ⚠️ Recreadas (no están en el .dc): ver scripts/recreadas/pantallas.mjs.
import recreadas from "../public/cap/recreadas.json";
// ⚠️ Correcciones al Plano: estados recreados de capturas reales (scripts/recreadas/).
import planoEventos from "../public/cap/planoEventos.json";
import fichaReserva from "../public/cap/fichaReserva.json";
// ⚠️ Detalles de los Jams del 24/09 (Acciones, paneles, tipos, depósitos…): scripts/recreadas/detalles.mjs.
import cajaDet from "../public/cap/cajaDet.json";
import invDet from "../public/cap/invDet.json";
import facDet from "../public/cap/facDet.json";
// ⚠️ Editar habitación con «Agregar una cuna» (pedido, 24/09): scripts/recreadas/modales.mjs.
import cuna from "../public/cap/cuna.json";
import { ARRASTRE } from "./constantes";

/**
 * Los cinco guiones. Cada subtítulo es también la línea de locución.
 * Todos los rectángulos están en px de UI (1920×1080). Los que vienen de `R.*` los midió la
 * captura sobre el elemento real al clickearlo; los escritos a mano salen de las capturas.
 */

type Rects = Record<string, Rect>;
const R = {
  plano: plano.rects as Rects, reservas: reservas.rects as Rects, hab: habitaciones.rects as Rects,
  caja: caja.rects as Rects, fac: factura.rects as Rects, inv: inventario.rects as Rects,
  rec: recreadas.rects as Rects, planoEventos: planoEventos.rects as Rects, pab: fichaReserva.rects as Rects,
  cd: cajaDet.rects as Rects, id: invDet.rects as Rects, fd: facDet.rects as Rects, cu: cuna.rects as Rects,
};
// Cajones de los detalles (px de UI): entran deslizando desde la derecha.
const CAJON_ANCHO: Rect = { x: 472, y: 0, w: 1448, h: 1080 };
const CAJON: Rect = { x: 800, y: 0, w: 1120, h: 1080 };
const CAJON_2: Rect = { x: 920, y: 0, w: 1000, h: 1080 };
/** El botón «···» (Más acciones) de Facturación, a la izquierda de «Nuevo Comprobante». */
const BTN_MAS: [number, number] = [R.fd.btnNuevo.x - 34, R.fd.btnNuevo.y + R.fd.btnNuevo.h / 2];
// Arrastre: se agarra la barra de Arce Julieta en la 107 y se suelta en la 104, mismas fechas.
const AGARRE: [number, number] = [ARRASTRE.desde.x + 40, ARRASTRE.desde.y + 24];
const SUELTA: [number, number] = [AGARRE[0], AGARRE[1] + ARRASTRE.dy];
const CAM_DND: Rect = { x: 760, y: 400, w: 900, h: 300 };
/** Toggle de «Cancelación de reservas sin garantía»: a la derecha de su rótulo «Inactivo». */
const TOGGLE_CANCEL: [number, number] = [R.rec.inactivo.x + R.rec.inactivo.w + 49, R.rec.inactivo.y + 12];

// Encuadres que se repiten
const FLY: Rect = { x: 0, y: 88, w: 470, h: 800 };
const DRAWER_PLANO: Rect = { x: 1016, y: 88, w: 904, h: 992 };
const DRAWER_FAC: Rect = { x: 472, y: 88, w: 1448, h: 992 };
const CELDA_RES: Rect = { x: 112, y: 420, w: 900, h: 270 };
const CELDA_BQ: Rect = { x: 112, y: 540, w: 900, h: 280 };

type Anim = { img: string; r: Rect }[];
const intro = (titulo: string, enfasis: string, anim?: Anim, kicker = "PMS"): Paso => ({ img: null, dur: s(4.5), placa: { tipo: "intro", titulo, enfasis, kicker, anim } });
// Portadas (24/09): estados reales del PMS al costado del título. Recortes 1,45:1 en px de UI.
const VISTA: Rect = { x: 112, y: 88, w: 1102, h: 760 };
const ANIM = {
  general: [{ img: "plano-base", r: VISTA }, { img: "caja-rec", r: VISTA }, { img: "factura-lista", r: VISTA }],
  plano: [{ img: "plano-base", r: { x: 112, y: 150, w: 1102, h: 760 } }, { img: "plano-conRes2", r: { x: 112, y: 150, w: 1102, h: 760 } }],
  caja: [{ img: "caja-rec", r: VISTA }, { img: "cajaDet-recDetalle", r: VISTA }],
  inventario: [{ img: "inventario-hotel", r: { x: 96, y: 0, w: 1102, h: 760 } }, { img: "invDet-tipos", r: { x: 800, y: 0, w: 1102, h: 760 } }],
  facturacion: [{ img: "factura-lista", r: VISTA }, { img: "factura-emitida2", r: VISTA }],
} satisfies Record<string, Anim>;
const cierre = (titulo: string, enfasis?: string): Paso => ({ img: null, dur: s(5.5), placa: { tipo: "cierre", titulo, enfasis } });

// ─────────────────────────────────────────────────────────────────────────────
// 2 · Plano de ocupación (~2 min)
// ─────────────────────────────────────────────────────────────────────────────
export const PLANO: Video = {
  id: "Plano", titulo: "Plano de ocupación",
  pasos: [
    intro("Plano de ocupación.", "Tu hotel, de un vistazo.", ANIM.plano),
    { img: "plano-inicio", cam: "full", dur: s(4.5), sub: "Así arranca el día en el PMS de Pxsol.", cur: R.plano.railReservas, click: true },
    { img: "plano-fly", cam: FLY, dur: s(3.2), sub: "Entrás a Reservas…", cur: R.plano.flyPlano, click: true },
    { img: "plano-base", cam: "full", dur: s(5.5), sub: "…y abrís el plano de ocupación: todas tus habitaciones, día por día." },
    { img: "plano-base", cam: { x: 112, y: 150, w: 1300, h: 130 }, camSq: { x: 112, y: 150, w: 720, h: 130 }, dur: s(5), sub: "Arriba, cuántas habitaciones quedan libres cada día.", cur: [236, 229] },
    { img: "plano-base", cam: { x: 112, y: 276, w: 900, h: 400 }, camSq: { x: 112, y: 276, w: 640, h: 420 }, dur: s(5.5), sub: "Cada fila es una habitación con su categoría. Cada barra, una reserva.", cur: [800, 512] },
    { img: "plano-base", cam: { x: 352, y: 276, w: 1568, h: 660 }, camSq: { x: 352, y: 276, w: 860, h: 660 }, dur: s(5.5), sub: "Reservas, grupos y bloqueos se distinguen por color." },
    // Marketing 0:24 — el «Ver» despliega los datos de cada día
    { img: "plano-base", cam: { x: 112, y: 150, w: 760, h: 140 }, dur: s(3.5), sub: "Con «Ver» sumás los datos de cada día…", cur: R.planoEventos.btnVer, click: true },
    { img: "planoEventos-ver", cam: { x: 112, y: 150, w: 1300, h: 340 }, camSq: { x: 112, y: 150, w: 760, h: 340 }, dur: s(6), sub: "…ingresos, salidas, huéspedes, disponibilidad por categoría y ocupación.", cur: R.planoEventos.btnOcultar, click: true },
    { img: "plano-base", cam: { x: 112, y: 95, w: 960, h: 60 }, camSq: { x: 112, y: 95, w: 960, h: 60 }, dur: s(4.5), sub: "Filtrás por categoría, piso, limpieza u ocupación.", cur: [506, 122] },
    { img: "plano-base", cam: { x: 1380, y: 95, w: 540, h: 60 }, dur: s(4.5), sub: "Volvés a hoy con un clic, o elegís el rango de fechas.", cur: [1471, 123] },
    // Marketing 0:46 — el pincel de cada habitación: limpieza y observaciones
    { img: "plano-base", cam: { x: 112, y: 276, w: 700, h: 400 }, dur: s(3.5), sub: "Desde el pincel de cada habitación…", cur: R.planoEventos.brush104, click: true },
    { img: "cuna-hab1", cam: { x: 660, y: 150, w: 600, h: 830 }, dur: s(3.5), sub: "…cambiás su estado de limpieza…", cur: R.cu.habEstado, click: true },
    // Diseño 24/09: hincapié en el check «Agregar una cuna»
    { img: "cuna-habCuna", cam: { x: 700, y: 500, w: 540, h: 250 }, dur: s(4), sub: "…podés agregar una cuna a la habitación…", cur: R.cu.habCuna, click: true },
    { img: "cuna-habCunaOn", trans: "corte", dur: s(3) },
    { img: "cuna-hab2", cam: { x: 660, y: 150, w: 600, h: 830 }, dur: s(4.5), sub: "…y dejás observaciones para el equipo.", cur: R.cu.habGuardar, click: true },
    { foto: { k: "llegada" }, img: "plano-base", cam: CELDA_RES, dur: s(4.5), sub: "¿Llega un huésped? Tocás el día libre en su habitación.", cur: R.plano.cellRes, click: true },
    { img: "plano-menuRes", cam: { x: 300, y: 480, w: 560, h: 400 }, dur: s(3.5), sub: "Elegís «Nueva reserva».", cur: R.plano.miRes, click: true },
    { foto: { k: "recepcionista" }, img: "plano-drawerRes", trans: { panel: DRAWER_PLANO }, cam: { x: 1016, y: 88, w: 904, h: 760 }, dur: s(4.5), sub: "Cargás los datos del huésped en el mismo panel.", cur: R.plano.inNom, click: true },
    { foto: { k: "recepcionista" }, img: "plano-drawerResLleno", dur: s(3), cur: R.plano.inApe },
    { img: "plano-drawerResAbajo", cam: { x: 1016, y: 470, w: 904, h: 610 }, dur: s(4), sub: "Fechas, noches y tarifa, con el total de la estadía.", cur: R.plano.resMas, click: true },
    { img: "plano-drawerRes2n", dur: s(4), cur: R.plano.btnRes, click: true },
    { img: "plano-conRes2", cam: "full", dur: s(4.5), sub: "La reserva aparece en el plano, al instante." },
    { img: "plano-conRes2", cam: { x: 112, y: 470, w: 900, h: 130 }, camSq: { x: 112, y: 440, w: 700, h: 190 }, dur: s(4.5), sub: "Martina Sosa, habitación 105, dos noches.", cur: R.pab.barraSosa, click: true },
    // Recorrido (PMS): de la reserva a su tarjeta, su ficha y el Web Check-in
    { img: "fichaReserva-tarjeta", trans: { panel: { x: 1360, y: 0, w: 560, h: 1080 } }, cam: { x: 1020, y: 0, w: 900, h: 640 }, camSq: { x: 1360, y: 0, w: 560, h: 640 }, dur: s(5), sub: "Tocás la reserva y ves su tarjeta: fechas, huéspedes, total y saldo.", cur: R.pab.btnIrReserva, click: true },
    { img: "fichaReserva-ficha", cam: { x: 200, y: 0, w: 1720, h: 660 }, camSq: { x: 200, y: 0, w: 1000, h: 660 }, dur: s(5), sub: "En su ficha tenés todo: datos, pagos, facturación e historial." },
    { img: "fichaReserva-ficha", cam: { x: 200, y: 0, w: 1000, h: 660 }, lado: "der", pieza: "celular", dur: s(6.5), sub: "Antes de llegar, Martina hace el Web Check-in desde su celular." },
    { img: "fichaReserva-fichaCheckin", cam: { x: 200, y: 440, w: 1300, h: 470 }, camSq: { x: 200, y: 440, w: 1000, h: 470 }, dur: s(5), sub: "Sus datos y los de su acompañante quedan cargados en la reserva." },
    { img: "fichaReserva-wci", cam: { x: 200, y: 0, w: 1720, h: 640 }, camSq: { x: 1070, y: 170, w: 830, h: 420 }, dur: s(5), sub: "Y en Web Check-In ves quién ya lo completó y quién falta.", cur: R.pab.wciSosa },
    { foto: { k: "pintura" }, img: "plano-conRes2", cam: CELDA_BQ, dur: s(4.5), sub: "¿Una habitación fuera de venta? También se resuelve desde el plano.", cur: R.plano.cellBq, click: true },
    { img: "plano-menuBq", cam: { x: 300, y: 590, w: 560, h: 400 }, dur: s(3.2), sub: "Elegís «Nuevo bloqueo».", cur: R.plano.miBq, click: true },
    { img: "plano-drawerBq", trans: { panel: DRAWER_PLANO }, cam: { x: 1016, y: 88, w: 904, h: 760 }, dur: s(4.5), sub: "Definís fechas, estado de la habitación y motivo.", cur: R.plano.inMotivo, click: true },
    { img: "plano-drawerBqLleno", dur: s(3.5), cur: R.plano.btnBq, click: true },
    { img: "plano-conBq2", cam: "full", dur: s(4), sub: "El bloqueo queda a la vista de todo el equipo." },
    { img: "plano-conBq2", cam: { x: 112, y: 580, w: 900, h: 130 }, camSq: { x: 112, y: 560, w: 700, h: 190 }, dur: s(4) },
    // Marketing 0:24 — mover una reserva de una habitación a otra
    { img: "planoEventos-dndAntes", cam: CAM_DND, dur: s(4), sub: "¿Un upgrade? Arrastrás la reserva a otra habitación.", cur: AGARRE, click: true },
    { img: "planoEventos-dndSin", trans: "corte", pieza: "arrastre", dur: ARRASTRE.llegada + 6, cur: SUELTA, curAt: ARRASTRE.llegada, click: true },
    { img: "planoEventos-dndDespues", trans: "corte", dur: s(4.5), sub: "Arce Julieta pasa de la 107 a la 104, una suite, con las mismas fechas." },
    // Marketing 1:34 — configuración: días festivos y de eventos
    { img: "planoEventos-dndDespues", cam: { x: 1300, y: 95, w: 620, h: 60 }, dur: s(3.5), sub: "En la configuración del plano…", cur: R.planoEventos.gear2, click: true },
    { img: "planoEventos-cfgGeneral", cam: { x: 470, y: 230, w: 980, h: 620 }, dur: s(4.5), sub: "…definís el color de cada estado de reserva…", cur: R.planoEventos.tabFestivos, click: true },
    { img: "planoEventos-cfgFestivos", cam: { x: 470, y: 170, w: 980, h: 740 }, dur: s(3.5), sub: "…y cargás los días festivos y de eventos.", cur: R.planoEventos.btnAgregarFestivo, click: true },
    { img: "planoEventos-cfgEvento", dur: s(4), sub: "Por ejemplo, un congreso en la ciudad.", cur: R.planoEventos.btnCerrarCfg, click: true },
    { img: "planoEventos-evento", cam: "full", dur: s(5), sub: "Esos días quedan pintados en el plano, para subir la tarifa a tiempo." },
    { img: "planoEventos-evento", cam: "full", dur: s(5), sub: "Ocupación, reservas y bloqueos, en una sola pantalla." },
    cierre("Todo tu hotel,", "en un solo plano."),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 1 · General del PMS
// ─────────────────────────────────────────────────────────────────────────────
export const GENERAL: Video = {
  id: "General", titulo: "PMS · Recorrido general",
  pasos: [
    intro("Tu operación diaria,", "en un solo lugar.", ANIM.general),
    // Plano de ocupación
    { img: "plano-inicio", cam: "full", dur: s(4), seccion: "Plano de ocupación", sub: "El PMS de Pxsol reúne toda la operación de tu hotel.", cur: R.plano.railReservas, click: true },
    { img: "plano-fly", cam: FLY, dur: s(2.8), cur: R.plano.flyPlano, click: true },
    { img: "plano-base", cam: "full", dur: s(5), sub: "El plano de ocupación muestra cada habitación, día por día." },
    { img: "plano-base", cam: { x: 352, y: 276, w: 1568, h: 660 }, camSq: { x: 352, y: 276, w: 860, h: 660 }, dur: s(4.5), sub: "Reservas y bloqueos, de un vistazo y por color." },
    // Cargar reservas
    { foto: { k: "llegada" }, img: "plano-base", cam: CELDA_RES, dur: s(3.8), seccion: "Cargar reservas", sub: "Para cargar una reserva, tocás el día libre.", cur: R.plano.cellRes, click: true },
    { img: "plano-menuRes", cam: { x: 300, y: 480, w: 560, h: 400 }, dur: s(2.8), cur: R.plano.miRes, click: true },
    { img: "plano-drawerResLleno", trans: { panel: DRAWER_PLANO }, cam: { x: 1016, y: 88, w: 904, h: 760 }, dur: s(4.5), sub: "Completás los datos del huésped…", cur: R.plano.inApe },
    { img: "plano-drawerRes2n", cam: { x: 1016, y: 470, w: 904, h: 610 }, dur: s(4.5), sub: "…y ves la tarifa y el total de la estadía.", cur: R.plano.btnRes, click: true },
    { img: "plano-conRes2", cam: { x: 112, y: 440, w: 900, h: 190 }, camSq: { x: 112, y: 440, w: 700, h: 190 }, dur: s(4), sub: "La reserva queda cargada en el plano.", cur: R.pab.barraSosa, click: true },
    // Recorrido (PMS): tarjeta → ficha → Web Check-in, con la misma reserva
    { img: "fichaReserva-tarjeta", trans: { panel: { x: 1360, y: 0, w: 560, h: 1080 } }, cam: { x: 1020, y: 0, w: 900, h: 640 }, camSq: { x: 1360, y: 0, w: 560, h: 640 }, dur: s(4.5), seccion: "Tarjeta de la reserva", sub: "Tocás la reserva y ves su tarjeta: fechas, huéspedes, total y saldo.", cur: R.pab.btnIrReserva, click: true },
    { img: "fichaReserva-ficha", cam: { x: 200, y: 0, w: 1720, h: 660 }, camSq: { x: 200, y: 0, w: 1000, h: 660 }, dur: s(4.5), sub: "En su ficha tenés todo: datos, pagos, facturación e historial." },
    { img: "fichaReserva-ficha", cam: { x: 200, y: 0, w: 1000, h: 660 }, lado: "der", pieza: "celular", dur: s(6.5), seccion: "Web Check-in", sub: "Antes de llegar, el huésped hace el Web Check-in desde su celular." },
    { img: "fichaReserva-fichaCheckin", cam: { x: 200, y: 440, w: 1300, h: 470 }, camSq: { x: 200, y: 440, w: 1000, h: 470 }, dur: s(4.5), sub: "Sus datos quedan cargados en la reserva." },
    { img: "fichaReserva-wci", cam: { x: 200, y: 0, w: 1720, h: 640 }, camSq: { x: 1070, y: 170, w: 830, h: 420 }, dur: s(4.5), sub: "Y ves quién ya lo completó y quién falta.", cur: R.pab.wciSosa },
    // Bloqueos
    { img: "plano-conRes2", cam: CELDA_BQ, dur: s(3.8), seccion: "Bloqueos", sub: "Un bloqueo se crea igual, desde el plano.", cur: R.plano.cellBq, click: true },
    { img: "plano-menuBq", cam: { x: 300, y: 590, w: 560, h: 400 }, dur: s(2.8), cur: R.plano.miBq, click: true },
    { img: "plano-drawerBqLleno", trans: { panel: DRAWER_PLANO }, cam: { x: 1016, y: 88, w: 904, h: 760 }, dur: s(4.5), sub: "Con fechas, estado de la habitación y motivo.", cur: R.plano.btnBq, click: true },
    { img: "plano-conBq2", cam: { x: 112, y: 560, w: 900, h: 190 }, camSq: { x: 112, y: 560, w: 700, h: 190 }, dur: s(4), sub: "Y queda marcado para todo el equipo." },
    // Importar reservas
    { img: "reservas-lista", cam: "full", dur: s(4), seccion: "Importar reservas", sub: "¿Venís de otro sistema? Importás tus reservas.", cur: R.reservas.omni, click: true },
    { img: "reservas-omni", cam: { x: 0, y: 0, w: 1120, h: 520 }, camSq: { x: 0, y: 0, w: 760, h: 520 }, dur: s(3), cur: R.reservas.omniImp, click: true },
    { img: "reservas-imp", cam: "full", dur: s(4), sub: "Desde Google Sheets, Excel o un archivo CSV.", cur: [1190, 947], click: true },
    { img: "reservas-impFilas", cam: { x: 190, y: 440, w: 1730, h: 640 }, camSq: { x: 190, y: 480, w: 1100, h: 600 }, dur: s(5), sub: "Revisás cada fila antes de importar.", cur: R.reservas.btnImp, click: true },
    { img: "reservas-impListo", cam: { x: 480, y: 640, w: 960, h: 420 }, sinLimite: true, dur: s(3.8), sub: "Y las reservas quedan cargadas en el PMS." },
    // Estado de habitaciones
    { img: "habitaciones-todas", cam: "full", dur: s(5), seccion: "Estado de habitaciones", sub: "El estado de habitaciones muestra cómo está cada una." },
    { img: "habitaciones-todas", cam: { x: 136, y: 160, w: 760, h: 820 }, dur: s(4.5), sub: "Libre y limpia, sucia, ocupada o fuera de servicio.", cur: R.hab.tabHk, click: true },
    { foto: { k: "housekeeping" }, img: "habitaciones-hk", cam: { x: 136, y: 160, w: 1100, h: 520 }, camSq: { x: 136, y: 160, w: 900, h: 520 }, dur: s(4.5), sub: "Housekeeping ve de un vistazo qué habitaciones preparar." },
    // Registro de pagos
    { foto: { k: "efectivo", cam: { x: 136, y: 160, w: 1300, h: 820 } }, img: "habitaciones-todas", cam: { x: 540, y: 230, w: 900, h: 740 }, camSq: { x: 890, y: 230, w: 560, h: 740 }, dur: s(5.5), seccion: "Registro de pagos", sub: "Total, pagado y saldo de cada habitación, siempre a la vista." },
    // Caja diaria
    { foto: { k: "posnet", cam: { x: 138, y: 100, w: 1300, h: 760 } }, img: "caja-caja", cam: "full", dur: s(4.5), seccion: "Caja diaria", sub: "La caja diaria muestra los saldos y la facturación del día." },
    { img: "caja-caja", cam: { x: 138, y: 195, w: 290, h: 420 }, camSq: { x: 138, y: 195, w: 330, h: 420 }, dur: s(4.5), sub: "Efectivo en dólares, en pesos y cheques, por separado." },
    // Cuentas recaudadoras
    { img: "caja-rec", cam: "full", dur: s(4.5), seccion: "Cuentas recaudadoras", sub: "Las cuentas recaudadoras ordenan dónde entra cada cobro." },
    { img: "caja-rec", cam: { x: 136, y: 170, w: 900, h: 660 }, dur: s(5), sub: "Efectivo, banco, Mercado Pago y cada tarjeta, con su saldo." },
    // Facturación
    { img: "factura-lista", cam: "full", dur: s(4), seccion: "Integración con facturación", sub: "Desde el PMS emitís tus comprobantes electrónicos.", cur: R.fac.btnNuevo, click: true },
    { foto: { k: "comprobante", cam: { x: 472, y: 560, w: 1448, h: 520 } }, img: "factura-form4", trans: { panel: DRAWER_FAC }, cam: { x: 1180, y: 560, w: 740, h: 520 }, dur: s(4.5), sub: "Completás receptor y detalle, y el total se calcula solo.", cur: R.fac.btnEmitir, click: true },
    { img: "factura-emitida", cam: { x: 130, y: 560, w: 1730, h: 500 }, camSq: { x: 130, y: 560, w: 1000, h: 500 }, sinLimite: true, dur: s(4), sub: "El comprobante queda emitido y registrado." },
    { img: "factura-emitida2", cam: { x: 130, y: 260, w: 1000, h: 500 }, lado: "izq", pieza: "logos", dur: s(5.5), sub: "Integrado con la facturación electrónica de cada mercado." },
    // Inventario y adicionales
    { img: "inventario-lista", cam: { x: 143, y: 100, w: 1746, h: 560 }, camSq: { x: 143, y: 190, w: 1100, h: 460 }, dur: s(5), seccion: "Inventario y adicionales", sub: "Controlás el stock de lo que vende tu hotel." },
    { img: "inventario-lista", pieza: "alerta", dur: s(4.5), sub: "Y ves qué productos quedaron por debajo del mínimo." },
    { foto: { k: "frigobar", cam: { x: 190, y: 220, w: 1000, h: 860 } }, img: "inventario-hotel", cam: { x: 190, y: 220, w: 1730, h: 860 }, camSq: { x: 190, y: 220, w: 1100, h: 860 }, dur: s(5), sub: "Frigobar, lavandería, late check-out o traslados, cada uno con su precio." },
    // Ajustes automáticos (recreada)
    { img: "recreadas-ajustesOff", cam: { x: 112, y: 88, w: 1700, h: 620 }, camSq: { x: 112, y: 88, w: 1000, h: 620 }, dur: s(5), seccion: "Ajustes automáticos de reservas", sub: "Y los ajustes automáticos aplican reglas sobre tus reservas, sin cargas manuales.", cur: TOGGLE_CANCEL, click: true },
    { img: "recreadas-ajustesOn", dur: s(3.5), sub: "Los activás una vez, y el PMS se ocupa." },
    cierre("Tu operación diaria,", "en un solo lugar."),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 3 · Caja diaria
// ─────────────────────────────────────────────────────────────────────────────
export const CAJA: Video = {
  id: "Caja", titulo: "Caja diaria",
  pasos: [
    intro("Caja diaria.", "Cada cobro, en su lugar.", ANIM.caja),
    { img: "plano-inicio", cam: "full", dur: s(4.5), sub: "Cobrar, registrar y cerrar el día, sin planillas aparte.", cur: R.caja.railAdmin, click: true },
    { img: "caja-fly", cam: FLY, dur: s(3), cur: R.caja.flyCaja, click: true },
    { img: "caja-caja", cam: "full", dur: s(5), sub: "La caja diaria reúne los saldos y la facturación del día." },
    { foto: { k: "efectivo" }, img: "caja-caja", cam: { x: 138, y: 195, w: 290, h: 420 }, camSq: { x: 138, y: 195, w: 330, h: 420 }, dur: s(5), sub: "Efectivo en dólares, en pesos y cheques, cada uno con su saldo." },
    { img: "caja-caja", cam: { x: 0, y: 100, w: 1440, h: 900 }, camSq: { x: 456, y: 400, w: 1000, h: 440 }, lado: "der", pieza: "medios", dur: s(6), sub: "Cobrás con el medio que elija tu huésped." },
    { foto: { k: "posnet", cam: { x: 112, y: 88, w: 1350, h: 780 } }, img: "caja-caja", cam: { x: 456, y: 400, w: 1300, h: 420 }, camSq: { x: 1100, y: 400, w: 800, h: 420 }, dur: s(5), sub: "Cada comprobante, con su total y su reserva.", cur: [1624, 550] },
    // Jam 24/09: Acciones → Editar / Borrar comprobante
    { img: "caja-caja", cam: { x: 440, y: 560, w: 1480, h: 420 }, camSq: { x: 1100, y: 560, w: 820, h: 420 }, dur: s(4), sub: "Desde «Acciones» editás o borrás cada comprobante.", cur: R.cd.accCaja, click: true },
    { img: "cajaDet-menu", dur: s(2.8), cur: R.cd.edComp, click: true },
    { img: "cajaDet-editar", trans: { panel: CAJON_ANCHO }, cam: { x: 472, y: 0, w: 1448, h: 1060 }, camSq: { x: 1040, y: 80, w: 880, h: 980 }, dur: s(6), sub: "Corregís sucursal, tipo, fecha, reserva u observaciones, sin rehacerlo." },
    { img: "caja-caja", trans: "fade", cam: "full", dur: s(3), sub: "Y en Cuentas recaudadoras…", cur: R.caja.railAdmin2, click: true },
    { img: "caja-fly2", cam: FLY, dur: s(2.8), cur: R.caja.flyRec, click: true },
    { img: "caja-rec", cam: "full", dur: s(5), sub: "…cada cobro entra en la cuenta que corresponde." },
    { img: "caja-rec", cam: { x: 0, y: 170, w: 1500, h: 660 }, camSq: { x: 136, y: 170, w: 950, h: 660 }, lado: "der", pieza: "movimiento", dur: s(6), sub: "Un cobro con tarjeta Visa suma en su propia cuenta." },
    // Jam 24/09: Acciones de la cuenta → detalle de movimientos y edición
    { img: "caja-rec", cam: { x: 112, y: 540, w: 1808, h: 380 }, camSq: { x: 1000, y: 480, w: 920, h: 460 }, dur: s(3.5), sub: "Tocás «Acciones» en la cuenta…", cur: R.cd.accVisa, click: true },
    { img: "cajaDet-recMenu", dur: s(3), sub: "…y al seleccionarla ves su detalle.", cur: R.cd.miSel, click: true },
    { img: "cajaDet-recDetalle", cam: "full", dur: s(5), sub: "Cada movimiento de la cuenta, con su concepto y su huésped." },
    { img: "cajaDet-recDetalle", cam: { x: 112, y: 150, w: 1808, h: 560 }, camSq: { x: 1000, y: 150, w: 920, h: 560 }, dur: s(5), sub: "Ingresos, egresos y el saldo después de cada uno." },
    { img: "cajaDet-recMenu2", trans: "fade", cam: { x: 112, y: 540, w: 1808, h: 380 }, camSq: { x: 1000, y: 480, w: 920, h: 460 }, dur: s(3.5), sub: "Desde el mismo menú editás la cuenta…", cur: R.cd.miEditar, click: true },
    { img: "cajaDet-recEditar", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 660 }, camSq: { x: 1000, y: 0, w: 920, h: 900 }, dur: s(5), sub: "…su estado, su tipo y con qué medio se cobra." },
    { foto: { k: "celular" }, img: "caja-rec", trans: "fade", cam: { x: 136, y: 170, w: 1000, h: 660 }, dur: s(4.5), sub: "Saldo y último movimiento de cada cuenta, siempre al día." },
    { img: "caja-rec", cam: { x: 900, y: 88, w: 1020, h: 560 }, dur: s(3), sub: "¿Necesitás otra cuenta? La creás en segundos.", cur: R.cd.btnNc, click: true },
    { img: "cajaDet-ncLleno", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 620 }, camSq: { x: 1080, y: 0, w: 840, h: 620 }, dur: s(4.5), sub: "Nombre, moneda y soporte.", cur: R.cd.btnGuardarNc, click: true },
    { img: "cajaDet-ncGuardado", cam: { x: 112, y: 600, w: 1808, h: 480 }, camSq: { x: 112, y: 600, w: 1100, h: 480 }, sinLimite: true, dur: s(4.5), sub: "La «Caja chica» ya está lista para recibir cobros." },
    cierre("Tu caja,", "clara todos los días."),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 4 · Inventario y productos adicionales
// ─────────────────────────────────────────────────────────────────────────────
export const INVENTARIO: Video = {
  id: "Inventario", titulo: "Inventario y productos adicionales",
  pasos: [
    intro("Inventario", "y productos adicionales.", ANIM.inventario),
    { img: "plano-inicio", cam: "full", dur: s(4.5), sub: "Vinos, cafetería, amenities: lo que vende tu hotel, en el PMS.", cur: R.inv.railServ, click: true },
    { img: "inventario-flyServ", cam: FLY, dur: s(3), cur: R.inv.flyInv2, click: true },
    { foto: { k: "frigobar", cam: { x: 143, y: 100, w: 1000, h: 560 } }, img: "inventario-lista", cam: "full", dur: s(5), sub: "El inventario muestra stock, mínimo, estado y precio de cada producto." },
    { img: "inventario-lista", cam: { x: 143, y: 190, w: 1000, h: 450 }, camSq: { x: 143, y: 190, w: 1100, h: 450 }, lado: "izq", pieza: "productos", dur: s(6), sub: "Bebidas, cocina, insumos y lencería, cada uno en su categoría." },
    { img: "inventario-lista", cam: { x: 143, y: 190, w: 1746, h: 450 }, camSq: { x: 800, y: 190, w: 1089, h: 450 }, pieza: "alerta", dur: s(5.5), sub: "Los estados te muestran qué quedó por debajo del mínimo." },
    { foto: { k: "reposicion", cam: { x: 900, y: 90, w: 1000, h: 480 } }, img: "inventario-lista", cam: { x: 1300, y: 90, w: 620, h: 110 }, dur: s(3.8), sub: "Y sumás productos nuevos cuando los necesitás.", cur: R.inv.btnNuevo },
    { img: "inventario-lista", cam: "full", dur: s(3.2), sub: "En Administración…", cur: R.inv.railAdmin, click: true },
    { img: "inventario-fly", cam: FLY, dur: s(3), cur: R.inv.flyInv, click: true },
    { img: "inventario-hotel", cam: "full", dur: s(5), sub: "…el inventario del hotel reúne también los servicios adicionales." },
    { foto: { k: "desayuno", cam: { x: 190, y: 220, w: 1000, h: 860 } }, img: "inventario-hotel", cam: { x: 190, y: 220, w: 1730, h: 860 }, camSq: { x: 190, y: 220, w: 1100, h: 860 }, dur: s(5.5), sub: "Frigobar, lavandería, desayuno, late check-out o traslados, cada uno con su precio." },
    // Jam 24/09: Acciones → Editar ítem (real), tipos de productos y depósitos
    { img: "inventario-hotel", cam: { x: 560, y: 100, w: 1360, h: 440 }, camSq: { x: 1100, y: 100, w: 820, h: 440 }, dur: s(3.5), sub: "Desde «Acciones» editás cualquier ítem.", cur: R.id.accFrig, click: true },
    { img: "invDet-menu", dur: s(2.8), cur: R.id.miEditarItem, click: true },
    { img: "invDet-editar", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 720 }, camSq: { x: 800, y: 0, w: 900, h: 760 }, dur: s(5), sub: "Código, descripción, precio, alícuota, tipo y stock.", cur: R.id.inPrecio, click: true },
    { img: "invDet-precio", trans: "fade", cam: { x: 800, y: 470, w: 1120, h: 610 }, camSq: { x: 1000, y: 470, w: 920, h: 610 }, dur: s(5), sub: "Cambiás el precio y el total con impuestos se recalcula solo.", cur: R.id.btnGuardar, click: true },
    { img: "invDet-guardado", cam: "full", sinLimite: true, dur: s(4), sub: "El Frigobar queda actualizado en el inventario." },
    { img: "invDet-limpio", trans: "fade", cam: { x: 700, y: 0, w: 1220, h: 560 }, dur: s(3), sub: "Además, lo ordenás por tipos de producto…", cur: R.id.btnTipos, click: true },
    { img: "invDet-tipos", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 680 }, camSq: { x: 800, y: 0, w: 900, h: 900 }, dur: s(4.5), sub: "…con los que ya trae el sistema…", cur: R.id.btnNuevoTipo, click: true },
    { img: "invDet-nuevoTipo", cam: { x: 800, y: 180, w: 1120, h: 660 }, camSq: { x: 1000, y: 180, w: 920, h: 700 }, dur: s(3.5), sub: "…y los que crees vos.", cur: R.id.btnCrearTipo, click: true },
    { img: "invDet-tiposNuevo", cam: { x: 800, y: 0, w: 1120, h: 560 }, camSq: { x: 1000, y: 0, w: 920, h: 560 }, dur: s(4), sub: "Vinoteca, lista para agrupar tus vinos." },
    { img: "invDet-limpio", trans: "fade", cam: { x: 700, y: 0, w: 1220, h: 560 }, dur: s(3), sub: "En Depósitos definís dónde se guarda la mercadería…", cur: R.id.btnDep, click: true },
    { img: "invDet-dep", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 440 }, camSq: { x: 1100, y: 0, w: 820, h: 440 }, dur: s(4), cur: R.id.lapizBodega, click: true },
    { img: "invDet-depEditar", trans: { panel: CAJON_2 }, cam: { x: 920, y: 0, w: 1000, h: 440 }, camSq: { x: 1100, y: 0, w: 820, h: 440 }, dur: s(4.5), sub: "…y el email que recibe sus notificaciones.", cur: R.id.btnGuardarDep },
    cierre("Lo que vendés,", "bajo control."),
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 5 · Facturación
// ─────────────────────────────────────────────────────────────────────────────
export const FACTURACION: Video = {
  id: "Facturacion", titulo: "Facturación electrónica",
  pasos: [
    intro("Facturación electrónica,", "sin salir del PMS.", ANIM.facturacion),
    { img: "plano-inicio", cam: "full", dur: s(4.5), sub: "Facturás desde el mismo sistema donde gestionás tus reservas.", cur: R.caja.railAdmin, click: true },
    { img: "caja-fly", cam: FLY, dur: s(3), cur: R.fac.flyFact, click: true },
    { foto: { k: "mail", cam: { x: 130, y: 90, w: 1100, h: 760 } }, img: "factura-lista", cam: "full", dur: s(5), sub: "Todos tus comprobantes, con su tipo, su reserva y su estado." },
    // Jam 24/09: filtros, columnas y «Más acciones» (paneles recreados)
    { img: "factura-lista", cam: { x: 1100, y: 200, w: 820, h: 500 }, dur: s(3.5), sub: "Encontrás cualquier comprobante con los filtros…", cur: R.fd.tabFiltros, click: true },
    { img: "facDet-filtros", cam: { x: 850, y: 200, w: 1070, h: 600 }, camSq: { x: 1200, y: 200, w: 720, h: 820 }, dur: s(4.5), sub: "…por fecha, reserva, tipo, número o receptor.", cur: R.fd.inFiltro, click: true },
    { img: "facDet-filtrado", cam: "full", camSq: { x: 112, y: 200, w: 900, h: 520 }, dur: s(4.5), sub: "Buscás una reserva y aparece su comprobante.", cur: R.fd.tabColumnas, click: true },
    { img: "facDet-columnas", trans: "fade", cam: { x: 850, y: 200, w: 1070, h: 640 }, camSq: { x: 1200, y: 200, w: 720, h: 820 }, dur: s(5), sub: "Elegís qué columnas ver, agrupás filas o pasás a modo pivot.", cur: BTN_MAS, click: true },
    { img: "facDet-mas", cam: { x: 760, y: 88, w: 1160, h: 820 }, camSq: { x: 1100, y: 88, w: 820, h: 820 }, dur: s(6), sub: "En «Más acciones»: auditoría, el CITI e informes de compras y ventas." },
    { img: "factura-lista", trans: "fade", cam: { x: 1300, y: 90, w: 620, h: 110 }, dur: s(3), sub: "Para facturar, un clic.", cur: R.fac.btnNuevo, click: true },
    { img: "factura-form", trans: { panel: DRAWER_FAC }, cam: { x: 472, y: 88, w: 1448, h: 880 }, camSq: { x: 516, y: 180, w: 1360, h: 560 }, dur: s(5), sub: "Elegís sucursal, tipo de comprobante y moneda.", cur: R.fac.inReserva, click: true },
    { img: "factura-form2", cam: { x: 516, y: 590, w: 1360, h: 130 }, camSq: { x: 516, y: 590, w: 900, h: 130 }, dur: s(3.5), sub: "Lo asociás a la reserva." },
    { img: "factura-form4", cam: { x: 1180, y: 560, w: 740, h: 520 }, dur: s(5.5), sub: "Cargás receptor y detalle, y el total se calcula solo.", cur: R.fac.btnEmitir, click: true },
    { img: "factura-emitida", cam: { x: 130, y: 560, w: 1730, h: 500 }, camSq: { x: 130, y: 560, w: 1000, h: 500 }, sinLimite: true, dur: s(4), sub: "Comprobante emitido." },
    { img: "factura-emitida2", cam: { x: 0, y: 250, w: 1130, h: 420 }, camSq: { x: 130, y: 300, w: 1000, h: 330 }, lado: "der", pieza: "comprobante", dur: s(6.5), sub: "La factura electrónica sale con todos sus datos y su CAE." },
    { foto: { k: "comprobante", cam: { x: 130, y: 260, w: 1000, h: 500 } }, img: "factura-emitida2", cam: { x: 130, y: 300, w: 1730, h: 70 }, camSq: { x: 130, y: 300, w: 1000, h: 120 }, dur: s(4.5), sub: "Y queda registrada, asociada a la reserva." },
    { img: "factura-emitida2", cam: { x: 130, y: 260, w: 1000, h: 500 }, lado: "izq", pieza: "logos", dur: s(6.5), sub: "Integrado con la facturación electrónica de cada mercado." },
    cierre("Facturá sin salir", "del PMS."),
  ],
};

import { PRODUCTOS } from "./productos";
export const VIDEOS = [GENERAL, PLANO, CAJA, INVENTARIO, FACTURACION, ...PRODUCTOS];

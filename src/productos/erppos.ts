import { Rect, s, Video } from "../guion";
import { CAJON, cierre, FLY, intro, Rects, VISTA } from "./comun";
import cap from "../../public/cap/erppos.json";
// ⚠️ Recreados sobre las pantallas reales del 11 (scripts/recreadas/erppos.mjs): los cajones Nuevo
// menú, Mesa 1, Pedido #R-2291 y Crear QR, y el aviso de menú publicado.

const R = cap.rects as Rects;
const C: Rect = { x: 800, y: 0, w: 1120, h: 1080 };

// ─────────────────────────────────────────────────────────────────────────────
// ERP + Punto de Venta (~98 s · 16:9 y 1:1)
// ─────────────────────────────────────────────────────────────────────────────
export const ERPPOS: Video = {
  id: "ERPPOS", titulo: "ERP + Punto de Venta",
  pasos: [
    intro("ERP + Punto de Venta", "Tu restaurante y tu administración,", "en el mismo sistema.", [
      { img: "erppos-mesas", r: VISTA }, { img: "erppos-room", r: VISTA },
    ]),
    { img: "erppos-inicio", cam: "full", dur: s(3), sub: "El punto de venta de Pxsol vive dentro del PMS.", cur: R.railServ, click: true },
    { img: "erppos-flyInicio", cam: FLY, dur: s(2.3), cur: R.flyMenu, click: true },
    // Carta / Menú
    { img: "erppos-menu", cam: "full", dur: s(4.5), sub: "En Carta / Menú ves tus platos y, si algo se queda sin stock, se oculta solo.", cur: R.kpiSinStock },
    { img: "erppos-menu", cam: { x: 1200, y: 100, w: 720, h: 110 }, dur: s(2.8), sub: "Creás un menú nuevo…", cur: R.btnNuevoMenu, click: true },
    { img: "erppos-nuevoMenu", trans: { panel: CAJON }, cam: C, dur: s(5), sub: "…elegís dónde se ve —restaurante, room service o la app— y sus horarios.", cur: R.btnCrearMenu, click: true },
    { img: "erppos-menuCreado", cam: "full", sinLimite: true, dur: s(3), sub: "Y queda publicado al instante.", cur: R.railServ, click: true },
    // Plano de mesas
    { img: "erppos-flyMenuSel", cam: FLY, dur: s(2.3), sub: "En el plano de mesas…", cur: R.flyMesas, click: true },
    { img: "erppos-mesas", cam: "full", dur: s(4.5), sub: "…ves cada salón en vivo: qué mesa está ocupada, quién la atiende y cuánto lleva.", cur: R.mesa1, click: true },
    { img: "erppos-mesaAbierta", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 720 }, camSq: C, dur: s(4.5), sub: "Abrís la mesa y sumás un plato a la comanda…", cur: R.btnEnviar, click: true },
    { img: "erppos-mesaEnviada", cam: C, dur: s(4.5), sub: "…que viaja directo a su estación. Al final, cobrás o la cargás a la habitación.", cur: R.btnCargaHab },
    // Room Service
    { img: "erppos-flyMesas", cam: FLY, dur: s(2.3), sub: "Los pedidos de room service…", cur: R.flyRoom, click: true },
    { img: "erppos-room", cam: "full", dur: s(4.2), sub: "…llegan desde la app del huésped, con habitación, hora y total.", cur: R.filaR2291, click: true },
    { img: "erppos-pedidoNuevo", trans: { panel: CAJON }, cam: { x: 800, y: 0, w: 1120, h: 900 }, camSq: C, dur: s(4), sub: "Lo aceptás con un clic…", cur: R.btnAceptar, click: true },
    { img: "erppos-pedidoAceptado", dur: s(4), sub: "…y seguís su despacho hasta la habitación.", cur: R.railServ, click: true },
    // Puntos de despacho
    { img: "erppos-flyRoom", cam: FLY, dur: s(2.3), sub: "Cada comanda sale por su punto de despacho…", cur: R.flyDesp, click: true },
    { img: "erppos-despacho", cam: "full", dur: s(4.2), sub: "…cocina, barra, pastelería o parrilla, con su demora promedio.", cur: R.railServ, click: true },
    // Inventario de insumos
    { img: "erppos-flyDesp", cam: FLY, dur: s(2.3), sub: "Con cada venta, el stock de insumos se descuenta solo…", cur: R.flyInsumos, click: true },
    { img: "erppos-insumos", cam: "full", dur: s(4), sub: "…y te avisa qué quedó por debajo del mínimo.", cur: R.railServ, click: true },
    // QRs
    { img: "erppos-flyInsumos", cam: FLY, dur: s(2.3), sub: "Y generás QRs dinámicos…", cur: R.flyQR, click: true },
    { img: "erppos-qrs", cam: "full", dur: s(4), sub: "…para la carta, el Wi-Fi o el Web Check-in.", cur: R.btnCrearQR, click: true },
    { img: "erppos-crearQR", trans: { panel: CAJON }, cam: C, dur: s(4.5), sub: "Si cambia el destino, lo actualizás sin reimprimirlo.", cur: R.btnCrearQR2, click: true },
    // Mozos
    { img: "erppos-flyQRs", cam: FLY, dur: s(2.3), sub: "Tu equipo de salón, también:", cur: R.flyMozos, click: true },
    { img: "erppos-mozos", cam: "full", dur: s(4), sub: "mesas, comandas, ventas y propinas de cada mozo en el turno.", cur: R.railAdmin, click: true },
    // Proveedores (ERP)
    { img: "erppos-flyMozos", cam: FLY, dur: s(2.3), sub: "Y del lado del ERP, las cuentas de tus proveedores…", cur: R.flyProv, click: true },
    { img: "erppos-proveedores", cam: { x: 112, y: 88, w: 1808, h: 560 }, camSq: { x: 900, y: 88, w: 1020, h: 560 }, dur: s(4.5), sub: "…con saldos, vencimientos y lo que ya está vencido.", cur: R.vencida },
    cierre("Salón, cocina y administración,", "en un solo sistema."),
  ],
};

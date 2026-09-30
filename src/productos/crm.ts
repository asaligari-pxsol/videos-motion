import { Rect, s, Video } from "../guion";
import { cierre, FLY, intro, Rects } from "./comun";
import real from "../../public/cap/crmReal.json";
import email from "../../public/cap/crmEmail.json";
import conv from "../../public/cap/crmConv.json";
import aten from "../../public/cap/crmAtencion.json";
import grupos from "../../public/cap/crmGrupos.json";
// ⚠️ CRM (producto del mes, octubre 2026). Bandeja y Plantillas son pantallas REALES del 11; sobre
// la Bandeja se recrean la respuesta con plantilla y el cierre (scripts/recreadas/crm-bandeja.mjs).
// Todo lo demás está RECREADO de los Jams del PMS real (29 y 30/09), con datos ficticios:
// Email Marketing, Panel de Conversaciones, la app Conversaciones (el chat abierto no tiene fuente),
// Cuentas de correo, Firmas, Consultas, Registro, Contactos, Base de Conocimientos, Widget web y
// Grupos y Eventos (en el Jam vacío: kanban, calendario, catálogos y forecast son supuestos).
// Autorizado el 29 y el 30/09. Se declara al entregar.

const RR = real.rects as Rects, E = email.rects as Rects, CV = conv.rects as Rects;
const A = aten.rects as Rects, G = grupos.rects as Rects;

// El flyout del CRM con «Grupos y Eventos · NUEVO» al final, como el menú real. Mismo fondo siempre.
const FLYIMG = "crmGrupos-fly";
const fly = (cur: Rect, sub?: string | null, seccion?: string): Video["pasos"][number] =>
  ({ img: FLYIMG, trans: "fade", cam: FLY, dur: s(2.6), ...(sub !== undefined ? { sub } : {}), ...(seccion ? { seccion } : {}), cur, click: true });

const CAJON_CRM: Rect = { x: 1016, y: 84, w: 904, h: 996 };
const CAJON_PX: Rect = { x: 795, y: 0, w: 1125, h: 1080 };
const CAJON_W: Rect = { x: 226, y: 84, w: 1694, h: 996 };
const CAJON_SEG: Rect = { x: 490, y: 88, w: 1430, h: 992 };
const CAJON_AUTO: Rect = { x: 1018, y: 88, w: 902, h: 992 };
const CAJON_G: Rect = { x: 796, y: 88, w: 1124, h: 992 };
const LECTURA: Rect = { x: 730, y: 88, w: 1190, h: 900 };

export const CRM: Video = {
  id: "CRM", titulo: "CRM",
  pasos: [
    intro("CRM", "Cada conversación,", "en un solo lugar.", [
      { img: "crmReal-lleno", r: { x: 112, y: 88, w: 1102, h: 760 } },
      // Diseño (30/09): el chat oscuro quedaba cortado en la portada; va Segmentos de Email Marketing.
      { img: "crmEmail-segDespues", r: { x: 112, y: 88, w: 1102, h: 760 } },
      { img: "crmGrupos-kanban", r: { x: 112, y: 88, w: 1102, h: 760 } },
    ]),
    { img: "crmReal-inicio", cam: "full", dur: s(4), sub: "El CRM de Pxsol reúne cada conversación con tus huéspedes.", cur: RR.railCrm, click: true },
    { img: FLYIMG, cam: FLY, dur: s(4), sub: "Correo, chat, consultas, contactos y campañas, desde un solo menú.", cur: RR.flyBandeja, click: true },

    // ── Bandeja de Entrada (REAL + estados) ──
    { img: "crmReal-bandeja", cam: "full", dur: s(4.5), seccion: "Bandeja de Entrada", sub: "Todos los correos del hotel llegan a una sola bandeja." },
    { img: "crmReal-bandeja", cam: { x: 112, y: 88, w: 650, h: 620 }, camSq: { x: 112, y: 88, w: 650, h: 650 }, dur: s(4), sub: "Ordenados por estado, con lo que falta responder marcado.", cur: RR.hiloCamila, click: true },
    { img: "crmReal-bandeja", cam: LECTURA, camSq: { x: 730, y: 88, w: 900, h: 900 }, dur: s(4), sub: "Abrís la consulta y tenés el pedido completo." },
    { img: "crmReal-menu", trans: "fade", cam: { x: 730, y: 410, w: 1190, h: 670 }, camSq: { x: 1020, y: 470, w: 900, h: 610 }, dur: s(4), sub: "Respondés con una plantilla…", cur: RR.opReserva, click: true },
    { img: "crmReal-lleno", trans: "fade", cam: { x: 730, y: 410, w: 1190, h: 670 }, camSq: { x: 1020, y: 470, w: 900, h: 610 }, dur: s(4.5), sub: "…que ya trae el texto listo para enviar.", cur: RR.btnEnviar, click: true },
    { img: "crmReal-cerrado", trans: "fade", cam: LECTURA, camSq: { x: 1020, y: 88, w: 900, h: 900 }, dur: s(4.5), sub: "Y el caso queda cerrado, con todo el historial.", cur: RR.pillCerrado },

    // ── Plantillas (REAL) ──
    fly(RR.flyPlant, null),
    { img: "crmReal-plantillas", trans: "fade", cam: "full", dur: s(4.5), seccion: "Plantillas", sub: "Las respuestas frecuentes se arman una sola vez." },
    { img: "crmReal-plantillas", cam: { x: 112, y: 230, w: 1400, h: 480 }, camSq: { x: 112, y: 230, w: 1000, h: 480 }, dur: s(4.5), sub: "Web Check-in, medios de pago, factura: siempre listas, con su idioma y su canal.", cur: RR.filaPago },

    // ── Panel de Conversaciones y Conversaciones (recreados) ──
    fly(CV.flyPanel, null),
    { img: "crmConv-panel", trans: "fade", cam: "full", dur: s(4.5), seccion: "Conversaciones", sub: "El panel te muestra cuántos mensajes enviás y recibís, y cuánto usás de tu plan." },
    { img: "crmConv-panelGrafico", trans: "fade", cam: { x: 112, y: 230, w: 1808, h: 530 }, camSq: { x: 112, y: 230, w: 1100, h: 530 }, dur: s(4.5), sub: "Conversaciones abiertas, vencidas y cerradas, y cuántas atendió cada persona." },
    fly(CV.flyConv, "Los chats de WhatsApp y de tu web llegan a Conversaciones."),
    { img: "crmConv-abiertos", trans: "fade", cam: "full", dur: s(4), sub: "Cada chat, con quién lo tiene a cargo.", cur: CV.filSinAsignar, click: true },
    { img: "crmConv-sinAsignar", cam: { x: 0, y: 0, w: 1100, h: 620 }, dur: s(3.5), sub: "En «Sin asignar» ves lo que nadie tomó todavía.", cur: CV.filaCamila, click: true },
    { img: "crmConv-chat", cam: "full", dur: s(3.5), sub: "Abrís la conversación…", cur: CV.btnAsignar, click: true },
    { img: "crmConv-asignar", cam: { x: 728, y: 0, w: 1192, h: 700 }, camSq: { x: 1100, y: 0, w: 820, h: 700 }, dur: s(3.5), sub: "…la asignás a alguien del equipo…", cur: CV.agLucia, click: true },
    { img: "crmConv-asignado", cam: "full", dur: s(3), sub: "…y queda a su cargo.", cur: CV.btnRapidas, click: true },
    { img: "crmConv-plantilla", cam: { x: 728, y: 470, w: 1192, h: 700 }, camSq: { x: 728, y: 420, w: 900, h: 760 }, sinLimite: true, dur: s(3.5), sub: "Con «/» elegís una respuesta rápida…", cur: CV.rapidaPago, click: true },
    { img: "crmConv-respuesta", cam: { x: 728, y: 470, w: 1192, h: 700 }, camSq: { x: 1020, y: 420, w: 900, h: 760 }, sinLimite: true, dur: s(3.5), sub: "…la revisás y la enviás.", cur: CV.btnEnviar, click: true },
    { img: "crmConv-enviado", cam: { x: 728, y: 470, w: 1192, h: 700 }, camSq: { x: 1020, y: 420, w: 900, h: 760 }, sinLimite: true, dur: s(4), sub: "Camila tiene su respuesta en segundos." },

    // ── Consultas y Registro (recreados) ──
    fly(A.flyConsultas, null),
    { img: "crmAtencion-consultas", trans: "fade", cam: "full", dur: s(4.5), seccion: "Consultas", sub: "Cada consulta, con su estado: nueva, en seguimiento, en espera o perdida.", cur: A.btnCrearConsulta, click: true },
    { img: "crmAtencion-consultaNueva", trans: { panel: CAJON_CRM }, cam: { x: 1016, y: 84, w: 904, h: 620 }, dur: s(3), sub: "Registrás una consulta en segundos…", cur: A.inNombreQ, click: true },
    { img: "crmAtencion-consultaLlena", cam: { x: 1016, y: 460, w: 904, h: 620 }, dur: s(4), sub: "…con el huésped, sus fechas y las noches.", cur: A.btnCrearCerrar, click: true },
    fly(A.flyRegistro, "Y si te llaman por teléfono…"),
    { img: "crmAtencion-registroLleno", trans: { panel: CAJON_PX }, cam: CAJON_PX, camSq: { x: 795, y: 0, w: 1080, h: 1080 }, dur: s(4.5), sub: "…la consulta también queda registrada." },

    // ── Contactos (recreado) ──
    fly(A.flyContactos, null),
    { img: "crmAtencion-contactos", trans: "fade", cam: "full", dur: s(4.5), seccion: "Contactos", sub: "Huéspedes, empresas y agencias, con todos sus datos.", cur: A.btnFiltros, click: true },
    { img: "crmAtencion-contactosFiltros", cam: { x: 700, y: 180, w: 1220, h: 740 }, camSq: { x: 900, y: 180, w: 800, h: 780 }, dur: s(4), sub: "Filtrás por país, etiquetas, lista negra y más.", cur: A.btnNuevoContacto, click: true },
    { img: "crmAtencion-contactoAcuerdos", trans: { panel: CAJON_CRM }, cam: CAJON_CRM, dur: s(5), sub: "Cargás una agencia con sus acuerdos comerciales: comisión y planes.", cur: A.btnCrearContacto, click: true },
    { img: "crmAtencion-contactoCreado", trans: "fade", cam: "full", dur: s(3.5), sub: "Y queda lista para reservar." },

    // ── Base de Conocimientos y Widget web (recreados) ──
    fly(A.flyConocimiento, null),
    { img: "crmAtencion-conocimiento", trans: "fade", cam: "full", dur: s(4.5), seccion: "Base de Conocimientos", sub: "Cargás la información de tu hotel una sola vez.", cur: A.btnNodo, click: true },
    { img: "crmAtencion-nodoLleno", trans: { panel: CAJON_PX }, cam: CAJON_PX, camSq: { x: 795, y: 0, w: 1080, h: 1080 }, dur: s(4.5), sub: "Preguntas y respuestas que usan tus agentes y tu sitio web.", cur: A.btnGuardarNodo, click: true },
    fly(A.flyWidget, "Y el chat de tu hotel, en tu propia web."),
    { img: "crmAtencion-widget", trans: "fade", cam: { x: 112, y: 88, w: 1808, h: 400 }, camSq: { x: 112, y: 88, w: 1000, h: 400 }, dur: s(3.5), seccion: "Widget web", sub: "Las consultas del sitio llegan directo a Conversaciones.", cur: A.btnNuevoWidget, click: true },
    { img: "crmAtencion-widgetLleno", trans: { panel: CAJON_W }, cam: CAJON_W, camSq: { x: 1100, y: 160, w: 820, h: 820 }, dur: s(5), sub: "Le ponés nombre, avatar y color, y ves cómo queda.", cur: A.tabMovil, click: true },
    { img: "crmAtencion-widgetMovil", trans: "fade", dur: s(3.5), sub: "También en el celular." },

    // ── Cuentas de correo y Firmas (recreados) ──
    fly(CV.flyCuentas, "Conectás las casillas de correo del hotel…", "Correo"),
    { img: "crmConv-nuevaCuenta", trans: { panel: { x: 1058, y: 0, w: 862, h: 1080 } }, cam: { x: 1058, y: 0, w: 862, h: 900 }, dur: s(4), sub: "…con Google, Reserva Directo o cualquier proveedor." },
    fly(CV.flyFirmas, "Y armás la firma del equipo…"),
    { img: "crmConv-crearFirmaLlena", trans: "fade", cam: "full", camSq: { x: 1004, y: 150, w: 916, h: 700 }, dur: s(4.5), sub: "…viendo cómo queda en cada correo.", cur: CV.previa },

    // ── Email Marketing · NUEVO (recreado) ──
    fly(RR.flyEmail, "Y ahora, el CRM suma Email Marketing.", "Email Marketing · NUEVO"),
    { img: "crmEmail-bienvenida", trans: "fade", cam: "full", dur: s(4.5), sub: "Lo configurás en dos pasos: tu cuenta de envío y tu dominio.", cur: E.tabConfig, click: true },
    { img: "crmEmail-dominios", cam: { x: 112, y: 88, w: 1808, h: 560 }, camSq: { x: 150, y: 300, w: 900, h: 320 }, dur: s(4), sub: "Tus correos salen desde el dominio de tu hotel.", cur: E.tabSegmentos, click: true },
    { img: "crmEmail-segmentos", cam: "full", dur: s(4.5), sub: "Agrupás a tus contactos según sus reservas y su comportamiento.", cur: E.btnNuevoSeg, click: true },
    { img: "crmEmail-segLleno", trans: { panel: CAJON_SEG }, cam: { x: 490, y: 88, w: 1430, h: 804 }, camSq: { x: 1100, y: 240, w: 820, h: 740 }, dur: s(4.5), sub: "Creás un segmento con nombre, ícono y color.", cur: E.segSiguiente, click: true },
    { img: "crmEmail-segDespues", trans: "fade", cam: { x: 150, y: 400, w: 1750, h: 560 }, camSq: { x: 150, y: 560, w: 900, h: 400 }, dur: s(4), sub: "Los dinámicos se actualizan solos.", cur: E.tabPlantillas, click: true },
    { img: "crmEmail-plantillas", cam: "full", dur: s(4.5), sub: "Diseñás tus correos, o arrancás desde 20 diseños listos.", cur: E.verGaleria },
    { img: "crmEmail-plantillas", cam: { x: 112, y: 88, w: 1100, h: 620 }, dur: s(2), cur: E.tabAutos, click: true },
    { img: "crmEmail-autoCajon", trans: { panel: CAJON_AUTO }, cam: CAJON_AUTO, dur: s(5), sub: "Con una campaña recurrente, elegís el segmento y cada cuánto sale.", cur: E.crearAuto, click: true },
    { img: "crmEmail-autosCreada", trans: "fade", cam: { x: 150, y: 330, w: 1750, h: 300 }, camSq: { x: 150, y: 330, w: 1000, h: 300 }, dur: s(4), sub: "El envío se repite solo, el primer martes de cada mes.", cur: E.tabConfig, click: true },
    { img: "crmEmail-reputacion", cam: { x: 150, y: 280, w: 1750, h: 440 }, camSq: { x: 150, y: 350, w: 900, h: 380 }, dur: s(4.5), sub: "Y controlás la entrega: enviados, entregados, rebotes y quejas." },

    // ── Grupos y Eventos · NUEVO (recreado) ──
    fly(G.flyGrupos, "Y lo nuevo del CRM: Grupos y Eventos.", "Grupos y Eventos · NUEVO"),
    { img: "crmGrupos-kanban", trans: "fade", cam: "full", dur: s(5), sub: "Tus ventas de eventos, etapa por etapa: bodas, congresos, corporativos y grupos." },
    { img: "crmGrupos-kanban", cam: { x: 160, y: 530, w: 1720, h: 540 }, camSq: { x: 850, y: 530, w: 780, h: 540 }, dur: s(4), sub: "Cada tarjeta es un evento, con su cuenta, su fecha, su valor y quién lo sigue.", cur: G.btnNuevaOp, click: true },
    { img: "crmGrupos-nuevaLlena", trans: { panel: CAJON_G }, cam: CAJON_G, camSq: { x: 796, y: 88, w: 1124, h: 620 }, dur: s(5), sub: "Cargás la oportunidad con fecha, invitados, salón y valor estimado.", cur: G.btnCrearOp, click: true },
    { img: "crmGrupos-calendario", trans: "fade", cam: "full", camSq: { x: 490, y: 300, w: 1430, h: 520 }, dur: s(4.5), sub: "El calendario de salones: lo confirmado y lo que está en presupuesto.", cur: G.tabCatalogos, click: true },
    { img: "crmGrupos-salones", cam: { x: 112, y: 280, w: 1808, h: 480 }, camSq: { x: 112, y: 380, w: 1000, h: 420 }, dur: s(4), sub: "En Catálogos, tus salones y los extras de cada evento.", cur: G.tabProveedores, click: true },
    { img: "crmGrupos-provAntes", cam: { x: 1300, y: 200, w: 620, h: 110 }, dur: s(2.5), sub: "Sumás a tus proveedores…", cur: G.btnNuevoProv, click: true },
    { img: "crmGrupos-provLleno", trans: { panel: CAJON_G }, cam: CAJON_G, camSq: { x: 796, y: 560, w: 1124, h: 520 }, dur: s(4.5), sub: "…y cada servicio que ofrecen se publica como extra en el catálogo.", cur: G.btnGuardarProv, click: true },
    { img: "crmGrupos-provDespues", trans: "fade", cam: { x: 112, y: 88, w: 1808, h: 560 }, camSq: { x: 112, y: 380, w: 1000, h: 300 }, dur: s(3), cur: G.tabForecast, click: true },
    { img: "crmGrupos-forecast", cam: "full", dur: s(5), sub: "Y el forecast te muestra cuánto vas a vender y qué se está enfriando." },

    cierre("Cada conversación,", "en un solo lugar."),
  ],
};

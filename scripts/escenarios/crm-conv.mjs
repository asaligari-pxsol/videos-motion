// CRM · Panel de Conversaciones, app Conversaciones, Cuentas de correo y Firmas (30/09/2026).
// Clics reales sobre el rail y el menú CRM del 11; el contenido es recreado
// (scripts/recreadas/crm-conv.mjs) — el chat abierto, sin fuente (autorizado).
const PMS = "11%20Navegador%20PMS.dc.html";
const M = "crm-conv.mjs";
const railCRM = (as) => ["click", { contains: "CRM", maxX: 112, as }];
const fly = (t, as) => ["click", { text: t, minX: 112, maxX: 470, as }];
const hoverFly = (t, as) => ["hover", { text: t, minX: 112, maxX: 470, as }];
const js = (exp, a) => ["js", M, exp, a];
const r = (as, q) => ["rect", as, q];

export const ESCENARIOS = {
  crmConv: [
    ["abrir", PMS],
    railCRM("railCRM"),
    hoverFly("Panel de Conversaciones", "flyPanel"),
    r("flyConv", { text: "Conversaciones", minX: 112, maxX: 470 }),
    r("flyCuentas", { text: "Cuentas de correo", minX: 112, maxX: 470 }),
    r("flyFirmas", { text: "Firmas", minX: 112, maxX: 470 }),
    ["shot", "fly"],
    fly("Panel de Conversaciones"),
    js("panel"), ["shot", "panel"],
    js("panelGrafico"), ["shot", "panelGrafico"],
    js("panel"),
    // Conversaciones: abre la app en su pestaña (acá, a pantalla completa)
    railCRM(), fly("Conversaciones"),
    js("app", "abiertos"),
    r("filSinAsignar", { text: "Sin asignar", maxX: 330 }),
    ["shot", "abiertos"],
    js("app", "sinAsignar"),
    r("filaCamila", { text: "Camila Ferreyra", minX: 320, maxX: 730 }),
    ["shot", "sinAsignar"],
    js("app", "chat"),
    r("btnAsignar", { sel: '[data-as="btnAsignar"]' }),
    ["shot", "chat"],
    js("app", "asignar"),
    r("agLucia", { sel: '[data-as="agLucia"]' }),
    ["shot", "asignar"],
    js("app", "asignado"),
    r("btnRapidas", { sel: '[data-as="btnRapidas"]' }),
    ["shot", "asignado"],
    js("app", "plantilla"),
    r("rapidaPago", { sel: '[data-as="rapidaPago"]' }),
    ["shot", "plantilla"],
    js("app", "respuesta"),
    r("btnEnviar", { sel: '[data-as="btnEnviar"]' }),
    ["shot", "respuesta"],
    js("app", "enviado"),
    ["shot", "enviado"],
    js("cerrarCapas"),
    // Cuentas de correo
    railCRM(), fly("Cuentas de correo"),
    js("panel"), js("cuentas"),
    r("btnConectar", { text: "Conectar una cuenta" }),
    ["shot", "cuentas"],
    js("nuevaCuenta"),
    r("provGoogle", { text: "Google", minX: 1058 }),
    ["shot", "nuevaCuenta"],
    js("cerrarCapas"),
    // Firmas
    railCRM(), fly("Firmas"),
    js("firmas"),
    r("btnEditarFirma", { text: "Editar Firma", minY: 500 }),
    ["shot", "firmas"],
    js("crearFirma"), ["shot", "crearFirma"],
    js("crearFirmaLlena"),
    r("inNombreFirma", { text: "Firma Reservas" }),
    r("previa", { text: "Vista previa" }),
    ["shot", "crearFirmaLlena"],
  ],
};

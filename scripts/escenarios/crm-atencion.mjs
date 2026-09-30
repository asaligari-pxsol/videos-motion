// CRM · Consultas, Registro de consulta, Contactos, Bases de Conocimientos y Widget web.
// Clic real en el rail «CRM» y en el ítem del flyout; el contenido se recrea encima
// (scripts/recreadas/crm-atencion.mjs), porque en el .dc esos ítems caen en un placeholder.
const PMS = "11%20Navegador%20PMS.dc.html";
const M = "crm-atencion.mjs";
const t = (k) => ({ sel: `[data-t="${k}"]` });
const alMenu = (item, as) => [
  ["abrir", PMS],
  ["click", { contains: "CRM", maxX: 112, as: "railCrm" }],
  ["rect", as, { text: item, minX: 112, maxX: 440 }],
  ["shot", `fly-${as}`],
  ["click", { text: item, minX: 112, maxX: 440 }],
];
export const ESCENARIOS = {
  crmAtencion: [
    // Contactos
    ...alMenu("Contactos", "flyContactos"),
    ["js", M, "contactos", "lista"],
    ["rect", "tabAgencias", t("tabAgencias")], ["rect", "btnFiltros", t("btnFiltros")], ["rect", "btnNuevoContacto", { text: "Nuevo", minX: 1600 }],
    ["shot", "contactos"],
    ["js", M, "contactos", "filtros"], ["shot", "contactosFiltros"],
    ["js", M, "contactos", "nuevo"], ["rect", "inFantasia", t("inFantasia")], ["shot", "contactoNuevo"],
    ["js", M, "contactos", "nuevoLleno"], ["rect", "secAcuerdos", t("secAcuerdos")], ["shot", "contactoLleno"],
    ["js", M, "contactos", "acuerdos"], ["rect", "btnActivar", t("btnActivar")], ["rect", "btnCrearContacto", t("btnCrearContacto")], ["shot", "contactoAcuerdos"],
    ["js", M, "contactos", "creado"], ["shot", "contactoCreado"],
    // Consultas
    ...alMenu("Consultas", "flyConsultas"),
    ["js", M, "consultas", "lista"], ["rect", "btnCrearConsulta", t("btnCrearConsulta")], ["rect", "tabNuevas", { contains: "Nuevas", minY: 150, maxX: 700 }],
    ["shot", "consultas"],
    ["js", M, "consultas", "nuevas"], ["shot", "consultasNuevas"],
    ["js", M, "consultas", "nueva"], ["rect", "inNombreQ", t("inNombreQ")], ["shot", "consultaNueva"],
    ["js", M, "consultas", "nuevaLlena"], ["rect", "btnCrearCerrar", t("btnCrearCerrar")], ["shot", "consultaLlena"],
    // Registro de Consultas (el ítem abre el cajón)
    ...alMenu("Registro de Consultas", "flyRegistro"),
    ["js", M, "consultas", "registro"], ["shot", "registro"],
    ["js", M, "consultas", "registroLleno"], ["shot", "registroLleno"],
    // Bases de Conocimientos
    ...alMenu("Base de Conocimientos", "flyConocimiento"),
    ["js", M, "conocimiento", "lista"], ["rect", "btnNodo", t("btnNodo")], ["shot", "conocimiento"],
    ["js", M, "conocimiento", "nodo"], ["shot", "nodo"],
    ["js", M, "conocimiento", "nodoAbajo"], ["rect", "inPregunta", t("inPregunta")], ["shot", "nodoAbajo"],
    ["js", M, "conocimiento", "nodoLleno"], ["rect", "btnGuardarNodo", t("btnGuardarNodo")], ["shot", "nodoLleno"],
    ["js", M, "conocimiento", "conNodo"], ["shot", "conocimientoNodo"],
    // Widget web
    ...alMenu("Widget web", "flyWidget"),
    ["js", M, "widget", "lista"], ["rect", "btnNuevoWidget", t("btnNuevoWidget")], ["shot", "widget"],
    ["js", M, "widget", "nuevo"], ["rect", "inNombreW", t("inNombreW")], ["shot", "widgetNuevo"],
    ["js", M, "widget", "nuevoNombre"], ["rect", "av2", t("av2")], ["shot", "widgetNombre"],
    ["js", M, "widget", "nuevoLleno"], ["rect", "tabMovil", t("tabMovil")], ["shot", "widgetLleno"],
    ["js", M, "widget", "movil"], ["shot", "widgetMovil"],
    ["js", M, "widget", "nuevoAbajo"], ["rect", "btnSiguiente", t("btnSiguiente")], ["shot", "widgetAbajo"],
  ],
};

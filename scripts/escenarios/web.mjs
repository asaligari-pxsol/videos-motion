// Página Web + Hotel Ads (30/09): pantallas reales del 11 (Marketing, Analytics, Hotel Ads,
// Redes, MyLinks) con los textos del hotel real limpiados, y el Website Editor recreado
// (scripts/recreadas/web.mjs) a pantalla completa.
const PMS = "11%20Navegador%20PMS.dc.html";
const W = "web.mjs";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["rect", as, { text: t, minX: 112, maxX: 440 }];
const r = (as, sel) => ["rect", as, { sel: `[data-r="${sel}"]` }];
const real = (k) => [["abrir", PMS, [`screen=${k}`]], ["js", W, "limpiar"]];

export const ESCENARIOS = {
  web: [
    ["abrir", PMS], ["rect", "railMkt", { contains: "Marketing", maxX: 112 }], ["rect", "railAds", { contains: "Hotel Ads", maxX: 112 }], ["shot", "inicio"],
    rail("Marketing"), fly("Sitio Web", "flySitio"), fly("Website Editor", "flyEditor"), fly("Redes Sociales", "flyRedes"), fly("MyLinks", "flyLinks"), fly("Panel de Analytics", "flyAnalytics"), ["shot", "flyMkt"],
    ...real("sitios"), ["rect", "editarInicio", { text: "Editar", nth: 0, minX: 1700 }], ["shot", "sitios"],
    ["js", W, "misSitios"], r("tarjetaSitio", "tarjetaSitio"), ["shot", "misSitios"],
    ["js", W, "editorInicio"], r("btnAgregar", "btnAgregar"), r("btnAjustes", "btnAjustes"), r("btnAsistente", "btnAsistente"), r("btnPublicar", "btnPublicar"), ["shot", "editor"],
    ["js", W, "editorSeccion"], ["rect", "parrafo", { contains: "Con más de sesenta habitaciones" }], ["shot", "seccion"],
    ["js", W, "editando", false], r("editorTexto", "editorTexto"), ["shot", "editando"],
    ["js", W, "editando", true], ["shot", "editado"],
    ["js", W, "agregarSeccion"], r("bloqueFaq", "bloque-faq"), ["shot", "agregar"],
    ["js", W, "configPagina"], r("guardarConfig", "guardarConfig"), ["shot", "config"],
    ["js", W, "asistente", false], r("inputIA", "inputIA"), ["shot", "asistente"],
    ["js", W, "asistente", true], r("enviarIA", "enviarIA"), ["shot", "asistenteEscrito"],
    ["js", W, "publicado"], ["shot", "publicado"],
    ["js", W, "cerrar"],
    ...real("rrss"), ["rect", "crearContenido", { contains: "Crear contenido" }], ["shot", "rrss"],
    ...real("mylinks"), ["shot", "mylinks"],
    ...real("analytics"), ["shot", "analytics"],
    ["abrir", PMS, ["screen=analytics"]], ["js", W, "limpiar"], rail("Hotel Ads"), fly("Tráfico", "flyTrafico"), fly("Ads", "flyAds"), fly("Inversión", "flyInv"), fly("Facturación", "flyFact"), ["shot", "flyAds"],
    ...real("adsinv"), ["shot", "adsinv"],
    ...real("adsdist"), ["shot", "adsdist"],
    // Flyout de Marketing abierto sobre la pantalla anterior, para que el fondo no salte.
    ...real("adsdist"), rail("Marketing"), fly("Redes Sociales", "flyRedes2"), ["shot", "flyMktAds"],
    ...real("rrss"), rail("Marketing"), fly("MyLinks", "flyLinks2"), ["shot", "flyMktRrss"],
  ],
};

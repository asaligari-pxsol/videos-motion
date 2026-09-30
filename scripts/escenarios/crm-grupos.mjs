// CRM · Grupos y Eventos (30/09/2026): recreado del Jam d8025ac4 dentro del cromo real del 11.
// Ver scripts/recreadas/crm-grupos.mjs. Uso: node scripts/cap.mjs crmGrupos
const PMS = "11%20Navegador%20PMS.dc.html";
const G = (exp, arg) => ["js", "crm-grupos.mjs", exp, arg];
const r = (as, q) => ["rect", as, q];
const tab = (t) => ({ text: t, minY: 100, maxX: 1500 });

export const ESCENARIOS = {
  crmGrupos: [
    ["abrir", PMS],
    r("railCrm", { contains: "CRM", maxX: 112 }),
    ["click", { contains: "CRM", maxX: 112 }],
    G("flyItem"),
    r("flyGrupos", { text: "Grupos y Eventos", minX: 112, maxX: 440 }),
    ["shot", "fly"],
    G("flyHover", "Grupos y Eventos"),
    ["shot", "flyHover"],

    // Oportunidades: kanban → cajón Nueva oportunidad → lista
    ["abrir", PMS],
    G("oportunidadesKanban"),
    r("btnNuevaOp", { text: "Nueva oportunidad" }),
    r("btnLista", { text: "Lista" }),
    r("cardBoda", { text: "Boda Ferreyra · Paz" }),
    r("colNegociacion", { text: "Negociación" }),
    r("kpis", { contains: "PIPELINE TOTAL" }),
    r("tabCuentas", tab("Cuentas")),
    r("tabCalendario", tab("Calendario de salones")),
    r("tabCatalogos", tab("Catálogos")),
    r("tabProveedores", tab("Proveedores")),
    r("tabForecast", tab("Forecast")),
    r("tabConfig", tab("Configuración")),
    ["shot", "kanban"],
    G("nuevaOportunidad", false),
    r("inNombreOp", { text: "Ej: Boda, congreso, cena de fin de año" }),
    ["shot", "nuevaVacia"],
    G("nuevaOportunidad", true),
    r("btnCrearOp", { text: "Crear oportunidad" }),
    ["shot", "nuevaLlena"],
    G("limpiar"),
    G("oportunidadesLista"),
    r("filaBoda", { text: "Boda Ferreyra · Paz" }),
    ["shot", "lista"],

    // Cuentas
    G("cuentas"),
    r("btnNuevaCuenta", { text: "Nueva cuenta" }),
    r("chipAgencias", { contains: "Agencias", minY: 250 }),
    r("cuentaViajes", { text: "Viajes del Sol" }),
    ["shot", "cuentas"],

    // Calendario de salones
    G("calendario"),
    r("evCongreso", { contains: "Congreso Nacional de Enología ·" }),
    r("evCasamiento", { contains: "Casamiento Sosa" }),
    ["shot", "calendario"],

    // Catálogos: salones → extras → Nuevo extra
    G("catalogoSalones"),
    r("btnNuevoSalon", { text: "Nuevo salón" }),
    r("segExtras", { text: "Extras", minY: 250 }),
    r("salonAconcagua", { text: "Salón Aconcagua" }),
    ["shot", "salones"],
    G("catalogoExtras"),
    r("btnNuevoExtra", { text: "Nuevo extra" }),
    ["shot", "extras"],
    G("nuevoExtra", true),
    r("btnGuardarExtra", { text: "Guardar" }),
    ["shot", "extraLleno"],
    G("limpiar"),

    // Proveedores: lista → Nuevo proveedor lleno → lista con el nuevo
    G("proveedoresAntes"),
    r("btnNuevoProv", { text: "Nuevo proveedor" }),
    ["shot", "provAntes"],
    G("nuevoProveedor", false),
    ["shot", "provVacio"],
    G("nuevoProveedor", true),
    r("btnGuardarProv", { text: "Guardar" }),
    r("provServicios", { text: "Servicios que ofrece" }),
    ["shot", "provLleno"],
    G("limpiar"),
    G("proveedoresDespues"),
    r("filaOlivos", { text: "Catering Los Olivos" }),
    ["shot", "provDespues"],

    // Forecast y configuración
    G("forecast"),
    r("embudo", { text: "EMBUDO DE CONVERSIÓN" }),
    r("ranking", { text: "RANKING VENDEDORES" }),
    r("alertaVencidos", { text: "Presupuestos vencidos" }),
    ["shot", "forecast"],
    G("configuracion"),
    ["shot", "config"],
  ],
};

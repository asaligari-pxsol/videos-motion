// CRM · pantallas reales del 11 (Bandeja y Plantillas) con los estados recreados de crm-bandeja.mjs.
const PMS = "11%20Navegador%20PMS.dc.html";
const rail = (t, as) => ["click", { contains: t, maxX: 112, as }];
const fly = (t, as) => ["rect", as, { text: t, minX: 112, maxX: 440 }];
export const ESCENARIOS = {
  crmReal: [
    ["abrir", PMS], ["shot", "inicio"],
    rail("CRM", "railCrm"), ["shot", "fly"],
    fly("Email Marketing", "flyEmail"), fly("Panel de Conversaciones", "flyPanel"), fly("Conversaciones", "flyConv"),
    fly("Plantillas", "flyPlant"), fly("Base de Conocimientos", "flyBase"), fly("Widget web", "flyWidget"),
    fly("Bandeja de Entrada", "flyBandeja"), fly("Cuentas de correo", "flyCuentas"), fly("Firmas", "flyFirmas"),
    fly("Consultas", "flyConsultas"), fly("Registro de Consultas", "flyRegistro"), fly("Contactos", "flyContactos"),
    ["abrir", PMS, ["screen=bandeja"]], ["shot", "bandeja"],
    ["rect", "sinAsignar", { text: "Sin asignar", maxX: 330 }],
    ["rect", "hiloCamila", { text: "Camila Ferreyra", maxX: 760 }],
    ["rect", "pillAbierto", { text: "Abierto", minX: 1500 }],
    ["js", "crm-bandeja.mjs", "bandeja", "menu"],
    ["rect", "btnPlantillas", { sel: '[data-btn="plantillas"]' }],
    ["rect", "opReserva", { sel: '[data-plantilla="RESERVA DATOS"]' }], ["shot", "menu"],
    ["js", "crm-bandeja.mjs", "bandeja", "lleno"], ["rect", "btnEnviar", { sel: '[data-btn="enviar"]' }], ["shot", "lleno"],
    ["js", "crm-bandeja.mjs", "bandeja", "cerrado"], ["rect", "pillCerrado", { text: "Cerrado", minX: 1500 }], ["shot", "cerrado"],
    ["abrir", PMS, ["screen=plantillas"]], ["js", "crm-bandeja.mjs", "telefono"],
    ["rect", "filaWci", { text: "WEB CHECK IN" }], ["rect", "filaPago", { text: "MEDIOS DE PAGO" }], ["rect", "filaFact", { text: "FACTURA" }],
    ["shot", "plantillas"],
  ],
};

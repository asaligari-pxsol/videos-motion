import { demo } from "../shared/demo";

/**
 * Datos de **Pxsol IA**, transcritos de las capturas reales de
 * `assets/capturas/` (18 ago 2026):
 *
 * - `agentes-ia-inicio.png` — Pxsol IA · Inicio
 * - `agentes-ia-crear-agente.png` — Agentes + modal "Editar agente"
 * - `agentes-ia-rutinas.png` — Rutinas
 *
 * ## Esto ya no es "estructura propuesta"
 *
 * El export de Claude Design declaraba, para la página 04: *"No tengo ninguna
 * captura del módulo real. (…) Sin eso, la 04.B y la 04.D son estructura
 * propuesta, no transcripción."* Con estas tres capturas **deja de serlo**: lo
 * de abajo sale de mirar el producto real.
 *
 * ## Datos reemplazados (regla dura #3)
 *
 * Las capturas son de una cuenta real. El **layout se transcribe tal cual**;
 * los datos van de `shared/demo.ts`. Lo que se reemplazó:
 *
 * | En la captura | Acá |
 * |---|---|
 * | "Hotel Internacional" (×6: empresa, establecimiento, punto de venta, nombre del agente, chip de widget, chip de WhatsApp) | `demo.*` |
 * | "Hola, <nombre>" | `demo.usuaria` |
 * | Foto de perfil de una persona | avatar de iniciales (`AppShell`) |
 */

// ─────────────────────────────────────────────────────────────────────────
// 04.A · Pxsol IA · Inicio
// ─────────────────────────────────────────────────────────────────────────

/** Navegación interna del módulo, a la izquierda del contenido. */
export const iaNav = [
  { label: "Inicio", icon: "home", active: true },
  { label: "Agentes", icon: "bot", active: false },
  { label: "Rutinas", icon: "calendarCog", active: false },
  { label: "Base de conocimiento", icon: "bookOpen", active: false },
] as const;

export const iaHome = {
  saludo: `Hola, ${demo.usuaria}`,
  titulo: "¿Por dónde empezamos?",
  placeholder: "Escribí tu mensaje...",
  modelo: "Pxsol IA",
  descargo: "Pxsol IA puede equivocarse. Verificá los datos importantes.",
  recientesVacio: "Todavía no tenés conversaciones.",
} as const;

/** Chips de sugerencia bajo el input. Literales de la captura. */
export const iaChips = [
  "Buscar una reserva",
  "Crear una rutina",
  "Generar una imagen para Instagram",
  "Crear un agente",
] as const;

// ─────────────────────────────────────────────────────────────────────────
// 04.B · Agentes
// ─────────────────────────────────────────────────────────────────────────

export const agentesHeader = {
  titulo: "Agentes",
  subtitulo: "Un equipo de IA en cada puesto de tu hotel.",
  seccion: "MIS AGENTES",
  cta: "Crear agente",
} as const;

/**
 * La tarjeta de agente. En la captura el agente se llama como el hotel — acá
 * también, pero con el hotel demo.
 */
export const agenteCard = {
  nombre: demo.agente,
  mision:
    "atender personalizadamente al huesped y resolver todas sus consultas, no te explayes tanto, sé conciso",
  seccionHerramientas: "HERRAMIENTAS",
  herramientas: ["CRM", "Reservas", "Recepción"],
} as const;

// ─────────────────────────────────────────────────────────────────────────
// 04.C · Modal "Editar agente"
// ─────────────────────────────────────────────────────────────────────────

export const wizard = {
  titulo: "Editar agente",
  subtitulo: "Cómo se llama y qué cara tiene.",
  pasos: ["Nombre y aspecto", "Misión y tono", "Herramientas"],
  labelNombre: "Nombre",
  labelAspecto: "Aspecto",
  labelPeinado: "Peinado",
  labelColorPelo: "Color de pelo",
  cancelar: "Cancelar",
  siguiente: "Siguiente",
} as const;

/** Los 6 swatches de color de pelo + el cuentagotas. De la captura. */
export const coloresPelo = [
  "#1A1A1A",
  "#8B5A2B",
  "#EFC75E",
  "#E8534F",
  "#3B5BDB",
  "#2FA84F",
] as const;

/** 9 peinados en la grilla: 5 arriba, 4 abajo. */
export const PEINADOS = 9;

// ─────────────────────────────────────────────────────────────────────────
// 04.D · Rutinas
// ─────────────────────────────────────────────────────────────────────────

export const rutinasHeader = {
  titulo: "Rutinas",
  subtitulo: "Tareas programadas que tus agentes ejecutan por vos.",
  cta: "Nueva rutina",
} as const;

export const rutinaCard = {
  agente: demo.agente,
  estado: "Activa",
  titulo: "Responder mensajes que entren en conversaciones",
  descripcion: "responder a los huéspedes con la información del hotel",
  canales: [
    { label: "Autorespuesta · Todo el día", tipo: "chat" },
    { label: demo.widget, tipo: "pxsol" },
    { label: demo.establecimiento, tipo: "whatsapp" },
  ],
} as const;

/** Verde del badge "Activa". Del DS: `--pxs-success`. */
export const ACTIVA_FG = "#176A46";
export const ACTIVA_BG = "#E4F4EC";

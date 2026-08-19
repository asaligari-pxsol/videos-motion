import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { dcCardSurface } from "./dcSurface";
import { SIDEBAR_ITEMS } from "./sidebar";
import { TILE_W } from "../../world/framing";
import { colors } from "../../tokens";

/**
 * **El rail del PMS como hilo conductor** — decisión del 18 ago 2026.
 *
 * Cada beat de producto abre acá: la cámara llega al rail de Pxsol, aparece el
 * tooltip del módulo, el cursor hace clic, y se despliega el panel con su ítem
 * seleccionado en rojo. Recién después la cámara entra al contenido.
 *
 * ## Por qué esto arregla dos problemas a la vez
 *
 * **El narrativo.** Ocho pantallas sueltas se leen como ocho productos; el
 * mismo rail antes de cada una se lee como **un sistema con ocho módulos**. Es
 * la tagline "Software Hotelero all-in-one" hecha imagen en vez de dicha.
 *
 * **El de legibilidad.** No hace falta que entre la pantalla de 1920×1000.
 * Entra el rail con su ítem activo —que es lo que da el contexto— y después la
 * región de contenido, cada una en su plano y a escala legible.
 *
 * ## Los paneles son TRANSCRIPCIÓN
 *
 * Los ocho salen de capturas del PMS real (18 ago 2026). **No se editan**
 * (CLAUDE.md, regla dura #1), salvo tres omisiones deliberadas por el contexto:
 *
 * | Se omite | Por qué |
 * |---|---|
 * | `Admin (interno)` en RMS | Ítem interno de Pxsol, y esto se proyecta en público |
 * | Los paneles personales de Informes ("Mi panelcito", "Mi panel de prueba (luci)") | Ídem |
 * | El banner "Bienvenido a la beta de PXSOL" | Un cartel de beta en el plano que vende el módulo dice lo contrario de lo que se quiere |
 *
 * Y una corrección de datos: **Pxsol IA va sin candado.** En la cuenta
 * capturada aparece bloqueado, y el video no puede mostrar bloqueado justo el
 * módulo que vende (ver `sidebar.ts`).
 *
 * ⚠️ La versión anterior de este archivo tenía los ocho paneles **inferidos de
 * los nombres de región de cada `.dc`**. Cuando llegó la captura real de RMS,
 * de los cuatro ítems que yo había deducido **solo uno existía**: los otros
 * tres eran nombres de región, no de menú. Un panel inventado se ve igual de
 * bien que uno real hasta que lo mira alguien del rubro.
 *
 * Ganchos: `rail-item`, `rail-active`, `rail-tooltip`, `rail-click`,
 * `submenu`, `submenu-group`, `submenu-item`, `submenu-badge`.
 */

/** Ancho del rail, tal como viene de la captura real. */
const RAIL_W = 92;

/** Lo que queda para el panel. */
const PANEL_W = TILE_W - RAIL_W;

const LOGO_ISOTIPO_WHITE = staticFile("ds/pxsol-isotipo-white.svg");

export type PanelItem = {
  readonly label: string;
  readonly icon: IconName;
  /** Badge rojo con número, como el 68 de Consultas o el 1460 de Reservas. */
  readonly badge?: string;
  /** Badge "NUEVO" en rojo. */
  readonly isNew?: boolean;
};

export type RailTarget = {
  /** Label del ítem del rail que queda activo. */
  readonly item: string;
  readonly title: string;
  readonly subtitle?: string;
  /** Encabezado de sección en versalitas. Solo RMS tiene uno. */
  readonly section?: string;
  /**
   * **Los ítems agrupados.** Cada sub-array es un bloque entre separadores.
   *
   * Los separadores no son decoración: son la jerarquía real del panel, y
   * aplanarlos a una lista sola perdería el agrupamiento que el producto usa
   * para ordenar sus funciones.
   */
  readonly groups: readonly (readonly PanelItem[])[];
  /** Cuál queda seleccionado en rojo — el que lleva a la región del beat. */
  readonly activeLabel: string;
};

/**
 * Los ocho paneles, y qué ítem lleva a la región que abre cada beat.
 *
 * El mapeo producto → módulo lo fijó Diseño:
 * PMS→Operaciones · Motor→Reservas · Channel→Reservas · Web→Marketing ·
 * RMS→RMS · CRM→CRM · ERP→Administración y Servicios · Agentes→Pxsol IA.
 */
export const RAIL_TARGET: Readonly<Record<string, RailTarget>> = {
  "p1-pms": {
    item: "Operaciones",
    title: "Operaciones",
    subtitle: "Gestiona check-ins, check-outs, pagos y más.",
    groups: [
      [
        { label: "Panel de Operaciones", icon: "layoutGrid" },
        { label: "Cargar Reserva", icon: "calendarPlus" },
        { label: "Presupuestar", icon: "calculator" },
        { label: "Plano de Ocupación", icon: "grid3x3" },
        { label: "Estado de habitaciones", icon: "bedDouble" },
        { label: "Bloqueos", icon: "calendarX" },
      ],
      [
        { label: "Caja Diaria", icon: "banknote" },
        { label: "Consumos en In House", icon: "martini" },
      ],
      [
        { label: "Tareas", icon: "checkCircle2" },
        { label: "Web Check-In", icon: "logIn" },
        { label: "Inventario Hotel", icon: "packageMinus" },
      ],
    ],
    activeLabel: "Plano de Ocupación",
  },

  "p2-motor": {
    item: "Reservas",
    title: "Reservas",
    groups: [
      [
        { label: "Panel principal", icon: "layoutGrid" },
        { label: "Panel de Reservas", icon: "calendarDays" },
        { label: "Cargar Reserva", icon: "calendarPlus" },
        { label: "Presupuestar", icon: "calculator" },
        { label: "Todas las Res…", icon: "list", badge: "1460" },
      ],
      [
        { label: "Tarifas y Disponibilidad", icon: "calendarRange" },
        { label: "Escenarios", icon: "shuffle" },
        { label: "Plano de Ocupación", icon: "grid3x3" },
        { label: "Promociones y Vouchers", icon: "gift" },
      ],
      [
        { label: "Motor de reservas", icon: "monitor" },
        { label: "Canales de venta", icon: "globe" },
        { label: "Acuerdos de Venta", icon: "fileText" },
      ],
    ],
    activeLabel: "Tarifas y Disponibilidad",
  },

  // Channel entra por el MISMO módulo que el Motor, y eso no es un descuido:
  // es la prueba de que son dos caras de Reservas. Cambia el ítem activo.
  "p4-channel": {
    item: "Reservas",
    title: "Reservas",
    groups: [
      [
        { label: "Panel principal", icon: "layoutGrid" },
        { label: "Panel de Reservas", icon: "calendarDays" },
        { label: "Cargar Reserva", icon: "calendarPlus" },
        { label: "Presupuestar", icon: "calculator" },
        { label: "Todas las Res…", icon: "list", badge: "1460" },
      ],
      [
        { label: "Tarifas y Disponibilidad", icon: "calendarRange" },
        { label: "Escenarios", icon: "shuffle" },
        { label: "Plano de Ocupación", icon: "grid3x3" },
        { label: "Promociones y Vouchers", icon: "gift" },
      ],
      [
        { label: "Motor de reservas", icon: "monitor" },
        { label: "Canales de venta", icon: "globe" },
        { label: "Acuerdos de Venta", icon: "fileText" },
      ],
    ],
    activeLabel: "Canales de venta",
  },

  "p3-web": {
    item: "Marketing",
    title: "Marketing",
    groups: [
      [
        { label: "Panel de Marketing", icon: "layoutGrid" },
        { label: "Contactos", icon: "user" },
        { label: "Promociones y Vouchers", icon: "gift" },
      ],
      [
        { label: "Email Marketing", icon: "mail" },
        { label: "Encuestas", icon: "star" },
        { label: "Plantillas de correo", icon: "fileText" },
        { label: "Plantillas", icon: "fileText" },
      ],
      [
        { label: "Sitio Web", icon: "globe" },
        { label: "Website Editor", icon: "pencil" },
        { label: "Popups Web", icon: "monitor" },
        { label: "Blog", icon: "bookOpen" },
        { label: "SEO", icon: "search" },
        { label: "Gestión de QR y Links", icon: "grid3x3", isNew: true },
      ],
    ],
    activeLabel: "Sitio Web",
  },

  "p5-rms": {
    item: "RMS",
    title: "RMS",
    subtitle: "Revenue Management System",
    section: "RMS PROFESIONAL",
    groups: [
      [
        { label: "Diario", icon: "calendarDays" },
        { label: "Escenarios", icon: "shuffle" },
        { label: "Reglas", icon: "list" },
        { label: "Set competitivo", icon: "users" },
      ],
      [
        { label: "Configuración", icon: "settings" },
        { label: "Planes", icon: "tags" },
      ],
    ],
    activeLabel: "Diario",
  },

  "p6-crm": {
    item: "CRM",
    title: "CRM",
    subtitle:
      "Gestiona todas tus comunicaciones con los huéspedes —chat, consultas y correos— desde un solo lugar.",
    groups: [
      [
        { label: "Panel de Conversaciones", icon: "messageSquare" },
        { label: "Base de Conocimientos", icon: "bookOpen" },
        { label: "Widget web", icon: "monitor" },
      ],
      [
        { label: "Bandeja de Entrada", icon: "inbox" },
        { label: "Cuentas de correo", icon: "mail" },
        { label: "Firmas", icon: "pencil" },
      ],
      [
        { label: "Consultas", icon: "messageCircle", badge: "68" },
        { label: "Registro de Consultas", icon: "history" },
        { label: "Contactos", icon: "user" },
        { label: "Grupos y Eventos", icon: "users", isNew: true },
      ],
    ],
    activeLabel: "Bandeja de Entrada",
  },

  // ERP abre en **Servicios**, no en Administración: la venta del bar pasa por
  // ahí. El plano de la caja, más adelante en el beat, entra por
  // Administración — ver `RAIL_TARGET_SECOND`.
  "p7-erp": {
    item: "Servicios",
    title: "Servicios",
    subtitle: "Servicios del hotel",
    groups: [
      [
        { label: "Plano de Mesa", icon: "grid3x3", isNew: true },
        { label: "Menús", icon: "list" },
      ],
      [
        { label: "Caja Diaria", icon: "banknote" },
        { label: "Consumos en In House", icon: "martini" },
      ],
      [
        { label: "Inventario POS", icon: "packageMinus" },
        { label: "Plano de Mesas (Legacy)", icon: "grid3x3" },
      ],
    ],
    activeLabel: "Consumos en In House",
  },

  // ⚠️ El único que sigue INFERIDO: la captura de esta cuenta muestra Pxsol IA
  // con candado, así que su panel no se pudo ver. Se reemplaza cuando llegue.
  "p8-agentes": {
    item: "Pxsol IA",
    title: "Pxsol IA",
    subtitle: "Tu equipo de agentes",
    groups: [
      [
        { label: "El equipo", icon: "bot" },
        { label: "Conversaciones", icon: "messageCircle" },
      ],
      [
        { label: "Rutinas", icon: "shuffle" },
        { label: "Métricas", icon: "barChart3" },
      ],
    ],
    activeLabel: "El equipo",
  },
};

/**
 * El segundo panel de ERP.
 *
 * El beat cruza dos módulos —la venta se carga en Servicios y el dinero cae en
 * Administración— y ese cruce **es** el argumento del producto. Mostrarlo con
 * un solo panel lo perdería.
 */
export const RAIL_TARGET_SECOND: Readonly<Record<string, RailTarget>> = {
  "p7-erp": {
    item: "Administra…",
    title: "Administración",
    groups: [
      [
        { label: "Facturación", icon: "receipt" },
        { label: "Caja Diaria", icon: "banknote" },
        { label: "Cuentas Recaudadoras", icon: "landmark" },
        { label: "Cuentas Corrientes de…", icon: "fileText" },
      ],
      [
        { label: "Proveedores", icon: "truck" },
        { label: "Inventario Hotel", icon: "packageMinus" },
        { label: "Centro de Costos", icon: "calculator" },
      ],
    ],
    activeLabel: "Cuentas Recaudadoras",
  },
};

/** El panel de una región de rail: el segundo si existe, si no el primero. */
export const railTargetFor = (node: string, region: string): RailTarget =>
  (region === "rail-2" ? RAIL_TARGET_SECOND[node] : undefined) ?? RAIL_TARGET[node];

/** Badge rojo, con número o con la palabra NUEVO. */
const Badge: React.FC<{ readonly text: string }> = ({ text }) => (
  <span
    data-anim="submenu-badge"
    style={{
      fontSize: 11.5,
      fontWeight: 700,
      letterSpacing: ".02em",
      color: "#FFFFFF",
      background: colors.red,
      borderRadius: 100,
      padding: "3px 8px",
      whiteSpace: "nowrap",
      flex: "none",
    }}
  >
    {text}
  </span>
);

/**
 * El rail con su ítem activo y el panel desplegándose.
 *
 * - `hovered` — el tooltip oscuro sobre el ítem del rail, antes del clic
 * - `clicked` — el ítem del rail queda activo **en gris**
 * - `submenuIn` — cuántos ítems del panel ya bajaron
 *
 * ⚠️ **El rojo no va en el rail.** El ítem activo del rail va en gris; el rojo
 * es solo para el ítem seleccionado **dentro** del panel. La primera versión
 * encendía el rail en rojo y era doblemente falso: no es lo que hace el
 * producto, y gastaba el acento de marca en el elemento que menos lo necesita.
 */
export const RailPlane: React.FC<{
  readonly node: string;
  readonly region?: string;
  readonly clicked?: boolean;
  readonly submenuIn?: number;
  readonly showCursor?: boolean;
  readonly hovered?: boolean;
}> = ({ node, region = "rail", clicked = true, submenuIn = 0, showCursor = false, hovered = false }) => {
  const target = railTargetFor(node, region);
  const activeIndex = SIDEBAR_ITEMS.findIndex((i) => i.label === target.item);
  let rendered = 0;

  return (
    <div
      style={{
        ...dcCardSurface,
        width: TILE_W,
        display: "flex",
        overflow: "hidden",
        fontFamily: uiFontFamily,
      }}
    >
      {/* ── El rail ──────────────────────────────────────────────────── */}
      <div
        style={{
          width: RAIL_W,
          background: colors.black,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "16px 0 20px",
          gap: 2,
          flex: "none",
          position: "relative",
        }}
      >
        <Img
          src={LOGO_ISOTIPO_WHITE}
          alt="Pxsol"
          style={{ height: 26, width: "auto", marginBottom: 14 }}
        />

        {SIDEBAR_ITEMS.map((it, i) => {
          const active = i === activeIndex && clicked;
          return (
            <span
              key={it.label}
              data-anim={active ? "rail-active" : "rail-item"}
              style={{
                width: RAIL_W - 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                padding: "8px 0",
                borderRadius: 9,
                // Gris, no rojo. Ver la nota del componente.
                background: active ? "rgba(255,255,255,.14)" : "transparent",
                position: "relative",
              }}
            >
              <Icon name={it.icon} size={19} color="#FFFFFF" />
              <span
                style={{
                  fontSize: 9.5,
                  lineHeight: 1.1,
                  color: active ? "#FFFFFF" : "rgba(255,255,255,.72)",
                  fontWeight: active ? 600 : 400,
                  textAlign: "center",
                }}
              >
                {it.label}
              </span>
              {it.badge ? (
                <span
                  style={{
                    position: "absolute",
                    top: 4,
                    right: 8,
                    fontSize: 8.5,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    background: colors.red,
                    borderRadius: 100,
                    padding: "1px 5px",
                  }}
                >
                  {it.badge}
                </span>
              ) : null}
            </span>
          );
        })}

        {/* El tooltip del producto, antes del clic. Es el gesto de alguien
            recorriendo el rail y encontrando el módulo. */}
        {hovered ? (
          <span
            data-anim="rail-tooltip"
            style={{
              position: "absolute",
              left: RAIL_W - 4,
              top: 40 + 26 + activeIndex * 48 + 12,
              fontSize: 14,
              fontWeight: 500,
              color: "#FFFFFF",
              background: "#2B2B33",
              borderRadius: 8,
              padding: "8px 13px",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(0,0,23,.35)",
              zIndex: 2,
            }}
          >
            {target.item}
          </span>
        ) : null}

        {showCursor ? (
          // El puntero real, dibujado como path.
          //
          // La primera versión lo armaba con `border` en triángulo y rotado
          // 35°, y sobre el ítem activo se leía como un caret "▲" del propio
          // menú. Un elemento decorativo que se confunde con la interfaz es
          // peor que no ponerlo.
          <svg
            data-anim="rail-click"
            width={26}
            height={30}
            viewBox="0 0 26 30"
            style={{
              position: "absolute",
              left: RAIL_W - 34,
              top: 40 + 26 + activeIndex * 48 + 20,
              filter: "drop-shadow(0 2px 3px rgba(0,0,23,.55))",
              zIndex: 3,
            }}
          >
            <path
              d="M2 1 L2 22 L7.5 17 L11 25.5 L15 23.5 L11.5 15.5 L19 15 Z"
              fill="#FFFFFF"
              stroke="#0A0A17"
              strokeWidth={1.4}
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </div>

      {/* ── El panel del módulo ──────────────────────────────────────── */}
      <div
        data-anim="submenu"
        style={{
          width: PANEL_W,
          padding: "18px 16px 22px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "0 8px" }}>
          <span style={{ fontSize: 21, fontWeight: 700, color: "#0A0A0A", flex: 1 }}>
            {target.title}
          </span>
          {/* La flecha de cerrar del panel real. */}
          <Icon name="chevronLeft" size={18} color="#999999" />
        </div>

        {target.subtitle ? (
          <span
            style={{
              fontSize: 14,
              lineHeight: 1.35,
              color: "#555555",
              padding: "5px 8px 0",
            }}
          >
            {target.subtitle}
          </span>
        ) : null}

        {target.section ? (
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 700,
              letterSpacing: ".09em",
              color: "#999999",
              padding: "18px 8px 6px",
            }}
          >
            {target.section}
          </span>
        ) : null}

        {target.groups.map((group, gi) => (
          <div
            key={gi}
            data-anim="submenu-group"
            style={{
              display: "flex",
              flexDirection: "column",
              // Los separadores son jerarquía, no adorno: agrupan las
              // funciones como las agrupa el producto.
              borderTop: gi === 0 ? "none" : "1px solid rgba(0,0,23,.09)",
              marginTop: gi === 0 ? (target.section ? 0 : 12) : 8,
              paddingTop: gi === 0 ? 0 : 8,
            }}
          >
            {group.map((it) => {
              const shown = rendered < submenuIn;
              rendered++;
              if (!shown) return null;
              const active = it.label === target.activeLabel;
              return (
                <span
                  key={it.label}
                  data-anim="submenu-item"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 15.5,
                    color: active ? "#FFFFFF" : "#2B2B33",
                    fontWeight: active ? 600 : 400,
                    // El rojo, a ancho completo del panel, solo acá.
                    background: active ? colors.red : "transparent",
                    borderRadius: 9,
                    padding: "10px 9px",
                  }}
                >
                  <Icon name={it.icon} size={17} color={active ? "#FFFFFF" : "#555555"} />
                  <span style={{ flex: 1, minWidth: 0 }}>{it.label}</span>
                  {it.badge ? <Badge text={it.badge} /> : null}
                  {it.isNew ? <Badge text="NUEVO" /> : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Cuántos ítems tiene un panel, para cronometrar el despliegue. */
export const panelItemCount = (node: string, region: string): number =>
  railTargetFor(node, region).groups.reduce((a, g) => a + g.length, 0);

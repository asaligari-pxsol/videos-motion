import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { dcCardSurface } from "./dcSurface";
import { SIDEBAR_ITEMS } from "./sidebar";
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
// ═════════════════════════════════════════════════════════════════════════
// La geometría de la tarjeta apaisada
// ═════════════════════════════════════════════════════════════════════════

/**
 * **El ancho de la tarjeta.** Lo lee `regions.ts`, que es la única otra fuente
 * que necesita saberlo.
 *
 * 840 sale de `framing.ts`, no de una preferencia: a cuerpo 16 el piso de
 * legibilidad pide zoom ≥ 1,875, y a 840 de ancho el zoom queda en **2,00**
 * exactos con el cuerpo en 32 px. El máximo posible son 896; 840 deja aire.
 */
export const RAIL_CARD_W = 840;

/**
 * **El alto de la tarjeta.**
 *
 * A 840 de ancho el zoom es 2,00, así que el alto no puede pasar de
 * `940 / 2,00 = 470` sin que el eje vertical empiece a mandar y baje la
 * legibilidad. Es el techo, no una elección.
 *
 * ⚠️ **Derivado del CSS, confirmado sobre un still.** El repo ya se quemó con
 * esto: el modelo daba 533 px para `PmsOccupancyTile` contra los 610 medidos,
 * 13 % de error. Si el alto real se pasa de 470, lo que se corrige es el
 * contenido —bajar el paso del panel, mover un grupo de columna—, nunca este
 * número, porque subirlo devuelve el recorte.
 */
export const RAIL_CARD_H = 470;

/** Lo que queda para el panel, a la derecha del rail. */
const PANEL_W = RAIL_CARD_W - RAIL_W;

// ── Geometría del ítem del rail ──────────────────────────────────────────
//
// Los cinco números de abajo son los MISMOS que usa el JSX del ítem. Viven
// acá como constantes y no inline porque el desplazamiento del rail se
// calcula con ellos: si alguien cambia el padding en el JSX y el cálculo
// sigue con el número viejo, el ítem activo se va de la ventana sin que
// ningún chequeo lo note.

const RAIL_ITEM_PAD_V = 8;
const RAIL_ICON = 19;
const RAIL_ITEM_GAP_IN = 3;
const RAIL_LABEL_SIZE = 9.5;
const RAIL_LABEL_LH = 1.1;

/** Alto de un ítem del rail. */
const RAIL_ITEM_H =
  RAIL_ITEM_PAD_V * 2 + RAIL_ICON + RAIL_ITEM_GAP_IN + RAIL_LABEL_SIZE * RAIL_LABEL_LH;

/** Separación entre ítems (el `gap` de la columna). */
const RAIL_ITEM_GAP = 2;

const RAIL_PITCH = RAIL_ITEM_H + RAIL_ITEM_GAP;

const RAIL_PAD_TOP = 16;
const RAIL_PAD_BOTTOM = 20;
/** El isotipo y su margen inferior. */
const RAIL_LOGO_BLOCK = 26 + 14;

/** El alto visible para los ítems, una vez descontado el cromo del rail. */
const RAIL_VIEWPORT = RAIL_CARD_H - RAIL_PAD_TOP - RAIL_PAD_BOTTOM - RAIL_LOGO_BLOCK;

/** Aire mínimo entre el ítem activo y el borde de abajo, cuando hay que desplazar. */
const RAIL_BREATH = 12;

/**
 * **Cuánto se desplaza la lista del rail para que el ítem activo se vea.**
 *
 * El rail mide ~578 px con sus diez ítems y la tarjeta deja 394: sobran ~108,
 * o sea que el sidebar **se corta contra el borde de la tarjeta**. Es la misma
 * figura que `framing.ts` defendía con el `focusH` —*"cortado por el borde se
 * lee como una interfaz que sigue más allá"*— pero ahora el corte lo hace la
 * tarjeta y no la cámara, así que el panel entra entero.
 *
 * ## Por qué casi siempre devuelve 0
 *
 * Medido sobre los nueve planos: **ocho tienen su ítem activo entre los
 * índices 0 y 6**, y esos entran enteros sin mover nada. El noveno es
 * `p8-agentes`, cuyo ítem es **Pxsol IA (índice 8)** y cae completo por debajo
 * del corte.
 *
 * Decisión: desplazar sólo ese. Nueve planos con el rail en la misma
 * posición se leen como el mismo producto, así que el desplazamiento se reserva
 * para el único caso donde no desplazar significaría abrir el beat de Agentes
 * de IA con un rail **sin Pxsol IA a la vista** — el módulo que ese beat existe
 * para vender. Es la misma razón por la que `sidebar.ts` le sacó el candado.
 *
 * Y no hay una constante que sirva para los nueve: la ventana muestra 7,8
 * ítems y los activos van del 0 al 8, o sea nueve posiciones. Cualquier valor
 * distinto de 0 dejaría afuera a CRM o a Reservas.
 */
export const railScrollFor = (activeIndex: number): number => {
  const n = SIDEBAR_ITEMS.length;
  const total = n * RAIL_ITEM_H + (n - 1) * RAIL_ITEM_GAP;
  const maxScroll = Math.max(0, total - RAIL_VIEWPORT);
  const activeBottom = activeIndex * RAIL_PITCH + RAIL_ITEM_H;
  const need = activeBottom + RAIL_BREATH - RAIL_VIEWPORT;
  return Math.min(Math.max(0, need), maxScroll);
};

/**
 * **Dónde parte el panel en dos columnas.** Devuelve cuántos grupos van a la
 * izquierda.
 *
 * El corte es **contiguo** —grupos 0..k−1 a la izquierda, k..n a la derecha—
 * para que el orden de lectura siga siendo arriba-abajo, izquierda-derecha. Y
 * **nunca parte un grupo**: los separadores del panel son la jerarquía real del
 * producto, no adorno, así que un grupo cortado a la mitad inventaría una
 * agrupación que el producto no tiene.
 *
 * Balancea por **cantidad de ítems** y no por píxeles a propósito: todos los
 * ítems del panel miden lo mismo, así que el reparto por conteo es exacto y no
 * se desincroniza si cambia el CSS. Verificado contra los nueve paneles: el
 * corte contiguo coincide con el óptimo global en los nueve.
 */
export const panelSplitAt = (groups: readonly (readonly PanelItem[])[]): number => {
  if (groups.length < 2) return groups.length;
  let best = 1;
  let bestMax = Infinity;
  for (let k = 1; k < groups.length; k++) {
    const left = groups.slice(0, k).reduce((a, g) => a + g.length, 0);
    const right = groups.slice(k).reduce((a, g) => a + g.length, 0);
    const max = Math.max(left, right);
    if (max < bestMax) {
      bestMax = max;
      best = k;
    }
  }
  return best;
};

/** Un grupo del panel con el índice original de cada ítem, para la cascada. */
type OrdGroup = readonly { readonly it: PanelItem; readonly ord: number }[];

/**
 * Una columna del panel.
 *
 * El `ord` de cada ítem es su posición en el **orden original** del panel, no
 * en el orden de renderizado. Así la cascada de `submenuIn` entra exactamente
 * con los mismos tiempos que antes del reflow, y `cameraPath.ts` no se toca.
 */
const PanelColumn: React.FC<{
  readonly groups: readonly OrdGroup[];
  readonly submenuIn: number;
  readonly activeLabel: string;
}> = ({ groups, submenuIn, activeLabel }) => (
  <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
    {groups.map((group, gi) => (
      <div
        key={gi}
        data-anim="submenu-group"
        style={{
          display: "flex",
          flexDirection: "column",
          // Los separadores son jerarquía, no adorno: agrupan las funciones
          // como las agrupa el producto.
          borderTop: gi === 0 ? "none" : "1px solid rgba(0,0,23,.09)",
          marginTop: gi === 0 ? 0 : 8,
          paddingTop: gi === 0 ? 0 : 8,
        }}
      >
        {group.map(({ it, ord }) => {
          if (ord >= submenuIn) return null;
          const active = it.label === activeLabel;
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
                // El rojo, a ancho completo de la columna, solo acá.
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
);

/**
 * El rail con su ítem activo y el panel desplegándose, **en apaisado**.
 *
 * - `hovered` — el tooltip oscuro sobre el ítem del rail, antes del clic
 * - `clicked` — el ítem del rail queda activo **en gris**
 * - `submenuIn` — cuántos ítems del panel ya bajaron
 *
 * ## La forma: 840 × 470, rail a la izquierda y panel al lado
 *
 * Un sidebar es alto y angosto por naturaleza, así que en un cuadro apaisado no
 * hay recorte de cámara que lo salve: la versión vertical medía 420×1020 y la
 * cámara encuadraba los primeros 501 px, o sea que **nunca se veía la mitad de
 * abajo del panel**. Era el peor recorte del video —50,9 %— repetido en nueve
 * de las treinta y dos regiones.
 *
 * Acá la tarjeta tiene la proporción del cuadro y entra entera. Lo único que se
 * corta es el rail, contra el borde de su propia tarjeta, que es lo que le pasa
 * a un sidebar en un viewport bajo. Ver `railScrollFor()`.
 *
 * ## El panel va en dos columnas, y las columnas son sus grupos
 *
 * No es un layout inventado: los separadores del panel **ya son** la jerarquía
 * del producto, y en vertical se dibujaban como filetes horizontales. En
 * apaisado pasan a ser la calle entre columnas. La misma información, el mismo
 * agrupamiento, girado. Ver `panelSplitAt()`.
 *
 * Cada columna mide 350 px contra los 328 de la versión vertical, así que las
 * etiquetas largas —"Tarifas y Disponibilidad", "Plano de Mesas (Legacy)"—
 * quedan más holgadas que antes, no más apretadas.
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
  const scroll = railScrollFor(activeIndex);

  // Cada ítem con su posición en el orden original del panel. Es lo que hace
  // que la cascada de `submenuIn` sobreviva al reparto en columnas.
  let ord = 0;
  const ordered: readonly OrdGroup[] = target.groups.map((g) =>
    g.map((it) => ({ it, ord: ord++ })),
  );
  const splitAt = panelSplitAt(target.groups);

  return (
    <div
      style={{
        ...dcCardSurface,
        width: RAIL_CARD_W,
        height: RAIL_CARD_H,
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
          // Sin padding arriba: lo lleva la banda del isotipo. Si el rail lo
          // llevara acá quedaría una franja de 16px por encima de la máscara, y
          // ahí asomaba el badge rojo del primer ítem al desplazar.
          padding: `0 0 ${RAIL_PAD_BOTTOM}px`,
          flex: "none",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* El isotipo queda fijo y los ítems se deslizan POR DEBAJO.
            ⚠️ **La banda opaca no es decorativa: es la máscara.** Un `<Img>`
            suelto no tapa nada, así que el primer ítem del rail se veía por
            detrás y alrededor del logo en cuanto había desplazamiento — pasaba
            en `p8-agentes`, con el badge de CRM asomando sobre el isotipo. La
            banda lleva el negro del rail y se estira a todo su ancho, así que
            un ítem que sube desaparece detrás como en una lista scrolleada de
            verdad. */}
        <div
          style={{
            alignSelf: "stretch",
            display: "flex",
            justifyContent: "center",
            background: colors.black,
            paddingTop: RAIL_PAD_TOP,
            paddingBottom: 14,
            flex: "none",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Img src={LOGO_ISOTIPO_WHITE} alt="Pxsol" style={{ height: 26, width: "auto" }} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: RAIL_ITEM_GAP,
            flex: 1,
            minHeight: 0,
            alignSelf: "stretch",
            transform: `translateY(${-scroll}px)`,
          }}
        >
          {SIDEBAR_ITEMS.map((it, i) => {
            const active = i === activeIndex && clicked;
            return (
              <span
                key={it.label}
                data-anim={active ? "rail-active" : "rail-item"}
                style={{
                  width: RAIL_W - 12,
                  flex: "none",
                  alignSelf: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: RAIL_ITEM_GAP_IN,
                  padding: `${RAIL_ITEM_PAD_V}px 0`,
                  borderRadius: 9,
                  // Gris, no rojo. Ver la nota del componente.
                  background: active ? "rgba(255,255,255,.14)" : "transparent",
                  position: "relative",
                }}
              >
                <Icon name={it.icon} size={RAIL_ICON} color="#FFFFFF" />
                <span
                  style={{
                    fontSize: RAIL_LABEL_SIZE,
                    lineHeight: RAIL_LABEL_LH,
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
        </div>

        {/* El tooltip del producto, antes del clic. Es el gesto de alguien
            recorriendo el rail y encontrando el módulo. Sigue al
            desplazamiento, porque señala a un ítem concreto. */}
        {hovered ? (
          <span
            data-anim="rail-tooltip"
            style={{
              position: "absolute",
              left: RAIL_W - 4,
              top: RAIL_PAD_TOP + RAIL_LOGO_BLOCK + activeIndex * RAIL_PITCH + 12 - scroll,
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
              top: RAIL_PAD_TOP + RAIL_LOGO_BLOCK + activeIndex * RAIL_PITCH + 20 - scroll,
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
          minWidth: 0,
        }}
      >
        {/* La cabecera ocupa las dos columnas. */}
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

        <div
          style={{
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
            marginTop: target.section ? 0 : 12,
          }}
        >
          <PanelColumn
            groups={ordered.slice(0, splitAt)}
            submenuIn={submenuIn}
            activeLabel={target.activeLabel}
          />
          <PanelColumn
            groups={ordered.slice(splitAt)}
            submenuIn={submenuIn}
            activeLabel={target.activeLabel}
          />
        </div>
      </div>
    </div>
  );
};

/** Cuántos ítems tiene un panel, para cronometrar el despliegue. */
export const panelItemCount = (node: string, region: string): number =>
  railTargetFor(node, region).groups.reduce((a, g) => a + g.length, 0);

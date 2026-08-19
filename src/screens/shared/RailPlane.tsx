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
 * Cada beat de producto abre acá: la cámara llega al rail de Pxsol, el cursor
 * hace clic en el ítem del módulo, el ítem se ilumina en rojo y se despliega su
 * panel. Recién después la cámara entra al área de contenido.
 *
 * ## Por qué esto arregla dos problemas a la vez
 *
 * **El narrativo.** Ocho pantallas sueltas se leen como ocho productos; el
 * mismo rail antes de cada una se lee como **un sistema con ocho módulos**. Es
 * la tagline "Software Hotelero all-in-one" hecha imagen en vez de dicha, y no
 * cuesta un plano extra: cuesta el que antes se gastaba en el nombre gigante.
 *
 * **El de legibilidad.** No hace falta que entre la pantalla de 1920×1000.
 * Entra el rail con su ítem activo —que es lo que da el contexto— y después la
 * región de contenido, cada una en su plano y a escala legible.
 *
 * ## El encuadre corta el sidebar por el borde
 *
 * A propósito, y está en `framing.ts` como `focusH`. Un sidebar que entra
 * completo, flotando, con la mitad de abajo en blanco, no se lee como sidebar:
 * se lee como una tarjeta a medio llenar. Cortado por el borde del cuadro se
 * lee como lo que es, una interfaz que sigue más allá.
 *
 * ## El ancho no es una preferencia
 *
 * Rail 92 + panel 328 = **420**, que es `TILE_W`. A ese ancho el zoom que
 * calcula `framing.ts` da 2,0 y el cuerpo de 16px sale a 32px en cuadro. Si el
 * panel fuera más ancho, el zoom bajaría y el texto dejaría de leerse.
 *
 * Ganchos: `rail-item`, `rail-active`, `rail-click`, `submenu`, `submenu-item`.
 */

/** Ancho del rail, tal como viene de la captura real. */
const RAIL_W = 92;

/** Lo que queda para el panel. */
const PANEL_W = TILE_W - RAIL_W;

const LOGO_ISOTIPO_WHITE = staticFile("ds/pxsol-isotipo-white.svg");

export type RailTarget = {
  /** Label del ítem del rail que se enciende. */
  readonly item: string;
  /** Título del panel. */
  readonly title: string;
  /** Bajada del panel. */
  readonly subtitle: string;
  /** Encabezado de sección, en versalitas. */
  readonly section: string;
  readonly items: readonly { readonly label: string; readonly icon: IconName }[];
  /**
   * `true` solo si el panel salió de una **captura del PMS real**.
   *
   * Los que están en `false` son inferidos de los nombres de región del `.dc`
   * y **no son transcripción**. La diferencia importa: cuando llegó la captura
   * real de RMS, de los cuatro ítems que yo había inferido solo uno existía —
   * los otros tres eran nombres de región, no de menú. Un panel inventado se
   * ve exactamente igual de bien que uno real hasta que alguien del rubro lo
   * mira.
   */
  readonly verified: boolean;
};

/**
 * Qué ítem del rail enciende cada producto, y qué cuelga de él.
 *
 * ⚠️ Solo **RMS está verificado** contra el PMS real (18 ago 2026). Los otros
 * siete están marcados `verified: false` y se reemplazan cuando lleguen sus
 * capturas.
 */
export const RAIL_TARGET: Readonly<Record<string, RailTarget>> = {
  // ⚠️ INFERIDO — nombres de región del `.dc`, no ítems de menú capturados.
  "p1-pms": {
    item: "Operaciones",
    title: "Operaciones",
    subtitle: "Gestión diaria del hotel",
    section: "OPERACIÓN",
    items: [
      { label: "Plano de ocupación", icon: "grid3x3" },
      { label: "Check-in del día", icon: "logIn" },
      { label: "Check-out del día", icon: "logOut" },
      { label: "Limpieza", icon: "shirt" },
      { label: "Mantenimiento", icon: "settings" },
    ],
    verified: false,
  },
  // ⚠️ INFERIDO
  "p2-motor": {
    item: "Reservas",
    title: "Reservas",
    subtitle: "Tarifas, cupos y motor directo",
    section: "VENTA DIRECTA",
    items: [
      { label: "Tarifas y Disponibilidad", icon: "calendarRange" },
      { label: "Escenarios", icon: "shuffle" },
      { label: "Promociones y Vouchers", icon: "gift" },
      { label: "Motor de Reservas", icon: "monitor" },
      { label: "Reservas del día", icon: "calendarDays" },
      { label: "Nueva reserva", icon: "calendarPlus" },
    ],
    verified: false,
  },
  // ⚠️ INFERIDO
  "p3-web": {
    item: "Marketing",
    title: "Marketing",
    subtitle: "Sitio, contenido y campañas",
    section: "PRESENCIA",
    items: [
      { label: "Gestor de sitios", icon: "layoutGrid" },
      { label: "Editor de blogs", icon: "bookOpen" },
      { label: "PX Ads", icon: "megaphone" },
      { label: "Analytics", icon: "barChart3" },
    ],
    verified: false,
  },
  // ⚠️ INFERIDO
  "p4-channel": {
    item: "Reservas",
    title: "Channel Manager",
    subtitle: "Un cambio, todos los canales",
    section: "DISTRIBUCIÓN",
    items: [
      { label: "Canales de venta", icon: "globe" },
      { label: "Sincronizar masivamente", icon: "calendarSync" },
      { label: "Tarifas y Disponibilidad", icon: "calendarRange" },
      { label: "Mapeo de habitaciones", icon: "shuffle" },
    ],
    verified: false,
  },

  // ── RMS · VERIFICADO contra el PMS real (18 ago 2026) ─────────────────
  //
  // Dos ajustes deliberados a la captura, los dos por el contexto del video:
  //
  // - **"Admin (interno)" no va.** Es un ítem interno de Pxsol y esto se
  //   proyecta en público en el stand
  // - **El banner "Bienvenido a la beta de PXSOL" no va.** Un cartel de beta
  //   en el plano que vende el módulo dice lo contrario de lo que se quiere
  //
  // Lo que yo había inferido antes —"Pace de revenue", "Tarifa sugerida",
  // "Grilla de decisión"— eran nombres de **región del `.dc`**, no ítems del
  // menú. Solo "Diario" coincidía.
  "p5-rms": {
    item: "RMS",
    title: "RMS",
    subtitle: "Revenue Management System",
    section: "RMS PROFESIONAL",
    items: [
      { label: "Diario", icon: "calendarDays" },
      { label: "Escenarios", icon: "shuffle" },
      { label: "Reglas", icon: "list" },
      { label: "Set competitivo", icon: "users" },
      { label: "Configuración", icon: "settings" },
      { label: "Planes", icon: "tags" },
    ],
    verified: true,
  },

  // ⚠️ INFERIDO
  "p6-crm": {
    item: "CRM",
    title: "CRM",
    subtitle: "Todas las consultas, una bandeja",
    section: "RELACIÓN CON EL HUÉSPED",
    items: [
      { label: "Bandeja de entrada", icon: "inbox" },
      { label: "Plantillas", icon: "fileText" },
      { label: "Contactos", icon: "user" },
      { label: "Casos cerrados", icon: "checkCircle2" },
    ],
    verified: false,
  },
  // ⚠️ INFERIDO
  "p7-erp": {
    item: "Administra…",
    title: "Administración",
    subtitle: "Caja, stock y facturación",
    section: "ADMINISTRACIÓN",
    items: [
      { label: "Caja Diaria", icon: "landmark" },
      { label: "Proveedores", icon: "truck" },
      { label: "Facturación", icon: "receipt" },
      { label: "Punto de venta", icon: "store" },
      { label: "Inventario", icon: "packageMinus" },
    ],
    verified: false,
  },
  // ⚠️ INFERIDO
  "p8-agentes": {
    item: "Pxsol IA",
    title: "Pxsol IA",
    subtitle: "Tu equipo de agentes",
    section: "AGENTES",
    items: [
      { label: "El equipo", icon: "bot" },
      { label: "Conversaciones", icon: "messageCircle" },
      { label: "Rutinas", icon: "shuffle" },
      { label: "Métricas", icon: "barChart3" },
    ],
    verified: false,
  },
};

/**
 * El rail con su ítem encendido y el panel desplegándose.
 *
 * - `clicked` — el ítem del rail pasa a rojo. Es el gesto: alguien entró
 * - `submenuIn` — cuántos ítems del panel ya bajaron
 * - `showCursor` — el puntero, apoyado sobre el ítem activo
 */
export const RailPlane: React.FC<{
  readonly node: string;
  readonly clicked?: boolean;
  readonly submenuIn?: number;
  readonly showCursor?: boolean;
}> = ({ node, clicked = true, submenuIn = 0, showCursor = false }) => {
  const target = RAIL_TARGET[node];
  const activeIndex = SIDEBAR_ITEMS.findIndex((i) => i.label === target.item);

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
          const active = i === activeIndex;
          const on = active && clicked;
          return (
            <span
              key={it.label}
              data-anim={on ? "rail-active" : "rail-item"}
              style={{
                width: RAIL_W - 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                padding: "8px 0",
                borderRadius: 9,
                // El rojo del ítem activo es el acento de marca haciendo de
                // acento: un solo elemento encendido sobre grafito (§2).
                background: on ? colors.red : active ? "rgba(255,255,255,.12)" : "transparent",
                position: "relative",
              }}
            >
              <Icon name={it.icon} size={19} color="#FFFFFF" />
              <span
                style={{
                  fontSize: 9.5,
                  lineHeight: 1.1,
                  color: on ? "#FFFFFF" : "rgba(255,255,255,.72)",
                  fontWeight: on ? 600 : 400,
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

        {showCursor ? (
          // El puntero real, dibujado como path.
          //
          // La primera versión lo armaba con `border` en triángulo y rotado
          // 35°, y sobre el ítem encendido se leía como un caret "▲" del
          // propio menú. Un elemento decorativo que se confunde con la
          // interfaz es peor que no ponerlo.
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
      {/*
        Título, bajada y encabezado de sección: es la jerarquía real del panel
        del PMS, y de paso es lo que hace que el plano no se lea vacío. La
        primera versión tenía solo el título y una lista suelta.
      */}
      <div
        data-anim="submenu"
        style={{
          width: PANEL_W,
          padding: "20px 18px 24px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span style={{ fontSize: 21, fontWeight: 700, color: "#0A0A0A", padding: "0 8px" }}>
          {target.title}
        </span>
        <span style={{ fontSize: 15, color: "#555555", padding: "3px 8px 0" }}>
          {target.subtitle}
        </span>

        <span
          style={{
            fontSize: 12.5,
            fontWeight: 700,
            letterSpacing: ".09em",
            color: "#999999",
            padding: "22px 8px 8px",
          }}
        >
          {target.section}
        </span>

        {target.items.slice(0, submenuIn).map((s, i) => {
          const active = i === 0;
          return (
            <span
              key={s.label}
              data-anim="submenu-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                fontSize: 16,
                color: active ? "#FFFFFF" : "#2B2B33",
                fontWeight: active ? 600 : 400,
                // El activo va en rojo y a ancho completo del panel, como en
                // la captura.
                background: active ? colors.red : "transparent",
                borderRadius: 9,
                padding: "11px 10px",
              }}
            >
              <Icon name={s.icon} size={18} color={active ? "#FFFFFF" : "#555555"} />
              {s.label}
            </span>
          );
        })}
      </div>
    </div>
  );
};

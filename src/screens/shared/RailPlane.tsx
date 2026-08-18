import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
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
 * submenú. Recién después la cámara entra al área de contenido.
 *
 * ## Por qué esto arregla dos problemas a la vez
 *
 * **El narrativo.** Ocho pantallas sueltas se leen como ocho productos; el
 * mismo rail antes de cada una se lee como **un sistema con ocho módulos**. Es
 * la tagline "Software Hotelero all-in-one" hecha imagen en vez de dicha, y no
 * cuesta un plano extra por producto: cuesta el plano que antes se gastaba en
 * el nombre gigante.
 *
 * **El de legibilidad.** No hace falta que entre la pantalla completa de
 * 1920×1000. Entra el rail con su ítem activo —que es lo que da el contexto— y
 * después la región de contenido a escala legible, cada una en su plano.
 *
 * ## El ancho no es una preferencia
 *
 * Rail 92 + submenú 328 = **420**, que es `TILE_W`. A ese ancho el zoom que
 * calcula `framing.ts` da 2,0 y el cuerpo de 16px sale a 32px en cuadro. Si el
 * submenú fuera más ancho, el zoom bajaría y el texto dejaría de leerse: el
 * ancho está atado al mínimo de legibilidad, no al gusto.
 *
 * Ganchos: `rail-item`, `rail-active`, `rail-click`, `submenu`, `submenu-item`.
 */

/** Ancho del rail, tal como viene de la captura real. */
const RAIL_W = 92;

/** Lo que queda para el submenú. */
const SUBMENU_W = TILE_W - RAIL_W;

const LOGO_ISOTIPO_WHITE = staticFile("ds/pxsol-isotipo-white.svg");

/**
 * Qué ítem del rail enciende cada producto, y qué cuelga de él.
 *
 * Los submenús salen de las capturas reales del sidebar expandido. El de
 * Reservas es el que trae los 11 ítems; los demás son más cortos, y eso
 * también es fiel: no todos los módulos tienen la misma profundidad.
 */
export const RAIL_TARGET: Readonly<
  Record<string, { readonly item: string; readonly submenu: readonly string[] }>
> = {
  "p1-pms": {
    item: "Operaciones",
    submenu: ["Plano de ocupación", "Check-in del día", "Check-out del día", "Limpieza", "Mantenimiento"],
  },
  "p2-motor": {
    item: "Reservas",
    submenu: [
      "Tarifas y Disponibilidad",
      "Escenarios",
      "Promociones y Vouchers",
      "Motor de Reservas",
      "Reservas del día",
      "Nueva reserva",
    ],
  },
  "p3-web": {
    item: "Marketing",
    submenu: ["Gestor de sitios", "Editor de blogs", "PX Ads", "Analytics"],
  },
  "p4-channel": {
    item: "Reservas",
    submenu: ["Canales de venta", "Sincronizar masivamente", "Tarifas y Disponibilidad", "Mapeo de habitaciones"],
  },
  "p5-rms": {
    item: "RMS",
    submenu: ["Diario", "Pace de revenue", "Tarifa sugerida", "Grilla de decisión"],
  },
  "p6-crm": {
    item: "CRM",
    submenu: ["Bandeja de entrada", "Plantillas", "Contactos", "Casos cerrados"],
  },
  "p7-erp": {
    item: "Administra…",
    submenu: ["Caja Diaria", "Proveedores", "Facturación", "Punto de venta", "Inventario"],
  },
  "p8-agentes": {
    item: "Pxsol IA",
    submenu: ["El equipo", "Conversaciones", "Rutinas", "Métricas"],
  },
};

/**
 * El rail con su ítem encendido y el submenú desplegándose.
 *
 * - `clicked` — el ítem pasa a rojo. Es el gesto: alguien entró al módulo
 * - `submenuIn` — cuántos ítems del submenú ya bajaron
 * - `cursor` — dónde está el puntero, 0..1 sobre la altura del rail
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
        <Img src={LOGO_ISOTIPO_WHITE} alt="Pxsol" style={{ height: 26, width: "auto", marginBottom: 14 }} />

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
          // propio menú, no como un cursor. Un elemento decorativo que se
          // confunde con la interfaz es peor que no ponerlo.
          <svg
            data-anim="rail-click"
            width={26}
            height={30}
            viewBox="0 0 26 30"
            style={{
              position: "absolute",
              // Apoyado sobre el borde derecho del rail, mordiendo el ítem:
              // así se lee que el clic fue ahí y no al lado.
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

      {/* ── El submenú ───────────────────────────────────────────────── */}
      <div
        data-anim="submenu"
        style={{
          width: SUBMENU_W,
          padding: "20px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <span
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: "#0A0A0A",
            padding: "0 10px 10px",
          }}
        >
          {target.item}
        </span>

        {target.submenu.slice(0, submenuIn).map((s, i) => (
          <span
            key={s}
            data-anim="submenu-item"
            style={{
              fontSize: 16,
              color: i === 0 ? "#0A0A0A" : "#555555",
              fontWeight: i === 0 ? 600 : 400,
              background: i === 0 ? "#F2F2F4" : "transparent",
              borderRadius: 9,
              padding: "11px 10px",
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
};

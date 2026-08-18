import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";

/**
 * **El rail con un submenú desplegado.**
 *
 * Transpilado de la región de sidebar expandido de
 * `assets/claude-design/03 Channel Manager.dc.html`, pero **vive en
 * `shared/`**: el submenú de Reservas es el mismo en los ocho productos, y es
 * el que contiene la mitad de los módulos que el video muestra —Tarifas y
 * Disponibilidad, Plano de Ocupación, Motor de reservas, Canales de venta.
 *
 * Sirve para animar **la navegación**: el rail se expande y el cursor baja
 * hasta el módulo del beat. Es lo que conecta un producto con el siguiente sin
 * salir del sistema — el argumento "all-in-one" a escala de UI.
 *
 * Ganchos: `submenu-panel`, `submenu-item`, `nav-tooltip`.
 */

export type SubmenuItem = {
  readonly label: string;
  readonly icon: IconName;
  readonly badge: string;
};

/** Los 11 ítems reales del menú de Reservas. */
export const RESERVAS_SUBMENU: readonly SubmenuItem[] = [
  { label: "Cargar Reserva", icon: "home", badge: "" },
  { label: "Presupuestar", icon: "calculator", badge: "" },
  { label: "Todas las Reservas", icon: "calendarRange", badge: "8" },
  { label: "Tarifas y Disponibilidad", icon: "calendar", badge: "" },
  { label: "Escenarios", icon: "dollarSign", badge: "" },
  { label: "Plano de Ocupación", icon: "calendarDays", badge: "" },
  { label: "Promociones y Vouchers", icon: "gift", badge: "" },
  { label: "Motor de reservas", icon: "cloud", badge: "" },
  { label: "Canales de venta", icon: "plane", badge: "" },
  { label: "Acuerdos de Venta", icon: "layoutGrid", badge: "" },
];

export const AppSidebarExpanded: React.FC<{
  /** Cuál ítem está resaltado. Por defecto, el del beat de Channel. */
  readonly activeLabel?: string;
  /** Hasta qué ítem se reveló el panel, para animar el despliegue. */
  readonly revealed?: number;
}> = ({ activeLabel = "Canales de venta", revealed = RESERVAS_SUBMENU.length }) => (
  <div
    data-anim="submenu-panel"
    style={{
      width: 320,
      background: "#141414",
      borderRadius: 16,
      padding: "18px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      fontFamily: uiFontFamily,
    }}
  >
    <span
      style={{
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: ".08em",
        color: "#777",
        padding: "4px 12px 10px",
      }}
    >
      RESERVAS
    </span>
    {RESERVAS_SUBMENU.slice(0, revealed).map((s) => {
      const active = s.label === activeLabel;
      return (
        <div
          key={s.label}
          data-anim="submenu-item"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 12px",
            borderRadius: 10,
            background: active ? "rgba(255,255,255,.14)" : "transparent",
          }}
        >
          <Icon name={s.icon} size={18} color="#fff" />
          <span
            style={{
              fontSize: 16,
              fontWeight: active ? 600 : 400,
              color: "#fff",
              whiteSpace: "nowrap",
              flex: 1,
            }}
          >
            {s.label}
          </span>
          {s.badge ? (
            <span
              data-anim="nav-badge"
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#fff",
                background: "#D20A11",
                borderRadius: 100,
                padding: "2px 8px",
              }}
            >
              {s.badge}
            </span>
          ) : null}
        </div>
      );
    })}
  </div>
);

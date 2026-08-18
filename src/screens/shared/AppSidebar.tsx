import { Icon } from "../pms/icons";
import { SIDEBAR_ITEMS, sidebarItemBg } from "./sidebar";

/**
 * El rail lateral oscuro de Pxsol, de 108 px.
 *
 * **Es el mismo en los ocho productos**, verificado contra las tres capturas
 * reales de `assets/capturas/`. Lo único que cambia entre pantallas es cuál
 * ítem está activo — por eso `activeLabel` es prop y no dato.
 *
 * Que sea un solo componente no es prolijidad: es lo que hace que las ocho
 * pantallas se lean como partes del mismo sistema en vez de capturas sueltas,
 * que es literalmente el argumento del video. Y que un error acá — como los
 * candados que mostraban Pxsol IA bloqueado — se arregle una vez y no ocho.
 *
 * Ganchos: `pms-sidebar` en el contenedor, `nav-item` por ítem, `nav-badge`
 * en los contadores (`docs/08-ganchos.md`).
 */
export const AppSidebar: React.FC<{
  /** Label del ítem resaltado. Ver `activeItemFor()` en `sidebar.ts`. */
  readonly activeLabel: string;
}> = ({ activeLabel }) => {
  return (
    <nav
      data-anim="pms-sidebar"
      style={{
        gridColumn: 1,
        gridRow: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        padding: "8px 0",
      }}
    >
      {SIDEBAR_ITEMS.map((n) => (
        <div
          key={n.label}
          data-anim="nav-item"
          style={{
            position: "relative",
            width: 92,
            padding: "9px 0 8px",
            borderRadius: 12,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 5,
            background: sidebarItemBg(n.label === activeLabel),
          }}
        >
          <Icon name={n.icon} size={22} color="#fff" />
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 500,
              color: "#fff",
              whiteSpace: "nowrap",
            }}
          >
            {n.label}
          </span>
          {n.badge ? (
            <span
              data-anim="nav-badge"
              style={{
                position: "absolute",
                top: -2,
                right: 6,
                background: "#D20A11",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                borderRadius: 100,
                padding: "1px 6px",
              }}
            >
              {n.badge}
            </span>
          ) : null}
          {n.locked ? (
            <span style={{ position: "absolute", top: 6, right: 10, color: "#fff" }}>
              <Icon name="lock" size={12} />
            </span>
          ) : null}
        </div>
      ))}
    </nav>
  );
};

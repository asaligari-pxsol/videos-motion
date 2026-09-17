import { staticFile, Img } from "remotion";
import { Icon } from "./icons";
import { uiFontFamily } from "../fonts";
import {
  kindColor,
  kindIcon,
  pmsApps,
  pmsArribos,
  pmsAvisos,
  pmsNovedades,
  pmsReservas,
  pmsScope,
} from "./data";
import { AppSidebar } from "../shared/AppSidebar";
import { NOTIFICATION_BADGE, activeItemFor } from "../shared/sidebar";

/**
 * **01.A · `PmsScreenFull`** — Panel de Bienvenida del PMS, pantalla completa.
 *
 * Transpilado de la `<section data-component="PmsScreenFull">` de
 * `assets/claude-design/01 PMS.dc.html` (líneas 33–223). Los `<sc-for>` pasan
 * a `.map()`, los `<sc-if>` a condicionales y `{{ }}` a interpolación de JSX.
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1). Los estilos son los del `.dc`,
 * literales, incluidos los valores "feos" (`#0A0A0A`, `13.5px`,
 * `border-radius: 14px`) — son los de la captura real y no se normalizan.
 *
 * El lienzo nativo es **1920×1000**. En el `.dc` se muestra al 80% dentro de
 * un contenedor de 1536×800; acá se renderiza a tamaño real y quien lo use lo
 * escala desde afuera (`ProductBeat`), que es lo que pide la regla dura #1:
 * las pantallas se animan desde afuera, no se tocan por dentro.
 *
 * Los 16 `data-anim` de esta región se conservan tal cual — ver
 * `docs/08-ganchos.md`.
 */

/**
 * El isotipo **oficial** del design system. `staticFile()` resuelve desde
 * `public/`, así que los cuatro SVG de marca están copiados en `public/ds/`
 * desde `assets/claude-design/_ds/.../assets/`.
 *
 * Nunca redibujar el logo a mano — el README del DS: *"Never recreate the
 * logo by hand (typeface + a drawn X) — it is wrong every time."*
 */
const LOGO_ISOTIPO_WHITE = staticFile("ds/pxsol-isotipo-white.svg");

/** Botón secundario de la pantalla: blanco, borde gris, radio 10. */
const GhostButton: React.FC<{
  readonly children: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ children, icon, style }) => (
  <span
    style={{
      fontFamily: uiFontFamily,
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontSize: 15,
      color: "#0A0A0A",
      background: "#fff",
      border: "1px solid #D2D2D2",
      borderRadius: 10,
      padding: "11px 16px",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
    {icon}
  </span>
);

/** Tarjeta con hairline `#E4E4E7` y radio 14 — el contenedor base del panel. */
const Panel: React.FC<{
  readonly children: React.ReactNode;
  readonly dataAnim?: string;
  readonly style?: React.CSSProperties;
}> = ({ children, dataAnim, style }) => (
  <div
    data-anim={dataAnim}
    style={{
      border: "1px solid #E4E4E7",
      borderRadius: 14,
      padding: "22px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      ...style,
    }}
  >
    {children}
  </div>
);

export const PmsScreenFull: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly arribosIn?: number;
}> = ({ width = 1920, height = 1000, arribosIn = pmsArribos.length }) => {
  return (
    <div
      style={{
        width,
        height,
        background: "#0A0A0A",
        borderRadius: 20,
        overflow: "hidden",
        display: "grid",
        gridTemplateColumns: "108px 1fr",
        gridTemplateRows: "88px 1fr",
        fontFamily: uiFontFamily,
      }}
    >
      {/* Isotipo en la esquina del rail */}
      <div
        style={{
          gridColumn: 1,
          gridRow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img src={LOGO_ISOTIPO_WHITE} alt="Pxsol" style={{ height: 40, width: "auto" }} />
      </div>

      {/* ── Topbar ─────────────────────────────────────────────────────── */}
      <div
        data-anim="pms-topbar"
        style={{
          gridColumn: 2,
          gridRow: 1,
          display: "flex",
          alignItems: "center",
          gap: 28,
          padding: "0 28px 0 8px",
        }}
      >
        <div
          data-anim="omnibox"
          style={{
            width: 500,
            height: 46,
            borderRadius: 100,
            background: "#232323",
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 20px",
          }}
        >
          <Icon name="search" size={20} color="#fff" />
          <span style={{ fontSize: 16, color: "#E8E8E8" }}>Buscar</span>
          <span
            data-anim="omnibox-caret"
            style={{ width: 2, height: 18, background: "#E8E8E8" }}
          />
          <Icon name="chevronDown" size={20} color="#fff" style={{ marginLeft: "auto" }} />
        </div>

        <div
          style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 34 }}
        >
          {pmsScope.map((s) => (
            <div
              key={s.label}
              style={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11.5,
                  fontWeight: 500,
                  letterSpacing: ".06em",
                  color: "#B8B8B8",
                }}
              >
                <Icon name={s.icon} size={13} />
                {s.label}
              </span>
              <span style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>
                {s.value}
              </span>
            </div>
          ))}

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                position: "relative",
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name="bell" size={22} color="#0A0A0A" />
              <span
                data-anim="nav-badge"
                style={{
                  position: "absolute",
                  top: -6,
                  right: -8,
                  background: "#D20A11",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 100,
                  padding: "2px 7px",
                  border: "2px solid #0A0A0A",
                }}
              >
                {NOTIFICATION_BADGE}
              </span>
            </span>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "linear-gradient(160deg,#5E5E68,#2B2B33)",
                border: "2px solid #3A3A3A",
              }}
            />
          </div>
        </div>
      </div>

      {/*
        El rail es transversal a los ocho productos: vive en
        `screens/shared/`. Ver la nota de `sidebar.ts` sobre los candados que
        mostraban Pxsol IA bloqueado.
      */}
      <AppSidebar activeLabel={activeItemFor("pms")} />

      {/* ── Contenido ──────────────────────────────────────────────────── */}
      <main
        style={{
          gridColumn: 2,
          gridRow: 2,
          background: "#FFFFFF",
          borderTopLeftRadius: 22,
          padding: 22,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 22,
          alignContent: "start",
          overflow: "hidden",
        }}
      >
        {/* Columna 1 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            data-anim="greeting"
            style={{
              border: "1px solid #E4E4E7",
              borderRadius: 14,
              padding: "26px 28px",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <span style={{ fontSize: 40 }}>👋</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#0A0A0A",
                  letterSpacing: "-0.01em",
                }}
              >
                ¡Hola, Valentina!
              </span>
              <span style={{ fontSize: 18, color: "#555555" }}>
                Lunes, 10 de agosto de 2026
              </span>
            </div>
          </div>

          <div
            data-anim="usability-meter"
            style={{
              border: "1px solid #E4E4E7",
              borderRadius: 14,
              padding: "24px 26px",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>
                Nivel de Usabilidad
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  style={{
                    flex: 1,
                    height: 9,
                    borderRadius: 100,
                    background: "#ECECF1",
                    overflow: "hidden",
                    display: "block",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      width: "75%",
                      height: "100%",
                      borderRadius: 100,
                      background: "#1F8A5B",
                    }}
                  />
                </span>
                <span style={{ display: "flex", alignItems: "baseline", gap: 1 }}>
                  <span
                    data-anim="counter"
                    style={{ fontSize: 20, fontWeight: 600, color: "#1F8A5B" }}
                  >
                    75
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 600, color: "#1F8A5B" }}>
                    %
                  </span>
                </span>
              </div>
            </div>
            <GhostButton style={{ padding: "12px 18px" }}>Aumentá tu nivel</GhostButton>
          </div>

          <Panel>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 19,
                fontWeight: 700,
                color: "#0A0A0A",
              }}
            >
              <Icon name="logIn" size={20} />
              Arribos (Check-in) y Salidas (Check-out) de hoy
            </span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {pmsArribos.slice(0, arribosIn).map((a) => (
                <div
                  key={a.name}
                  data-anim="arrival-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "11px 0",
                    borderTop: "1px solid #F2F2F5",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      color: kindColor(a.kind),
                    }}
                  >
                    <Icon name={kindIcon(a.kind)} size={13} />
                    {a.kind}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#0A0A0A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {a.name}
                    </span>
                    <span style={{ fontSize: 14, color: "#555555" }}>{a.dates}</span>
                  </div>
                  <Icon
                    name="chevronRight"
                    size={18}
                    color="#999"
                    style={{ marginLeft: "auto" }}
                  />
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingTop: 4,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#D20A11",
                  letterSpacing: ".02em",
                }}
              >
                ARRIBOS
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#D20A11",
                  letterSpacing: ".02em",
                }}
              >
                SALIDAS
              </span>
            </div>
          </Panel>

          <Panel>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 19,
                fontWeight: 700,
                color: "#0A0A0A",
              }}
            >
              <Icon name="calendarDays" size={20} />
              Reservas de hoy
            </span>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {pmsReservas.map((r) => (
                <div
                  key={r.name + r.dates}
                  data-anim="booking-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "11px 0",
                    borderTop: "1px solid #F2F2F5",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#1F8A5B",
                    }}
                  >
                    <Icon name="star" size={13} />
                    NUEVA
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#0A0A0A",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.name}
                    </span>
                    <span style={{ fontSize: 14, color: "#555555" }}>{r.dates}</span>
                  </div>
                  <Icon
                    name="chevronRight"
                    size={18}
                    color="#999"
                    style={{ marginLeft: "auto" }}
                  />
                </div>
              ))}
            </div>
            <span
              style={{
                alignSelf: "flex-end",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 700,
                color: "#D20A11",
                letterSpacing: ".02em",
              }}
            >
              VER TODO <Icon name="arrowRight" size={15} />
            </span>
          </Panel>
        </div>

        {/* Columna 2 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Panel style={{ gap: 16 }}>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A" }}>
              Aplicaciones más usadas
            </span>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 12,
              }}
            >
              {pmsApps.map((app) => (
                <div
                  key={app.label}
                  data-anim="shortcut-card"
                  style={{
                    border: "1px solid #ECECF1",
                    borderRadius: 12,
                    padding: "16px 12px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 9,
                    textAlign: "center",
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: "#F6F7FB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#0A0A0A",
                    }}
                  >
                    <Icon name={app.icon} size={20} />
                  </span>
                  <span
                    style={{
                      fontSize: 13.5,
                      fontWeight: 500,
                      color: "#2B2B33",
                      lineHeight: 1.3,
                    }}
                  >
                    {app.label}
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <span style={{ fontSize: 21, fontWeight: 600, color: "#0A0A0A" }}>
              Novedades
            </span>
            <GhostButton icon={<Icon name="plus" size={16} />}>
              Nueva novedad (interno)
            </GhostButton>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {pmsNovedades.map((n) => (
              <div
                key={n.title}
                data-anim="news-card"
                style={{
                  border: "1px solid #E4E4E7",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 14.5, color: "#555555" }}>{n.date}</span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#176A46",
                      background: "#E4F4EC",
                      borderRadius: 6,
                      padding: "3px 10px",
                    }}
                  >
                    {n.tag}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: "#0A0A0A",
                    lineHeight: 1.3,
                  }}
                >
                  {n.title}
                </span>
                <span style={{ fontSize: 15.5, lineHeight: 1.55, color: "#2B2B33" }}>
                  {n.body}
                </span>
                <GhostButton
                  icon={<Icon name="arrowRight" size={16} />}
                  style={{ alignSelf: "flex-start", padding: "10px 16px" }}
                >
                  Leer más
                </GhostButton>
              </div>
            ))}
          </div>
        </div>

        {/* Columna 3 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            data-anim="task-card"
            style={{
              border: "1px solid #E4E4E7",
              borderRadius: 14,
              padding: "26px 28px",
              display: "flex",
              gap: 16,
            }}
          >
            <span style={{ color: "#0A0A0A", paddingTop: 2 }}>
              <Icon name="checkCircle2" size={26} />
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ fontSize: 19, fontWeight: 700, color: "#0A0A0A" }}>
                Tu próxima tarea
              </span>
              <span style={{ fontSize: 16.5, color: "#2B2B33" }}>
                Confirmar 3 arribos sin garantía para hoy
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                <GhostButton icon={<Icon name="eye" size={16} />}>
                  Ver tareas pendientes
                </GhostButton>
                <GhostButton icon={<Icon name="plus" size={16} />}>Agregar</GhostButton>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <span style={{ fontSize: 21, fontWeight: 600, color: "#0A0A0A" }}>
              Avisos del sistema
            </span>
            <GhostButton icon={<Icon name="plus" size={16} />}>
              Nuevo aviso (interno)
            </GhostButton>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {pmsAvisos.map((v) => (
              <div
                key={v.title}
                data-anim="notice-card"
                style={{
                  border: "1px solid #E4E4E7",
                  borderRadius: 14,
                  padding: "20px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 14.5, color: "#555555" }}>{v.date}</span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: v.tagFg,
                      background: v.tagBg,
                      borderRadius: 6,
                      padding: "3px 10px",
                    }}
                  >
                    {v.tag}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: "#0A0A0A",
                    lineHeight: 1.3,
                  }}
                >
                  {v.title}
                </span>
                <span style={{ fontSize: 15.5, lineHeight: 1.55, color: "#2B2B33" }}>
                  {v.body}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

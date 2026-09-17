import { Img, staticFile } from "remotion";
import { Icon } from "./icons";
import { uiFontFamily } from "../fonts";
import { planCols, planDays, planRooms, planSummaryRows } from "./data";

/**
 * **01.B · `PmsOccupancyPlan`** — el Plano de Ocupación.
 *
 * Transpilado de la `<section data-component="PmsOccupancyPlan">` de
 * `assets/claude-design/01 PMS.dc.html` (líneas 225–330). **NO EDITAR**
 * (CLAUDE.md, regla dura #1).
 *
 * Es la pantalla más densa del sistema y, según la nota del propio `.dc`, la
 * que mejor funciona en el video: *"las barras se dibujan de izquierda a
 * derecha y los contadores de categoría cuentan arriba"*. Tiene su propio
 * chrome — barra clara con el logotipo completo, no el rail oscuro de la 01.A.
 *
 * ⚠️ **Los datos de la grilla no vienen del export.** El markup consume
 * `planRooms` / `planDays` / `planSummaryRows` / `planCols`, que `renderVals()`
 * nunca define — en Claude Design esto renderiza esqueletos de placeholder.
 * La **estructura** de abajo es la del `.dc`, literal; los datos son demo
 * verosímil (ver la nota larga en `data.ts`). Si el export llega con datos
 * reales, se reemplaza `data.ts` y este archivo no cambia.
 *
 * Los 9 `data-anim` de esta región se conservan — ver `docs/08-ganchos.md`.
 */

const LOGO = staticFile("ds/pxsol-logo.svg");

/** Chip de la topbar: borde gris, radio 6 — se repite seis veces en el `.dc`. */
const Chip: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ children, style }) => (
  <span
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontSize: 16,
      color: "#2B2B33",
      border: "1px solid #D2D2D2",
      borderRadius: 6,
      padding: "9px 14px",
      ...style,
    }}
  >
    {children}
  </span>
);

/** Botón rojo sólido de la topbar del plano. */
const RedButton: React.FC<{
  readonly children: React.ReactNode;
  readonly dataAnim?: string;
  readonly background?: string;
}> = ({ children, dataAnim, background = "#D20A11" }) => (
  <span
    data-anim={dataAnim}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 9,
      fontSize: 16,
      fontWeight: 500,
      color: "#fff",
      background,
      borderRadius: 6,
      padding: "11px 20px",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

export const PmsOccupancyPlan: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly roomsIn?: number;
}> = ({ width = 1920, height = 1000, roomsIn = planRooms.length }) => {
  return (
    <div
      style={{
        width,
        height,
        background: "#fff",
        borderRadius: 20,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #E4E4E7",
        fontFamily: uiFontFamily,
      }}
    >
      {/* ── Topbar clara, con el logotipo completo ─────────────────────── */}
      <div
        data-anim="plan-topbar"
        style={{
          height: 82,
          flex: "none",
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "0 22px",
          borderBottom: "1px solid #ECECF1",
        }}
      >
        <span style={{ display: "flex", flexDirection: "column", gap: 1, flex: "none" }}>
          <Img src={LOGO} alt="Pxsol" style={{ height: 26, width: "auto" }} />
        </span>

        <span style={{ display: "flex", flexDirection: "column", gap: 1, flex: "none" }}>
          <span style={{ fontSize: 17, color: "#2B2B33" }}>Hotel Demo…</span>
          <span
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: ".06em",
              color: "#999",
            }}
          >
            ADVANCED
          </span>
        </span>

        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            width: 300,
            height: 48,
            border: "1px solid #D2D2D2",
            borderRadius: 100,
            padding: "0 20px",
            color: "#555",
            flex: "none",
          }}
        >
          <Icon name="search" size={19} />
          <span style={{ fontSize: 17 }}>Buscar</span>
          <Icon name="chevronDown" size={19} style={{ marginLeft: "auto" }} />
        </span>

        <span
          style={{
            display: "flex",
            alignItems: "center",
            textAlign: "center",
            fontSize: 15.5,
            lineHeight: 1.2,
            color: "#2B2B33",
            border: "1px solid #D2D2D2",
            borderRadius: 8,
            padding: "10px 18px",
            flex: "none",
          }}
        >
          Filtrar
          <br />
          Habitaciones
        </span>

        <span style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A" }}>Inicio</span>
          <Chip style={{ background: "#F2F2F4", color: "#555" }}>
            11/08/2026 <Icon name="calendar" size={16} color="#D20A11" />
          </Chip>
        </span>

        <span style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A" }}>Días</span>
          <Chip style={{ gap: 26 }}>
            30 <Icon name="chevronDown" size={16} color="#555" />
          </Chip>
        </span>

        <span style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <RedButton>Ver</RedButton>
          <RedButton>Hoy</RedButton>
        </span>

        <span
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 12,
            flex: "none",
          }}
        >
          <Chip style={{ width: 160, color: "#999", padding: "10px 14px" }}>Buscar…</Chip>
          <RedButton>Limpiar</RedButton>
          <RedButton dataAnim="plan-v2" background="#2A6FDB">
            <Icon name="refreshCcw" size={16} />
            Plano v2
          </RedButton>
          <Icon name="refreshCcw" size={19} color="#555" />
          <Icon name="settings" size={19} color="#555" />
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 6,
              background: "#D20A11",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="plus" size={20} color="#fff" />
          </span>
          <span style={{ position: "relative", display: "flex" }}>
            <Icon name="bell" size={21} color="#555" />
            <span
              data-anim="counter"
              style={{
                position: "absolute",
                top: -8,
                right: -12,
                background: "#D20A11",
                color: "#fff",
                fontSize: 11,
                fontWeight: 700,
                borderRadius: 100,
                padding: "1px 6px",
              }}
            >
              418
            </span>
          </span>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "linear-gradient(160deg,#B8A29A,#6E5C55)",
            }}
          />
        </span>
      </div>

      {/* ── Grilla ─────────────────────────────────────────────────────── */}
      <div
        data-anim="plan-grid"
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "250px 1fr",
          overflow: "hidden",
        }}
      >
        {/* Columna fija: categorías + habitaciones */}
        <div
          style={{
            borderRight: "1px solid #D2D2D2",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span
            data-anim="hide-categories"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 58,
              flex: "none",
              fontSize: 16,
              fontWeight: 600,
              color: "#fff",
              background: "#D20A11",
              borderRadius: 6,
              margin: 8,
            }}
          >
            Ocultar categorías
          </span>

          {planSummaryRows.map((s) => (
            <span
              key={s.label}
              style={{
                display: "flex",
                alignItems: "center",
                height: 25,
                flex: "none",
                padding: "0 12px",
                fontSize: 13.5,
                color: "#2B2B33",
                borderTop: "1px solid #E4E4E7",
              }}
            >
              {s.label}
            </span>
          ))}

          {planRooms.slice(0, roomsIn).map((r) => (
            <div
              key={r.number}
              data-anim="plan-room"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                height: 30,
                flex: "none",
                padding: "0 10px",
                borderTop: "1px solid #E4E4E7",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: r.dot,
                  flex: "none",
                }}
              />
              <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: "#0A0A0A" }}>
                  {r.number}
                </span>
                <span style={{ fontSize: 10, color: "#777" }}>{r.category}</span>
              </span>
              <Icon name="check" size={13} color="#555" style={{ marginLeft: "auto" }} />
            </div>
          ))}
        </div>

        {/* Columna scrollable: días, resúmenes y barras */}
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(14, 1fr)",
              height: 58,
              flex: "none",
            }}
          >
            {planDays.map((d) => (
              <div
                key={d.date}
                data-anim="plan-day"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  borderLeft: "1px solid #D2D2D2",
                  background: d.bg,
                }}
              >
                {d.month ? (
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: "#0A0A0A" }}>
                    {d.month}
                  </span>
                ) : null}
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0A0A0A" }}>
                  {d.dow}
                </span>
                <span style={{ fontSize: 12.5, color: "#2B2B33" }}>{d.date}</span>
              </div>
            ))}
          </div>

          {planSummaryRows.map((s) => (
            <div
              key={s.label}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(14, 1fr)",
                height: 25,
                flex: "none",
                borderTop: "1px solid #E4E4E7",
              }}
            >
              {s.values.map((v, i) => (
                <span
                  key={i}
                  data-anim="plan-count"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12.5,
                    color: "#2B2B33",
                    borderLeft: "1px solid #E4E4E7",
                    background: v.bg,
                  }}
                >
                  {v.n}
                </span>
              ))}
            </div>
          ))}

          {planRooms.slice(0, roomsIn).map((r) => (
            <div
              key={r.number}
              style={{
                position: "relative",
                height: 30,
                flex: "none",
                borderTop: "1px solid #E4E4E7",
                display: "grid",
                gridTemplateColumns: "repeat(14, 1fr)",
              }}
            >
              {planCols.map((c) => (
                <span key={c} style={{ borderLeft: "1px solid #F2F2F5" }} />
              ))}
              {r.bars.map((b, i) => (
                <span
                  key={i}
                  data-anim="plan-bar"
                  style={{
                    position: "absolute",
                    top: 3,
                    bottom: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    borderRadius: 100,
                    padding: "0 8px",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    left: b.left,
                    width: b.width,
                    background: b.bg,
                    color: b.fg,
                  }}
                >
                  {b.pax ? (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                        fontSize: 11,
                        fontWeight: 700,
                        flex: "none",
                      }}
                    >
                      <Icon name="user" size={11} />
                      {b.pax}
                    </span>
                  ) : null}
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {b.label}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

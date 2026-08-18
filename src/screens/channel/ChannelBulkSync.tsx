import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { OK, WAIT, syncActions, syncLog, syncYears } from "./data";
import { SCENE_WIDTH, dcCardSurface } from "../shared/dcSurface";

/**
 * **03.C · `ChannelBulkSync`** — "Sincronizar masivamente".
 *
 * Transpilado de `assets/claude-design/03 Channel Manager.dc.html`
 * (líneas 175–236). **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Es **el momento del producto**, y así lo dice la nota del propio `.dc`: *"se
 * elige un rango de siete meses y se empuja todo a los canales conectados. Los
 * meses se pintan en secuencia y el contador de meses cuenta hacia arriba."*
 *
 * Un cambio de tarifa se carga **una vez** y sale a todos lados. Eso es lo que
 * el Channel Manager vende, y es la contraprueba directa del beat 3 de la
 * intro — *"cada canal, un mundo aparte"*.
 *
 * ## Qué se anima
 *
 * - `sync-month` — los 7 meses pintándose en secuencia, AGO 2026 → FEB 2027
 * - `counter` — "7 meses" contando hacia arriba en paralelo
 * - `sync-apply` — el botón APLICAR al final
 * - `sync-log-row` — el panel de propagación, tres estados
 *
 * `monthsPainted` y `logRows` son props: el nodo maneja el tiempo desde
 * afuera, sin tocar la transcripción.
 *
 * ⚠️ El panel derecho ("Propagación en curso") es el único bloque de esta
 * región que el export declara armado por diseño y no copiado de una captura.
 * Se usa y se anima igual —sale de la estructura real del producto— pero si
 * aparece un log real de sincronización, se reemplaza.
 */

/** Los 7 meses del rango, en el orden en que se pintan. */
export const RANGE_MONTHS = 7;

const RED = "#D20A11";
const RANGE_BG = "#FBD9DB";

/** Un año del selector: 12 meses en grilla de 3. */
const YearGrid: React.FC<{
  readonly year: string;
  readonly months: readonly { readonly label: string; readonly order: number }[];
  readonly painted: number;
}> = ({ year, months, painted }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "#555",
      }}
    >
      <Icon name="chevronLeft" size={18} />
      <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A" }}>{year}</span>
      <Icon name="chevronRight" size={18} />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
      {months.map((m) => {
        // `order` < 0 = el mes no está en el rango. Si está, se pinta cuando
        // la secuencia llega a él.
        const inRange = m.order >= 0 && m.order < painted;
        const isEdge = inRange && (m.order === 0 || m.order === RANGE_MONTHS - 1);
        return (
          <span
            key={m.label}
            data-anim="sync-month"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 44,
              borderRadius: 8,
              fontSize: 15.5,
              fontWeight: isEdge ? 600 : 400,
              color: isEdge ? "#fff" : inRange ? "#0A0A0A" : "#999999",
              background: isEdge ? RED : inRange ? RANGE_BG : "transparent",
            }}
          >
            {m.label}
          </span>
        );
      })}
    </div>
  </div>
);

export const ChannelBulkSync: React.FC<{
  /** Cuántos meses del rango ya se pintaron, 0–7. */
  readonly monthsPainted?: number;
  /** Cuántas filas del panel de propagación ya llegaron. */
  readonly logRows?: number;
  /** Si el botón APLICAR está presionado. */
  readonly applied?: boolean;
}> = ({ monthsPainted = RANGE_MONTHS, logRows = syncLog.length, applied = true }) => {
  return (
    <div style={{ display: "flex", gap: 28, fontFamily: uiFontFamily, alignItems: "flex-start" }}>
      {/* ── El selector de rango ───────────────────────────────────────── */}
      <div
        data-anim="sync-popover"
        style={{ ...dcCardSurface, width: SCENE_WIDTH * 0.6, padding: 26, display: "flex", flexDirection: "column", gap: 20 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {syncActions.map((a, i) => (
            <span
              key={a.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 15,
                color: i === 2 ? "#0A0A0A" : "#555",
                fontWeight: i === 2 ? 600 : 400,
                background: i === 2 ? "#F2F2F4" : "transparent",
                borderRadius: 8,
                padding: "8px 12px",
              }}
            >
              <Icon name={a.icon} size={16} />
              {a.label}
            </span>
          ))}
          <span
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              fontWeight: 700,
              color: "#0A0A0A",
              border: "1px solid #D2D2D2",
              borderRadius: 8,
              padding: "9px 14px",
            }}
          >
            <Icon name="pencil" size={15} />
            EDITAR
          </span>
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {syncYears.map((y) => (
            <YearGrid key={y.year} year={y.year} months={y.months} painted={monthsPainted} />
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#555", fontSize: 14.5 }}>
          <Icon name="info" size={16} />
          <span>
            Esta acción empujará los datos existentes hacia los canales de venta conectados.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            paddingTop: 16,
            borderTop: "1px solid #ECECF1",
          }}
        >
          <Icon name="calendar" size={18} color="#555" />
          <span data-anim="counter" style={{ fontSize: 17, fontWeight: 700, color: "#0A0A0A" }}>
            {monthsPainted} {monthsPainted === 1 ? "mes" : "meses"}
          </span>
          <span style={{ fontSize: 15.5, color: "#555" }}>08/2026 → 02/2027</span>
          <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 15.5, color: "#555" }}>Borrar</span>
            <span
              data-anim="sync-apply"
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: ".04em",
                color: "#fff",
                background: RED,
                borderRadius: 8,
                padding: "12px 26px",
                // El botón se hunde apenas al aplicarse: es el clic.
                transform: applied ? "translateY(1px)" : "none",
                opacity: applied ? 0.92 : 1,
              }}
            >
              APLICAR
            </span>
          </span>
        </div>
      </div>

      {/* ── Propagación en curso ───────────────────────────────────────── */}
      <div
        data-anim="sync-log"
        style={{ ...dcCardSurface, width: SCENE_WIDTH * 0.375, padding: 26, display: "flex", flexDirection: "column", gap: 16 }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 18,
            fontWeight: 700,
            color: "#0A0A0A",
          }}
        >
          <Icon name="refreshCcw" size={19} />
          Propagación en curso
        </span>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {syncLog.map((l, i) => {
            // Los tres estados del panel: Sincronizado · Sincronizando · En cola.
            const arrived = i < logRows;
            const state = !arrived ? "En cola" : i < logRows - 1 ? "Sincronizado" : "Sincronizando";
            const tone = state === "Sincronizado" ? OK : WAIT;
            const icon =
              state === "Sincronizado" ? "checkCircle2" : state === "Sincronizando" ? "refreshCcw" : "clock";
            return (
              <div
                key={l.name}
                data-anim="sync-log-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "13px 2px",
                  borderTop: "1px solid #F2F2F5",
                }}
              >
                <span style={{ fontSize: 16, color: "#0A0A0A", flex: 1 }}>{l.name}</span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    fontSize: 14,
                    fontWeight: 500,
                    color: state === "En cola" ? "#999999" : tone.fg,
                    background: state === "En cola" ? "#F2F2F4" : tone.bg,
                    borderRadius: 100,
                    padding: "6px 13px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Icon name={icon} size={14} />
                  {state}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface } from "../shared/dcSurface";
import { productRamps } from "../../tokens";
import { scenarioCols, scenarios } from "./data";

/**
 * **02.F · `MotorScenarios`** — reglas de tarifa por intervalo.
 *
 * Transpilada de `assets/claude-design/02 Motor de Reservas.dc.html`.
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Es el diferencial del motor, y es lo que el chat del agente usa sin decirlo:
 * la cotización sale con la regla del intervalo ya aplicada, sin que nadie
 * intervenga. Por eso va **antes** del chat en el beat — cuando el agente
 * cotiza, el espectador ya vio de dónde sale el número.
 *
 * Ganchos: `scenario-row`, `new-scenario`.
 */

const ramp = productRamps.motor;
const COLS = "1.6fr 1.2fr .7fr .8fr";

export const MotorScenarios: React.FC<{
  /** Cuántas reglas ya entraron. */
  readonly rowsIn?: number;
}> = ({ rowsIn = scenarios.length }) => (
  <div
    style={{
      ...dcCardSurface,
      width: SCENE_WIDTH,
      padding: "30px 34px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
      fontFamily: uiFontFamily,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ fontSize: 24, fontWeight: 700, color: "#0A0A0A" }}>Escenarios</span>
      <span
        data-anim="new-scenario"
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 15,
          fontWeight: 600,
          color: "#fff",
          background: ramp.base,
          borderRadius: 9,
          padding: "10px 18px",
        }}
      >
        <Icon name="plus" size={16} color="#fff" />
        Nuevo escenario
      </span>
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: COLS,
          gap: 14,
          padding: "0 4px 10px",
          borderBottom: "1px solid #ECECF1",
        }}
      >
        {scenarioCols.map((c) => (
          <span
            key={c}
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: ".05em",
              color: "#999999",
            }}
          >
            {c}
          </span>
        ))}
      </div>

      {scenarios.slice(0, rowsIn).map((s) => {
        const activo = s.state === "Activo";
        const sube = s.rule.startsWith("+");
        return (
          <div
            key={s.name}
            data-anim="scenario-row"
            style={{
              display: "grid",
              gridTemplateColumns: COLS,
              gap: 14,
              alignItems: "center",
              padding: "15px 4px",
              borderBottom: "1px solid #F2F2F5",
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>{s.name}</span>
            <span style={{ fontSize: 16, color: "#555555" }}>{s.range}</span>
            <span
              style={{
                justifySelf: "start",
                fontSize: 16,
                fontWeight: 700,
                // Sube con el acento del producto, baja en verde de éxito:
                // un descuento es una buena noticia para el huésped.
                color: sube ? ramp.dark : "#176A46",
              }}
            >
              {s.rule}
            </span>
            <span
              style={{
                justifySelf: "start",
                fontSize: 14.5,
                fontWeight: 500,
                color: activo ? "#176A46" : "#999999",
                background: activo ? "#E4F4EC" : "#F2F2F4",
                borderRadius: 100,
                padding: "6px 14px",
              }}
            >
              {s.state}
            </span>
          </div>
        );
      })}
    </div>
  </div>
);

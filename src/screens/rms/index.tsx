import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { ProductFlow } from "../shared/ProductFlow";
import { productRamps } from "../../tokens";

/**
 * **RMS** — transpilado de `assets/claude-design/05 RMS.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 05.E | `RmsModuleCard` — tarifa actual contra tarifa sugerida |
 * | 05.D | `RmsDecisionGrid` — **la grilla de decisión** |
 * | 05.F | `RmsFlow` — el argumento en 5 frases |
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## Lo que hace distinto al RMS
 *
 * El paso 04 del flujo lo dice: *"Aceptás, rechazás o corregís la tarifa
 * sugerida. **El modelo no publica solo.**"* Por eso la interacción del beat es
 * `decision-accept` — se ve a alguien aceptando una recomendación, no a un
 * algoritmo actuando por su cuenta. Es la diferencia entre "IA que te ayuda" e
 * "IA que decide por vos", y para un hotelero no es un matiz.
 *
 * Ganchos: `module-card`, `module-row`, `counter`, `suggested-rate`,
 * `decision-row`, `decision-accept`, `decision-grid`, `flow`, `flow-step`.
 */

const ramp = productRamps.rms;

/** 05.E · tarifa de hoy contra la que sugiere el modelo. */
export const cardRates = [
  { date: "11 ago", occ: 78, now: "USD 38", suggested: "USD 51" },
  { date: "12 ago", occ: 65, now: "USD 34", suggested: "USD 54" },
  { date: "13 ago", occ: 48, now: "USD 34", suggested: "USD 59" },
  { date: "14 ago", occ: 50, now: "USD 34", suggested: "USD 62" },
  { date: "15 ago", occ: 46, now: "USD 42", suggested: "USD 63" },
  { date: "16 ago", occ: 83, now: "USD 42", suggested: "USD 55" },
] as const;

/** 05.D · la grilla de decisión, con el delta de cada sugerencia. */
export const decisionRows = [
  { date: "11/8 Mar", ocup: "78%", pickup: "+19", hotel: "USD 38", suggested: "USD 51", delta: "+34,2 %" },
  { date: "12/8 Mié", ocup: "65%", pickup: "+23", hotel: "USD 34", suggested: "USD 54", delta: "+58,8 %" },
  { date: "13/8 Jue", ocup: "48%", pickup: "+10", hotel: "USD 34", suggested: "USD 59", delta: "+73,5 %" },
  { date: "14/8 Vie", ocup: "50%", pickup: "+5", hotel: "USD 34", suggested: "USD 62", delta: "+82,4 %" },
  { date: "15/8 Sáb", ocup: "46%", pickup: "+6", hotel: "USD 42", suggested: "USD 63", delta: "+50,0 %" },
  { date: "16/8 Dom", ocup: "83%", pickup: "0", hotel: "USD 42", suggested: "USD 55", delta: "+31,0 %" },
] as const;

export const rmsFlow = [
  { step: "01", icon: "database", title: "Lee tus propios datos", body: "Ocupación del plano en vivo, pick up de las últimas 24 h y el histórico del hotel." },
  { step: "02", icon: "users", title: "Compara el set competitivo", body: "Tres competidores y el booking window de cada fecha." },
  { step: "03", icon: "trendingUp", title: "Calcula el pace", body: "Revenue on-the-books contra las mismas noches del año pasado." },
  { step: "04", icon: "thumbsUp", title: "Vos decidís", body: "Aceptás, rechazás o corregís la tarifa sugerida. El modelo no publica solo." },
  { step: "05", icon: "refreshCcw", title: "Se escribe y se propaga", body: "La tarifa entra al PMS y el Channel Manager la manda a todos los canales." },
] as const;

export const RmsModuleCard: React.FC<{
  readonly rowsIn?: number;
  readonly chips?: readonly string[];
}> = ({ rowsIn = cardRates.length, chips = [] }) => (
  <div
    data-anim="module-card"
    style={{
      ...dcCardSurface,
      width: 720,
      padding: "36px 38px 38px",
      display: "flex",
      flexDirection: "column",
      gap: 24,
      fontFamily: uiFontFamily,
    }}
  >
    <div data-anim="module-header" style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <span
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: ramp.base,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="trendingUp" size={28} color="#fff" />
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontFamily: displayFontFamily,
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
          }}
        >
          RMS
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>Tarifas sugeridas por IA</span>
      </div>
      <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 4 }}>
        <span
          data-anim="counter"
          style={{ fontFamily: displayFontFamily, fontSize: 40, fontWeight: 500, color: ramp.dark }}
        >
          {rowsIn}
        </span>
        <span style={{ fontSize: 15, color: "#555" }}>fechas</span>
      </span>
    </div>

    {chips.length > 0 ? (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -10 }}>
        {chips.map((c) => (
          <span key={c} style={dcChipStyle(ramp)}>{c}</span>
        ))}
      </div>
    ) : null}

    <div style={{ display: "flex", flexDirection: "column" }}>
      {cardRates.slice(0, rowsIn).map((r) => (
        <div
          key={r.date}
          data-anim="module-row"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "15px 2px",
            borderTop: "1px solid rgba(0,0,23,.09)",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A", width: 92 }}>
            {r.date}
          </span>
          {/* La barra de ocupación: es el dato del que sale la sugerencia. */}
          <span
            style={{
              flex: 1,
              height: 8,
              borderRadius: 100,
              background: "rgba(0,0,23,.08)",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                display: "block",
                width: `${r.occ}%`,
                height: "100%",
                borderRadius: 100,
                background: ramp.base,
              }}
            />
          </span>
          <span style={{ fontSize: 16, color: "#999999", textDecoration: "line-through" }}>
            {r.now}
          </span>
          <span
            data-anim="suggested-rate"
            style={{
              fontFamily: displayFontFamily,
              fontSize: 21,
              fontWeight: 600,
              color: ramp.dark,
              width: 100,
              textAlign: "right",
            }}
          >
            {r.suggested}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * **05.D · La grilla de decisión.**
 *
 * Cada fila termina en dos botones: aceptar o rechazar. `accepted` marca
 * cuántas ya se aceptaron — el gesto del beat.
 */
export const RmsDecisionGrid: React.FC<{
  readonly rowsIn?: number;
  readonly accepted?: number;
  readonly width?: number;
}> = ({ rowsIn = decisionRows.length, accepted = 0, width = SCENE_WIDTH }) => {
  const COLS = "1fr .7fr .7fr .9fr 1fr .9fr 90px";
  return (
    <div
      data-anim="decision-grid"
      style={{
        ...dcCardSurface,
        width,
        padding: "30px 34px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        fontFamily: uiFontFamily,
      }}
    >
      <span style={{ fontSize: 24, fontWeight: 700, color: "#0A0A0A" }}>
        Tarifas sugeridas
      </span>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: COLS,
            gap: 12,
            padding: "0 4px 10px",
            borderBottom: "1px solid #ECECF1",
          }}
        >
          {["FECHA", "OCUP.", "PICKUP", "TU TARIFA", "SUGERIDA", "DIFERENCIA", ""].map((c) => (
            <span
              key={c}
              style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: ".05em", color: "#999999" }}
            >
              {c}
            </span>
          ))}
        </div>

        {decisionRows.slice(0, rowsIn).map((r, i) => {
          const ok = i < accepted;
          return (
            <div
              key={r.date}
              data-anim="decision-row"
              style={{
                display: "grid",
                gridTemplateColumns: COLS,
                gap: 12,
                alignItems: "center",
                padding: "13px 4px",
                borderBottom: "1px solid #F2F2F5",
                background: ok ? "#E4F4EC" : "transparent",
              }}
            >
              <span style={{ fontSize: 16.5, fontWeight: 600, color: "#0A0A0A" }}>{r.date}</span>
              <span style={{ fontSize: 16, color: "#2B2B33" }}>{r.ocup}</span>
              <span style={{ fontSize: 16, color: "#176A46", fontWeight: 600 }}>{r.pickup}</span>
              <span style={{ fontSize: 16, color: "#999999", textDecoration: "line-through" }}>
                {r.hotel}
              </span>
              <span
                data-anim="suggested-rate"
                style={{ fontSize: 17, fontWeight: 700, color: ramp.dark }}
              >
                {r.suggested}
              </span>
              <span style={{ fontSize: 15.5, fontWeight: 600, color: "#176A46" }}>{r.delta}</span>
              <span
                data-anim="decision-accept"
                style={{
                  justifySelf: "end",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: ok ? "#176A46" : "#555",
                  background: ok ? "transparent" : "#F2F2F4",
                  borderRadius: 8,
                  padding: "7px 12px",
                }}
              >
                <Icon name={ok ? "checkCircle2" : "thumbsUp"} size={15} />
                {ok ? "Aplicada" : "Aceptar"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** **05.F.** El paso 05 lleva el acento del Channel: la tarifa la propaga él. */
export const RmsFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow steps={rmsFlow} product="rms" accentOverrides={{ 4: "channel" }} revealed={revealed} />
);

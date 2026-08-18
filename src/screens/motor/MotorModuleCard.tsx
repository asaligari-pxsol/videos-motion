import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { productRamps } from "../../tokens";
import { cardDays, cardHeader, cardRates } from "./data";

/**
 * **02.D · `MotorModuleCard`** — la tarjeta propia del Motor de Reservas.
 *
 * Transpilada de `assets/claude-design/02 Motor de Reservas.dc.html`
 * (líneas 257–314). **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## La interacción sale del `.dc`
 *
 * Su nota lo dice textual: *"Entra el header, después la tira de fechas de
 * izquierda a derecha, y las tarifas caen escalonadas. El '+20 %' es lo último
 * que aparece: es el dato que justifica el producto."*
 *
 * Por eso `daysIn`, `ratesIn` y `showDelta` son props — el nodo maneja el
 * tiempo desde afuera.
 *
 * El precio de la Doble Ejecutiva va con el acento del producto: es la no
 * reembolsable, la más barata. Es la jerarquía real del motor, no decoración.
 *
 * Ganchos: `module-card`, `module-header`, `date-strip`, `module-row`,
 * `counter`.
 */

const ramp = productRamps.motor;

export const MotorModuleCard: React.FC<{
  /** Cuántos días de la tira ya entraron. */
  readonly daysIn?: number;
  /** Cuántas tarifas ya cayeron. */
  readonly ratesIn?: number;
  /** Si el "+20 %" ya apareció — es lo último. */
  readonly showDelta?: boolean;
  readonly chips?: readonly string[];
}> = ({
  daysIn = cardDays.length,
  ratesIn = cardRates.length,
  showDelta = true,
  chips = [],
}) => (
  <div
    data-anim="module-card"
    style={{
      ...dcCardSurface,
      width: 720,
      padding: "36px 38px 38px",
      display: "flex",
      flexDirection: "column",
      gap: 26,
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
        <Icon name="calendarDays" size={28} color="#fff" />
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
          {cardHeader.title}
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>{cardHeader.subtitle}</span>
      </div>
      <span
        style={{
          marginLeft: "auto",
          fontSize: 14,
          fontWeight: 600,
          color: ramp.dark,
          background: ramp.light,
          borderRadius: 100,
          padding: "7px 15px",
          whiteSpace: "nowrap",
        }}
      >
        {cardHeader.badge}
      </span>
    </div>

    {chips.length > 0 ? (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -12 }}>
        {chips.map((c) => (
          <span key={c} style={dcChipStyle(ramp)}>
            {c}
          </span>
        ))}
      </div>
    ) : null}

    {/* La tira de fechas: entra de izquierda a derecha. */}
    <div data-anim="date-strip" style={{ display: "flex", gap: 10 }}>
      {cardDays.map((d, i) => {
        const shown = i < daysIn;
        return (
          <div
            key={d.day}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              padding: "12px 0",
              borderRadius: 12,
              background: !shown
                ? "rgba(0,0,23,.04)"
                : d.inRange
                  ? ramp.base
                  : "rgba(0,0,23,.06)",
              color: shown && d.inRange ? "#fff" : "#2B2B33",
              opacity: shown ? 1 : 0.35,
            }}
          >
            <span style={{ fontSize: 13.5 }}>{d.dow}</span>
            <span style={{ fontSize: 20, fontWeight: 700 }}>{d.day}</span>
          </div>
        );
      })}
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      {cardRates.slice(0, ratesIn).map((r) => (
        <div
          key={r.room}
          data-anim="module-row"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "16px 2px",
            borderTop: "1px solid rgba(0,0,23,.09)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A" }}>{r.room}</span>
            <span style={{ fontSize: 15, color: "#555555" }}>{r.plan}</span>
          </div>
          <span
            style={{
              marginLeft: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <span
              data-anim="counter"
              style={{
                fontFamily: displayFontFamily,
                fontSize: 22,
                fontWeight: 600,
                color: r.accent ? ramp.dark : "#0A0A0A",
              }}
            >
              {r.price}
            </span>
            <span style={{ fontSize: 14, color: "#555555" }}>{r.note}</span>
          </span>
        </div>
      ))}
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        paddingTop: 4,
        borderTop: "1px solid rgba(0,0,23,.09)",
      }}
    >
      <span style={{ fontSize: 15.5, color: "#555" }}>{cardHeader.footerLabel}</span>
      <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          data-anim="counter"
          style={{ fontFamily: displayFontFamily, fontSize: 26, fontWeight: 600, color: "#0A0A0A" }}
        >
          {cardHeader.footerValue}
        </span>
        {/* Lo último que aparece: es el dato que justifica el producto. */}
        <span
          style={{
            fontSize: 15.5,
            fontWeight: 700,
            color: "#176A46",
            opacity: showDelta ? 1 : 0,
          }}
        >
          {cardHeader.footerDelta}
        </span>
      </span>
    </div>
  </div>
);

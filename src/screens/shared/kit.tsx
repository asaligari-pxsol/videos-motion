import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { dcCardSurface } from "./dcSurface";
import { TILE_W } from "../../world/framing";
import type { ProductRamp } from "../../tokens";

/**
 * **El kit de piezas verticales.**
 *
 * Las regiones de los `.dc` son ocho pantallas apaisadas distintas, pero
 * cuando se las corta a `TILE_W` para que entren en un cuadro vertical y se
 * lean a 3-4 metros, resultan ser **seis formas repetidas**: una tira de
 * cifras, una lista con ícono y estado, una comparación de dos valores, una
 * grilla de meses, una conversación y una secuencia de pasos.
 *
 * Escribir veinte componentes a medida para seis formas es cómo se termina con
 * seis versiones distintas del mismo renglón y un tamaño de fuente que se
 * escapa en la quinta. Acá viven las seis, y cada producto aporta **datos**.
 *
 * ## El tamaño de cuerpo no se pasa por props
 *
 * `BODY` es 16px y es global al kit a propósito. Es el número del que depende
 * toda la cadena de legibilidad: 16 × zoom 2,0 = 32px en cuadro, contra el
 * mínimo de 30 que fija `framing.ts`. Si cada pieza pudiera elegir el suyo,
 * la primera que baje a 14 rompe el contrato sin que nadie se entere hasta
 * verlo proyectado.
 */

/** El cuerpo de todo el kit. Ver por qué no es una prop, arriba. */
export const BODY = 16;

/** El titular de una pieza. **Work Sans 400 a 28px** — ver la nota de arriba. */
const TITLE = 28;

/** Cifras grandes: 34 × zoom 2,0 = 68px, sobre el mínimo de 60. */
const DISPLAY = 34;

export const tileBase: React.CSSProperties = {
  ...dcCardSurface,
  width: TILE_W,
  fontFamily: uiFontFamily,
  display: "flex",
  flexDirection: "column",
};

const HAIRLINE = "1px solid rgba(0,0,23,.08)";

/** La caja de una región: título arriba, contenido debajo. */
export const Tile: React.FC<{
  readonly title?: string;
  readonly action?: { readonly label: string; readonly ramp: ProductRamp };
  readonly gap?: number;
  readonly children: React.ReactNode;
}> = ({ title, action, gap = 4, children }) => (
  <div style={{ ...tileBase, padding: "28px 26px", gap }}>
    {title ? (
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        <span style={{ fontFamily: displayFontFamily, fontSize: TITLE, fontWeight: 400, color: "#0A0A0A", flex: 1 }}>{title}</span>
        {action ? (
          <span
            style={{
              fontSize: 14.5,
              fontWeight: 600,
              color: "#FFFFFF",
              background: action.ramp.base,
              borderRadius: 9,
              padding: "8px 14px",
              whiteSpace: "nowrap",
            }}
          >
            {action.label}
          </span>
        ) : null}
      </div>
    ) : null}
    {children}
  </div>
);

/** Una cifra con su etiqueta y su aclaración. La forma de todo KPI. */
export const StatRow: React.FC<{
  readonly label: string;
  readonly value: string;
  readonly note?: string;
  readonly first?: boolean;
  readonly tone?: string;
}> = ({ label, value, note, first = false, tone = "#0A0A0A" }) => (
  <div
    data-anim="kpi"
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 4,
      padding: "15px 0",
      borderTop: first ? "none" : HAIRLINE,
    }}
  >
    <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: ".06em", color: "#999999" }}>
      {label}
    </span>
    <span
      data-anim="counter"
      style={{
        fontFamily: displayFontFamily,
        fontSize: DISPLAY,
        fontWeight: 600,
        letterSpacing: "-0.02em",
        color: tone,
      }}
    >
      {value}
    </span>
    {note ? <span style={{ fontSize: BODY, color: "#555555" }}>{note}</span> : null}
  </div>
);

/** Ícono, título, subtítulo y una píldora de estado. La forma de toda lista. */
export const ListRow: React.FC<{
  readonly icon: IconName;
  readonly title: string;
  readonly subtitle?: string;
  readonly ramp: ProductRamp;
  readonly first?: boolean;
  readonly state?: { readonly label: string; readonly fg: string; readonly bg: string };
  readonly trailing?: string;
  readonly trailingTone?: string;
  readonly highlight?: boolean;
}> = ({ icon, title, subtitle, ramp, first = false, state, trailing, trailingTone, highlight }) => (
  <div
    data-anim={highlight ? "row-active" : "module-row"}
    style={{
      display: "flex",
      alignItems: "center",
      gap: 13,
      padding: highlight ? "13px 12px" : "13px 0",
      borderTop: first ? "none" : HAIRLINE,
      background: highlight ? ramp.light : "transparent",
      borderRadius: highlight ? 12 : 0,
    }}
  >
    <span
      style={{
        width: 40,
        height: 40,
        borderRadius: 11,
        background: ramp.light,
        color: ramp.dark,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      <Icon name={icon} size={20} />
    </span>
    <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, minWidth: 0 }}>
      <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A" }}>{title}</span>
      {subtitle ? <span style={{ fontSize: BODY, color: "#555555" }}>{subtitle}</span> : null}
    </div>
    {state ? (
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 14,
          fontWeight: 600,
          color: state.fg,
          background: state.bg,
          borderRadius: 100,
          padding: "6px 12px",
          whiteSpace: "nowrap",
          flex: "none",
        }}
      >
        {state.label}
      </span>
    ) : null}
    {trailing ? (
      <span
        style={{
          fontSize: 17,
          fontWeight: 700,
          color: trailingTone ?? "#0A0A0A",
          whiteSpace: "nowrap",
          flex: "none",
        }}
      >
        {trailing}
      </span>
    ) : null}
  </div>
);

/**
 * Una comparación de dos valores con su delta.
 *
 * A 420px de ancho las cuatro columnas de una tabla del `.dc` no entran, así
 * que la fila se parte en dos renglones: arriba el nombre y el delta —que es
 * el dato del que se trata—, abajo el par que lo justifica. Es la misma
 * información, ordenada por lo que se lee primero.
 */
export const PairRow: React.FC<{
  readonly title: string;
  readonly delta?: string;
  readonly deltaTone?: string;
  readonly a: string;
  readonly b?: string;
  readonly bLabel?: string;
  readonly first?: boolean;
}> = ({ title, delta, deltaTone = "#176A46", a, b, bLabel, first = false }) => (
  <div
    data-anim="pace-row"
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 7,
      padding: "14px 0",
      borderTop: first ? "none" : HAIRLINE,
    }}
  >
    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
      <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>{title}</span>
      {delta ? (
        <span data-anim="delta" style={{ fontSize: 19, fontWeight: 700, color: deltaTone }}>
          {delta}
        </span>
      ) : null}
    </div>
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: BODY }}>
      <span style={{ color: "#0A0A0A", fontWeight: 600 }}>{a}</span>
      {b ? (
        <>
          <span style={{ color: "#999999" }}>vs</span>
          <span style={{ color: "#555555" }}>{b}</span>
        </>
      ) : null}
      {bLabel ? <span style={{ color: "#999999" }}>{bLabel}</span> : null}
    </div>
  </div>
);

/** Una barra proporcional. El ancho ES el dato. */
export const Bar: React.FC<{
  readonly pct: number;
  readonly ramp: ProductRamp;
  readonly track?: boolean;
  readonly height?: number;
}> = ({ pct, ramp, track = true, height = 12 }) => (
  <span
    style={{
      display: "block",
      height,
      borderRadius: 100,
      background: track ? "rgba(0,0,23,.08)" : "transparent",
      overflow: "hidden",
    }}
  >
    <span
      style={{
        display: "block",
        width: `${Math.max(0, Math.min(100, pct))}%`,
        height: "100%",
        borderRadius: 100,
        background: ramp.base,
      }}
    />
  </span>
);

/** Un paso de una secuencia: qué pasó, dónde, y cuándo. */
export const StepRow: React.FC<{
  readonly icon: IconName;
  readonly title: string;
  readonly body?: string;
  readonly at?: string;
  readonly ramp: ProductRamp;
  readonly live?: boolean;
  readonly first?: boolean;
  readonly kind?: string;
}> = ({ icon, title, body, at, ramp, live = false, first = false, kind }) => (
  <div
    data-anim={live ? "action-live" : "action-row"}
    style={{
      display: "flex",
      gap: 13,
      padding: "13px 0",
      borderTop: first ? "none" : HAIRLINE,
    }}
  >
    <span
      style={{
        width: 40,
        height: 40,
        borderRadius: 11,
        background: live ? ramp.light : "#F2F2F4",
        color: live ? ramp.dark : "#555555",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      <Icon name={icon} size={20} />
    </span>
    <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1, minWidth: 0 }}>
      {kind ? (
        <span
          data-anim="workflow-kind"
          style={{
            alignSelf: "flex-start",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: ".07em",
            textTransform: "uppercase",
            color: ramp.dark,
            background: ramp.light,
            borderRadius: 100,
            padding: "4px 10px",
            marginBottom: 2,
          }}
        >
          {kind}
        </span>
      ) : null}
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>{title}</span>
        {at ? (
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 15,
              color: live ? ramp.dark : "#999999",
              fontWeight: live ? 700 : 400,
            }}
          >
            {at}
          </span>
        ) : null}
      </div>
      {body ? (
        <span style={{ fontSize: BODY, lineHeight: 1.4, color: "#555555" }}>{body}</span>
      ) : null}
    </div>
  </div>
);

/** Una burbuja. Lo nuestro va a la derecha con el acento del producto. */
export const Bubble: React.FC<{
  readonly text: string;
  readonly mine: boolean;
  readonly ramp: ProductRamp;
}> = ({ text, mine, ramp }) => (
  <span
    data-anim="bubble"
    style={{
      alignSelf: mine ? "flex-end" : "flex-start",
      maxWidth: "88%",
      fontSize: 16.5,
      lineHeight: 1.45,
      color: mine ? "#12160A" : "#2B2B33",
      background: mine ? ramp.light : "#F2F2F4",
      borderRadius: 16,
      borderBottomRightRadius: mine ? 5 : 16,
      borderBottomLeftRadius: mine ? 16 : 5,
      padding: "13px 16px",
    }}
  >
    {text}
  </span>
);

/** Una píldora de estado, para reusar los tres tonos semánticos del DS. */
export const TONE = {
  ok: { fg: "#176A46", bg: "#E4F4EC" },
  wait: { fg: "#7A6600", bg: "rgba(241,194,0,.22)" },
  off: { fg: "#999999", bg: "#F2F2F4" },
  alert: { fg: "#B3090F", bg: "#FDF2F2" },
} as const;

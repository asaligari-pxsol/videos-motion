import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface } from "../shared/dcSurface";
import { productRamps } from "../../tokens";
import { chat, chatOutcome } from "./data";

/**
 * **02.G · `MotorAgentChat`** — la conversación del Agente de Reservas.
 *
 * Transpilada de `assets/claude-design/02 Motor de Reservas.dc.html`.
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Es el hilo que se anima paso a paso: entra la consulta del huésped, el
 * agente tipea, responde con tarifas reales del PMS, y la reserva se confirma.
 * El remate — *"Entra al PMS como reserva directa · sin comisión de OTA"* — es
 * el argumento comercial del motor: cada reserva que entra por acá no paga
 * comisión.
 *
 * El export anota esta región como armada por diseño y no copiada de una
 * captura. Se usa igual: sale de la estructura real del producto.
 *
 * Ganchos: `chat-panel`, `chat-bubble`, `chat-typing`, `chat-outcome`.
 */

const ramp = productRamps.motor;

export const MotorAgentChat: React.FC<{
  /** Cuántas burbujas ya entraron. */
  readonly bubblesIn?: number;
  /** Si el agente está tipeando la siguiente. */
  readonly typing?: boolean;
  /** Si el remate de reserva confirmada ya apareció. */
  readonly showOutcome?: boolean;
}> = ({ bubblesIn = chat.length, typing = false, showOutcome = true }) => (
  <div
    data-anim="chat-panel"
    style={{
      ...dcCardSurface,
      width: SCENE_WIDTH,
      padding: "30px 32px",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      fontFamily: uiFontFamily,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 6 }}>
      <span
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: ramp.base,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="sparkles" size={20} color="#fff" />
      </span>
      <span style={{ fontSize: 19, fontWeight: 700, color: "#0A0A0A" }}>
        Agente de Reservas
      </span>
    </div>

    {chat.slice(0, bubblesIn).map((m, i) => {
      // El agente es **nuestro** lado: va a la derecha y con el acento del
      // producto. El huésped queda a la izquierda, en gris. Al revés se lee
      // como que el hotel es el que pregunta.
      const mine = m.from === "agent";
      return (
        <div
          key={i}
          data-anim="chat-bubble"
          style={{
            alignSelf: mine ? "flex-end" : "flex-start",
            maxWidth: "78%",
            fontSize: 17,
            lineHeight: 1.5,
            whiteSpace: "pre-line",
            color: mine ? "#fff" : "#0A0A0A",
            background: mine ? ramp.base : "#F2F2F4",
            borderRadius: 18,
            borderBottomLeftRadius: mine ? 18 : 6,
            borderBottomRightRadius: mine ? 6 : 18,
            padding: "14px 18px",
          }}
        >
          {m.text}
        </div>
      );
    })}

    {typing ? (
      <div
        data-anim="chat-typing"
        style={{
          alignSelf: "flex-start",
          display: "flex",
          gap: 6,
          background: "#F2F2F4",
          borderRadius: 18,
          borderBottomLeftRadius: 6,
          padding: "16px 20px",
        }}
      >
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#999",
              opacity: 0.4 + d * 0.25,
            }}
          />
        ))}
      </div>
    ) : null}

    {showOutcome ? (
      <div
        data-anim="chat-outcome"
        style={{
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#E4F4EC",
          borderRadius: 14,
          padding: "16px 18px",
        }}
      >
        <Icon name="checkCircle2" size={22} color="#176A46" />
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: "#176A46" }}>
            {chatOutcome.label}
          </span>
          <span style={{ fontSize: 15, color: "#176A46" }}>{chatOutcome.detail}</span>
        </div>
      </div>
    ) : null}
  </div>
);

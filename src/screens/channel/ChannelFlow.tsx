import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { productRamps } from "../../tokens";
import { channelFlow } from "./data";
import { dcCardSurface } from "../shared/dcSurface";

/**
 * **03.G · `ChannelFlow`** — el argumento del producto en cinco frases.
 *
 * *"Cambiás una tarifa → Elegís el rango → Se empuja a los canales → Cada canal
 * confirma → Sin overbooking."*
 *
 * Es la **contraprueba directa del beat 3 de la intro** — *"cada canal, un
 * mundo aparte"*. Acá el cupo es uno solo. Por eso entra al video como plano
 * de texto y no solo como widget: el widget muestra que funciona, el flujo
 * dice por qué importa.
 *
 * El paso 01 va con el acento del **Motor** y no el de Channel — así lo define
 * el `.dc`, porque la tarifa se carga en el PMS y recién después sale a los
 * canales. Es el único lugar del video donde dos acentos de producto conviven,
 * y es deliberado: cuenta que los módulos se hablan.
 *
 * Ganchos: `flow`, `flow-step`.
 */

export const ChannelFlow: React.FC<{
  /** Cuántos pasos ya entraron, para revelarlos de a uno. */
  readonly revealed?: number;
}> = ({ revealed = channelFlow.length }) => (
  <div
    data-anim="flow"
    style={{
      ...dcCardSurface,
      width: 900,
      padding: "34px 38px",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      fontFamily: uiFontFamily,
    }}
  >
    {channelFlow.slice(0, revealed).map((f, i) => {
      const ramp = i === 0 ? productRamps.motor : productRamps.channel;
      return (
        <div
          key={f.step}
          data-anim="flow-step"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 18,
            padding: "16px 0",
            borderTop: i === 0 ? "none" : "1px solid rgba(0,0,23,.08)",
          }}
        >
          <span
            style={{
              width: 46,
              height: 46,
              borderRadius: 13,
              background: ramp.light,
              color: ramp.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <Icon name={f.icon} size={22} />
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: "#0A0A0A" }}>
              {f.title}
            </span>
            <span style={{ fontSize: 16.5, lineHeight: 1.5, color: "#555555" }}>
              {f.body}
            </span>
          </div>
        </div>
      );
    })}
  </div>
);

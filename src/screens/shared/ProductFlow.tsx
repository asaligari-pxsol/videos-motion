import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface } from "./dcSurface";
import { productRamps } from "../../tokens";
import type { ProductKey } from "../../tokens";

/**
 * **El flujo de tareas** — el argumento del producto en cinco frases.
 *
 * Cada `.dc` trae su región de flujo (`02.H`, `03.G`, `05.F`, `06.D`, `08.E`,
 * `09.G`) y las seis tienen la misma forma: cinco pasos numerados con ícono,
 * título y una línea. Por eso vive en `shared/` y no repetido seis veces.
 *
 * ## Un paso puede llevar el acento de OTRO producto
 *
 * No es un error de transcripción: lo definen los `.dc`. El paso 01 de Channel
 * va con el acento del Motor (la tarifa se carga en el PMS antes de salir a
 * los canales); el paso 05 del Motor va con el de Channel (el cupo lo propaga
 * el Channel Manager).
 *
 * Son los dos únicos lugares del video donde conviven dos acentos de producto,
 * y son deliberados: cuentan que los módulos se hablan. Es el argumento
 * "all-in-one" dicho a escala de una tarjeta.
 *
 * Ganchos: `flow`, `flow-step`.
 */

export type FlowStep = {
  readonly step: string;
  readonly icon: IconName;
  readonly title: string;
  readonly body: string;
};

export const ProductFlow: React.FC<{
  readonly steps: readonly FlowStep[];
  /** Acento por defecto de todos los pasos. */
  readonly product: ProductKey;
  /** Índices que llevan el acento de otro producto, con cuál. */
  readonly accentOverrides?: Readonly<Record<number, ProductKey>>;
  /** Cuántos pasos ya entraron. */
  readonly revealed?: number;
}> = ({ steps, product, accentOverrides = {}, revealed = steps.length }) => (
  <div
    data-anim="flow"
    style={{
      ...dcCardSurface,
      width: SCENE_WIDTH,
      padding: "34px 38px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      fontFamily: uiFontFamily,
    }}
  >
    {steps.slice(0, revealed).map((f, i) => {
      const ramp = productRamps[accentOverrides[i] ?? product];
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
            <span style={{ fontSize: 20, fontWeight: 700, color: "#0A0A0A" }}>{f.title}</span>
            <span style={{ fontSize: 16.5, lineHeight: 1.5, color: "#555555" }}>{f.body}</span>
          </div>
        </div>
      );
    })}
  </div>
);

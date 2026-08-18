import { ProductFlow } from "../shared/ProductFlow";
import { motorFlow } from "./data";

/**
 * **02.H · `MotorFlow`.** El paso 05 lleva el acento del Channel Manager: la
 * reserva entra al PMS y el cupo lo propaga el Channel. Así lo define el `.dc`.
 */
export const MotorFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow
    steps={motorFlow}
    product="motor"
    accentOverrides={{ 4: "channel" }}
    revealed={revealed}
  />
);

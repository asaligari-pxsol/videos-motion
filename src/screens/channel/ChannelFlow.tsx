import { ProductFlow } from "../shared/ProductFlow";
import { channelFlow } from "./data";

/**
 * **03.G · `ChannelFlow`.** El paso 01 lleva el acento del Motor: la tarifa se
 * carga en el PMS antes de salir a los canales. Así lo define el `.dc`.
 *
 * Es la contraprueba directa del beat 3 de la intro — "cada canal, un mundo
 * aparte". Acá el cupo es uno solo.
 */
export const ChannelFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow
    steps={channelFlow}
    product="channel"
    accentOverrides={{ 0: "motor" }}
    revealed={revealed}
  />
);

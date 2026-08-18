/**
 * **Channel Manager** — transpilado de
 * `assets/claude-design/03 Channel Manager.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 03.A | `ChannelListScreen` — pantalla completa, 8 canales reales |
 * | 03.C | `ChannelBulkSync` — **el momento del producto**: 7 meses + propagación |
 * | 03.D | `ChannelModuleCard` — la tarjeta propia, con la cascada |
 * | 03.G | `ChannelFlow` — el argumento en 5 frases |
 *
 * El sidebar expandido (03.E) vive en `shared/AppSidebarExpanded` porque el
 * submenú de Reservas es el mismo en los ocho productos.
 */
export { ChannelModuleCard } from "./ChannelModuleCard";
export { ChannelBulkSync } from "./ChannelBulkSync";
export { ChannelFlow } from "./ChannelFlow";
export { ChannelListScreen } from "./ChannelListScreen";

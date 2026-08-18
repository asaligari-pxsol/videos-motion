import { AgentesRoster } from "./AgentesRoster";
import { AgenteWizardModal } from "./AgenteWizardModal";

/**
 * La 04.A con el modal encima — el estado que muestra la captura
 * `agentes-ia-crear-agente.png`.
 *
 * Existe como componente propio porque el modal se monta **sobre** la
 * pantalla, no dentro: así `AgentesRoster` sigue sirviendo sola para el plano
 * anterior del beat (antes del clic en "+ Crear agente").
 */
export const AgentesWizardScreen: React.FC<{
  readonly step?: number;
  readonly nameTyped?: string;
}> = ({ step, nameTyped }) => (
  <div style={{ position: "relative", width: 1920, height: 1000 }}>
    <AgentesRoster />
    <AgenteWizardModal step={step} nameTyped={nameTyped} />
  </div>
);

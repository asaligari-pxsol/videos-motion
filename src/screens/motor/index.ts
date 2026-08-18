/**
 * **Motor de Reservas** — transpilado de
 * `assets/claude-design/02 Motor de Reservas.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 02.D | `MotorModuleCard` — fechas + tarifas, su gesto distintivo |
 * | 02.F | `MotorScenarios` — reglas de tarifa por intervalo |
 * | 02.G | `MotorAgentChat` — el agente cotizando y confirmando |
 * | 02.H | `MotorFlow` — el argumento en 5 frases |
 *
 * `02.C MotorPublicEngine` (el motor embebido en el sitio) queda sin
 * transpilar: es la región probablemente capturada en v8, y con v10 como
 * decisión vigente no aporta. No bloquea nada.
 */
export { MotorModuleCard } from "./MotorModuleCard";
export { MotorAgentChat } from "./MotorAgentChat";
export { MotorScenarios } from "./MotorScenarios";
export { MotorFlow } from "./MotorFlow";

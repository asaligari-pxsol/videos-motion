/**
 * Pantallas de **Pxsol IA**, transcritas de las capturas reales de
 * `assets/capturas/` (18 ago 2026).
 *
 * | Región | Componente | De qué captura |
 * |---|---|---|
 * | 04.A | `AgentesRoster` | `agentes-ia-crear-agente.png` (el fondo) |
 * | 04.B | `AgenteWizardModal` | `agentes-ia-crear-agente.png` (el modal) |
 * | 04.C | `RutinasList` | `agentes-ia-rutinas.png` |
 * | 04.D | `AgenteWorkflow` | **del export**, ver abajo |
 *
 * **Esto reemplaza a la 04.B/04.D del export de Claude Design**, que su propia
 * nota declaraba como *"estructura propuesta, no transcripción"* por no tener
 * captura del módulo real. Ya no aplica.
 *
 * ⚠️ **Precisión del 17 sep 2026: a la 04.D nunca la reemplazó nada.** De las dos
 * que esa frase da por reemplazadas, la 04.B sí tiene su pantalla de captura
 * (`AgenteWizardModal`) y la 04.D **no**: `RutinasList` es la 04.C, la lista de
 * rutinas, que es otro contenido. Los pasos del workflow —disparador, condición y
 * tres acciones— **ya estaban en el video** desde siempre, dibujados por el tile
 * `AgenteRoutine` con los datos del `renderVals()` del export.
 *
 * O sea que la fuente de esas dos paradas era el export igual, sólo que sin su
 * layout. `AgenteWorkflow` transpila la región de verdad, que es apaisada. Está
 * habilitado por la precisión de la regla dura #1 (18 ago 2026): *"las regiones de
 * los `.dc`, incluidas las que el export anota como no salidas de una captura, son
 * fuente válida y se animan"*.
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1). Se animan desde afuera.
 */
export { AgentesRoster, AgentSparkles } from "./AgentesRoster";
export { AgenteWizardModal } from "./AgenteWizardModal";
export { RutinasList } from "./RutinasList";
export { AgentesWizardScreen } from "./AgentesWizardScreen";
export { AgenteWorkflow } from "./AgenteWorkflow";

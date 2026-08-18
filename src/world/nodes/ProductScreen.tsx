import { interpolate, useCurrentFrame } from "remotion";
import { PmsOccupancyPlan } from "../../screens/pms";
import { AgentesWizardScreen, RutinasList } from "../../screens/agentes";
import { demo } from "../../screens/shared/demo";
import { EASE_PXS } from "../../tokens";

/**
 * **La pantalla real de un producto, usándose.**
 *
 * `docs/03-beats.md`, "Mapa de interacciones": cada producto tiene que
 * mostrarse **en uso**, con una operación que el producto realmente hace. No
 * una captura estática con un efecto de cámara encima.
 *
 * ## La regla dura
 *
 * Cada interacción de acá corresponde a un `data-anim` **verificado con grep**
 * sobre el `.dc` o sobre una captura real. Si un gesto necesita un elemento
 * que la pantalla real no tiene, no se inventa: se cambia la interacción. Ya
 * pasó dos veces —el detalle expandido de reserva del PMS y el editor de
 * módulos arrastrables de Página Web no existen— y las dos se reemplazaron
 * por operaciones que sí existen.
 *
 * ## El tiempo es local al nodo
 *
 * `startFrame` es el frame en que la cámara llega. La interacción arranca ahí,
 * no en el frame 0 del video.
 */

/** Frames que tarda cada paso del wizard de Agentes. */
const WIZARD_STEP_FRAMES = 26;

/** Cuándo arranca a tiperse el nombre, respecto de la llegada. */
const TYPE_START = 10;
const TYPE_FRAMES = 22;

/**
 * **Agentes de IA — el beat de cierre.**
 *
 * Transcrito de capturas reales (`assets/capturas/`). La interacción, decidida
 * el 18 ago 2026, reemplaza a la conversación de chat que se había planeado:
 * un chat de IA lo tiene cualquiera; un wizard para crear un agente con
 * avatar, misión y herramientas es propio de Pxsol.
 *
 * 1. Se tipea el nombre del agente
 * 2. El wizard avanza por los 3 pasos y la barra de progreso se llena
 * 3. Corte a Rutinas: la rutina aparece con el badge "Activa"
 *
 * El remate es Rutinas, no el wizard: *"tareas programadas que tus agentes
 * ejecutan por vos"* dice **el hotel funciona sin vos**, que es una promesa
 * más grande que "la IA responde".
 */
const AgentesEnUso: React.FC<{ readonly startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const t = frame - startFrame;

  // El nombre se tipea carácter por carácter, como `TypedSearch`.
  const typed = Math.round(
    interpolate(t, [TYPE_START, TYPE_START + TYPE_FRAMES], [0, demo.agente.length], {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Los 3 pasos, uno tras otro, después del tipeo.
  const stepsStart = TYPE_START + TYPE_FRAMES + 8;
  const step = Math.min(
    2,
    Math.max(0, Math.floor((t - stepsStart) / WIZARD_STEP_FRAMES)),
  );

  // Cuando el wizard termina, corte a Rutinas. Es un corte seco: el flash de
  // un frame que el spec permite en cambios de plano.
  const rutinasAt = stepsStart + WIZARD_STEP_FRAMES * 3 + 10;

  if (t >= rutinasAt) {
    return <RutinasList />;
  }

  return (
    <AgentesWizardScreen step={step} nameTyped={demo.agente.slice(0, typed)} />
  );
};

/**
 * **PMS — el beat que abre.**
 *
 * La interacción propuesta era *"una reserva se expande y muestra el
 * detalle"*, pero **el `.dc` no tiene panel de detalle ni estado expandido**.
 * Lo que sí existe y es operación real del Plano de Ocupación: las barras de
 * reserva dibujándose de izquierda a derecha, que es literalmente lo que la
 * nota del propio `.dc` dice que mejor funciona en el video.
 */
const PmsEnUso: React.FC<{ readonly startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const t = frame - startFrame;

  const sweep = interpolate(t, [8, 44], [0, 100], {
    easing: EASE_PXS,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "relative", width: 1920, height: 1000, background: "#fff" }}>
      {/* La grilla se descubre de izquierda a derecha. */}
      <div style={{ clipPath: `inset(0 ${100 - sweep}% 0 0)` }}>
        <PmsOccupancyPlan />
      </div>
      {/*
        La columna fija de habitaciones queda visible desde el principio: lo
        que se dibuja son las barras, no los nombres. Misma pantalla montada
        dos veces y recortada distinto — no toca la transcripción.
      */}
      <div style={{ position: "absolute", inset: 0, width: 250, overflow: "hidden" }}>
        <PmsOccupancyPlan />
      </div>
    </div>
  );
};

/** Qué pantalla real le corresponde a cada producto con zoom profundo. */
export const ProductScreen: React.FC<{
  readonly id: string;
  readonly startFrame: number;
}> = ({ id, startFrame }) => {
  if (id === "p8-agentes") return <AgentesEnUso startFrame={startFrame} />;
  if (id === "p1-pms") return <PmsEnUso startFrame={startFrame} />;
  return null;
};

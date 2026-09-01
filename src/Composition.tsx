import { Composition } from "remotion";
import { FRAME_H, FRAME_W } from "./world/framing";

/**
 * ⚠️ **Esto NO es el video. Es un cascarón.** `HotelgaTV` devuelve `null`, y sus
 * `55 * 30` frames son de una estimación vieja que nunca se actualizó.
 *
 * **El video real es la composición `World`** (`src/world/World.tsx`): 1920×1080,
 * 30 fps, **4500 frames = 2:30**, y es la que se renderiza. La duración vive en
 * `VIDEO_DURATION_FRAMES` (`src/world/idle.ts`), un solo lugar.
 *
 * Este archivo sobrevive de cuando el plan era encadenar beats con
 * `TransitionSeries`. La arquitectura de lienzo y cámara (`docs/11-motion-spec.md`)
 * lo reemplazó: no hay escenas que encadenar, hay un mundo y una cámara que lo
 * recorre. Se borra cuando alguien confirme que no queda nada apuntando acá.
 *
 * El ancho y el alto salen de `framing.ts` → `videoConfig`, como todas las demás:
 * el número no se escribe dos veces.
 */
export const MyComposition = () => {
  return (
    <Composition
      id="PxsolHotelgaTV"
      component={HotelgaTV}
      durationInFrames={55 * 30}
      fps={30}
      width={FRAME_W}
      height={FRAME_H}
    />
  );
};

export const HotelgaTV: React.FC = () => {
  return null;
};

import { Composition } from "remotion";
import { FRAME_H, FRAME_W } from "./world/framing";

/**
 * Composición principal — el video del televisor del stand de Pxsol en
 * Hotelga (CLAUDE.md): 1920×1080, 30 fps, ~55 s en loop.
 *
 * Todavía no tiene escenas (beats) ni pantallas importadas — eso viene
 * después. Mientras tanto, la capa base (Grain, MeshGradient, SolidCard,
 * helpers 3D) se prueba en las composiciones de la carpeta "Base" del
 * Studio, ver src/previews/.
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

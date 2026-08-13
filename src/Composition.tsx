import { Composition } from "remotion";

/**
 * Composición principal — el video del televisor del stand de Pxsol en
 * Hotelga (CLAUDE.md): 1080×1920, 30 fps, ~55 s en loop.
 *
 * Todavía no tiene escenas (beats) ni pantallas importadas — eso viene
 * después. Mientras tanto, la capa base (Grain, MeshGradient, GlassCard,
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
      width={1080}
      height={1920}
    />
  );
};

export const HotelgaTV: React.FC = () => {
  return null;
};

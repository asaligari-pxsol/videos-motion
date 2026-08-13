import "./index.css";
import { Composition, Folder } from "remotion";
import { MyComposition } from "./Composition";
import { GrainPreview } from "./previews/GrainPreview";
import { MeshGradientPreview } from "./previews/MeshGradientPreview";
import { GlassCardPreview } from "./previews/GlassCardPreview";
import { Perspective3DPreview } from "./previews/Perspective3DPreview";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {/*
        Carpeta "Base" — composiciones de referencia para tunear la capa
        base del video (Grain, MeshGradient, GlassCard, helpers 3D) desde
        el Studio. No son beats: cuando se armen las escenas reales, estos
        componentes se importan ahí directamente.
      */}
      <Folder name="Base">
        <Composition
          id="Base-Grain"
          component={GrainPreview}
          durationInFrames={600}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Base-MeshGradient"
          component={MeshGradientPreview}
          durationInFrames={600}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Base-GlassCard"
          component={GlassCardPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Base-Perspective3D"
          component={Perspective3DPreview}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};

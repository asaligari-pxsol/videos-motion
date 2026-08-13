import { AbsoluteFill, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MeshGradient } from "../components/MeshGradient";
import { Grain } from "../components/Grain";
import { mosaicTileTransform, radialVortexTransform } from "../components/perspective3d";

const MOSAIC_COUNT = 6;
const MOSAIC_COLUMNS = 3;
const VORTEX_COUNT = 6;
const VORTEX_RADIUS = 220;

const tileStyle = {
  width: 140,
  height: 100,
  marginLeft: -70,
  marginTop: -50,
  position: "absolute",
  background: "rgba(255,255,255,0.72)",
  backdropFilter: "blur(24px)",
  borderRadius: 20,
  border: "1px solid rgba(255,255,255,.6)",
  boxShadow: "0 8px 24px rgba(0,0,0,.18)",
} as const;

/**
 * Composición de referencia — NO es un beat del video.
 *
 * Muestra los dos helpers de perspectiva 3D en loop, para poder juzgar
 * ritmo y ángulos antes de armar las escenas reales:
 * - Arriba: mosaico disperso que colapsa en mazo y vuelve a abrirse.
 * - Abajo: vórtice radial que gira hasta quedar de canto y vuelve.
 *
 * `mosaicTileTransform` y `radialVortexTransform` son funciones puras
 * (`src/components/perspective3d.ts`); acá se les da `collapseProgress` /
 * `spinProgress` calculados con `useCurrentFrame()` + `interpolate()`,
 * siguiendo la convención de animación del proyecto.
 */
export const Perspective3DPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const collapseProgress = interpolate(
    frame,
    [0, durationInFrames / 2, durationInFrames],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const spinProgress = interpolate(
    frame,
    [0, durationInFrames / 2, durationInFrames],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column" }}>
      <MeshGradient />
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          perspective: 1600,
        }}
      >
        {Array.from({ length: MOSAIC_COUNT }).map((_, index) => {
          const pose = mosaicTileTransform({
            index,
            total: MOSAIC_COUNT,
            columns: MOSAIC_COLUMNS,
            driftFrame: frame,
            collapseProgress,
            tileWidth: 140,
            tileHeight: 100,
          });
          return (
            <div
              key={index}
              style={{
                ...tileStyle,
                transformStyle: pose.transformStyle,
                transform: pose.transform,
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          perspective: 1600,
        }}
      >
        {Array.from({ length: VORTEX_COUNT }).map((_, index) => {
          const pose = radialVortexTransform({
            index,
            total: VORTEX_COUNT,
            radius: VORTEX_RADIUS,
            spinProgress,
          });
          return (
            <div
              key={index}
              style={{
                ...tileStyle,
                transformStyle: pose.transformStyle,
                transform: pose.transform,
              }}
            />
          );
        })}
      </div>
      <Grain />
      <Interactive.Div
        name="Leyenda"
        style={{
          position: "absolute",
          bottom: 60,
          left: 60,
          right: 60,
          textAlign: "center",
          color: "white",
          fontSize: 28,
          fontFamily: "sans-serif",
          opacity: 0.85,
        }}
      >
        Preview — mosaico ↔ mazo (arriba) · vórtice radial (abajo)
      </Interactive.Div>
    </AbsoluteFill>
  );
};

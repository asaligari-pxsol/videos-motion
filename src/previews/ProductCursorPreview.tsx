import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { Cursor, CursorMotionSchema, DEFAULT_CURSOR_MOTION } from "../components/Cursor";

/**
 * Composición de referencia — NO es un beat del video (regla dura #1 de
 * CLAUDE.md). Dos cajas placeholder genéricas; el cursor se mueve de una
 * a la otra y hace clic. `motion` expone `CursorMotionSchema` como prop
 * de la composición (Root.tsx) para ajustar el ritmo desde el Studio
 * antes de que exista ninguna pantalla real.
 */
export const ProductCursorPreviewSchema = z.object({
  motion: CursorMotionSchema,
});

export const ProductCursorPreview: React.FC<
  z.infer<typeof ProductCursorPreviewSchema>
> = ({ motion = DEFAULT_CURSOR_MOTION }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F9F9F9" }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 64,
          flexDirection: "row",
        }}
      >
        <div
          style={{
            width: 220,
            height: 140,
            borderRadius: 12,
            border: "2px solid #d4d4d8",
            backgroundColor: "#ffffff",
          }}
        />
        <div
          style={{
            width: 220,
            height: 140,
            borderRadius: 12,
            border: "2px solid #d4d4d8",
            backgroundColor: "#ffffff",
          }}
        />
      </AbsoluteFill>

      <Cursor
        name="Cursor (preview)"
        fromX={410}
        fromY={950}
        toX={730}
        toY={950}
        startFrame={20}
        clickFrame={50}
        motion={motion}
      />
    </AbsoluteFill>
  );
};

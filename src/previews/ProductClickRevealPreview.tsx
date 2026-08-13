import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { Cursor, CursorMotionSchema, DEFAULT_CURSOR_MOTION } from "../components/Cursor";
import { clickRevealProgress } from "../components/clickReveal";
import { ExpandReveal } from "../components/ExpandReveal";

const CLICK_FRAME = 40;

/**
 * Composición de referencia — NO es un beat del video. Una fila
 * placeholder que se expande cuando el cursor la clickea — el caso más
 * común de "el elemento reacciona al clic" (docs/03-beats.md).
 * `revealDurationFrames` y `motion` (del cursor) quedan editables desde
 * el Studio vía la composición (Root.tsx).
 */
export const ProductClickRevealPreviewSchema = z.object({
  revealDurationFrames: z.number().min(4).max(60),
  motion: CursorMotionSchema,
});

export const ProductClickRevealPreview: React.FC<
  z.infer<typeof ProductClickRevealPreviewSchema>
> = ({ revealDurationFrames = 20, motion = DEFAULT_CURSOR_MOTION }) => {
  const frame = useCurrentFrame();
  const progress = clickRevealProgress(frame, CLICK_FRAME, revealDurationFrames);

  return (
    <AbsoluteFill style={{ backgroundColor: "#F9F9F9" }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: 420 }}>
          <div
            style={{
              height: 64,
              borderRadius: 10,
              border: "2px solid #d4d4d8",
              backgroundColor: "#ffffff",
            }}
          />
          <ExpandReveal
            name="Panel — expande al clic (preview)"
            progress={progress}
            maxHeightPx={180}
          >
            <div
              style={{
                marginTop: 8,
                height: 172,
                borderRadius: 10,
                border: "2px solid #d4d4d8",
                backgroundColor: "#ffffff",
              }}
            />
          </ExpandReveal>
        </div>
      </AbsoluteFill>

      <Cursor
        name="Cursor (preview)"
        fromX={330}
        fromY={850}
        toX={540}
        toY={882}
        startFrame={10}
        clickFrame={CLICK_FRAME}
        motion={motion}
      />
    </AbsoluteFill>
  );
};

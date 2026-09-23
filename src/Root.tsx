import React from "react";
import { Composition, Folder } from "remotion";
import { CUADRADO, Escena, HORIZONTAL } from "./motor";
import { duracion } from "./guion";
import { VIDEOS } from "./videos";
import { FPS } from "./tokens";

export const RemotionRoot: React.FC = () => (
  <>
    {[false, true].map((personas) => [HORIZONTAL, CUADRADO].map((fmt) => (
      <Folder key={`${fmt.id}${personas}`} name={`${fmt.id === "h" ? "Horizontal-16x9" : "Cuadrado-1x1"}${personas ? "-personas" : ""}`}>
        {VIDEOS.map((v) => (
          <Composition
            key={v.id}
            id={`${v.id}-${fmt.id === "h" ? "16x9" : "1x1"}${personas ? "-P" : ""}`}
            component={Escena}
            durationInFrames={duracion(v.pasos)}
            fps={FPS}
            width={fmt.w}
            height={fmt.h}
            defaultProps={{ videoId: v.id, fmtId: fmt.id, personas, durs: v.pasos.map((p) => p.dur) }}
          />
        ))}
      </Folder>
    )))}
  </>
);

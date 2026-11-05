import React from "react";
import { Composition, Folder } from "remotion";
import { CUADRADO, Escena, HORIZONTAL } from "./motor";
import { duracion } from "./guion";
import { VIDEOS } from "./videos";
import { FPS } from "./tokens";
import { VITRINA } from "./vitrina";
import { Studio, STUDIO_TOTAL } from "./studio/Studio";
import { Suite, SUITE_TOTAL, SuiteLiqwyd, SUITE_LIQWYD_TOTAL } from "./suite/Suite";
import { PxsolIAAdopcion, PXSOLIA_ADOPCION_TOTAL } from "./adopcion/PxsolIA";
import { PxsolIAInmersivo, PXSOLIA_INMERSIVO_TOTAL } from "./adopcion/PxsolIAInmersivo";
import { PxsolIAInmersivoVertical, PXSOLIA_VERTICAL_TOTAL } from "./adopcion/PxsolIAInmersivoVertical";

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
    {/* Pxsol Studio · Ads + Redes + MyLinks (06/10/2026): lenguaje propio, sin voz en off. */}
    <Folder name="Studio">
      <Composition id="Studio-16x9" component={Studio} durationInFrames={STUDIO_TOTAL} fps={FPS} width={1920} height={1080} />
      {/* Suite de marketing (07/10/2026, devolución): campaña paraguas, Ads → Redes → MyLinks → Web. */}
      <Composition id="SuiteMarketing-16x9" component={Suite} durationInFrames={SUITE_TOTAL} fps={FPS} width={1920} height={1080} />
      {/* Misma pieza a 100 bpm, con «It Will Be OK» de LiQWYD (CC BY 3.0). */}
      <Composition id="SuiteLiqwyd-16x9" component={SuiteLiqwyd} durationInFrames={SUITE_LIQWYD_TOTAL} fps={FPS} width={1920} height={1080} />
    </Folder>
    {/* Video de adopción Pxsol IA (02/11/2026): hecho acá en lugar de Claude Design, 4K con --scale=2. */}
    <Folder name="Adopcion">
      <Composition id="PxsolIA-Adopcion-16x9" component={PxsolIAAdopcion} durationInFrames={PXSOLIA_ADOPCION_TOTAL} fps={FPS} width={1920} height={1080} />
      <Composition id="PxsolIA-Adopcion-16x9-Inmersivo" component={PxsolIAInmersivo} durationInFrames={PXSOLIA_INMERSIVO_TOTAL} fps={FPS} width={1920} height={1080} />
      <Composition id="PxsolIA-Adopcion-9x16-Inmersivo" component={PxsolIAInmersivoVertical} durationInFrames={PXSOLIA_VERTICAL_TOTAL} fps={FPS} width={1080} height={1920} />
    </Folder>
    {/* Vitrina del PWA de FITPAR (05/10/2026): una por sección del PWA, en loop. */}
    <Folder name="Vitrina-PWA">
      {Object.entries(VITRINA).map(([k, v]) => (
        <Composition
          key={k}
          id={`vitrina-${k}`}
          component={Escena}
          durationInFrames={duracion(v.pasos)}
          fps={FPS}
          width={1920}
          height={1080}
          defaultProps={{ videoId: v.id, fmtId: "h" as const, vitrina: k }}
        />
      ))}
    </Folder>
  </>
);

import { AbsoluteFill } from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import { z } from "zod";
import { Grain } from "../../components/Grain";
import { Beat1Sistemas } from "./Beat1Sistemas";
import { Beat2Planillas } from "./Beat2Planillas";
import { Beat3Canales } from "./Beat3Canales";
import { Beat4Contexto } from "./Beat4Contexto";
import { Beat5Pivot } from "./Beat5Pivot";
import { Beat6Puente } from "./Beat6Puente";
import { Beat7Reveal } from "./Beat7Reveal";
import { WhiteFlash } from "./WhiteFlash";
import { DEFAULT_WORD_VARIANCE } from "./wordVariance";
import { DEFAULT_SCALE_TRANSITION, ScaleTransitionSchema } from "./sceneTransitions";

/**
 * Intro completa del video (docs/03-beats.md, Parte B §1, 0:00–0:24).
 * 720 frames @ 30fps, 1080×1920.
 *
 * Cada beat es su propia composición (CLAUDE.md, convención "una
 * composición por beat"), registrada también individualmente en Root.tsx
 * dentro de la carpeta "Intro". Se encadenan con `<TransitionSeries.Sequence>`,
 * sin `<TransitionSeries.Transition>`. **Tres tipos de corte** — la
 * variedad es lo que hace que no se sienta repetitivo aunque cada uno
 * esté bien hecho (docs/03-beats.md):
 *
 * - **Beat1→2 y Beat4→5 — camera pass-through:** el beat que sale
 *   atraviesa (escala + blur) y el siguiente ya se ve espiando detrás
 *   (`Beat1Sistemas.tsx`, `Beat4Contexto.tsx`)
 * - **Beat2→3, Beat3→4, Beat6→7 — scale transition:** el que sale encoge
 *   con fade, el que entra llega desde afuera (`sceneTransitions.ts`)
 * - **Beat5→6 — flash de un frame:** el único que queda, para no perder
 *   el recurso
 *
 * `scaleTransition` es un solo valor compartido por los tres cortes de
 * ese tipo — tiene más sentido juzgarlo viendo la Intro completa (dos
 * beats a la vez) que en una composición de beat aislada, por eso el
 * schema vive acá y no en cada beat.
 *
 * El grano (técnica 5) va una sola vez acá arriba de todo, no repetido
 * por beat.
 *
 * Copy: APROBADO el 13 de agosto de 2026 (docs/03-beats.md).
 * Tagline oficial "Software Hotelero all-in-one" (13 ago 2026, reemplaza
 * a "Tu hotel, un solo sistema", eliminada del proyecto). No modificar el
 * texto de las escenas sin volver a consultar.
 */
export const IntroSchema = z.object({
  scaleTransition: ScaleTransitionSchema,
});

export const Intro: React.FC<z.infer<typeof IntroSchema>> = ({
  scaleTransition = DEFAULT_SCALE_TRANSITION,
}) => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={90}
          name="Beat 1 · Sistemas sueltos"
        >
          <Beat1Sistemas variance={DEFAULT_WORD_VARIANCE} />
        </TransitionSeries.Sequence>
        {/* Sin flash: camera pass-through (Beat1Sistemas.tsx). */}

        <TransitionSeries.Sequence
          durationInFrames={90}
          name="Beat 2 · Planillas que no se hablan entre sí"
        >
          <Beat2Planillas framesPerChar={2} scaleTransition={scaleTransition} />
        </TransitionSeries.Sequence>
        {/* Sin flash: scale transition (Beat2Planillas.tsx). */}

        <TransitionSeries.Sequence
          durationInFrames={90}
          name="Beat 3 · Cada canal, un mundo aparte"
        >
          <Beat3Canales
            variance={DEFAULT_WORD_VARIANCE}
            scaleTransition={scaleTransition}
          />
        </TransitionSeries.Sequence>
        {/* Sin flash: scale transition (Beat3Canales.tsx). */}

        <TransitionSeries.Sequence
          durationInFrames={90}
          name="Beat 4 · Contexto perdido"
        >
          <Beat4Contexto scaleTransition={scaleTransition} />
        </TransitionSeries.Sequence>
        {/* Sin flash: camera pass-through (Beat4Contexto.tsx). */}

        <TransitionSeries.Sequence
          durationInFrames={120}
          name="Beat 5 · Es hora de terminar con el caos"
        >
          <Beat5Pivot variance={DEFAULT_WORD_VARIANCE} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Overlay durationInFrames={1}>
          <WhiteFlash />
        </TransitionSeries.Overlay>

        <TransitionSeries.Sequence durationInFrames={90} name="Beat 6 · Conocé">
          <Beat6Puente framesPerChar={2} scaleTransition={scaleTransition} />
        </TransitionSeries.Sequence>
        {/* Sin flash: scale transition (Beat6Puente.tsx). */}

        <TransitionSeries.Sequence
          durationInFrames={150}
          name="Beat 7 · Reveal de marca"
        >
          <Beat7Reveal scaleTransition={scaleTransition} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Grain />
    </AbsoluteFill>
  );
};

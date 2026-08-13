import "./index.css";
import { Composition, Folder } from "remotion";
import { MyComposition } from "./Composition";
import { GrainPreview } from "./previews/GrainPreview";
import { MeshGradientPreview } from "./previews/MeshGradientPreview";
import { GlassCardPreview } from "./previews/GlassCardPreview";
import { Perspective3DPreview } from "./previews/Perspective3DPreview";
import { Intro, IntroSchema } from "./scenes/intro/Intro";
import { Beat1Sistemas, Beat1Schema } from "./scenes/intro/Beat1Sistemas";
import { Beat2Planillas, Beat2Schema } from "./scenes/intro/Beat2Planillas";
import { Beat3Canales, Beat3Schema } from "./scenes/intro/Beat3Canales";
import { Beat4Contexto } from "./scenes/intro/Beat4Contexto";
import { Beat5Pivot, Beat5Schema } from "./scenes/intro/Beat5Pivot";
import { Beat6Puente, Beat6Schema } from "./scenes/intro/Beat6Puente";
import { Beat7Reveal } from "./scenes/intro/Beat7Reveal";
import { DEFAULT_WORD_VARIANCE } from "./scenes/intro/wordVariance";
import { DEFAULT_SCALE_TRANSITION } from "./scenes/intro/sceneTransitions";
import { DEFAULT_CURSOR_MOTION } from "./components/Cursor";
import { DEFAULT_COUNT_UP_MOTION } from "./components/CountUp";
import { DEFAULT_CHART_DRAW } from "./components/strokeDraw";
import {
  ProductCursorPreview,
  ProductCursorPreviewSchema,
} from "./previews/ProductCursorPreview";
import {
  ProductClickRevealPreview,
  ProductClickRevealPreviewSchema,
} from "./previews/ProductClickRevealPreview";
import {
  ProductTypedSearchPreview,
  ProductTypedSearchPreviewSchema,
} from "./previews/ProductTypedSearchPreview";
import {
  ProductCountUpPreview,
  ProductCountUpPreviewSchema,
} from "./previews/ProductCountUpPreview";
import {
  ProductChartDrawPreview,
  ProductChartDrawPreviewSchema,
} from "./previews/ProductChartDrawPreview";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {/*
        Intro (docs/03-beats.md, Parte B §1) — 0:00 a 0:24, 720 frames.
        Cada beat es su propia composición para poder editarlo y
        renderizarlo suelto (CLAUDE.md, "una composición por beat"); la
        composición "Intro" los encadena con flashes y grano (src/scenes/intro/Intro.tsx).
      */}
      <Folder name="Intro">
        <Composition
          id="Intro-Beat1-Sistemas"
          component={Beat1Sistemas}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
          schema={Beat1Schema}
          defaultProps={{ variance: DEFAULT_WORD_VARIANCE }}
        />
        <Composition
          id="Intro-Beat2-Planillas"
          component={Beat2Planillas}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
          schema={Beat2Schema}
          defaultProps={{ framesPerChar: 2 }}
        />
        <Composition
          id="Intro-Beat3-Canales"
          component={Beat3Canales}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
          schema={Beat3Schema}
          defaultProps={{ variance: DEFAULT_WORD_VARIANCE }}
        />
        <Composition
          id="Intro-Beat4-Contexto"
          component={Beat4Contexto}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Intro-Beat5-Pivot"
          component={Beat5Pivot}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
          schema={Beat5Schema}
          defaultProps={{ variance: DEFAULT_WORD_VARIANCE }}
        />
        <Composition
          id="Intro-Beat6-Puente"
          component={Beat6Puente}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
          schema={Beat6Schema}
          defaultProps={{ framesPerChar: 2 }}
        />
        <Composition
          id="Intro-Beat7-Reveal"
          component={Beat7Reveal}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Intro"
          component={Intro}
          durationInFrames={720}
          fps={30}
          width={1080}
          height={1920}
          schema={IntroSchema}
          defaultProps={{ scaleTransition: DEFAULT_SCALE_TRANSITION }}
        />
      </Folder>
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
      {/*
        Carpeta "Product" — previews de las primitivas de "Animación de
        los beats de producto" (docs/03-beats.md), Fase A del plan:
        construibles hoy porque no dependen de que exista ninguna
        pantalla real (src/screens/ y assets/claude-design/ siguen
        vacíos — CLAUDE.md regla dura #1). Contenido placeholder
        genérico, no una pantalla de producto. Cuando llegue la primera
        pantalla (PMS), estas primitivas se cablean vía docs/08-ganchos.md.
      */}
      <Folder name="Product">
        <Composition
          id="Product-Cursor"
          component={ProductCursorPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          schema={ProductCursorPreviewSchema}
          defaultProps={{ motion: DEFAULT_CURSOR_MOTION }}
        />
        <Composition
          id="Product-ClickReveal"
          component={ProductClickRevealPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          schema={ProductClickRevealPreviewSchema}
          defaultProps={{ revealDurationFrames: 20, motion: DEFAULT_CURSOR_MOTION }}
        />
        <Composition
          id="Product-TypedSearch"
          component={ProductTypedSearchPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          schema={ProductTypedSearchPreviewSchema}
          defaultProps={{ framesPerChar: 2 }}
        />
        <Composition
          id="Product-CountUp"
          component={ProductCountUpPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          schema={ProductCountUpPreviewSchema}
          defaultProps={{ motion: DEFAULT_COUNT_UP_MOTION }}
        />
        <Composition
          id="Product-ChartDraw"
          component={ProductChartDrawPreview}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          schema={ProductChartDrawPreviewSchema}
          defaultProps={{ chartDraw: DEFAULT_CHART_DRAW }}
        />
      </Folder>
    </>
  );
};

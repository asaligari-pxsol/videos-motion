import "./index.css";
import { Composition, Folder } from "remotion";
import { MyComposition } from "./Composition";
import { GrainPreview } from "./previews/GrainPreview";
import { MeshGradientPreview } from "./previews/MeshGradientPreview";
import { SolidCardPreview } from "./previews/SolidCardPreview";
import { Perspective3DPreview } from "./previews/Perspective3DPreview";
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
import { ProductBeat } from "./scenes/products/ProductBeat";
import {
  DEFAULT_PRODUCT_BEAT,
  ProductBeatSchema,
} from "./scenes/products/products";
import { PmsScreenFull, PmsOccupancyPlan, PmsModuleCard } from "./screens/pms";
import { AgenteWorkflow, AgentesRoster, RutinasList } from "./screens/agentes";
import { ErpSuppliersScreen } from "./screens/erp/ErpSuppliersScreen";
import { ErpCollectAccountsScreen } from "./screens/erp/ErpCollectAccountsScreen";
import { ErpPosSale } from "./screens/erp";
import { RmsDecisionGrid } from "./screens/rms";
import { CrmInbox } from "./screens/crm";
import { ProductRegion } from "./world/nodes/ProductNode";
import { AgentesWizardScreen } from "./screens/agentes/AgentesWizardScreen";
import { CameraRigPreview } from "./world/CameraRigPreview";
import { World } from "./world/World";
import { VIDEO_DURATION_FRAMES } from "./world/idle";
import { FRAME_H, FRAME_W } from "./world/framing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      {/*
        Carpeta "Base" — composiciones de referencia para tunear la capa
        base del video (Grain, MeshGradient, SolidCard, helpers 3D) desde
        el Studio. No son beats: cuando se armen las escenas reales, estos
        componentes se importan ahí directamente.
      */}
      <Folder name="Base">
        <Composition
          id="Base-Grain"
          component={GrainPreview}
          durationInFrames={600}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
        />
        <Composition
          id="Base-MeshGradient"
          component={MeshGradientPreview}
          durationInFrames={600}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
        />
        <Composition
          id="Base-SolidCard"
          component={SolidCardPreview}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
        />
        <Composition
          id="Base-Perspective3D"
          component={Perspective3DPreview}
          durationInFrames={300}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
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
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductCursorPreviewSchema}
          defaultProps={{ motion: DEFAULT_CURSOR_MOTION }}
        />
        <Composition
          id="Product-ClickReveal"
          component={ProductClickRevealPreview}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductClickRevealPreviewSchema}
          defaultProps={{ revealDurationFrames: 20, motion: DEFAULT_CURSOR_MOTION }}
        />
        <Composition
          id="Product-TypedSearch"
          component={ProductTypedSearchPreview}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductTypedSearchPreviewSchema}
          defaultProps={{ framesPerChar: 2 }}
        />
        <Composition
          id="Product-CountUp"
          component={ProductCountUpPreview}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductCountUpPreviewSchema}
          defaultProps={{ motion: DEFAULT_COUNT_UP_MOTION }}
        />
        <Composition
          id="Product-ChartDraw"
          component={ProductChartDrawPreview}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductChartDrawPreviewSchema}
          defaultProps={{ chartDraw: DEFAULT_CHART_DRAW }}
        />
      </Folder>
      {/*
        Carpeta "Beats" — los beats de producto reales. Hoy solo el PMS:
        `ProductBeat` está parametrizado por props, así que los otros nueve
        productos entran cambiando `productKey` (src/scenes/products/products.ts),
        no escribiendo animaciones nuevas.
      */}
      <Folder name="Beats">
        <Composition
          id="Beat-PMS"
          component={ProductBeat}
          durationInFrames={150}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
          schema={ProductBeatSchema}
          defaultProps={DEFAULT_PRODUCT_BEAT}
        />
      </Folder>
      {/*
        Carpeta "Screens" — las pantallas transpiladas de Claude Design, a
        tamaño nativo y sin animación. No son beats: sirven para revisar que
        la transcripción esté fiel al `.dc` antes de animarla, y para que
        Edición las mire de cerca. NO SE EDITAN (CLAUDE.md, regla dura #1).
      */}
      <Folder name="Screens">
        <Composition
          id="Screen-PMS-01A-PanelBienvenida"
          component={PmsScreenFull}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
        <Composition
          id="Screen-PMS-01B-PlanoOcupacion"
          component={PmsOccupancyPlan}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
        {/*
          01.B al ancho que usa el plano del beat. Mismo criterio que la 09.B: la grilla
          tiene columnas proporcionales y texto de tamaño fijo, así que angostarla mete más
          días en la misma ventana sin cambiar el cuerpo. A 1920 entran 3,6 días; a 1000,
          ocho.
        */}
        <Composition
          id="Screen-PMS-01B-PlanoOcupacion-1000"
          component={PmsOccupancyPlan}
          durationInFrames={1}
          fps={30}
          width={1000}
          height={1000}
          defaultProps={{ width: 1000 }}
        />
        <Composition
          id="Screen-PMS-01C-TarjetaModulo"
          component={PmsModuleCard}
          durationInFrames={1}
          fps={30}
          width={720}
          height={1000}
        />
        {/*
          09.B a los DOS anchos que usa el beat. Ver `erpPlanes.tsx`: la tabla tiene
          columnas proporcionales y texto de tamaño fijo, así que renderizarla más angosta
          es lo que la vuelve legible.
        */}
        <Composition
          id="Screen-ERP-09B-Proveedores-1920"
          component={ErpSuppliersScreen}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
        <Composition
          id="Screen-ERP-09B-Proveedores-1240"
          component={ErpSuppliersScreen}
          durationInFrames={1}
          fps={30}
          width={1240}
          height={1000}
          defaultProps={{ width: 1240 }}
        />
        <Composition
          id="Screen-ERP-09D-Recaudadoras-1440"
          component={ErpCollectAccountsScreen}
          durationInFrames={1}
          fps={30}
          width={1440}
          height={1000}
          defaultProps={{ width: 1440 }}
        />
        {/*
          09.E + 09.F · la venta del bar, a los DOS anchos que usa el beat — mismo criterio
          que la 09.B de arriba.

          A diferencia de las otras dos no es una pantalla con `AppShell`: son las dos
          tarjetas del `.dc` una al lado de la otra, y **ya vienen apaisadas**. Lo que se
          mide acá es cuánto se puede angostar antes de que el layout se rompa.
        */}
        <Composition
          id="Screen-ERP-09E-VentaBar-1180"
          component={ErpPosSale}
          durationInFrames={1}
          fps={30}
          width={1180}
          height={400}
        />
        <Composition
          id="Screen-ERP-09E-VentaBar-848"
          component={ErpPosSale}
          durationInFrames={1}
          fps={30}
          width={848}
          height={400}
          defaultProps={{ width: 848 }}
        />
        {/*
          05.D · la grilla de decisión, a los DOS anchos que mide el grupo B del
          `PLAN-REFLOW-2COL.md`. Mismo criterio que la 09.E: es un panel del `.dc`, no una
          pantalla con `AppShell`, y sus siete columnas son proporcionales con texto de
          tamaño fijo — o sea que angostarla es lo que la vuelve legible, hasta que el
          layout se rompa. Dónde se rompe es justo lo que hay que medir acá.
        */}
        <Composition
          id="Screen-RMS-05D-Decision-1180"
          component={RmsDecisionGrid}
          durationInFrames={1}
          fps={30}
          width={1180}
          height={700}
        />
        <Composition
          id="Screen-RMS-05D-Decision-840"
          component={RmsDecisionGrid}
          durationInFrames={1}
          fps={30}
          width={840}
          height={700}
          defaultProps={{ width: 840 }}
        />
        {/*
          06.A + 06.B · la bandeja con el panel de plantillas al lado, a ancho nativo. Es el
          still de medición del grupo B: lo que interesa es el alto de la tarjeta IZQUIERDA,
          que es la pieza de la parada `inbox`. La derecha es la 06.B, que tiene parada
          propia y ya entra entera.
        */}
        <Composition
          id="Screen-CRM-06A-Bandeja-1180"
          component={CrmInbox}
          durationInFrames={1}
          fps={30}
          width={1180}
          height={900}
        />
        <Composition
          id="Screen-IA-04A-Agentes"
          component={AgentesRoster}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
        <Composition
          id="Screen-IA-04B-CrearAgente"
          component={AgentesWizardScreen}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
        <Composition
          id="Screen-IA-04C-Rutinas"
          component={RutinasList}
          durationInFrames={1}
          fps={30}
          width={1920}
          height={1000}
        />
      </Folder>
      {/*
        Carpeta "Medicion" — no es un beat ni una pantalla: es el medidor que al
        repo le faltaba.

        `PENDIENTE-HORIZONTAL.md` decia que no hay medidor de bordes de fila y que
        derivar el alto de una pieza del CSS da 13 % de error. El 17 sep 2026
        aparecio el costo de no tenerlo: `p7-erp.sale` declaraba `h: 640` y la
        pieza medía 414, o sea que arrastraba un `focusH` para un desborde que no
        existia, y los cinco chequeos daban verde.

        Esta composicion dibuja UNA region sola, a zoom 1 y sin fondo, para poder
        medirle el bbox con `pixeles.mjs bbox --tinta=clara`. El lienzo es holgado
        a proposito: si la pieza lo tocara, el numero medido seria un piso y no un
        alto.

          npx remotion still Region-Medida salida.png             --props='{"node":"p5-rms","region":"kpis","t":200}'

        `t: 200` deja toda animacion terminada: `rampCount` clampea de los dos
        lados, asi que ningun valor se pasa de largo.
      */}
      <Folder name="Medicion">
        {/*
          04.D · el workflow, a ancho nativo. Es el still de medición de las dos paradas de
          rutina: `from`/`to` recortan qué pasos entran, así que se mide con props.
        */}
        <Composition
          id="Screen-IA-04D-Workflow-1180"
          component={AgenteWorkflow}
          durationInFrames={1}
          fps={30}
          width={1180}
          height={900}
        />
        <Composition
          id="Region-Medida"
          component={ProductRegion}
          durationInFrames={1}
          fps={30}
          width={900}
          height={1400}
          defaultProps={{ node: "p7-erp", region: "sale", t: 200 }}
        />
      </Folder>
      {/*
        Carpeta "World" — la arquitectura nueva (docs/11-motion-spec.md): un
        lienzo donde todos los nodos coexisten y lo que se recorre es una
        cámara.

        `World-CameraRig` es el ANDAMIO de F1: los 15 nodos como cajas de
        colores, con las posiciones y el recorrido reales. Sirve para validar
        el encuadre, el zoom, la respiración de la cámara y el idle motion
        antes de montar contenido real. Se borra cuando F2/F3 lo reemplacen.
      */}
      <Folder name="World">
        <Composition
          id="World"
          component={World}
          durationInFrames={VIDEO_DURATION_FRAMES}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
        />
        <Composition
          id="World-CameraRig"
          component={CameraRigPreview}
          durationInFrames={VIDEO_DURATION_FRAMES}
          fps={30}
          width={FRAME_W}
          height={FRAME_H}
        />
      </Folder>
    </>
  );
};

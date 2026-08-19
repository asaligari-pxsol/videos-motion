import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop } from "./Backdrop";
import { Camera } from "./Camera";
import { Node } from "./Node";
import { CAMERA_KEYFRAMES, cameraAt, firstArrivalFrame } from "./cameraPath";
import { INTRO_NODES, PRODUCT_NODES } from "./coords";
import { assertLoopCloses } from "./idle";
import { INTRO_NODE_CONTENT } from "./nodes/introNodes";
import { ProductNode } from "./nodes/ProductNode";
import { formationAt, introOpacityAt, logoAt, whiteGroundAt } from "./converge";
import { ConvergeLogo } from "./ConvergeLogo";
import { Wash } from "./Wash";
import { Grain } from "../components/Grain";
import { MeshGradient } from "../components/MeshGradient";
import { LivePaths } from "./LivePath";
import { Watermark } from "./Watermark";

/**
 * **El video.** Un lienzo, una cámara, todos los nodos coexistiendo
 * (`docs/11-motion-spec.md`).
 *
 * Reemplaza a la composición `Intro`, que encadenaba siete beats con
 * `TransitionSeries` y tres tipos de corte. Acá no hay transiciones porque no
 * hay escenas: hay posiciones en un mundo y una cámara que las recorre.
 *
 * ## Orden de las capas
 *
 * 1. `MeshGradient` — el fondo del mundo, **fuera** de la cámara: es el
 *    telón, no un objeto del mapa. Si entrara en la cámara, escalaría con el
 *    zoom y sería una mancha
 * 2. La cámara: marca de agua → caminos → nodos
 * 3. `Grain` — encima de todo, una sola vez para el video entero
 *
 * ## Por qué el plano general dejó de parecer un Figma abierto
 *
 * El frame 0 y el último son el mismo plano general, o sea **la imagen que más
 * se ve en el loop**. Con solo los nodos, eran ocho tarjetas blancas sueltas
 * sobre gris: un tablero, no un producto.
 *
 * Lo que lo cambia son dos capas que no existían: los **caminos vivos**
 * (`LivePath.tsx`), que conectan los nodos y llevan pulsos rojos circulando, y
 * la **X del isotipo** (`Watermark.tsx`) como marca de agua del mundo. Con
 * ellas el mismo mapa se lee como un sistema conectado.
 *
 * ## Los nodos están siempre montados
 *
 * Nada de `<Sequence>` por nodo: una Sequence desmonta fuera de su rango, y en
 * el plano general tienen que verse los quince a la vez. El costo se controla
 * con nivel de detalle (`detail.ts`), no desmontando.
 *
 * ## Los quince nodos tienen contenido real
 *
 * 7 de intro (`nodes/introNodes.tsx`) y 8 de producto (`nodes/ProductNode.tsx`,
 * parametrizados por `nodes/products.ts`).
 */

export const World: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Falla el render si alguna de las tres capas periódicas no cierra el loop —
  // mejor que descubrirlo en el stand, viendo un salto cada 90 segundos.
  assertLoopCloses(durationInFrames);

  const cam = cameraAt(frame, CAMERA_KEYFRAMES);
  // Los planos de la intro se apagan durante la convergencia: `b7-reveal` es otro
  // reveal de marca y competiría con el logotipo del cierre. Ver `converge.ts`.
  const introOpacity = introOpacityAt(frame);

  return (
    // `overflow: hidden` **no es opcional**: los nodos de producto miden
    // 2400×2900 y viven en coordenadas de hasta y≈18000. Sin recortar, el
    // documento crece con ellos.
    //
    // ⚠️ Y ojo con el `translate` que puede aparecer acá: el Studio, con
    // `/remotion-interactivity`, **escribe en este archivo** cuando alguien
    // arrastra un elemento en el preview. Una vez apareció un
    // `translate: "377.5px 1055.1px"` en esta línea que corría el video entero
    // respecto del cuadro, y no venía de ningún commit. Si el encuadre está
    // corrido y el código "no cambió", revisá esto primero.
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <MeshGradient />
      {/*
        La pantalla del producto, desenfocada, detrás de la pieza. Va ACÁ y no
        dentro del nodo, y la diferencia no es de orden: afuera de la cámara el
        "cover" se calcula contra los 1080×1920 reales y el blur se aplica en
        píxeles finales. Dentro del nodo eran una caja de 860 px de alto sobre un
        cuadro de 1920 y un blur multiplicado por el zoom. Ver `Backdrop.tsx`.
      */}
      <Backdrop />
      <Camera state={cam}>
        {/*
          El orden acá adentro importa y es de atrás hacia adelante:

          1. La X del isotipo, marca de agua del mundo (§2d)
          2. Los caminos vivos, con sus pulsos rojos
          3. Los nodos, que tapan a los dos anteriores

          Los caminos van ANTES que los nodos a propósito: un trazo cruzando
          por encima de una tarjeta se leería como un tachón.
        */}
        <Watermark />
        <LivePaths />

        {INTRO_NODES.map((n) => {
          const Content = INTRO_NODE_CONTENT[n.id];
          return (
            <Node key={n.id} id={n.id} formationOpacity={introOpacity}>
              <Content startFrame={firstArrivalFrame[n.id] ?? 0} />
            </Node>
          );
        })}

        {PRODUCT_NODES.map((n, i) => {
          // La Capa 4: fuera de la convergencia devuelve transform vacío, y el
          // nodo no crea ni una capa compositada de más. Ver `converge.ts`.
          const formation = formationAt(frame, i);
          return (
            <Node
              key={n.id}
              id={n.id}
              formationTransform={formation.transform}
              formationOpacity={formation.opacity}
            >
              <ProductNode id={n.id} />
            </Node>
          );
        })}
      </Camera>
      {/*
        El logotipo de la convergencia va FUERA de la cámara, y no es un detalle de
        orden: en T5 la cámara se abre 6× en 48 frames, y un logo dentro del mundo
        se iría encogiendo mientras se desvanece. Es un momento de marca alineado al
        cuadro, no un objeto que la cámara encuentre en el mapa.
      */}
      <ConvergeLogo state={logoAt(frame)} ground={whiteGroundAt(frame)} />
      {/*
        El lavado a blanco de la salida del beat de Channel Manager. Va encima de la
        cámara y debajo del grano: lava el mundo, no la textura. Ver `Wash.tsx`.
      */}
      <Wash />
      <Grain />
    </AbsoluteFill>
  );
};

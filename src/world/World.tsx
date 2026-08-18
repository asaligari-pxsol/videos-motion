import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera } from "./Camera";
import { Node } from "./Node";
import { CAMERA_KEYFRAMES, cameraAt, firstArrivalFrame } from "./cameraPath";
import { INTRO_NODES, PRODUCT_NODES } from "./coords";
import { assertLoopCloses } from "./idle";
import { INTRO_NODE_CONTENT } from "./nodes/introNodes";
import { ProductNode } from "./nodes/ProductNode";
import { Grain } from "../components/Grain";
import { MeshGradient } from "../components/MeshGradient";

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
 *    zoom y a 4,4× sería una mancha
 * 2. La cámara, con todos los nodos adentro
 * 3. `Grain` — encima de todo, una sola vez para los 90 s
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
      <Camera state={cam}>
        {INTRO_NODES.map((n) => {
          const Content = INTRO_NODE_CONTENT[n.id];
          return (
            <Node key={n.id} id={n.id}>
              <Content startFrame={firstArrivalFrame[n.id] ?? 0} />
            </Node>
          );
        })}

        {PRODUCT_NODES.map((n) => (
          <Node key={n.id} id={n.id}>
            <ProductNode id={n.id} startFrame={firstArrivalFrame[n.id] ?? 0} />
          </Node>
        ))}
      </Camera>
      <Grain />
    </AbsoluteFill>
  );
};

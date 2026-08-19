import { useCurrentFrame, useVideoConfig } from "remotion";
import type { PropsWithChildren } from "react";
import { ALL_NODES, nodeIndex } from "./coords";
import { idleDamping, idleMotion, idleTransformCss } from "./idle";
import { useCamera } from "./Camera";
import { DetailContext, detailForZoom } from "./detail";

/**
 * Un nodo del mundo: contenido anclado a una posición, con **idle motion**
 * amortiguado por lejanía (Capa 2 de `docs/11-motion-spec.md`).
 *
 * ## Lo que se mueve acá y lo que no
 *
 * Lo que deriva es **el nodo entero, como un objeto rígido** — igual que un
 * cartel colgado se mueve con el cartel. El contenido de adentro no se anima
 * por su cuenta: el texto entra por transición de color y nada más
 * (Mecánica 1).
 *
 * Y la deriva **se apaga cuando la cámara se acerca** (`idleDamping`). En el
 * plano general el mapa respira; en un plano de lectura el nodo queda
 * perfectamente quieto y centrado, que es lo que pide el perfil de velocidad
 * de cámara. Los vecinos del borde del cuadro siguen vivos.
 *
 * ## Nivel de detalle
 *
 * El nodo publica por contexto qué tan grande se ve (`detail.ts`), y su
 * contenido decide cuánto dibujar. Un nodo de 115 px en el plano general no
 * tiene que dibujar texto de 14 px: es ilegible, y al derivar con el idle
 * ese texto sub-píxel **hierve**. Ver la medición en `detail.ts`.
 *
 * ## Sin idle, sin contexto 3D
 *
 * Cuando el amortiguamiento llega a cero, este componente emite **solo**
 * `translate(-50%, -50%)`: nada de `perspective`, nada de `transformStyle`.
 *
 * No es cosmético. Un contexto 3D promueve el nodo a capa compositada, y
 * entonces el navegador escala una **textura** en vez de redibujar el texto —
 * que es exactamente el "glitch" de los elementos temblando dentro de la
 * tarjeta. Importa todavía más cuando entren las pantallas reales, que tienen
 * bordes de 1 px y texto de 12 px.
 *
 * ## La posición no es prop
 *
 * Sale de `coords.ts` por `id`. El mapa vive en un solo archivo: si un nodo
 * pudiera declarar su propia `x`/`y` acá, la cámara y el nodo tendrían dos
 * fuentes de verdad y se desincronizarían en el primer ajuste.
 *
 * ## `formationTransform`
 *
 * Durante los primeros 76 s vale `undefined` y el nodo está fijo. En la
 * convergencia (F5), `World` le pasa el transform de la formación ya
 * interpolado por `convergeProgress`. **No es una excepción a la
 * arquitectura: es el evento narrativo del video** — ocho productos dispersos
 * que se vuelven uno.
 */
export const Node: React.FC<
  PropsWithChildren<{
    /** Id de `coords.ts`. */
    readonly id: string;
    /**
     * Transform extra de la Capa 4, ya resuelto. Se aplica antes del idle
     * para que la deriva siga leyéndose dentro de la formación.
     */
    readonly formationTransform?: string;
    /**
     * Opacidad de la Capa 4. Los afiches se apagan mientras entra el logotipo en
     * la convergencia, y vuelven a 1 antes del último frame — si no, el loop no
     * empalmaría (`converge.ts`).
     */
    readonly formationOpacity?: number;
  }>
> = ({ id, formationTransform, formationOpacity, children }) => {
  const frame = useCurrentFrame();
  const cam = useCamera();
  const { height } = useVideoConfig();
  const index = nodeIndex(id);

  if (index < 0) {
    throw new Error(
      `[world/Node] No existe el nodo "${id}" en coords.ts. Ids válidos: ${ALL_NODES.map((n) => n.id).join(", ")}`,
    );
  }

  const node = ALL_NODES[index];
  const damping = idleDamping({
    nodeX: node.x,
    nodeY: node.y,
    camX: cam.x,
    camY: cam.y,
    camZoom: cam.zoom,
    frameHeight: height,
    holding: cam.holding,
  });

  const idle = idleTransformCss(idleMotion(index, frame, ALL_NODES.length), damping);
  const needs3d = idle !== "";

  return (
    <DetailContext.Provider value={detailForZoom(cam.zoom)}>
      <div
        style={{
          position: "absolute",
          left: node.x,
          top: node.y,
          // El nodo se ancla por su **centro**: es lo que espera la cámara
          // cuando apunta a (x, y).
          transform: ["translate(-50%, -50%)", formationTransform ?? "", idle]
            .filter(Boolean)
            .join(" "),
          // Solo cuando hay rotación que mostrar. Ver el comentario de arriba:
          // un contexto 3D permanente hace temblar el texto a cada zoom.
          ...(needs3d
            ? ({ transformStyle: "preserve-3d", perspective: 1600 } as const)
            : {}),
          // `undefined` y no 1 cuando no hay convergencia: una `opacity` explícita
          // de 1 igual crea un contexto de apilamiento, y la idea es que fuera de
          // F5 este componente no agregue ni una capa.
          opacity: formationOpacity === 1 ? undefined : formationOpacity,
        }}
      >
        {children}
      </div>
    </DetailContext.Provider>
  );
};

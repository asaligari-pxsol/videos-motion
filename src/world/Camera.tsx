import { createContext, useContext } from "react";
import { useVideoConfig } from "remotion";
import type { PropsWithChildren } from "react";
import type { CameraState } from "./cameraPath";

/**
 * Estado de la cámara, disponible para los nodos.
 *
 * Un nodo necesita saber dónde está la cámara para amortiguar su idle motion
 * (`idleDamping` en `idle.ts`): la deriva es un efecto de lejanía y tiene que
 * apagarse cuando la cámara se le viene encima. Va por contexto y no por prop
 * para que `<Node>` siga tomando solo un `id` — si cada nodo tuviera que
 * recibir la cámara a mano, sería quince lugares donde olvidarse.
 */
const CameraContext = createContext<CameraState>({
  x: 0,
  y: 0,
  zoom: 1,
  rot: 0,
  holding: false,
});

export const useCamera = (): CameraState => useContext(CameraContext);

/**
 * El contenedor del mundo, transformado por la cámara.
 *
 * ## El transform, y por qué no es el del spec
 *
 * El snippet de `docs/11-motion-spec.md` propone:
 *
 *     transform: `scale(z) translate(${-x}px, ${-y}px)`
 *     transformOrigin: 'center'
 *
 * **Le falta la mitad.** Eso lleva el punto (x, y) al *origen* del
 * contenedor, no al centro del cuadro, así que la cámara apunta a cualquier
 * lado. El transform correcto tiene tres pasos, y se leen de derecha a
 * izquierda:
 *
 *     translate(W/2, H/2)   ← 4. y lo lleva al centro del cuadro
 *     rotate(rot)           ← 3. gira el mundo alrededor de ese punto
 *     scale(zoom)           ← 2. aplica el zoom alrededor de ese punto
 *     translate(-x, -y)     ← 1. trae el punto del mundo al origen
 *
 * Con `transformOrigin: "0 0"` la cuenta queda exacta y no depende del tamaño
 * del contenedor — que es cero justamente por lo de abajo.
 *
 * ## La rotación va DESPUÉS del zoom, y por eso gira sobre el sujeto
 *
 * `rotate()` a la izquierda de `scale()` significa que se aplica *después* en el
 * orden real de las operaciones, o sea sobre un mundo ya escalado y ya centrado
 * en el punto que se está mirando. El eje del giro es entonces **el centro del
 * cuadro**, que es donde está el contenido: la cámara alabea sobre el sujeto,
 * no lo orbita.
 *
 * Si estuviera a la derecha de `scale()`, el giro pasaría a ser alrededor del
 * origen del mundo y a zoom 2,0 el nodo saldría disparado fuera de cuadro.
 *
 * ⚠️ **`rot` vale 0 en toda parada** (`flight.ts` → `FlightSpec`), así que en un
 * hold este `rotate(0deg)` es identidad y no cuesta nada. No hace falta sacarlo
 * condicionalmente: a diferencia de `rotateX/rotateY`, un `rotate()` 2D no crea
 * contexto 3D y por lo tanto no promueve el mundo a capa compositada — que es lo
 * que hacía temblar el texto (ver `idle.ts` → `idleTransformCss`).
 *
 * ## Por qué el contenedor mide 0×0
 *
 * **Es una regla, no un descuido.** Chrome tilea o descarta capas
 * compositadas de más de ~16384 px, y el mundo mide ~8880 × ~15120. Mientras
 * el contenedor no pinte nada — sin tamaño, sin fondo, hijos en posición
 * absoluta — no hay superficie que rasterizar y el límite no aplica.
 *
 * Si algún día alguien le pone un `width`, un `background` o un `border` a
 * este div "para debuggear", va a ver contenido desaparecer a ciertos zooms y
 * el motivo no va a ser obvio.
 *
 * ## Texto estable bajo escala continua
 *
 * `textRendering: "geometricPrecision"` es **el** arreglo del temblor de las
 * letras, y no es cosmético.
 *
 * Por defecto Chrome redondea el avance de cada glifo a la grilla de píxeles
 * (`optimizeLegibility`). Con la cámara cambiando el zoom **todos los
 * frames** — aunque sea un 0,025 % del push-in — ese redondeo cae distinto en
 * cada frame y las letras **saltan un píxel entero** unas respecto de otras.
 * Eso es lo que se lee como "las letras se mueven de su lugar": no es una
 * animación mal hecha, es el rasterizador.
 *
 * `geometricPrecision` apaga ese redondeo: los avances quedan fraccionarios y
 * proporcionales, así que escalar es continuo en vez de a saltos.
 *
 * `WebkitFontSmoothing: "antialiased"` completa el arreglo: fuerza antialias
 * en escala de grises en vez del subpíxel (LCD). El subpíxel tiñe los bordes
 * de las letras de rojo/azul, y esos flecos cambian de color cuando el texto
 * se corre una fracción de píxel — otro temblor, este de color.
 *
 * ## Nada de `will-change: transform`
 *
 * Tentador, y contraproducente: promueve el mundo a una capa compositada, y
 * entonces el navegador **escala una textura** en vez de redibujar el texto a
 * cada zoom. Con un rango de zoom de 41× eso se ve como texto borroso y
 * bordes temblando. Sin la promoción, Chrome re-rasteriza por frame y el
 * texto queda nítido a cualquier escala.
 */
export const Camera: React.FC<PropsWithChildren<{ readonly state: CameraState }>> = ({
  state,
  children,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <CameraContext.Provider value={state}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          transformOrigin: "0 0",
          // Ver el bloque "Texto estable bajo escala continua" de arriba.
          // Se hereda a todos los nodos: va acá una vez y no en cada pantalla.
          textRendering: "geometricPrecision",
          WebkitFontSmoothing: "antialiased",
          transform: [
            `translate(${width / 2}px, ${height / 2}px)`,
            `rotate(${state.rot.toFixed(4)}deg)`,
            `scale(${state.zoom})`,
            `translate(${-state.x}px, ${-state.y}px)`,
          ].join(" "),
        }}
      >
        {children}
      </div>
    </CameraContext.Provider>
  );
};

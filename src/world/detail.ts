import { createContext, useContext } from "react";

/**
 * **Nivel de detalle de un nodo** — cuánto contenido dibujar según qué tan
 * grande se ve en el cuadro.
 *
 * ## Por qué existe
 *
 * En el plano general, un nodo mide 115 px de ancho en pantalla. Si dibuja el
 * mismo contenido que de cerca — texto de 14 px, filetes de 2 px — todo eso
 * se rasteriza a menos de un píxel y queda como **puré antialiaseado**. Y el
 * idle motion lo desplaza 1,28 px por ciclo, así que ese puré **hierve**:
 * es el "glitch" de los elementos moviéndose dentro de las tarjetas.
 *
 * Está medido. Entre dos frames consecutivos, con el mismo contenido:
 *
 * | | Píxeles que cambian | Delta máximo |
 * |---|---|---|
 * | Hold a zoom 1,0 | 7.595 (0,42 %) | 81 |
 * | Plano general | 28.028 (1,56 %) | 216 |
 *
 * Casi 4× más ruido, y ninguno de esos píxeles comunica nada: a 115 px de
 * ancho, ese texto es ilegible igual.
 *
 * ## La regla
 *
 * **Si no se puede leer, no se dibuja.** No es solo anti-glitch: cuando
 * entren las pantallas reales, el PMS son ~600 nodos DOM que a 0,107 de
 * escala no aportan un solo píxel legible y sí cuestan render.
 *
 * ## Los umbrales no caen dentro de ningún hold
 *
 * A propósito. Los zooms donde la cámara se queda quieta son 0,107 · 0,35 ·
 * 0,66 · 0,95–1,2 · 4,4, y los cortes están en 0,25 y 0,6. Así el cambio de nivel
 * pasa siempre **durante un vuelo**, donde el movimiento lo tapa — y con
 * motion blur, más todavía. Si alguien agrega una parada a zoom 0,25 o 0,9,
 * va a ver un salto de detalle en medio de una lectura.
 */
export type DetailLevel = "far" | "mid" | "near";

/** Por debajo de esto, un nodo es una silueta. */
export const FAR_BELOW = 0.25;

/**
 * A partir de acá se dibuja todo el detalle fino.
 *
 * 0,78 y no 0,9: las **escenas** de producto —los calendarios, modales y
 * gráficos de las regiones intermedias del `.dc`— se miran a zoom 0,66, que es
 * lo que hace entrar una pieza de 1208 px de ancho en los 840 px de zona
 * segura. Con el umbral en 0,9 esas escenas caían en `mid` y no se dibujaban.
 */
export const NEAR_ABOVE = 0.6;

/**
 * El contenido de un nodo vive en coordenadas del mundo, así que su escala en
 * pantalla es directamente el zoom de la cámara.
 */
export const detailForZoom = (camZoom: number): DetailLevel => {
  if (camZoom < FAR_BELOW) return "far";
  if (camZoom < NEAR_ABOVE) return "mid";
  return "near";
};

/**
 * **La versión continua de `detailForZoom`**, de 0 a 1, para lo que no puede aparecer de
 * golpe.
 *
 * `detailForZoom` devuelve un escalón y alcanza para decidir *qué dibujar*. Pero una capa
 * gráfica que se prende de un frame al otro se lee como un parpadeo, así que necesita
 * desvanecerse. Los umbrales son los mismos —y eso es el punto: están elegidos para caer
 * siempre dentro de un vuelo y nunca dentro de un hold, así que el fundido pasa mientras
 * la cámara viaja y durante la parada ya está en 1 y no cambia más.
 *
 * La usan las dos gráficas de intro (`nodes/sistemasField.tsx`, `nodes/caosField.tsx`):
 * en el plano general un nodo mide 115 px y un trazo de 2 px es sub-píxel, o sea el "puré
 * que hierve" que documenta este archivo.
 */
export const detailFade = (camZoom: number): number => {
  const t = (camZoom - FAR_BELOW) / (NEAR_ABOVE - FAR_BELOW);
  return t < 0 ? 0 : t > 1 ? 1 : t;
};

export const DetailContext = createContext<DetailLevel>("near");

/**
 * Nivel de detalle del nodo que envuelve a este componente.
 *
 * Uso típico en el contenido de un nodo:
 *
 *     const detail = useDetail();
 *     if (detail === "far") return <Silueta />;
 *     return <PantallaCompleta compacta={detail === "mid"} />;
 */
export const useDetail = (): DetailLevel => useContext(DetailContext);

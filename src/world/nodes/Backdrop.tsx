import { Img, staticFile } from "remotion";
import { AppShell } from "../../screens/shared/AppShell";
import { RAIL_TARGET, railTargetFor } from "../../screens/shared/RailPlane";


/**
 * **La pantalla completa detrás de la pieza, desenfocada.**
 *
 * Pedido (18 ago 2026): que detrás de cada tarjeta esté la pantalla
 * real del producto, borrosa, para que la pieza *sobresalga* de la pantalla
 * verdadera. Es profundidad de campo, y dice dos cosas a la vez: **el fondo
 * dice "esto sale de acá" y la pieza dice "y esto es lo que importa"**.
 *
 * ## El desenfoque va horneado, no en CSS
 *
 * `filter: blur()` sobre una capa de 1920×1000, en 4500 frames, ocho veces, es
 * caro: el navegador rasteriza y desenfoca esa superficie **en cada frame**.
 *
 * Para las capturas reales el desenfoque viene **hecho en el archivo**: se
 * bajaron a 72px de ancho y se volvieron a subir a 1080 con bicúbica, que es
 * un desenfoque gaussiano por otro camino y pesa 15-22 KB. Cero costo de
 * render y cero diferencia visible a 3-4 metros. Para las compuestas, el blur
 * de CSS se aplica **solo a esa capa**, nunca al nodo entero.
 *
 * ## ⚠️ Solo tres productos tienen captura real
 *
 * `assets/capturas/` tiene tres PNG, y **los tres son de Agentes de IA**. Para
 * los otros siete no existe una captura de pantalla completa: lo que hay son
 * las regiones de sus `.dc`.
 *
 * Así que el fondo de esos siete se **compone** con el mismo material — el
 * `AppShell` real con el rail del módulo y su panel abierto, a tamaño de
 * escritorio. No es una captura, y no se presenta como tal: desenfocado al
 * punto en que solo se lee "una pantalla de Pxsol detrás", que es exactamente
 * lo que el recurso tiene que aportar. Si mañana llegan las capturas completas
 * de los ocho, se reemplaza `COMPOSED` por `REAL` y listo.
 */

/**
 * Tamaño del fondo, en unidades de mundo.
 *
 * A zoom 2,0 —el de todas las paradas de contenido— estos 760 px son 1520 px
 * de pantalla sobre un cuadro de 1080: el fondo **se sale por los costados** y
 * se le ven los bordes de arriba y abajo. Es el encuadre correcto para lo que
 * tiene que decir: hay una pantalla ahí atrás y la pieza está encima de ella.
 *
 * La primera versión usaba 1920×1000, el tamaño real de una pantalla del `.dc`.
 * A zoom 2,0 eso es 3840 px de ancho, o sea que del fondo solo se veía un
 * parche uniforme del centro: ni se leía como pantalla ni aportaba nada.
 */
const BACKDROP_W = 760;
const BACKDROP_H = 430;

/**
 * Las capturas reales, ya desenfocadas en el archivo.
 *
 * La clave es `"nodo.region"`: cada plano del beat de Agentes tiene detrás la
 * pantalla de la que sale.
 */
const REAL: Readonly<Record<string, string>> = {
  "p8-agentes.team": "capturas/agentes-ia-inicio-blur.jpg",
  "p8-agentes.chat": "capturas/agentes-ia-inicio-blur.jpg",
  "p8-agentes.log": "capturas/agentes-ia-crear-agente-blur.jpg",
  "p8-agentes.routine-a": "capturas/agentes-ia-rutinas-blur.jpg",
  "p8-agentes.routine-b": "capturas/agentes-ia-rutinas-blur.jpg",
};

/** Cuánto se oscurece el fondo para que la pieza gane el foco. */
const DIM = 0.36;

export const Backdrop: React.FC<{
  readonly node: string;
  readonly region: string;
}> = ({ node, region }) => {
  // El plano del rail NO lleva fondo: ahí la pantalla **es** el sujeto, y
  // ponerle detrás otra pantalla desenfocada sería una pantalla sobre una
  // pantalla.
  if (region === "rail" || region === "rail-2") return null;

  const real = REAL[`${node}.${region}`];
  const target = railTargetFor(node, "rail") ?? RAIL_TARGET[node];

  return (
    <div
      data-anim="backdrop"
      style={{
        position: "absolute",
        // Centrado sobre la pieza, sea cual sea su alto. `Part` está en
        // posición absoluta, así que es el bloque contenedor y los porcentajes
        // resuelven contra la caja de la pieza — que es justo lo que hace
        // falta, porque cada región mide distinto.
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        width: BACKDROP_W,
        height: BACKDROP_H,
        borderRadius: 14,
        overflow: "hidden",
        pointerEvents: "none",
        // ⚠️ Sin esto el fondo TAPA la pieza. Un elemento con `position:
        // absolute` pinta en la capa de posicionados, que va por encima del
        // contenido en flujo — así que estar antes en el DOM no alcanza.
        zIndex: -1,
      }}
    >
      {real ? (
        <Img
          src={staticFile(real)}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        // El fondo compuesto: la misma app, a tamaño de escritorio. El blur va
        // en ESTA capa y nada más — envolver el nodo entero costaría rasterizar
        // la pieza enfocada también, y se vería blanda.
        <div style={{ filter: "blur(14px)", transform: "scale(1.04)" }}>
          <AppShell activeLabel={target.item} width={BACKDROP_W} height={BACKDROP_H}>
            <div style={{ padding: 40 }} />
          </AppShell>
        </div>
      )}

      {/* El velo que baja el fondo para que la pieza gane el foco. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `rgba(10, 10, 23, ${DIM})`,
        }}
      />
    </div>
  );
};

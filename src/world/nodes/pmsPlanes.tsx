import { PmsOccupancyPlan, PmsScreenFull } from "../../screens/pms";

/**
 * **Los planos del PMS con pantalla real.**
 *
 * Las dos paradas del beat que abre el video. Van juntas a propósito (decisión,
 * 17 sep 2026): sus fuentes son **la misma forma** —pantallas de 1920 hardcodeado, sin prop
 * `width`, que no son un panel `dcCardSurface` sino la aplicación entera— así que la receta
 * es una sola y se escribe una vez.
 *
 * ## La receta, que es la de ERP y no la del piloto
 *
 * `p5.decision` y `p7.sale` reemplazan un tile por **la pieza entera** de un panel. Acá no
 * se puede: la fuente es una pantalla completa con rail, topbar y seis módulos. Lo que
 * aplica es el patrón de `ErpRowsPlane` —**ventana sobre la pantalla, con la pantalla
 * trasladada adentro**— y las dos palancas que ese patrón tiene:
 *
 * 1. **El ancho de render**, que decide *cuánto contenido* entra en la ventana. Las
 *    columnas son proporcionales y el texto es de tamaño fijo, así que renderizar más
 *    angosto mete más columnas en los mismos píxeles de ventana.
 * 2. **El tamaño de la ventana**, que decide *la legibilidad*: el zoom sale de
 *    `min(1680/w, 940/h)` y el cuerpo es ese zoom por el `fontSize` real de la pieza.
 *
 * ⚠️ **Y el wrapper lleva `width`**, que es la trampa que dejó `CrmInboxPlane`: sin ancho
 * declarado, el `div` interno hereda el de la ventana y la pantalla se recompagina adentro.
 *
 * ## ⚠️ El 01.A no tenía lo que el tile dibujaba
 *
 * `PmsTodayTile` dibuja cuatro KPI —OCUPACIÓN DE HOY 82 %, LLEGADAS 12, SALIDAS 9, EN
 * LIMPIEZA 6— y **ninguno de los cuatro existe en `PmsScreenFull`**, que es el panel de
 * bienvenida: saludo, nivel de usabilidad, arribos y salidas, aplicaciones, novedades,
 * próxima tarea y avisos. El inventario la había anotado como «fuente real» mirando de qué
 * `.dc` venía, no qué dibujaba. Es la misma corrección que ya se le hizo dos veces.
 *
 * Lo más cercano —y lo que se eligió— es la tarjeta **«Arribos (Check-in) y Salidas
 * (Check-out) de hoy»**: llegadas y salidas con nombre y fechas reales, que es dos tercios
 * del label viejo. **Se pierde el 82 % de ocupación y EN LIMPIEZA**, y por eso el label de
 * la región cambia: dice lo que la pieza muestra.
 */

// ─────────────────────────────────────────────────────────────────────────
// 01.A · Arribos y salidas de hoy
// ─────────────────────────────────────────────────────────────────────────

/**
 * El ancho de render de la 01.A: **el nativo**. Acá no hay nada que angostar — la tarjeta
 * mide 580 de los 1920 y el que aprieta es el alto, igual que en la 06.A.
 */
const TODAY_SCREEN_W = 1920;
const TODAY_SCREEN_H = 1000;

/**
 * La ventana y de dónde la recorta, en px de la pantalla. **Medido sobre el still
 * `Screen-PMS-01A-PanelBienvenida`**: la tinta de la tarjeta va de x 156 a 678 y de y 428 a
 * 786, y el recorte le suma el padding de la tarjeta para no cortarle el aire.
 *
 * El borde izquierdo en 128 deja afuera el rail negro de 108 px, que empieza en 0.
 */
const TODAY_CROP_X = 128;
const TODAY_CROP_Y = 396;
export const PMS_TODAY_W = 580;
export const PMS_TODAY_H = 422;

/**
 * El cuerpo de la 01.A, sin escalar: la fecha de cada fila (`10/08/26 → 12/08/26`).
 * A zoom 2,227 da **31,2 px** en cuadro. El nombre va en 17 y da 37,9.
 *
 * ⚠️ Lo que **no** llega al piso son las píldoras `IN` y `OUT`, de 12 px: dan 26,7. Es el
 * mismo caso que los encabezados de la 05.D y la píldora `Aceptar` — `MIN_BODY_PX` mide el
 * `bodyFontSize` declarado, no el texto más chico de la pieza. Bajarlo a que entren pediría
 * una ventana de 470 px de alto, o sea una fila menos.
 */
export const PMS_TODAY_BODY = 14;

/**
 * Arribos y salidas de hoy, la tarjeta entera.
 *
 * Se anima con `arribosIn`, que entra las cuatro filas en cascada. **No es el mismo gesto
 * que tenía el tile** —ahí los cuatro KPI contaban hacia arriba con `progress`— porque los
 * KPI ya no están: lo que hay ahora son filas, y las filas entran.
 */
export const PmsTodayPlane: React.FC<{ readonly rowsIn?: number }> = ({ rowsIn }) => (
  <div style={{ width: PMS_TODAY_W, height: PMS_TODAY_H, overflow: "hidden" }}>
    <div
      style={{
        width: TODAY_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(${-TODAY_CROP_X}px, ${-TODAY_CROP_Y}px)`,
      }}
    >
      <PmsScreenFull width={TODAY_SCREEN_W} height={TODAY_SCREEN_H} arribosIn={rowsIn} />
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// 01.B · El plano de ocupación · ÉNFASIS
// ─────────────────────────────────────────────────────────────────────────

/**
 * El ancho de render de la 01.B: **1000**, y acá la palanca sí se usa.
 *
 * La grilla es `250px 1fr` con los días en `repeat(14, 1fr)`: la columna de habitaciones no
 * se mueve y los días se angostan con el render. A 1920 un día mide 119 px y en la ventana
 * entran 3,6 días; a **1000 mide 53,6 y entran 8**. El texto no cambia de tamaño en ningún
 * caso — lo que cambia es cuántas fechas ve el espectador.
 *
 * Verificado en el still a 1000 y a 1240: las barras conservan su nombre completo, los
 * encabezados de día no se parten y la banda de conteos sigue alineada. **No se bajó más**
 * porque abajo de ~900 las barras de dos días quedan más cortas que el nombre que llevan
 * adentro.
 */
const PLAN_SCREEN_W = 1000;
const PLAN_SCREEN_H = 1000;

/**
 * La ventana, en px de la pantalla. **Medida sobre el still de la 01.B a 1000 de ancho y
 * sobre la pieza sola con `Region-Medida`**, que es donde apareció lo de abajo.
 *
 * El ancho —679— es la columna de habitaciones (250) más ocho días (8 × 53,6).
 *
 * ## ⚠️ Las dos columnas de la pantalla están desfasadas 15 px, así que no hay corte limpio
 *
 * Medido sobre la pieza a 1:1: las **barras** de la grilla van en `190 + 30k` y miden 20 de
 * alto; las **etiquetas** de habitación van en `205 + 30k`. O sea que el hueco entre barras
 * —`[210+30k, 220+30k]`— y el hueco entre etiquetas —`[225+30k, 235+30k]`— **no se
 * superponen nunca**: cualquier borde que caiga en el blanco de una columna cae adentro del
 * contenido de la otra.
 *
 * ⚠️ **El desfasaje viene del `.dc`, no de la transcripción ni de este plano.** En
 * `assets/claude-design/01 PMS.dc.html` la columna izquierda arranca con el botón «Ocultar
 * categorías» declarado `height: 58px` **más `margin: 8px`** —o sea 74 px ocupados— y la
 * columna de días arranca con su encabezado de `height: 58px` **sin margen**. Esos 16 px
 * son exactamente los que se miden en el render.
 *
 * Verificado aislando tres habitaciones con `Region-Medida`: la etiqueta `101` cae en
 * y 206–254 y su barra (R. Ovalle) en y 185–244, o sea que cada número de habitación queda
 * **a igual distancia de dos barras**. Lo mismo le pasa a la banda: `Disponibles` no se
 * alinea con la fila de conteos que le corresponde.
 *
 * **No se toca desde acá** (regla dura #1): si hay que corregirlo, se corrige en Claude
 * Design y se vuelve a exportar. Queda reportado, no tapado (regla de método 1).
 *
 * **Por eso el borde de abajo no busca un hueco: busca el final del contenido.** La región
 * entra 6 habitaciones (`roomsIn`), así que debajo de la sexta no hay nada que cortar, y el
 * alto —385— es la última etiqueta terminada más 10 px de aire. La primera versión medía
 * 375 y partía el `Doble` de la habitación 212 al medio: se vio en el still, no en un
 * chequeo.
 */
const PLAN_CROP_X = 0;
const PLAN_CROP_Y = 82;
export const PMS_PLAN_W = 679;
export const PMS_PLAN_H = 385;

/**
 * El cuerpo de la 01.B, sin escalar: el número de habitación y los conteos de la banda.
 * A zoom 2,442 da **30,5 px** en cuadro.
 *
 * ⚠️ Los nombres adentro de las barras van en 11,5 y dan 28,1; la categoría de la
 * habitación —`Single`, `Doble`— en 10 y da 24,4. Ninguno llega al piso, y subirlos pediría
 * achicar la ventana a 5 días y 4 habitaciones, que es dejar de mostrar un plano.
 */
export const PMS_PLAN_BODY = 12.5;

/**
 * El plano de ocupación: ocho días, seis habitaciones y sus reservas.
 *
 * Se anima con `roomsIn`, que es el mismo gesto que tenía el tile: las filas entran en
 * cascada. Las habitaciones que siguen abajo quedan fuera de la ventana, que es la figura
 * de *«la interfaz sigue más allá»* — pero por borde de fila, no cortando una al medio.
 */
export const PmsPlanPlane: React.FC<{ readonly rowsIn?: number }> = ({ rowsIn }) => (
  <div style={{ width: PMS_PLAN_W, height: PMS_PLAN_H, overflow: "hidden" }}>
    <div
      style={{
        width: PLAN_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(${-PLAN_CROP_X}px, ${-PLAN_CROP_Y}px)`,
      }}
    >
      <PmsOccupancyPlan width={PLAN_SCREEN_W} height={PLAN_SCREEN_H} roomsIn={rowsIn} />
    </div>
  </div>
);

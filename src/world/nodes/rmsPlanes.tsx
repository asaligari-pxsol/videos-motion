import { RmsDecisionGrid } from "../../screens/rms";

/**
 * **Los planos del RMS con pantalla real.**
 *
 * Por ahora uno solo: la 05.D. Las otras tres paradas del beat —`kpis`, `pace` y
 * `chart`— siguen con su tile, y dos de ellas son el **grupo C** del
 * `docs/PLAN-REFLOW-2COL.md`: están recortadas de verdad y **no tienen pantalla real
 * que las reemplace**. Este archivo existe para cuando la tengan.
 *
 * ## 05.D · la grilla de decisión deja de ser un tile retrato
 *
 * Segundo caso del camino nuevo, después del piloto `p7.sale`. La región la dibujaba
 * `RmsDecisionTile`: una pila retrato de 420 px de ancho con `focusH: 501` sobre una
 * pieza de 605, o sea con el **17,2 % del final cortado**.
 *
 * Y el tile no era sólo más chico: **mostraba menos.** Sus filas vienen de
 * `decisionTileRows`, que el propio archivo documenta como *"las fechas con sugerencia,
 * **recortadas a lo que entra en vertical**"* — cuatro columnas de las siete del `.dc`.
 * Lo que el tile tiraba para entrar en 420 px de ancho:
 *
 * | | Tile (`decisionTileRows`) | Pantalla (`decisionRows`) |
 * |---|---|---|
 * | Columnas | 4 · fecha, tu tarifa, sugerida, diferencia | **7** · + **OCUP.**, **PICKUP** y el botón |
 * | Filas | 4, y el recorte se comía la última | **5 enteras** |
 *
 * `OCUP.` y `PICKUP` no son relleno: son **de dónde sale la sugerencia**. El paso 01 del
 * flujo del `.dc` es textual —*"Lee tus propios datos: ocupación del plano en vivo,
 * pick up de las últimas 24 h"*— así que el tile estaba cortando justo la evidencia que
 * el beat afirma. Y el botón `Aceptar` es el gesto del beat: *"El modelo no publica
 * solo."*
 *
 * ## La medición: por qué 840 de ancho y por qué CINCO filas
 *
 * Sobre los stills `Screen-RMS-05D-Decision-1180` y `-840`, no deducido del CSS:
 *
 * | Ancho de render | Filas | Pieza | Zoom | Cuerpo en cuadro |
 * |---|---|---|---|---|
 * | 1180 (`SCENE_WIDTH`, el nativo) | 6 | 1180 × 511 | 1,449 | **23,2 px** ✗ |
 * | 840 | 6 | 840 × 511 | 1,839 | **29,4 px** ✗ |
 * | **840** | **5** | **840 × 450** | **2,000** | **32,0 px** ✓ |
 *
 * El alto **no depende del ancho**: 511 px a 1180 y a 840, o sea que angostar 340 px no
 * partió ninguna línea ni movió una fila. Entonces la palanca del ancho, que es la que
 * resolvió la 09.B y la 09.E, acá **sola no alcanza**: a 840 el zoom ya no lo manda el
 * ancho sino el alto, y se clava en 1,839 — a 0,6 px del piso de 30.
 *
 * ⚠️ **Por eso la pieza va con cinco filas y no con seis.** Cada fila mide 61 px exactos
 * (511 → 450 → 389 al sacar una), y con seis la pieza mide 511 contra los **501** que es
 * el alto máximo que un cuerpo de 16 px puede tener sin bajar de 30 px en cuadro
 * (`USABLE_H / (MIN_BODY_PX / 16)` = 940 / 1,875). Se pasa por **10 píxeles**.
 *
 * Que 501 sea el número no es casualidad: es el mismo `focusH` que la región venía
 * arrastrando. **La ventana de 501 px no era arbitraria — es el alto máximo legible, y
 * lo sigue siendo.** Lo que cambia es que ahora la pieza entra entera adentro en vez de
 * quedar cortada por el borde.
 *
 * Sacar la sexta fecha cuesta una fila de datos y paga las **tres columnas** y la fila
 * que el recorte se comía. El intercambio está medido, no estimado.
 *
 * ## El único número que queda bajo el piso, y se dice
 *
 * A zoom 2,00 el cuerpo de la fila da 32,0 px, pero **los encabezados de columna —12,5
 * px— dan 25,0**, y la píldora `Aceptar` —13,5— da 27,0. Están por debajo de los 30 de
 * `MIN_BODY_PX`, que mide el `bodyFontSize` declarado y no el texto más chico de la
 * pieza.
 *
 * No se tapa y no se arregla angostando: para que `FECHA` llegue a 30 px haría falta
 * zoom 2,40, o sea una pieza de 700 × 391, o sea **cuatro filas**. Cambiar una fila de
 * datos por agrandar un encabezado es un mal negocio.
 *
 * Y aun así **es mejor que lo que hay**: el tile se encuadra a zoom 1,876 y su texto más
 * chico —los labels de 13 px— da 24,4 px. El reemplazo sube ese piso a 25,0.
 */

/** El ancho al que se renderiza la 05.D. Ver la tabla de arriba. */
const DECISION_SCREEN_W = 840;

/**
 * Cuántas filas entran. **No es una preferencia: es el alto máximo legible dividido 61.**
 * Ver el bloque de arriba.
 */
export const RMS_DECISION_ROWS = 5;

/** La pieza, medida sobre `Screen-RMS-05D-Decision-840` con `pixeles.mjs bbox`. */
export const RMS_DECISION_W = 840;
export const RMS_DECISION_H = 450;

/** El cuerpo de la 05.D, sin escalar. A zoom 2,00 da 32,0 px en cuadro. */
export const RMS_DECISION_BODY = 16;

/**
 * La grilla de decisión, entera y sin recorte.
 *
 * Sin `overflow: hidden`, igual que `ErpSalePlane`: la ventana es el bbox de la tarjeta y
 * la sombra de `dcCardSurface` desborda hacia afuera como en cualquier tile. Recortarla
 * dejaría un corte duro en el borde de abajo, que es justo lo que este reemplazo viene a
 * sacar.
 *
 * **Se anima con los mismos dos props que el tile** —`rowsIn` y `accepted`—, así que el
 * gesto del beat no cambia: las filas entran en cascada y después se aceptan una por una.
 * El hold sigue estático de cámara (principio de motion 1); lo que se mueve es el
 * contenido.
 */
export const RmsDecisionPlane: React.FC<{
  readonly rowsIn?: number;
  readonly accepted?: number;
}> = ({ rowsIn = RMS_DECISION_ROWS, accepted = 0 }) => (
  <div style={{ width: RMS_DECISION_W, height: RMS_DECISION_H }}>
    <RmsDecisionGrid
      rowsIn={Math.min(rowsIn, RMS_DECISION_ROWS)}
      accepted={accepted}
      width={DECISION_SCREEN_W}
    />
  </div>
);

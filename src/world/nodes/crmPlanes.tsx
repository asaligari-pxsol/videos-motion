import { CrmInbox } from "../../screens/crm";
import { SCENE_WIDTH } from "../../screens/shared/dcSurface";

/**
 * **Los planos del CRM con pantalla real.**
 *
 * Uno solo: la 06.A. La 06.B —`templates`— sigue con su tile y **no hay que tocarla**:
 * el barrido del 17 sep 2026 la puso en el grupo A, o sea que nunca estuvo recortada
 * (mide 488 contra un `focusH` de 501).
 *
 * ## 06.A · la bandeja deja de ser un tile retrato
 *
 * Tercer caso del camino nuevo, después del piloto `p7.sale` y de `p5.decision`. La
 * región la dibujaba `CrmInboxTile`: una pila retrato de 420 px con `focusH: 501` sobre
 * una pieza de 538, o sea con **37 px del final afuera de cuadro** — la última fila, que
 * es la de Booking, partida al medio.
 *
 * ## Por qué acá el plano es una VENTANA y no la pieza entera
 *
 * `CrmInbox` dibuja las **dos** tarjetas del `.dc` una al lado de la otra: la bandeja
 * (06.A) y el panel de plantillas (06.B). Y la 06.B **tiene parada propia**, la siguiente
 * del mismo beat. Mostrar la pantalla entera acá sería adelantar el plano que viene, así
 * que la pieza de esta parada es **la tarjeta izquierda sola**, recortada con el patrón de
 * `ErpRowsPlane`: ventana con `overflow: hidden` y la pantalla trasladada adentro.
 *
 * ## La medición, y por qué el corte cae ARRIBA
 *
 * Medido sobre `Screen-CRM-06A-Bandeja-1180`, acotando la zona a la tarjeta izquierda:
 *
 * | `rowsIn` | Tarjeta |
 * |---|---|
 * | 5 | 661 × **531** |
 * | 4 | 661 × 445 |
 * | 3 | 661 × 359 |
 * | 0 | 661 × 101 |
 *
 * O sea **fila = 86 px exactos** y **el título ocupa los primeros 75**.
 *
 * La tarjeta entera con sus cinco filas mide 531 contra los **501** que es el techo de
 * legibilidad del cuadro (`940 / (30/16)`). Se pasa por 30 px, así que hay que sacar algo,
 * y acá —al revés que en la 05.D— **sacar una fila no es gratis**: `rowsIn` corta por el
 * final y la última fila es **Booking, la única OTA de las cinco**. La parada se llama
 * *"Bandeja: correo, WhatsApp y OTA en una sola"*: sin esa fila la pieza deja de mostrar
 * lo que el beat afirma.
 *
 * Por eso lo que se saca son los **75 px del título** y no una fila (decisión,
 * 17 sep 2026):
 *
 * | Encuadre | Pieza | Zoom | Cuerpo | Qué cuesta |
 * |---|---|---|---|---|
 * | tarjeta entera, 5 filas | 661 × 531 | 1,770 | **28,3 px** ✗ | — |
 * | tarjeta entera, 4 filas | 661 × 445 | 2,112 | 33,8 px ✓ | **la fila de Booking** |
 * | **ventana de las 5 filas** | **661 × 456** | **2,061** | **33,0 px** ✓ | el título |
 *
 * ⚠️ **Esto invierte la convención del recorte del repo, a propósito.** Las regiones con
 * `focusH` se alinean al **borde superior** para que el título entre siempre y el corte
 * caiga abajo (CLAUDE.md → «Zona segura»). Acá el corte cae **arriba**: entra la lista
 * entera y se pierde el encabezado de la tarjeta.
 *
 * No es un caso nuevo: es exactamente lo que hace `ErpRowsPlane` con la 09.B, que encuadra
 * tres filas de una tabla sin ningún título. La diferencia con el recorte que esto viene a
 * sacar es que **un push-in termina donde el contenido termina** —acá, en el pie de la
 * tarjeta con sus esquinas redondeadas—, mientras que el `focusH` cortaba una fila por la
 * mitad, que es lo que se lee como error de render.
 *
 * Y lo que el título decía lo sigue diciendo la pieza: los cinco chips de canal —Correo,
 * WhatsApp, Correo, WhatsApp y **Booking**— son el argumento de la parada, no el
 * encabezado.
 */

/**
 * Dónde arranca la primera fila, en px de la pantalla. **Medido**, no derivado del CSS:
 * es el alto de la tarjeta con `rowsIn: 0` (101) menos su pie (26). Ver la tabla de arriba.
 */
const INBOX_CROP_Y = 75;

/**
 * El ancho al que se renderiza la pantalla adentro de la ventana. Es el nativo — acá no
 * hay palanca de ancho que usar, porque el que aprieta es el alto.
 *
 * ⚠️ **No es decorativo, y su ausencia fue un bug.** `CrmInbox` es un `display: flex` con
 * las dos tarjetas adentro, y los ítems de un flex **encogen** para entrar en su
 * contenedor. Sin este ancho el `div` interno heredaba los 661 px de la ventana y las dos
 * tarjetas se apretaban ahí adentro: el texto de cada fila pasaba a envolverse en dos
 * líneas y la tarjeta de plantillas quedaba visible en vez de recortada. Se vio en el
 * still del hold, no en ningún chequeo — los cinco daban verde.
 *
 * Es la misma razón por la que `ErpRowsPlane` fija `PUSHIN_SCREEN_W` en su wrapper.
 */
const INBOX_SCREEN_W = SCENE_WIDTH;

/** La ventana, medida sobre el still: la tarjeta izquierda menos su título. */
export const CRM_INBOX_W = 661;
export const CRM_INBOX_H = 456;

/** El cuerpo de la 06.A, sin escalar. A zoom 2,06 da 33,0 px en cuadro. */
export const CRM_INBOX_BODY = 16;

/**
 * La bandeja: las cinco filas con su chip de canal, enteras.
 *
 * El `overflow: hidden` hace dos cosas a la vez, y las dos hacen falta: saca el título por
 * arriba y **saca la tarjeta de plantillas por la derecha**, que es la parada siguiente.
 *
 * Se anima con los mismos dos props que el tile —`rowsIn` y `opened`—, así que el gesto del
 * beat no cambia: las filas entran en cascada y después se abre el hilo. Durante la cascada
 * la tarjeta es más corta que la ventana y crece hacia abajo, igual que cualquier tile con
 * entrada escalonada.
 */
export const CrmInboxPlane: React.FC<{
  readonly rowsIn?: number;
  readonly opened?: number;
}> = ({ rowsIn, opened }) => (
  <div style={{ width: CRM_INBOX_W, height: CRM_INBOX_H, overflow: "hidden" }}>
    <div
      style={{
        width: INBOX_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(0px, ${-INBOX_CROP_Y}px)`,
      }}
    >
      <CrmInbox rowsIn={rowsIn} opened={opened} />
    </div>
  </div>
);

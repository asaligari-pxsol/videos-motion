import { ErpCollectAccountsScreen } from "../../screens/erp/ErpCollectAccountsScreen";
import { ErpSuppliersScreen } from "../../screens/erp/ErpSuppliersScreen";
import { equalAreaBox, payLogos } from "../../screens/shared/logoArea";

/**
 * **Los dos planos de la 09.B · Cuentas de Proveedores.**
 *
 * Pedido (19 ago 2026): un plano contenedor rotado y un push-in con
 * contra-rotación, *"como en Channel"*, porque una pantalla apaisada de 1920 px en un
 * cuadro vertical de 1080 es ilegible.
 *
 * ## La rotación resuelve el encaje. La legibilidad la resuelve otra cosa
 *
 * Eso lo anticipó bien el diagnóstico, y el número lo confirma: con la cámara a −90° el
 * ancho de la pantalla se mide contra los **1720 px de alto** del cuadro en vez de contra
 * los 840 de ancho, así que el zoom sube de 0,44 a **0,84** — casi el doble. El cuerpo
 * pasa de 7 px a 13,4 px. Mejor, y **sigue ilegible**.
 *
 * Lo que sí la resuelve es contraintuitivo, y es el hallazgo de este beat:
 *
 * > **Las columnas de la tabla son proporcionales y su texto es de tamaño fijo. Entonces
 * > renderizar la pantalla MÁS ANGOSTA la vuelve MÁS legible.**
 *
 * A 1920 de ancho, `Nombre` + `Saldo` miden 688 px y hay que meterlos en 840 de zona
 * segura: zoom 1,22, cuerpo 19,5 px. A **1240** de ancho las mismas dos columnas miden
 * **403 px** —el texto sigue en 16 px— y entran en 420 a zoom 2,0: cuerpo **32 px**.
 *
 * Por eso los dos planos usan la misma pantalla a anchos distintos: 1920 para el
 * contenedor, que necesita ser ancho para llenar el cuadro rotado, y 1240 para el
 * push-in, que necesita columnas angostas para ser legible. El reflow entre los dos pasa
 * durante un vuelo de 30 frames con la cámara girando 90°: no hay forma de verlo.
 */

// ─────────────────────────────────────────────────────────────────────────
// Parada A · plano contenedor, la pantalla entera rotada
// ─────────────────────────────────────────────────────────────────────────

/**
 * El contenedor usa la pantalla a su ancho nativo.
 *
 * Con `holdRotDeg: -90` en la región, `zoomToFrame()` intercambia los ejes de la zona
 * segura (`framing.ts` → `usableFor`) y el zoom sale de `min(1720/1920, 840/1000)` =
 * **0,84**. En cuadro: 1613 px de largo por 840 de ancho, o sea la pantalla entera
 * ocupando casi todo el alto del cuadro.
 *
 * Nadie lee esta tabla — el cuerpo queda en 13,4 px — y por eso la región va declarada
 * `establishing`. Lo que se lee es que hay **un sistema entero** ahí, con su rail, su
 * header, su total por pagar y una tabla de seis columnas.
 */
export const ERP_SCREEN_W = 1920;
export const ERP_SCREEN_H = 1000;

/** El cuerpo de la pantalla, sin escalar: se renderiza a 1:1. */
export const ERP_SCREEN_BODY = 16;

export const ErpSuppliersPlane: React.FC<{
  readonly rowsIn?: number;
  readonly litRows?: number;
}> = ({ rowsIn, litRows }) => (
  <div style={{ width: ERP_SCREEN_W, height: ERP_SCREEN_H, overflow: "hidden" }}>
    <ErpSuppliersScreen
      rowsIn={rowsIn}
      litRows={litRows}
      width={ERP_SCREEN_W}
      height={ERP_SCREEN_H}
    />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// Parada B · push-in, tres filas de la tabla
// ─────────────────────────────────────────────────────────────────────────

/**
 * El ancho al que se renderiza la pantalla para el push-in.
 *
 * 1240 no es un número redondo: es el ancho más grande con el que `Nombre` + `Saldo`
 * entran en los 420 unidades de mundo que la zona segura permite a zoom 2,0. La cuenta
 * está en el bloque de arriba.
 */
const PUSHIN_SCREEN_W = 1240;

/**
 * La ventana del push-in y de dónde la recorta, todo en px de la pantalla.
 *
 * **Medido sobre el still de `Screen-ERP-09B-Proveedores-1240`**, no estimado del CSS:
 * `Nombre` va de 137 a 365 y `Saldo` de 365 a 540, así que 420 de ancho desde 130 entra
 * las dos columnas y corta antes de que empiece el texto de `Moneda`, en 558. La fila
 * mide 53 px.
 *
 * ## Qué tres filas, y por qué esas
 *
 * Arrancando en 628 entran AGUA DEMO, AGUAS EMBOTELLADAS DE… y **AGUAS DEL PARQUE**. Las
 * dos primeras dan la textura de la tabla real —una fecha de movimiento, un nombre
 * truncado con "…"— y la tercera es la que importa: su saldo va en **rojo**, que es el
 * argumento de la pantalla según la nota del propio `.dc` (*"los saldos en rojo son lo
 * que el hotel debe"*).
 *
 * Empezar por las tres primeras filas alfabéticas habría sido más prolijo y peor: las
 * tres tienen saldo cero, o sea el plano no diría nada.
 */
const CROP_X = 130;
const CROP_Y = 628;
export const ERP_ROWS_W = 420;
export const ERP_ROWS_H = 187;

/** El cuerpo del push-in, sin escalar: la pantalla va a 1:1 y el zoom de cámara es 2,0. */
export const ERP_ROWS_BODY = 16;

/**
 * El push-in: tres filas de la tabla de proveedores.
 *
 * ⚠️ **Estático.** El hold aterriza en 0° exactos y no se mueve nada adentro: las filas
 * entran ya con su saldo encendido. La cascada y el encendido en rojo que pide el `.dc`
 * corren en el **contenedor**, que es donde hay pantalla entera para verlos.
 */
export const ErpRowsPlane: React.FC = () => (
  <div style={{ width: ERP_ROWS_W, height: ERP_ROWS_H, overflow: "hidden" }}>
    <div
      style={{
        width: PUSHIN_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(${-CROP_X}px, ${-CROP_Y}px)`,
      }}
    >
      <ErpSuppliersScreen width={PUSHIN_SCREEN_W} height={ERP_SCREEN_H} />
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────
// Push-in · 09.D, los medios de pago
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Los logos de medios de pago, a tamaño reconocible.**
 *
 * Pedido: los logos oficiales de Mercado Pago, Visa y Mastercard en el beat de
 * ERP, *"a su proporción original, sin deformar ni recortar"*, con el mismo criterio de
 * área visual que en Channel, y un push-in *"para que se reconozcan a 3 m de un televisor
 * vertical"*.
 *
 * ## Es la 09.D y no la 09.A
 *
 * El pedido ubicaba los medios de pago en la Caja del día (09.A). No están ahí: la 09.A es
 * la Caja Diaria, con Saldos, Movimientos y una tabla de Facturación, y de medios de pago
 * solo tiene la pestaña "Efectivo". Los doce están en la **09.D · Cuentas Recaudadoras**,
 * cuya nota en el `.dc` es exactamente el argumento del plano: *"las doce cuentas donde
 * entra la plata… el hotel cobra por donde quiera y todo cae en el mismo lugar"*.
 *
 * Así que la parada que era `cash` —una tarjeta genérica del repo con cuatro filas
 * inventadas por simplificación— pasa a mostrar la pantalla real con sus doce cuentas.
 *
 * ## El ancho: 1440, y por qué no 1140
 *
 * La 09.B enseñó que una tabla de columnas proporcionales con texto fijo se vuelve legible
 * al renderizarla **más angosta**. Acá la restricción es otra: el recorte encuadra **una
 * sola columna** (`Nombre`), así que no hay que apretar dos en 420 — hay que darle a la
 * columna espacio suficiente para que `"Tarjeta de Crédito Master"` entre completo al lado
 * del logo. A 1440 la columna mide 318 px y el nombre más largo ocupa 195: entra.
 *
 * Y con una sola columna el zoom puede subir a **2,71** —contra 2,0 de las otras
 * paradas— que es lo que lleva los logos a ~110-145 px de cuadro.
 */

/** El ancho al que se renderiza la 09.D para el push-in. */
const ACCOUNTS_SCREEN_W = 1440;

/**
 * La ventana y el recorte, en px de la pantalla. **Medidos sobre el still de
 * `Screen-ERP-09D-Recaudadoras-1440`**, no estimados del CSS: la fila mide 56 px y la
 * columna `Nombre` va de 137 a 455.
 *
 * Las seis filas del recorte son **LINK, Mercado Pago, Amex, Cabal, Master y Visa**: los
 * tres logos que tenemos, LINK como texto —que es lo que se pidió— y Amex y Cabal con el
 * ícono genérico de tarjeta, porque tienen cuenta en la tabla pero no archivo de logo en
 * `assets/Logos externos/`. Que dos filas queden con ícono al lado de tres con logo es el
 * estado real del material, no un descuido.
 */
const ACCOUNTS_CROP_X = 130;
const ACCOUNTS_CROP_Y = 395;
export const ERP_ACCOUNTS_W = 310;
export const ERP_ACCOUNTS_H = 336;

/** El cuerpo de la 09.D, sin escalar. A zoom 2,71 da 44,7 px en cuadro. */
export const ERP_ACCOUNTS_BODY = 16.5;

/**
 * El lado de referencia de las marcas, duplicado de `ErpCollectAccountsScreen`.
 *
 * Vive acá también para poder reportar los tamaños sin importar la pantalla. Si alguien
 * cambia uno, el otro queda viejo — pero el reporte de `npm run pagos` lo muestra, así que
 * se nota en el primer chequeo.
 */
const MARK_SIDE = 34;

/** El zoom de esta parada, de `zoomToFrame`: `min(840/310, 1720/336)`. */
const ACCOUNTS_ZOOM = Math.min(840 / ERP_ACCOUNTS_W, 1720 / ERP_ACCOUNTS_H);

/**
 * El tamaño en píxeles de cuadro de cada logo de pago, en el hold.
 *
 * Los tres SVG son **vectoriales**, así que la pregunta de "¿se escala por encima de 1,0×
 * nativo?" no aplica: no hay resolución nativa que interpolar. Es exactamente la razón por
 * la que el pedido decía usar el SVG y no el PNG en los tres casos.
 */
export const payLogoSizes = (
  Object.entries(payLogos) as readonly (readonly [string, (typeof payLogos)["visa"]])[]
).map(([key, logo]) => {
  const box = equalAreaBox(logo, MARK_SIDE);
  return {
    key,
    src: logo.src,
    nativeViewBox: `${logo.nativeW} × ${logo.nativeH}`,
    aspect: logo.aspect,
    frameW: box.w * ACCOUNTS_ZOOM,
    frameH: box.h * ACCOUNTS_ZOOM,
    frameArea: box.w * box.h * ACCOUNTS_ZOOM * ACCOUNTS_ZOOM,
  };
});

/**
 * El push-in: seis cuentas recaudadoras, tres con su logo oficial.
 *
 * ⚠️ **Estático**, como las otras dos paradas nuevas de ERP: el hold aterriza en 0° y no se
 * mueve nada adentro. Y **sin desaturar** — el fondo desenfocado lleva `saturate(0.55)`,
 * la pieza enfocada no, así que el azul de Visa, el naranja-rojo de Mastercard y el celeste
 * de Mercado Pago llegan enteros, que es lo que hace el reconocimiento.
 */
export const ErpAccountsPlane: React.FC = () => (
  <div style={{ width: ERP_ACCOUNTS_W, height: ERP_ACCOUNTS_H, overflow: "hidden" }}>
    <div
      style={{
        width: ACCOUNTS_SCREEN_W,
        transformOrigin: "0 0",
        transform: `translate(${-ACCOUNTS_CROP_X}px, ${-ACCOUNTS_CROP_Y}px)`,
      }}
    >
      <ErpCollectAccountsScreen width={ACCOUNTS_SCREEN_W} height={ERP_SCREEN_H} />
    </div>
  </div>
);

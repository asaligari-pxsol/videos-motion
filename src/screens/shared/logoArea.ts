import { staticFile } from "remotion";

/**
 * **Logos de terceros a peso visual equivalente.**
 *
 * El problema aparece cada vez que hay que poner varias marcas juntas, y ya se resolvió
 * una vez a mano en el push-in del Channel Manager: **un isotipo cuadrado y un wordmark
 * horizontal no se pueden igualar por ancho ni por alto.**
 *
 * | Igualar por | Qué pasa |
 * |---|---|
 * | **Ancho** | El cuadrado queda gigante y los wordmarks diminutos |
 * | **Alto** | Al revés: el wordmark se estira a lo ancho del cuadro y aplasta a los demás |
 * | **Área de la caja** | Casi bien, pero cada SVG trae distinto aire adentro y la mancha real sale desparejo |
 * | **Tinta** | La misma mancha en los tres, que es lo que el ojo compara. Es lo que hace `opticalBox()` |
 *
 * La cuenta está en `opticalBox()`, junto con la medición que la justifica. La versión
 * anterior (`equalAreaBox`) igualaba el área de la caja declarada y dejaba a Mercado Pago
 * leyéndose la mitad que Mastercard — ver la tabla de allá abajo.
 *
 * ## Nunca deforma
 *
 * La caja que devuelve **respeta el aspecto original**. Se usa con `objectFit: "contain"`
 * sobre una caja de esas proporciones, así que el logo entra exacto y no hay ni recorte ni
 * estiramiento — que es lo que exigen los manuales de marca de los tres.
 */

/** Una marca de tercero: su archivo y su proporción nativa. */
export type BrandLogo = {
  readonly src: string;
  readonly aspect: number;
  /** Para el reporte: de dónde salió y a qué resolución nativa. */
  readonly nativeW: number;
  readonly nativeH: number;
  /**
   * **Qué fracción de su caja declarada llena de tinta.** Medido, no estimado.
   *
   * Es el número que hace la diferencia entre igualar el área de la caja —que es lo
   * que hacía la versión anterior— e igualar la **mancha** que el ojo compara. Ver
   * `opticalBox()` para la medición y por qué no se puede deducir del `viewBox`.
   */
  readonly inkRatio: number;
};

const svg = (file: string, w: number, h: number, inkRatio: number): BrandLogo => ({
  src: staticFile(`pagos/${file}`),
  aspect: w / h,
  nativeW: w,
  nativeH: h,
  inkRatio,
});

/**
 * **Los medios de pago, en SVG oficial.**
 *
 * Los tres salen de `assets/Logos externos/`, y en los tres se usa el **SVG y no el PNG**:
 * son vectoriales, así que no hay escala nativa que respetar ni interpolación posible por
 * más que el push-in los agrande.
 *
 * Las proporciones son las del `viewBox`; el `inkRatio` está **medido sobre el render**.
 *
 * | | Archivo | viewBox | Aspecto | `inkRatio` |
 * |---|---|---|---|---|
 * | Mercado Pago | `MP_RGB_HANDSHAKE_color_horizontal.svg` | 1048,82 × 425,2 | 2,47:1 | **0,157** |
 * | Visa | `VBM_bluRGB_2025.svg` (azul) | 278,075 × 169,374 | 1,64:1 | **0,106** |
 * | Mastercard | `ma_symbol.svg` — **solo el símbolo** | 152,4 × 108 | 1,41:1 | **0,425** |
 *
 * Del pack de Mastercard solo hay SVG del símbolo; los lockups con la palabra vienen en
 * EPS. Alcanza: los dos círculos entrelazados se reconocen sin el texto, que es
 * justamente para lo que existe el símbolo.
 *
 * ⚠️ **Amex y Cabal no están.** Aparecen en las 12 cuentas del `.dc` igual que Visa y
 * Mastercard, así que por el criterio de "el material lo respalda" les correspondería
 * logo — pero `assets/Logos externos/` no los tiene. Quedan con el ícono genérico de
 * tarjeta hasta que lleguen los archivos.
 *
 * ⚠️ Los tres packs traen su propio archivo de uso obligatorio (`LEER ANTES DE USAR`,
 * `ReadMe_VBM_digital_2025`, `mc_brandcenter_READ-ME`). No los abrí: si estos logos van a
 * un video que se proyecta en público, conviene leerlos antes.
 */
export const payLogos = {
  mercadoPago: svg("mercado-pago.svg", 1048.82, 425.2, 0.1568),
  visa: svg("visa.svg", 278.075, 169.374, 0.1063),
  mastercard: svg("mastercard.svg", 152.4, 108, 0.4252),
} as const;

/**
 * **Referencia de paridad: la media geométrica de los `inkRatio` del juego.**
 *
 * Igualar la mancha es una relación *entre* las marcas, así que hace falta elegir a qué
 * tamaño se las iguala. Contra la media geométrica, la corrección se reparte: ninguna
 * marca arrastra a las otras dos y el tamaño promedio del juego no cambia, así que la
 * fila de 64 px de la 09.D sigue conteniéndolas sin tocar nada.
 *
 * Fijarla contra el máximo (Mastercard) haría crecer a Mercado Pago un 65 % y se saldría
 * del recorte de 310 unidades; contra el mínimo (Visa), las tres quedarían diminutas.
 */
const INK_REF = (() => {
  const rs = Object.values(payLogos).map((l) => l.inkRatio);
  return Math.exp(rs.reduce((a, r) => a + Math.log(r), 0) / rs.length);
})();

/**
 * **La caja de un logo para que su TINTA iguale a la de las otras marcas del juego.**
 *
 * Reemplaza a `equalAreaBox`, que igualaba el área de la **caja declarada**. La
 * intención de aquel helper era la correcta —*"la misma mancha de tinta, que es lo que
 * el ojo compara"*— pero el proxy estaba mal, y se vio en el render: Mercado Pago se
 * leía la mitad que Mastercard aunque las dos cajas midieran lo mismo.
 *
 * ## Por qué el `viewBox` no alcanza
 *
 * Porque **cada SVG oficial trae distinta cantidad de aire adentro de su `viewBox`**, y
 * `objectFit: contain` respeta ese aire. Medido sobre el still del hold de la 09.D:
 *
 * | | Aspecto del `viewBox` | Aspecto de la tinta | Tinta / caja |
 * |---|---|---|---|
 * | Mercado Pago | 2,47 | **3,89** | 15,7 % |
 * | Mastercard | 1,41 | **1,65** | 42,5 % |
 * | Visa | 1,64 | **3,00** | 10,6 % |
 *
 * O sea: con las tres cajas a 1156 px², las manchas reales daban **181, 492 y 123 px²**.
 * Mastercard tenía cuatro veces la tinta de Visa.
 *
 * ## Cómo se mide el `inkRatio`
 *
 * Sobre un still del plano, contando dentro de la ranura del logo los píxeles que se
 * apartan del blanco de la fila más de 18 niveles, y dividiendo por el área de la caja
 * declarada. **No sirve contar solo píxeles cromáticos**: el wordmark de Mercado Pago es
 * casi acromático y así se subestima su tinta en un 20 %.
 *
 * ⚠️ Si se cambia un archivo de logo, hay que volver a medir su `inkRatio`. El número no
 * se puede deducir del `viewBox` ni del aspecto — es propiedad del dibujo.
 *
 * ## Nunca deforma
 *
 * La caja sigue saliendo con el aspecto del `viewBox`, así que con `objectFit: "contain"`
 * el logo entra exacto: no hay recorte ni estiramiento, que es lo que exigen los tres
 * manuales de marca. Lo único que cambia es cuánto mide la caja.
 */
export const opticalBox = (
  logo: BrandLogo,
  side: number,
): { readonly w: number; readonly h: number } => {
  // Área de caja tal que (área × inkRatio) sea la misma para las tres marcas.
  const area = side * side * (INK_REF / logo.inkRatio);
  const h = Math.sqrt(area / logo.aspect);
  return { w: h * logo.aspect, h };
};

/**
 * **Qué marca le corresponde a una cuenta recaudadora**, por su nombre.
 *
 * Se resuelve por nombre y no por una columna nueva en los datos porque los nombres son
 * los del `.dc` y no se tocan: *"Tarjeta de Crédito Master"*, *"Tarjeta de Débito Visa"*,
 * *"Mercado Pago"*. Las que no matchean —Efectivo, Cheque, LINK, Transferencia, Amex,
 * Cabal— devuelven `null` y se dibujan con el ícono del `.dc`.
 */
export const payLogoFor = (accountName: string): BrandLogo | null => {
  const n = accountName.toLowerCase();
  if (n.includes("mercado pago")) return payLogos.mercadoPago;
  if (n.includes("master")) return payLogos.mastercard;
  if (n.includes("visa")) return payLogos.visa;
  return null;
};

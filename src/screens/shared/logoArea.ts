import { staticFile } from "remotion";

/**
 * **Logos de terceros a área visual equivalente.**
 *
 * El problema aparece cada vez que hay que poner varias marcas juntas, y ya se resolvió
 * una vez a mano en el push-in del Channel Manager: **un isotipo cuadrado y un wordmark
 * horizontal no se pueden igualar por ancho ni por alto.**
 *
 * | Igualar por | Qué pasa |
 * |---|---|
 * | **Ancho** | El cuadrado queda gigante y los wordmarks diminutos |
 * | **Alto** | Al revés: el wordmark se estira a lo ancho del cuadro y aplasta a los demás |
 * | **Área** | Los dos ocupan la misma mancha de tinta, que es lo que el ojo compara |
 *
 * La cuenta: para un logo de aspecto `a` que tiene que ocupar la misma área que un
 * cuadrado de lado `s`, el alto es `s / √a` y el ancho `s · √a`. Con `a = 1` devuelve
 * `s × s`, así que un isotipo cuadrado queda exactamente en la medida de referencia y no
 * hay que tratarlo aparte.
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
};

const svg = (file: string, w: number, h: number): BrandLogo => ({
  src: staticFile(`pagos/${file}`),
  aspect: w / h,
  nativeW: w,
  nativeH: h,
});

/**
 * **Los medios de pago, en SVG oficial.**
 *
 * Los tres salen de `assets/Logos externos/`, y en los tres se usa el **SVG y no el PNG**:
 * son vectoriales, así que no hay escala nativa que respetar ni interpolación posible por
 * más que el push-in los agrande.
 *
 * Las proporciones son las del `viewBox`, no medidas a ojo:
 *
 * | | Archivo | viewBox | Aspecto |
 * |---|---|---|---|
 * | Mercado Pago | `MP_RGB_HANDSHAKE_color_horizontal.svg` | 1048,82 × 425,2 | 2,47:1 |
 * | Visa | `VBM_bluRGB_2025.svg` (azul) | 278,075 × 169,374 | 1,64:1 |
 * | Mastercard | `ma_symbol.svg` — **solo el símbolo** | 152,4 × 108 | 1,41:1 |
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
  mercadoPago: svg("mercado-pago.svg", 1048.82, 425.2),
  visa: svg("visa.svg", 278.075, 169.374),
  mastercard: svg("mastercard.svg", 152.4, 108),
} as const;

/**
 * La caja de un logo para que ocupe la misma área que un cuadrado de lado `side`.
 *
 * `side` va en píxeles del componente; el zoom de la parada los multiplica a todos por
 * igual, así que la equivalencia de área se conserva en el cuadro final sin recalcular
 * nada.
 */
export const equalAreaBox = (
  logo: BrandLogo,
  side: number,
): { readonly w: number; readonly h: number } => {
  const h = side / Math.sqrt(logo.aspect);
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

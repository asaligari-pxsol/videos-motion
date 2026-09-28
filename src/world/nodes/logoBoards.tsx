import { Img, staticFile } from "remotion";
import { displayFontFamily, uiFontFamily } from "../../screens/fonts";
import { dcCardSurface } from "../../screens/shared/dcSurface";

/**
 * **Los planos de logos de terceros**: la grilla de OTAs del Channel Manager y los tres
 * tableros nuevos — pasarelas de pago (Motor), publicidad y metabuscadores (Web) y
 * facturación electrónica (ERP).
 *
 * Pedido (28 sep 2026) para cerrar el video de FITPAR: *"terminemos de meter
 * los logos de todo"*. Las cuatro ubicaciones las eligió ella.
 *
 * ## No es interfaz inventada
 *
 * Ninguno de estos planos imita una pantalla del producto: son **tableros de marca**,
 * dibujados afuera de las pantallas transpiladas, igual que lo era la columna de logos
 * que reemplaza la grilla de OTAs. Lo que afirman está respaldado afuera del `.dc`:
 *
 * - **Pasarelas.** El blog de Pxsol dice que el cobro online es compatible con *"Mercado
 *   Pago, Payway, Stripe, PayPal y WebPay"* según el país
 *   (pxsol.com/blog/pasarela-de-pagos-en-el-motor-de-reserva-hotelero). La división
 *   «Locales / Internacionales» es decisión.
 * - **OTAs, metabuscadores y fiscales.** Material que se pasó el 22 y 23 sep.
 *
 * ## Los archivos
 *
 * Todos salen de `public/logos/`, **recortados a su tinta** y rasterizados a ≥1600 px de
 * lado largo (los SVG, con Edge headless a 2400 px; el script está en el registro de
 * assets). Recortar a la tinta es lo que permite igualarlos: sin aire adentro, la caja
 * del archivo es la caja de la mancha. **SII y Siigo** llegaron en 163×59 y 297×187 y se
 * interpolaban a 4K; desde el 28 sep salen de vector: SII del SVG de Wikimedia Commons (el
 * mismo lockup), Siigo del `Logo.svg` de siigo.com, que viene en blanco y se pasó a su azul
 * `#00A3FF` medido sobre el PNG original.
 *
 * ⚠️ **ARCA llegó sólo en blanco** (`Arca-logo-grande-blanco.svg`) y sobre la tarjeta
 * blanca desaparecía. Se pasó a Negro Grafito `#1A1A1A`, que es la versión monocroma. Si
 * llega la versión oficial en color, reemplaza a ésta.
 */

/** Un logo recortado a su tinta: archivo, tamaño nativo y fracción de caja con tinta. */
type InkLogo = {
  readonly name: string;
  readonly src: string;
  readonly w: number;
  readonly h: number;
  /** Medido sobre el PNG recortado: píxeles opacos y no blancos / área. */
  readonly ink: number;
};

const logo = (name: string, file: string, w: number, h: number, ink: number): InkLogo => ({
  name,
  src: staticFile(`logos/${file}.png`),
  w,
  h,
  ink,
});

// Los números salen de `public/logos/logos.json`, que escribe el script de preparación.
const L = {
  mercadoPago: logo("Mercado Pago", "pagos/mercado-pago", 1802, 455, 0.3584),
  visa: logo("Visa", "pagos/visa", 1364, 441, 0.518),
  mastercard: logo("Mastercard", "pagos/mastercard", 1836, 1134, 0.8409),
  paypal: logo("PayPal", "pagos/paypal", 1686, 409, 0.3727),
  stripe: logo("Stripe", "pagos/stripe", 2400, 999, 0.4261),
  googleMaps: logo("Google Maps", "metabuscadores/google-maps", 1860, 1891, 0.7561),
  meta: logo("Meta", "metabuscadores/meta", 2046, 1361, 0.4524),
  tripadvisor: logo("Tripadvisor", "metabuscadores/tripadvisor", 2397, 360, 0.357),
  trivago: logo("trivago", "metabuscadores/trivago", 2383, 672, 0.3768),
  arca: logo("ARCA", "fiscal/arca", 2357, 178, 0.2478),
  sii: logo("SII", "fiscal/sii", 2368, 850, 0.354),
  siigo: logo("Siigo", "fiscal/siigo", 2398, 1481, 0.35),
  tra: logo("TRA", "fiscal/tra", 2505, 604, 0.1982),
  facturaLista: logo("Factura-Lista", "fiscal/factura-lista", 775, 116, 0.43),
} as const;

/**
 * **La caja de un logo para una mancha de tinta dada**, en unidades de mundo.
 *
 * Es la misma idea que `opticalBox()` de `shared/logoArea.ts` —igualar la tinta, no la
 * caja— pero sin referencia a un juego fijo: el tablero elige el área de tinta y cada
 * logo sale de ahí. `maxH` evita que un isotipo compacto (Mastercard, Google Maps) se
 * vaya de alto.
 */
const inkBox = (l: InkLogo, inkArea: number, maxH: number): { readonly w: number; readonly h: number } => {
  const aspect = l.w / l.h;
  const h = Math.min(Math.sqrt(inkArea / l.ink / aspect), maxH);
  return { w: h * aspect, h };
};

// ─────────────────────────────────────────────────────────────────────────
// Los tres tableros
// ─────────────────────────────────────────────────────────────────────────

/** El tamaño de los tres tableros: el de la tarjeta del rail, que da zoom 2,00. */
export const BOARD_W = 840;
export const BOARD_H = 470;
/** El cuerpo más chico que tiene que leerse: los rótulos de grupo. 16 × 2,0 = 32 px. */
export const BOARD_BODY = 16;

type Group = { readonly label?: string; readonly logos: readonly InkLogo[] };

type BoardSpec = {
  readonly title: string;
  readonly groups: readonly Group[];
  /** Área de tinta de cada logo, en unidades de mundo². */
  readonly inkArea: number;
  readonly maxH: number;
  /** Separación entre logos de una fila. */
  readonly gap: number;
};

// ⚠️ Los grupos se separan con aire, no con un filete: CLAUDE.md regla dura #6 prohíbe
// las líneas divisorias. El espacio en blanco es el recurso.
const LogoBoard: React.FC<{ readonly spec: BoardSpec }> = ({ spec }) => (
  <div
    style={{
      ...dcCardSurface,
      width: BOARD_W,
      height: BOARD_H,
      boxSizing: "border-box",
      padding: "38px 44px 40px",
      display: "flex",
      flexDirection: "column",
      fontFamily: uiFontFamily,
    }}
  >
    <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>
      {spec.title}
    </span>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly" }}>
      {spec.groups.map((g, gi) => (
        <div
          key={gi}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          {g.label ? (
            <span style={{ fontSize: BOARD_BODY, fontWeight: 600, letterSpacing: ".05em", color: "#777" }}>
              {g.label.toUpperCase()}
            </span>
          ) : null}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: spec.gap }}>
            {g.logos.map((l) => {
              const b = inkBox(l, spec.inkArea, spec.maxH);
              return <Img key={l.name} src={l.src} style={{ width: b.w, height: b.h, display: "block", flex: "none" }} />;
            })}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/** Motor de Reservas · después de 02.G, que es donde el huésped paga. */
export const PaymentsBoardPlane: React.FC = () => (
  <LogoBoard
    spec={{
      title: "Pasarelas de pago",
      inkArea: 3400,
      maxH: 64,
      gap: 64,
      groups: [
        { label: "Locales", logos: [L.mercadoPago, L.visa, L.mastercard] },
        { label: "Internacionales", logos: [L.paypal, L.stripe] },
      ],
    }}
  />
);

/** Página Web y Publicidad · después de 08.D. */
export const AdsBoardPlane: React.FC = () => (
  <LogoBoard
    spec={{
      title: "Publicidad y metabuscadores",
      inkArea: 3100,
      maxH: 76,
      gap: 48,
      groups: [{ logos: [L.googleMaps, L.meta, L.tripadvisor, L.trivago] }],
    }}
  />
);

/** ERP · después de 09.D. Sin rótulo de país: no hay fuente para el de TRA. */
export const InvoicingBoardPlane: React.FC = () => (
  <LogoBoard
    spec={{
      title: "Facturación electrónica",
      inkArea: 2600,
      maxH: 66,
      gap: 56,
      groups: [
        { logos: [L.arca, L.sii, L.siigo] },
        { logos: [L.tra, L.facturaLista] },
      ],
    }}
  />
);

// ─────────────────────────────────────────────────────────────────────────
// La grilla de OTAs · reemplaza a la columna de cuatro
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Las diez tarjetas de OTA que armó Diseño** (`public/otas/tarjetas/`, 732×432 cada
 * una, con la sombra horneada). Orden: las cuatro que ya estaban primero, en su orden.
 */
const OTA_CARDS = [
  "booking",
  "expedia",
  "airbnb",
  "despegar",
  "agoda",
  "almundo",
  "hotelbeds",
  "hyperguest",
  "tripadvisor",
  "trivago",
] as const;

/**
 * La geometría de la tarjeta **dentro** de su PNG, medida sobre el archivo: la tarjeta
 * blanca ocupa x 66–666 e y 36–336 de 732×432; el resto es aire y sombra. La grilla se
 * arma con la tarjeta visible, y el PNG desborda su celda.
 */
const PNG_W = 732;
const PNG_H = 432;
const CARD_X = 66;
const CARD_Y = 36;
const CARD_W = 600;
const CARD_H = 300;

const COLS = 5;
const ROWS = 2;
const GAP_X = 22.5;
const GAP_Y = 30;
/** Ancho visible de cada tarjeta: 5 × 150 + 4 × 22,5 = 840. */
const VIS_W = 150;
const K = VIS_W / CARD_W;
const VIS_H = CARD_H * K;
/** Lo que baja la sombra de la última fila por debajo de la tarjeta. */
const SHADOW_BELOW = (PNG_H - CARD_Y - CARD_H) * K;

export const OTA_GRID_W = COLS * VIS_W + (COLS - 1) * GAP_X;
export const OTA_GRID_H = ROWS * VIS_H + (ROWS - 1) * GAP_Y + SHADOW_BELOW;
/**
 * En cuadro no hay texto: lo más chico que tiene que reconocerse es el logo dentro de
 * la tarjeta, que mide alrededor de la mitad de su alto.
 */
export const OTA_GRID_BODY = VIS_H / 2;

/**
 * ⚠️ **Estático a propósito**, como la columna a la que reemplaza: *"es el frame que
 * tiene que frenar a alguien que pasa caminando"*. Ninguna prop de animación.
 *
 * A zoom 2,00 cada tarjeta mide 300 px de cuadro (600 a 4K) contra 732 nativos: no hay
 * interpolación hacia arriba.
 */
export const ChannelOtaGridPlane: React.FC = () => (
  <div style={{ position: "relative", width: OTA_GRID_W, height: OTA_GRID_H }}>
    {OTA_CARDS.map((slug, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      return (
        <Img
          key={slug}
          src={staticFile(`otas/tarjetas/tarjeta-${slug}.png`)}
          style={{
            position: "absolute",
            left: col * (VIS_W + GAP_X) - CARD_X * K,
            top: row * (VIS_H + GAP_Y) - CARD_Y * K,
            width: PNG_W * K,
            height: PNG_H * K,
          }}
        />
      );
    })}
  </div>
);

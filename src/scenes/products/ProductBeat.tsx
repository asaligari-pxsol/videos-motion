import {
  AbsoluteFill,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { MeshGradient } from "../../components/MeshGradient";
import { Grain } from "../../components/Grain";
import {
  ScreenshotFrame,
  SCREENSHOT_FRAME_PADDING_PX,
} from "../../components/ScreenshotFrame";
import { PmsModuleCard, PmsOccupancyPlan } from "../../screens/pms";
import { introFontFamily, workSansWeight } from "../intro/fonts";
import {
  EASE_PXS,
  REVEAL_TRANSLATE_Y_PX,
  colors,
  productRamps,
  safeZone,
  tracking,
} from "../../tokens";
import {
  DEFAULT_PRODUCT_BEAT,
  PMS_BEAT,
  type ProductBeatConfig,
} from "./products";

/**
 * **Beat de producto** — un solo componente, parametrizado por props.
 *
 * Decisión (18 ago 2026): se anima este beat una vez y **los otros
 * nueve productos entran como datos** (`products.ts`), no como animaciones
 * nuevas.
 *
 * Composición del plano, de arriba a abajo:
 * 1. **Titular** — nombre del producto. Work Sans SemiBold 600, tracking
 *    −0.04em (CLAUDE.md §2b). Superficie de marca: blanco sobre el fondo
 *    oscuro, **sin** el acento del producto.
 * 2. **Widget hero** — la 01.B (Plano de Ocupación) dentro de un
 *    `ScreenshotFrame`. Es el único lugar del video donde se permite
 *    `backdrop-filter` (CLAUDE.md §7). Las barras de reserva se descubren de
 *    izquierda a derecha con una máscara, que es lo que pide la nota del
 *    propio `.dc`: *"las barras se dibujan de izquierda a derecha"*.
 * 3. **Tarjeta** — la 01.C. Entra con un wipe de arriba hacia abajo, así el
 *    `module-header` aparece antes que los `module-row`, como pide
 *    `docs/08-ganchos.md`.
 *
 * **Todo se anima desde afuera** (CLAUDE.md, regla dura #1): las pantallas de
 * `src/screens/pms/` no saben que están en un video. Las dos únicas cosas que
 * "entran" a la tarjeta lo hacen por props que ya existían — `count` y
 * `meterPercent` —, que es exactamente el gancho `counter` de
 * `docs/08-ganchos.md` haciendo su trabajo.
 *
 * Easing: `EASE_PXS` en todo, sin excepción (CLAUDE.md §8).
 */

/** Ancho útil del cuadro: 1080 menos la zona segura de los dos lados. */
const CONTENT_WIDTH = 1080 - safeZone.marginHorizontalPx * 2; // 840

/**
 * El plano va **adentro** del `ScreenshotFrame`, así que su ancho disponible
 * es el útil menos el grosor del marco de los dos lados. Sin descontarlo, la
 * última columna de días queda cortada.
 */
const PLAN_VIEWPORT_WIDTH = CONTENT_WIDTH - SCREENSHOT_FRAME_PADDING_PX * 2;
const PLAN_SCALE = PLAN_VIEWPORT_WIDTH / 1920;

/**
 * Alto **útil** del plano, no los 1000px del lienzo nativo. Los ~180px que
 * sobran son blanco vacío, y en un plano vertical se notan como un hueco.
 *
 * Se mide por la **columna izquierda**, que es la más alta de las dos:
 * topbar 82 + botón "Ocultar categorías" 58 con `margin: 8px` (74 efectivos)
 * + 5 filas de resumen × 25 + 18 habitaciones × 30 = 821.
 *
 * ⚠️ Esos 74 contra los 58 de la fila de días de la derecha son la razón de
 * que los labels del resumen ("Disponibles", "Ocupadas"…) queden 16px más
 * abajo que sus números. **Es así en el export**, no un error de la
 * transpilación — se respeta (regla dura #1) y se reporta a diseño.
 */
const PLAN_CONTENT_HEIGHT = 82 + 74 + 5 * 25 + 18 * 30;
const PLAN_VIEWPORT_HEIGHT = PLAN_CONTENT_HEIGHT * PLAN_SCALE;

/** Ancho de la columna fija de habitaciones, en px nativos del plano. */
const PLAN_FIXED_COLUMN_PX = 250;

/** Escala de la tarjeta (720 de ancho nativo) al ancho útil. */
const CARD_SCALE = CONTENT_WIDTH / 720;

/**
 * Aire alrededor de la tarjeta dentro de la caja de la máscara del wipe. Una
 * máscara CSS recorta el `box-shadow` que quede fuera de su caja, así que sin
 * esto la tarjeta perdería la sombra justo cuando termina de entrar.
 */
const CARD_MASK_BLEED_PX = 80;

export const ProductBeat: React.FC<Partial<ProductBeatConfig>> = ({
  productKey = DEFAULT_PRODUCT_BEAT.productKey,
  revealFrames = DEFAULT_PRODUCT_BEAT.revealFrames,
  staggerFrames = DEFAULT_PRODUCT_BEAT.staggerFrames,
}) => {
  const frame = useCurrentFrame();

  const ramp = productRamps[productKey];
  // Hoy solo el PMS tiene pantallas transpiladas; el resto reusa su contenido
  // y cambia acento, nombre e ícono (ver products.ts).
  const beat = PMS_BEAT;

  /** Reveal del DS: fade + translateY(8 → 0), con `EASE_PXS`. */
  const reveal = (startFrame: number) => {
    const t = interpolate(frame, [startFrame, startFrame + revealFrames], [0, 1], {
      easing: EASE_PXS,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return {
      opacity: t,
      translate: `0px ${(1 - t) * REVEAL_TRANSLATE_Y_PX}px`,
    };
  };

  const titleIn = reveal(0);
  const planIn = reveal(staggerFrames);
  const cardIn = reveal(staggerFrames * 2);

  /**
   * Barrido de las barras del plano, de izquierda a derecha. Arranca cuando
   * el plano ya entró y dura el doble de un reveal — es el gesto principal
   * del widget, no una micro-transición.
   */
  const barSweepStart = staggerFrames + revealFrames;
  const barSweep = interpolate(
    frame,
    [barSweepStart, barSweepStart + revealFrames * 2],
    [0, 100],
    { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  /**
   * Wipe vertical de la tarjeta: descubre de arriba hacia abajo, así el
   * header entra antes que las filas (gancho `module-header` → `module-row`).
   */
  const cardWipeStart = staggerFrames * 2;
  const cardWipe = interpolate(
    frame,
    [cardWipeStart, cardWipeStart + revealFrames * 2],
    [0, 100],
    { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  /**
   * Gancho `counter`: las cifras cuentan de 0 al valor final. Va por props de
   * `PmsModuleCard`, no tocando la pantalla.
   */
  const counterStart = staggerFrames * 2 + revealFrames;
  const counterT = interpolate(
    frame,
    [counterStart, counterStart + revealFrames * 2],
    [0, 1],
    { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <MeshGradient />

      <AbsoluteFill
        style={{
          padding: `${safeZone.marginVerticalPx}px ${safeZone.marginHorizontalPx}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 56,
        }}
      >
        {/* ── 1 · Titular ─────────────────────────────────────────────── */}
        <Interactive.Div
          name="Titular del producto"
          style={{
            fontFamily: introFontFamily,
            fontWeight: workSansWeight.semiBold,
            letterSpacing: tracking.display,
            fontSize: 108,
            lineHeight: 1,
            // Superficie de marca: blanco. El acento NO pinta el titular.
            color: colors.white,
            textAlign: "center",
            opacity: titleIn.opacity,
            translate: titleIn.translate,
          }}
        >
          {beat.name}
        </Interactive.Div>

        {/* ── 2 · Widget hero: la 01.B ────────────────────────────────── */}
        <div
          style={{
            width: CONTENT_WIDTH,
            opacity: planIn.opacity,
            translate: planIn.translate,
            flex: "none",
          }}
        >
          <ScreenshotFrame>
            <div
              style={{
                width: PLAN_VIEWPORT_WIDTH,
                height: PLAN_VIEWPORT_HEIGHT,
                position: "relative",
                overflow: "hidden",
                // Blanco, igual que el fondo de la propia pantalla: lo que
                // el barrido todavía no descubrió tiene que leerse como
                // grilla vacía, no como un bloque gris del marco.
                background: "#fff",
              }}
            >
              <div
                style={{
                  width: 1920,
                  height: PLAN_CONTENT_HEIGHT,
                  transform: `scale(${PLAN_SCALE})`,
                  transformOrigin: "top left",
                  // El barrido descubre la grilla de izquierda a derecha —
                  // el gesto que pide la nota del propio `.dc`.
                  clipPath: `inset(0 ${100 - barSweep}% 0 0)`,
                }}
              >
                <PmsOccupancyPlan />
              </div>
              {/*
                La columna fija de habitaciones queda visible desde el
                principio: lo que se dibuja son las barras, no los nombres de
                las habitaciones. Es la misma pantalla montada dos veces y
                recortada distinto — más barato que pasarle estado adentro,
                y no toca la transcripción (regla dura #1).
              */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  width: PLAN_FIXED_COLUMN_PX * PLAN_SCALE,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: 1920,
                    height: PLAN_CONTENT_HEIGHT,
                    transform: `scale(${PLAN_SCALE})`,
                    transformOrigin: "top left",
                  }}
                >
                  <PmsOccupancyPlan />
                </div>
              </div>
            </div>
          </ScreenshotFrame>
        </div>

        {/* ── 3 · Tarjeta: la 01.C ────────────────────────────────────── */}
        <div
          style={{
            width: CONTENT_WIDTH,
            opacity: cardIn.opacity,
            translate: cardIn.translate,
            flex: "none",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ transform: `scale(${CARD_SCALE})`, transformOrigin: "top center" }}>
            <div
              style={{
                // Máscara **difuminada**, no un corte duro: un `clip-path`
                // recto parte una fila al medio y se lee como error de
                // render. Con 10 puntos de degradado el borde se lee como lo
                // que es — el contenido apareciendo de arriba hacia abajo,
                // header primero (gancho `module-header` → `module-row`).
                //
                // El padding + margin negativo dan aire dentro de la caja de
                // la máscara para que la sombra de la tarjeta entre: una
                // máscara recorta el `box-shadow` que quede afuera.
                padding: CARD_MASK_BLEED_PX,
                margin: -CARD_MASK_BLEED_PX,
                maskImage: `linear-gradient(to bottom, #000 ${cardWipe}%, transparent ${cardWipe + 10}%)`,
                WebkitMaskImage: `linear-gradient(to bottom, #000 ${cardWipe}%, transparent ${cardWipe + 10}%)`,
              }}
            >
              <PmsModuleCard
                name={beat.name}
                subtitle={beat.subtitle}
                ramp={ramp}
                icon={beat.icon}
                count={Math.round(beat.count * counterT)}
                meterLabel={beat.meterLabel}
                meterPercent={Math.round(beat.meterPercent * counterT)}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <Grain />
    </AbsoluteFill>
  );
};

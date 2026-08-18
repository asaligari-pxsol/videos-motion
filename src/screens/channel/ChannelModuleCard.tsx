import { Img } from "remotion";
import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { productRamps } from "../../tokens";
import { OK, TOTAL_CANALES, WAIT, cardChannels } from "./data";
import type { Brand } from "./data";

/**
 * **03.D · `ChannelModuleCard`** — la tarjeta módulo propia de Channel Manager.
 *
 * Transpilada de `assets/claude-design/03 Channel Manager.dc.html` (líneas
 * 237–283). **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Reemplaza a la tarjeta genérica parametrizada: ocho tarjetas iguales con
 * distinto color se leen como plantilla, y el video se proyecta frente a
 * hoteleros que conocen estas pantallas.
 *
 * ## La interacción sale del propio `.dc`
 *
 * La nota de la región lo dice textual: *"Las filas entran ya en estado
 * 'Sincronizando' y pasan a 'Sincronizado' una tras otra, de arriba hacia
 * abajo. El contador de canales corre en paralelo."*
 *
 * Por eso `syncedRows` y `count` son props: `ProductNode` maneja la cascada
 * desde afuera, sin tocar la transcripción.
 *
 * ⚠️ **La cascada va acá y no en la 03.C.** La 03.C tiene `sync-log-row`, que
 * parece el lugar natural, pero el `.dc` declara: *"La lista de propagación de
 * la 03.C la armé yo"* — es estructura propuesta, no transcripción, así que no
 * se anima (regla dura #1). Acá los datos (`cardChannels`) sí son reales.
 *
 * Correcciones de paleta vía `dcSurface.ts`: el `.dc` traía glassmorphism y un
 * `mesh-bg` con rojo dominante.
 *
 * Ganchos: `module-card`, `module-header`, `module-row`, `channel-status`,
 * `counter`.
 */

const ramp = productRamps.channel;

/** El cuadradito del logo de la OTA — imagen si existe, si no marca de letra. */
const BrandMark: React.FC<{ readonly brand: Brand; readonly size: number }> = ({
  brand,
  size,
}) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.27,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.4,
      fontWeight: 700,
      flex: "none",
      background: brand.logoBg,
      color: brand.logoFg,
      overflow: "hidden",
    }}
  >
    {brand.img ? (
      <Img src={brand.img} style={{ width: size * 0.62, height: size * 0.62, objectFit: "contain" }} />
    ) : (
      brand.mark
    )}
  </span>
);

export const ChannelModuleCard: React.FC<{
  /** Cuántas filas ya pasaron a "Sincronizado". La cascada la maneja el nodo. */
  readonly syncedRows?: number;
  /** Contador de canales del header — corre en paralelo a la cascada. */
  readonly count?: number;
  /** Sub-productos que este paraguas contiene: GDS y B2B. */
  readonly chips?: readonly string[];
}> = ({ syncedRows = cardChannels.length, count = TOTAL_CANALES, chips = [] }) => {
  return (
    <div
      data-anim="module-card"
      style={{
        ...dcCardSurface,
        position: "relative",
        width: 720,
        flex: "none",
        padding: "36px 38px 38px",
        display: "flex",
        flexDirection: "column",
        gap: 26,
        fontFamily: uiFontFamily,
      }}
    >
      <div data-anim="module-header" style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: ramp.base,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <Icon name="shuffle" size={28} color="#fff" />
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: "#0A0A0A",
            }}
          >
            Channel Manager
          </span>
          <span style={{ fontSize: 16, color: "#555555" }}>Inventario sincronizado</span>
        </div>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 4 }}>
          <span
            data-anim="counter"
            style={{
              fontFamily: displayFontFamily,
              fontSize: 40,
              fontWeight: 500,
              color: ramp.dark,
            }}
          >
            {count}
          </span>
          <span style={{ fontSize: 15, color: "#555" }}>canales</span>
        </span>
      </div>

      {chips.length > 0 ? (
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -10 }}>
          {chips.map((c) => (
            <span key={c} style={dcChipStyle(ramp)}>
              {c}
            </span>
          ))}
        </div>
      ) : null}

      <div style={{ display: "flex", flexDirection: "column" }}>
        {cardChannels.map((c, i) => {
          const synced = i < syncedRows;
          const tone = synced ? OK : WAIT;
          return (
            <div
              key={c.name}
              data-anim="module-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 2px",
                borderTop: "1px solid rgba(0,0,23,.09)",
              }}
            >
              <BrandMark brand={c.brand} size={40} />
              <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <span
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    color: "#0A0A0A",
                    whiteSpace: "nowrap",
                  }}
                >
                  {c.name}
                </span>
                <span style={{ fontSize: 14, color: "#555555" }}>{c.detail}</span>
              </div>
              <span
                data-anim="channel-status"
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14.5,
                  fontWeight: 500,
                  color: tone.fg,
                  background: tone.bg,
                  borderRadius: 100,
                  padding: "7px 15px",
                  whiteSpace: "nowrap",
                }}
              >
                <Icon name={synced ? "checkCircle2" : "refreshCcw"} size={16} />
                {synced ? "Sincronizado" : "Sincronizando"}
              </span>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          paddingTop: 4,
          borderTop: "1px solid rgba(0,0,23,.09)",
        }}
      >
        <span style={{ fontSize: 15.5, color: "#555" }}>Última sincronización</span>
        <span
          style={{ marginLeft: "auto", fontSize: 15.5, fontWeight: 600, color: "#0A0A0A" }}
        >
          {syncedRows >= cardChannels.length ? "hace 40 segundos" : "ahora"}
        </span>
      </div>
    </div>
  );
};

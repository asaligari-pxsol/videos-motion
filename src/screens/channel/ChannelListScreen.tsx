import { Img } from "remotion";
import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { AppShell } from "../shared/AppShell";
import { OK, channelCols, channelTabs, channels } from "./data";
import type { Brand } from "./data";

/**
 * **03.A · `ChannelListScreen`** — "Canales de venta", pantalla completa.
 *
 * Transpilada de `assets/claude-design/03 Channel Manager.dc.html`
 * (líneas 37–129). **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Los 8 canales son los reales del `.dc`, con sus Property ID y su tipo de
 * conexión — **Automatico** para los que se integran directo y **Channex**
 * para los que van por intermediario. Ese detalle es de hotelero: alguien que
 * conoce el producto lo lee de inmediato.
 *
 * Chrome compartido vía `AppShell` — nunca el sidebar de la captura.
 *
 * Ganchos: `channel-table`, `channel-row`, `channel-logo`, `channel-status`,
 * `new-connection`.
 */

const BrandMark: React.FC<{ readonly brand: Brand }> = ({ brand }) => (
  <span
    data-anim="channel-logo"
    style={{
      width: 46,
      height: 46,
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
      fontWeight: 700,
      flex: "none",
      background: brand.logoBg,
      color: brand.logoFg,
      overflow: "hidden",
    }}
  >
    {brand.img ? (
      <Img src={brand.img} style={{ width: 30, height: 30, objectFit: "contain" }} />
    ) : (
      brand.mark
    )}
  </span>
);

const COLS = "1.9fr .7fr .7fr .6fr 60px";

export const ChannelListScreen: React.FC<{
  /** Cuántas filas ya entraron, para la cascada de la tabla. */
  readonly rowsIn?: number;
}> = ({ rowsIn = channels.length }) => {
  return (
    <AppShell activeLabel="Operaciones">
      <div
        style={{
          padding: "26px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          fontFamily: uiFontFamily,
          height: "100%",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Icon name="refreshCcw" size={22} color="#555" />
          <span style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <span
              style={{
                position: "absolute",
                top: -16,
                left: -4,
                fontSize: 10.5,
                fontWeight: 700,
                color: "#fff",
                background: "#D20A11",
                borderRadius: 5,
                padding: "1px 6px",
              }}
            >
              INT
            </span>
            <span style={{ fontSize: 30, fontWeight: 700, color: "#0A0A0A" }}>
              Canales de venta
            </span>
          </span>
          <span
            data-anim="new-connection"
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 17,
              fontWeight: 600,
              color: "#fff",
              background: "#D20A11",
              borderRadius: 10,
              padding: "13px 24px",
            }}
          >
            <Icon name="plus" size={18} color="#fff" />
            Nueva Conexión
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              width: 300,
              fontSize: 15.5,
              color: "#999",
              border: "1px solid #D2D2D2",
              borderRadius: 8,
              padding: "12px 16px",
            }}
          >
            <Icon name="search" size={17} />
            Buscar canal de venta…
          </span>
          <div style={{ display: "flex", gap: 4, background: "#F6F7FB", borderRadius: 10, padding: 4 }}>
            {channelTabs.map((t) => (
              <span
                key={t.label}
                style={{
                  fontSize: 15.5,
                  borderRadius: 8,
                  padding: "9px 18px",
                  fontWeight: t.active ? 600 : 400,
                  color: t.active ? "#0A0A0A" : "#555",
                  background: t.active ? "#fff" : "transparent",
                }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>

        <div data-anim="channel-table" style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: COLS,
              gap: 16,
              padding: "0 8px 12px",
              borderBottom: "1px solid #ECECF1",
            }}
          >
            {channelCols.map((c) => (
              <span
                key={c}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: ".05em",
                  color: "#999999",
                }}
              >
                {c}
              </span>
            ))}
          </div>

          {channels.slice(0, rowsIn).map((ch) => (
            <div
              key={ch.name}
              data-anim="channel-row"
              style={{
                display: "grid",
                gridTemplateColumns: COLS,
                gap: 16,
                alignItems: "center",
                padding: "13px 8px",
                borderBottom: "1px solid #F2F2F5",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <BrandMark brand={ch.brand} />
                <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <span style={{ fontSize: 20, fontWeight: 500, color: "#0A0A0A" }}>
                    {ch.name}
                  </span>
                  <span style={{ fontSize: 14, color: "#999999" }}>{ch.slug}</span>
                </div>
              </div>
              <span style={{ fontSize: 16, color: "#2B2B33" }}>{ch.propertyId}</span>
              <span
                style={{
                  justifySelf: "start",
                  fontSize: 14.5,
                  color: "#2B2B33",
                  background: "#F1F1F4",
                  borderRadius: 8,
                  padding: "7px 14px",
                }}
              >
                {ch.connection}
              </span>
              <span
                data-anim="channel-status"
                style={{
                  justifySelf: "start",
                  fontSize: 14.5,
                  color: OK.fg,
                  background: OK.bg,
                  borderRadius: 8,
                  padding: "7px 14px",
                }}
              >
                Activo
              </span>
              <Icon name="moreVertical" size={20} color="#555" style={{ justifySelf: "end" }} />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};

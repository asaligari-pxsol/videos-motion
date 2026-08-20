import { Img } from "remotion";
import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { AppShell } from "../shared/AppShell";
import { demoCollectAccounts } from "../shared/demo";
import { opticalBox, payLogoFor } from "../shared/logoArea";

/**
 * **09.D · `ErpCollectAccountsScreen`** — "Cuentas Recaudadoras", pantalla completa.
 *
 * Transpilada de `assets/claude-design/09 ERP y POS.dc.html` (líneas 297–345).
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * La nota del propio `.dc` es el argumento del plano, y vale citarla entera: *"Las doce
 * cuentas donde entra la plata: efectivo en dos monedas, cheque, LINK, Mercado Pago y las
 * tarjetas. Es la pieza que muestra que el hotel cobra por donde quiera y todo cae en el
 * mismo lugar."*
 *
 * ## Es esta pantalla y no la 09.A
 *
 * El pedido decía que los medios de pago estaban en *"la Caja del día (09.A ·
 * ErpCashDesk)"*. No están ahí: la 09.A es la **Caja Diaria**, con Saldos, Movimientos y
 * una tabla de Facturación de 8 columnas, y de medios de pago solo tiene la pestaña
 * "Efectivo". Los doce medios están acá, en la 09.D.
 *
 * ## Los datos van por `demo.ts`
 *
 * Los **nombres de cuenta** son los del `.dc` y no se tocan: son nombres del producto, no
 * de un cliente, y son lo que hace reconocible la pantalla. Los **saldos y las fechas** sí
 * se reemplazan — en el `.dc` son los reales del hotel capturado, con figuras como
 * `$ 564.742.873,66`. Ver `demoCollectAccounts`.
 *
 * Ganchos: `account-row`, `counter`.
 */

const COLS = "1.4fr 1.2fr 1fr 1.3fr 150px";

/** Las cinco columnas del `.dc`. */
const COLLECT_COLS = ["Nombre", "Saldo", "Moneda", "Último movimiento", "Acciones"];

const RED = "#D20A11";

/**
 * **El lado de referencia de la marca**, en px de componente.
 *
 * El `.dc` dibuja un ícono de 16 px en esta ranura. 34 es una desviación deliberada y es
 * la única del archivo: un logo a 16 px no se reconoce ni de cerca, y el plano existe para
 * que se reconozca a tres metros de un televisor. La fila crece de 50 a 64 px y nada más
 * se mueve — la ranura es la misma, el contenido es más grande.
 *
 * Los tres logos se dimensionan a **peso visual equivalente** a un cuadrado de este lado, a la
 * misma **tinta**, no a la misma caja: ver `opticalBox()`. Cada uno conserva su proporción
 * original, así que ninguno se deforma ni se recorta.
 */
const MARK_SIDE = 34;

/** La marca de una cuenta: el logo oficial si existe, si no el ícono del `.dc`. */
const AccountMark: React.FC<{ readonly name: string; readonly icon: string }> = ({
  name,
  icon,
}) => {
  const logo = payLogoFor(name);
  if (!logo) {
    // Efectivo, Cheque, LINK, Transferencia — y también Amex y Cabal, que tienen cuenta
    // en la tabla pero no archivo de logo en `assets/Logos externos/`.
    return <Icon name={icon as IconName} size={16} color="#777" />;
  }
  const box = opticalBox(logo, MARK_SIDE);
  return (
    <Img
      src={logo.src}
      style={{ width: box.w, height: box.h, objectFit: "contain", flex: "none" }}
    />
  );
};

export const ErpCollectAccountsScreen: React.FC<{
  /** Cuántas filas ya entraron. La cascada la maneja el nodo desde afuera. */
  readonly rowsIn?: number;
  readonly width?: number;
  readonly height?: number;
}> = ({ rowsIn = demoCollectAccounts.length, width = 1920, height = 1000 }) => (
  <AppShell activeLabel="Administración" width={width} height={height}>
    <div
      style={{
        padding: "26px 28px 28px",
        fontFamily: uiFontFamily,
        height: "100%",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      {/* ── Header ────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              position: "relative",
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#F2F2F4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="refreshCcw" size={17} color="#555" />
            <span
              style={{
                position: "absolute",
                top: -10,
                left: -4,
                fontSize: 9.5,
                fontWeight: 700,
                color: "#fff",
                background: RED,
                borderRadius: 4,
                padding: "1px 5px",
              }}
            >
              PX
            </span>
          </span>
          <span style={{ fontSize: 28, fontWeight: 500, color: "#0A0A0A" }}>
            Cuentas Recaudadoras
          </span>
        </span>

        <span
          style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14, flex: "none" }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              width: 250,
              fontSize: 15.5,
              color: "#999",
              border: "1px solid #E4E4E7",
              borderRadius: 10,
              padding: "13px 18px",
            }}
          >
            <Icon name="search" size={17} />
            Buscar cuenta
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 15.5,
              fontWeight: 600,
              letterSpacing: ".03em",
              color: "#fff",
              background: RED,
              borderRadius: 8,
              padding: "14px 22px",
            }}
          >
            NUEVA CUENTA
            <Icon name="plus" size={16} color="#fff" />
          </span>
          <span
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: RED,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="bookOpen" size={19} color="#fff" />
          </span>
        </span>
      </div>

      {/* ── La tabla de las doce cuentas ──────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: COLS,
            gap: 14,
            padding: "0 8px 16px",
            borderBottom: "1px solid #ECECF1",
          }}
        >
          {COLLECT_COLS.map((c) => (
            <span key={c} style={{ fontSize: 16, fontWeight: 600, color: "#0A0A0A" }}>
              {c}
            </span>
          ))}
        </div>

        {demoCollectAccounts.slice(0, rowsIn).map((a) => (
          <div
            key={a.name}
            data-anim="account-row"
            style={{
              display: "grid",
              gridTemplateColumns: COLS,
              gap: 14,
              alignItems: "center",
              padding: "15px 8px",
              borderBottom: "1px solid #F2F2F5",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 16.5,
                color: "#2B2B33",
              }}
            >
              <AccountMark name={a.name} icon={a.icon} />
              {a.name}
            </span>
            <span data-anim="counter" style={{ fontSize: 16.5, color: "#0A0A0A" }}>
              {a.balance}
            </span>
            <span style={{ fontSize: 16.5, color: "#2B2B33" }}>{a.currency}</span>
            <span style={{ fontSize: 16.5, color: "#2B2B33" }}>{a.lastMove}</span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                justifySelf: "end",
                fontSize: 15,
                fontWeight: 600,
                color: RED,
              }}
            >
              ACCIONES
              <Icon name="chevronDown" size={15} />
            </span>
          </div>
        ))}
      </div>

      <span
        style={{
          alignSelf: "flex-end",
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 15.5,
          color: "#2B2B33",
        }}
      >
        1 A 12 De 12
        <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#777" }}>
          <Icon name="chevronsLeft" size={17} />
          <Icon name="chevronLeft" size={17} />
          <span style={{ color: "#2B2B33" }}>Página 1 De 1</span>
          <Icon name="chevronRight" size={17} />
          <Icon name="chevronsRight" size={17} />
        </span>
      </span>
    </div>
  </AppShell>
);

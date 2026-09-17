import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { ProductFlow } from "../shared/ProductFlow";
import { productRamps } from "../../tokens";

/**
 * **ERP y POS** — transpilado de `assets/claude-design/09 ERP y POS.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 09.A + 09.B | `ErpCash` — la caja diaria y las cuentas recaudadoras |
 * | 09.E + 09.F | `ErpPosSale` — la venta del bar bajando el stock por receta |
 * | 09.C | `ErpModuleCard` — saldos del período |
 * | 09.D | `ErpPosCard` — el inventario del punto de venta |
 * | 09.G | `ErpFlow` |
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## El único producto con dos acentos propios
 *
 * ERP (`#6D4B4B`) y POS (`#C03676`) son dos rampas distintas del `.fig`, y el
 * `.dc` las usa juntas porque son un solo módulo contado desde dos puntas: el
 * mostrador y la contaduría. No rompe la regla de superficie — los dos son
 * acentos de *este* beat (CLAUDE.md §2a).
 *
 * ## Por qué el beat abre en el bar y no en el balance
 *
 * El flujo empieza en *"El mozo carga el pedido en el POS"* y termina en
 * *"Cae en la cuenta que cobró"*. Es una cadena de cinco pasos que el hotelero
 * hoy hace a mano en tres sistemas, y el gesto que la resume es el paso 02:
 * **el trago descuenta sus insumos solo.** Eso es lo que se anima.
 *
 * Ganchos: `module-card`, `module-row`, `counter`, `pos-sale`, `stock-drop`,
 * `cash-row`, `account-row`, `flow`, `flow-step`.
 */

const erp = productRamps.erp;
const pos = productRamps.pos;

/** 09.C · saldos del período. Cifras de demo (regla dura #3). */
export const cardErp = [
  { label: "Efectivo ARS", value: "$ 72.947.717", icon: "banknote", negative: false },
  { label: "Efectivo USD", value: "$ 81.807", icon: "dollarSign", negative: false },
  { label: "Tarjetas", value: "$ 564.742.874", icon: "creditCard", negative: false },
  { label: "A pagar", value: "-$ 54.069", icon: "fileMinus", negative: true },
  { label: "Proveedores", value: "216", icon: "truck", negative: false },
] as const;

/** 09.D · el inventario del punto de venta. `low` marca el que se quedó sin stock. */
export const cardPos = [
  { label: "LATE CHECK OUT", code: "0005", stock: "499.965 UNI", icon: "logOut", tone: "ink" },
  { label: "LAVANDERIA", code: "0004", stock: "48.915 UNI", icon: "shirt", tone: "ink" },
  { label: "ALOJAMIENTO", code: "0006", stock: "37.035 UNI", icon: "bedDouble", tone: "ink" },
  { label: "Vino Blend Rosé", code: "0018", stock: "46 UNI", icon: "wine", tone: "pos" },
  { label: "FRIGOBAR", code: "0001", stock: "0 UNI", icon: "refrigerator", tone: "red" },
] as const;

/** 09.A · el movimiento del día, por cuenta recaudadora. */
export const accounts = [
  { label: "Efectivo", detail: "Caja recepción", value: "$ 184.500" },
  { label: "Tarjeta de crédito", detail: "Posnet · lote 0042", value: "$ 1.246.800" },
  { label: "Mercado Pago", detail: "Cuenta del hotel", value: "$ 392.150" },
  { label: "LINK", detail: "Transferencias", value: "$ 118.900" },
] as const;

/**
 * 09.E + 09.F · la receta del trago. Cada línea baja del depósito sola —
 * es el paso 02 del flujo, y el argumento entero del módulo.
 */
export const recipe = [
  { item: "Gin", before: "12.400 ml", after: "12.340 ml" },
  { item: "Agua tónica", before: "184 UNI", after: "183 UNI" },
  { item: "Lima", before: "62 UNI", after: "61,5 UNI" },
] as const;

export const erpFlow = [
  { step: "01", icon: "store", title: "Se vende en el bar", body: "El mozo carga el pedido en el POS y lo asocia a la habitación." },
  { step: "02", icon: "packageMinus", title: "Baja el stock por receta", body: "Cada trago descuenta sus insumos del depósito, sin cargarlo a mano." },
  { step: "03", icon: "receipt", title: "Entra a la caja diaria", body: "El consumo se suma a la cuenta del huésped y al movimiento del día." },
  { step: "04", icon: "fileCheck", title: "Se emite el comprobante", body: "Factura A, B o recibo X con CAE. Facturación electrónica desde el sistema." },
  { step: "05", icon: "landmark", title: "Cae en la cuenta que cobró", body: "Efectivo, tarjeta, LINK o Mercado Pago: cada cuenta recaudadora con su saldo." },
] as const;

/** 09.C · saldos. */
export const ErpModuleCard: React.FC<{
  readonly rowsIn?: number;
  readonly chips?: readonly string[];
}> = ({ rowsIn = cardErp.length, chips = [] }) => (
  <div
    data-anim="module-card"
    style={{
      ...dcCardSurface,
      width: 720,
      padding: "36px 38px 30px",
      display: "flex",
      flexDirection: "column",
      gap: 22,
      fontFamily: uiFontFamily,
    }}
  >
    <div data-anim="module-header" style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <span
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: erp.base,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="landmark" size={28} color="#fff" />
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
          ERP y POS
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>Caja, stock y facturación</span>
      </div>
      <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 4 }}>
        <span
          data-anim="counter"
          style={{ fontFamily: displayFontFamily, fontSize: 40, fontWeight: 500, color: erp.dark }}
        >
          {rowsIn}
        </span>
        <span style={{ fontSize: 15, color: "#555" }}>saldos</span>
      </span>
    </div>

    {chips.length > 0 ? (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -8 }}>
        {chips.map((c) => (
          <span key={c} style={dcChipStyle(erp)}>{c}</span>
        ))}
      </div>
    ) : null}

    <div style={{ display: "flex", flexDirection: "column" }}>
      {cardErp.slice(0, rowsIn).map((r) => (
        <div
          key={r.label}
          data-anim="module-row"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "15px 2px",
            borderTop: "1px solid rgba(0,0,23,.09)",
          }}
        >
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: erp.light,
              color: erp.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <Icon name={r.icon} size={19} />
          </span>
          <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
            {r.label}
          </span>
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 21,
              fontWeight: 600,
              // El rojo de marca como semáforo de "a pagar": es acento, no fondo.
              color: r.negative ? "#D20A11" : "#0A0A0A",
            }}
          >
            {r.value}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/** 09.D · el inventario del POS, con su propio acento. */
export const ErpPosCard: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = cardPos.length,
}) => (
  <div
    data-anim="module-card"
    style={{
      ...dcCardSurface,
      width: 720,
      padding: "36px 38px 30px",
      display: "flex",
      flexDirection: "column",
      gap: 22,
      fontFamily: uiFontFamily,
    }}
  >
    <div data-anim="module-header" style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <span
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: pos.base,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="store" size={28} color="#fff" />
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
          Punto de venta
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>Inventario del bar</span>
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      {cardPos.slice(0, rowsIn).map((r) => (
        <div
          key={r.code}
          data-anim="module-row"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "15px 2px",
            borderTop: "1px solid rgba(0,0,23,.09)",
          }}
        >
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: pos.light,
              color: pos.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <Icon name={r.icon} size={19} />
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
            <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A" }}>{r.label}</span>
            <span style={{ fontSize: 14.5, color: "#999999" }}>Código {r.code}</span>
          </span>
          <span
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: r.tone === "red" ? "#D20A11" : r.tone === "pos" ? pos.dark : "#0A0A0A",
            }}
          >
            {r.stock}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * **09.E + 09.F · La venta del bar y la baja de stock.**
 *
 * `sold` dispara la venta y `dropped` cuántas líneas de la receta ya
 * descontaron. El orden importa: primero el ticket, después el depósito
 * moviéndose solo. Al revés no se entiende la causa.
 *
 * ## El prop `width`
 *
 * Mismo prop y misma razón que en `ErpSuppliersScreen` y `ErpCollectAccountsScreen`:
 * **las dos tarjetas son proporcionales (`0,46` y `0,50` del ancho) y su texto es de
 * tamaño fijo, así que renderizarlas más angostas las vuelve más legibles.** Es el
 * hallazgo de la 09.B, anotado en `world/nodes/erpPlanes.tsx`.
 *
 * Por defecto vale `SCENE_WIDTH`, o sea que nada de lo que ya existía cambia: el default
 * reproduce la transcripción tal cual. Lo usa `ErpSalePlane`, que la pide a 848 para que
 * la pieza entera entre en cuadro a zoom 2,0 con el cuerpo en 32 px.
 */
export const ErpPosSale: React.FC<{
  readonly sold?: boolean;
  readonly dropped?: number;
  readonly width?: number;
}> = ({ sold = true, dropped = recipe.length, width = SCENE_WIDTH }) => (
  <div style={{ display: "flex", gap: 26, fontFamily: uiFontFamily, alignItems: "flex-start" }}>
    <div
      style={{
        ...dcCardSurface,
        width: width * 0.46,
        padding: "28px 30px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <span style={{ fontSize: 23, fontWeight: 700, color: "#0A0A0A" }}>Bar · Mesa 4</span>

      <div
        data-anim="pos-sale"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "18px 20px",
          borderRadius: 14,
          background: sold ? pos.light : "#F7F7F8",
        }}
      >
        <Icon name="martini" size={24} color={pos.dark} />
        <span style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>Gin tonic</span>
          <span style={{ fontSize: 15, color: "#555555" }}>1 unidad</span>
        </span>
        <span style={{ fontSize: 19, fontWeight: 700, color: "#0A0A0A" }}>$ 8.400</span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 15.5,
          fontWeight: 600,
          color: sold ? "#176A46" : "#999999",
          background: sold ? "#E4F4EC" : "#F2F2F4",
          borderRadius: 100,
          padding: "10px 16px",
          alignSelf: "flex-start",
        }}
      >
        <Icon name="hotel" size={16} />
        {sold ? "Cargado a la habitación 214" : "Sin asociar"}
      </div>
    </div>

    <div
      style={{
        ...dcCardSurface,
        width: width * 0.5,
        padding: "28px 30px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 23,
          fontWeight: 700,
          color: "#0A0A0A",
        }}
      >
        <Icon name="packageMinus" size={22} />
        Depósito
      </span>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {recipe.map((r, i) => {
          const done = i < dropped;
          return (
            <div
              key={r.item}
              data-anim="stock-drop"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 2px",
                borderTop: i === 0 ? "none" : "1px solid #F2F2F5",
              }}
            >
              <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
                {r.item}
              </span>
              {/* El valor viejo tachado al lado del nuevo: se ve el descuento,
                  no solo el resultado. */}
              <span
                style={{
                  fontSize: 16,
                  color: "#999999",
                  textDecoration: done ? "line-through" : "none",
                }}
              >
                {r.before}
              </span>
              {done ? (
                <>
                  <Icon name="arrowRight" size={16} color="#555555" />
                  <span style={{ fontSize: 17, fontWeight: 700, color: pos.dark }}>{r.after}</span>
                </>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

/**
 * **09.A + 09.B · La caja diaria.**
 *
 * El cierre del flujo: cada cobro cae en la cuenta que lo recaudó. `rowsIn`
 * deja entrar las cuentas de a una.
 */
export const ErpCash: React.FC<{ readonly rowsIn?: number }> = ({
  rowsIn = accounts.length,
}) => (
  <div
    style={{
      ...dcCardSurface,
      width: SCENE_WIDTH,
      padding: "30px 34px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
      fontFamily: uiFontFamily,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ fontSize: 24, fontWeight: 700, color: "#0A0A0A" }}>Caja del día</span>
      <span
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 15,
          fontWeight: 600,
          color: erp.dark,
          background: erp.light,
          borderRadius: 100,
          padding: "9px 16px",
        }}
      >
        <Icon name="fileCheck" size={16} />
        Comprobante con CAE
      </span>
    </div>

    <div style={{ display: "flex", flexDirection: "column" }}>
      {accounts.slice(0, rowsIn).map((a, i) => (
        <div
          key={a.label}
          data-anim="account-row"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "18px 4px",
            borderTop: i === 0 ? "none" : "1px solid #F2F2F5",
          }}
        >
          <span style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A" }}>{a.label}</span>
            <span style={{ fontSize: 15.5, color: "#555555" }}>{a.detail}</span>
          </span>
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: "#0A0A0A",
            }}
          >
            {a.value}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/** **09.G.** El paso 03 lleva el acento del PMS: la cuenta es del huésped. */
export const ErpFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow steps={erpFlow} product="erp" accentOverrides={{ 2: "pms" }} revealed={revealed} />
);

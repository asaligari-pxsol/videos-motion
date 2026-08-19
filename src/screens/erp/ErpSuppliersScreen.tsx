import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { AppShell } from "../shared/AppShell";
import { demoPayableTotal, demoSupplierCount, demoSuppliers } from "../shared/demo";

/**
 * **09.B · `ErpSuppliersScreen`** — "Cuentas de Proveedores", pantalla completa.
 *
 * Transpilada de `assets/claude-design/09 ERP y POS.dc.html` (líneas 158–228).
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * La nota del propio `.dc`: *"216 proveedores con su saldo. Los saldos en rojo son lo
 * que el hotel debe: el total por pagar arriba es la cifra que importa. En el video ese
 * número cuenta y las filas en rojo se encienden después."* De ahí salen las dos props.
 *
 * ## Los datos son de `demo.ts`, y esta vez no era opcional
 *
 * El `.dc` trae los proveedores del hotel de la captura: razones sociales reales con sus
 * saldos y fechas verdaderas, y una de ellas es el **nombre de una persona**
 * ("ALEMAN MARIA VICT…"). Regla dura #3: el video se proyecta en público. Se conserva la
 * textura de la tabla —orden alfabético, siglas cortas mezcladas con razones largas,
 * nombres truncados con "…", la proporción de saldos en cero contra saldos en rojo— y se
 * cambian las cadenas. Ver `demoSuppliers`.
 *
 * ## Envuelta en `AppShell`, y con ancho variable
 *
 * El `.dc` declara esta región como una **tarjeta sin ancho**: toma el de la página. Se
 * envuelve en el `AppShell` compartido (§8b) y el ancho se recibe por prop, porque los
 * dos planos del beat la necesitan a anchos distintos — ver `erpPlanes.tsx`, que explica
 * por qué una tabla de columnas proporcionales con texto de tamaño fijo **se vuelve más
 * legible al renderizarla más angosta**.
 *
 * Ganchos: `new-account`, `payable-card`, `counter`, `supplier-row`, `supplier-balance`.
 */

const COLS = "1.3fr 1fr 1fr 1fr 1.2fr 110px";

/** Las seis columnas del `.dc`. La última no tiene filtro. */
const SUPPLIER_COLS = [
  { label: "Nombre", filter: true },
  { label: "Saldo", filter: true },
  { label: "Moneda", filter: true },
  { label: "Estado", filter: true },
  { label: "Último movimiento", filter: true },
  { label: "Acciones", filter: false },
] as const;

/** Rojo de saldo deudor y verde de saldo en cero. Los dos del `.dc`. */
const DEBT = "#D20A11";
const CLEAR = "#1F8A5B";

export const ErpSuppliersScreen: React.FC<{
  /**
   * Cuántas filas ya entraron. La cascada la maneja el nodo desde afuera, sin tocar la
   * transcripción.
   */
  readonly rowsIn?: number;
  /**
   * Cuántas filas ya encendieron su saldo en rojo. Es el gesto que pide la nota del
   * `.dc`: *"las filas en rojo se encienden después"*.
   */
  readonly litRows?: number;
  readonly width?: number;
  readonly height?: number;
}> = ({
  rowsIn = demoSuppliers.length,
  litRows = demoSuppliers.length,
  width = 1920,
  height = 1000,
}) => {
  let seenDebt = 0;

  return (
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
        {/* ── Header ──────────────────────────────────────────────────── */}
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
                  background: DEBT,
                  borderRadius: 4,
                  padding: "1px 5px",
                }}
              >
                INT
              </span>
            </span>
            <span style={{ fontSize: 28, fontWeight: 500, color: "#0A0A0A" }}>
              Cuentas de Proveedores
            </span>
          </span>

          <span
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 14,
              flex: "none",
            }}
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
                borderRadius: 8,
                padding: "12px 16px",
              }}
            >
              <Icon name="search" size={17} />
              Buscar cuenta por nombre
            </span>
            <Icon name="moreHorizontal" size={20} color="#555" />
            <span
              data-anim="new-account"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                fontSize: 15.5,
                fontWeight: 500,
                color: "#fff",
                background: DEBT,
                borderRadius: 8,
                padding: "13px 20px",
              }}
            >
              <Icon name="plus" size={17} color="#fff" />
              Nueva Cuenta
            </span>
          </span>
        </div>

        {/* ── CTAs por pagar ──────────────────────────────────────────── */}
        <div
          data-anim="payable-card"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 20,
            background: "#F6F7FB",
            borderRadius: 10,
            padding: "20px 24px",
          }}
        >
          <span style={{ fontSize: 16.5, fontWeight: 600, color: DEBT }}>
            CTAs POR PAGAR
          </span>
          <span data-anim="counter" style={{ fontSize: 20, fontWeight: 600, color: "#0A0A0A" }}>
            {demoPayableTotal}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, color: DEBT }}>
            <Icon name="externalLink" size={15} />
            VER INFORME
          </span>
          <span
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 15.5,
              color: "#0A0A0A",
              background: "#fff",
              border: "1px solid #E4E4E7",
              borderRadius: 8,
              padding: "12px 18px",
              flex: "none",
            }}
          >
            <Icon name="listFilter" size={17} />
            Ver facturas pendientes
          </span>
        </div>

        {/* ── La tabla ───────────────────────────────────────────────── */}
        <div style={{ border: "1px solid #ECECF1", borderRadius: 10, overflow: "hidden" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 20px",
              background: "#F6F7FB",
              borderBottom: "1px solid #ECECF1",
            }}
          >
            <Icon name="list" size={17} color="#777" />
            <span style={{ fontSize: 15.5, color: "#777" }}>
              Arrastre aquí para establecer los grupos de filas
            </span>
            <span
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 15,
                color: "#2B2B33",
                background: "#fff",
                border: "1px solid #E4E4E7",
                borderRadius: 8,
                padding: "8px 14px",
              }}
            >
              <Icon name="rotateCcw" size={15} />
              Restablecer
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: COLS, gap: 0 }}>
            {SUPPLIER_COLS.map((c) => (
              <span
                key={c.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#0A0A0A",
                  padding: "16px 18px",
                  borderBottom: "1px solid #ECECF1",
                  borderRight: "1px solid #F2F2F5",
                }}
              >
                {c.label}
                {c.filter ? (
                  <span
                    style={{
                      marginLeft: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      color: "#999",
                    }}
                  >
                    <Icon name="filter" size={14} />
                    <Icon name="moreVertical" size={14} />
                  </span>
                ) : null}
              </span>
            ))}

            {demoSuppliers.slice(0, rowsIn).map((s) => {
              const inDebt = s.balance.startsWith("-");
              // Las filas en rojo se encienden **en su propio orden**, no en el de la
              // tabla: es la contadora de deudoras la que avanza.
              const lit = inDebt ? seenDebt++ < litRows : false;
              return (
                <div
                  key={s.name}
                  data-anim="supplier-row"
                  style={{
                    gridColumn: "1 / -1",
                    display: "grid",
                    gridTemplateColumns: COLS,
                    alignItems: "center",
                    borderBottom: "1px solid #F2F2F5",
                  }}
                >
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 16,
                      color: "#2B2B33",
                      padding: "14px 18px",
                    }}
                  >
                    <Icon name="externalLink" size={14} color="#777" />
                    {s.name}
                  </span>
                  <span
                    data-anim="supplier-balance"
                    style={{
                      fontSize: 16,
                      color: inDebt && lit ? DEBT : inDebt ? "#B4B4BB" : CLEAR,
                      fontWeight: inDebt && lit ? 600 : 400,
                      padding: "14px 18px",
                    }}
                  >
                    {s.balance}
                  </span>
                  <span style={{ fontSize: 16, color: "#2B2B33", padding: "14px 18px" }}>ARS</span>
                  <span style={{ fontSize: 16, color: "#999", padding: "14px 18px" }}>N/A</span>
                  <span
                    style={{
                      fontSize: 16,
                      color: s.lastMove === "N/A" ? "#B4B4BB" : "#2B2B33",
                      padding: "14px 18px",
                    }}
                  >
                    {s.lastMove}
                  </span>
                  <Icon name="moreHorizontal" size={19} color="#555" style={{ justifySelf: "center" }} />
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 20,
              padding: "14px 20px",
              background: "#F6F7FB",
            }}
          >
            <span style={{ fontSize: 15.5, color: "#2B2B33" }}>Filas: {demoSupplierCount}</span>
            <span
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 16,
                fontSize: 15.5,
                color: "#2B2B33",
                flex: "none",
              }}
            >
              Tamaño de Página:
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#fff",
                  border: "1px solid #E4E4E7",
                  borderRadius: 6,
                  padding: "6px 12px",
                }}
              >
                25
                <Icon name="chevronDown" size={14} />
              </span>
              <span>1 a 25 de {demoSupplierCount}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#777" }}>
                <Icon name="chevronsLeft" size={17} />
                <Icon name="chevronLeft" size={17} />
                <span style={{ color: "#2B2B33" }}>Página 1 de 9</span>
                <Icon name="chevronRight" size={17} />
                <Icon name="chevronsRight" size={17} />
              </span>
            </span>
          </div>
        </div>
      </div>
    </AppShell>
  );
};

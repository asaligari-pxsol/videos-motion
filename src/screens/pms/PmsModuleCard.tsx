import { Icon } from "./icons";
import type { IconName } from "./icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { ds, productRamps, radii, shadows } from "../../tokens";
import type { ProductRamp } from "../../tokens";
import { kindColor, kindIcon, pmsModuleRows } from "./data";
import type { Kind } from "./data";

/**
 * **01.C · `PmsModuleCard`** — la tarjeta de módulo, formato retrato (720×1000).
 *
 * Transpilado de la `<section data-component="PmsModuleCard">` de
 * `assets/claude-design/01 PMS.dc.html` (líneas 332–379). Es el widget del
 * Panel de Bienvenida recortado al canvas vertical de 1080 — la nota del
 * propio `.dc` lo dice: *"Esta tarjeta es el formato retrato, con arribos y
 * salidas del día"*.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠️ **Dos cosas del export NO se transpilaron literal, a propósito.**
 *
 * El export se generó **antes** de las decisiones del 18 ago 2026, y su
 * envoltorio contradice dos reglas que Diseño acaba de reafirmar. El
 * *contenido* de la tarjeta (header, filas, medidor) sí es literal.
 *
 * 1. **Glassmorphism.** El `.dc` trae
 *    `background: rgba(255,255,255,0.72); backdrop-filter: blur(24px);
 *    border-radius: 28px` con sombras en negro puro. CLAUDE.md §7 lo prohíbe
 *    — el propio README del design system dice que Pxsol evita *"glassmorphism
 *    panels"*. Acá va **superficie sólida, radio 26 y sombras tintadas con
 *    ink `#000017`**.
 *
 * 2. **El fondo `mesh-bg`.** El `.dc` pinta el contenedor con radiales de
 *    rojo al 85%, violeta al 75% y azul al 80% sobre `#14001C`. Eso es un
 *    fondo saturado a pantalla completa con el rojo como dominante — está
 *    prohibido por escrito (CLAUDE.md §2 y §2a). Además el fondo del beat no
 *    es responsabilidad de esta tarjeta: lo pinta `MeshGradient`, que es
 *    superficie de marca. Acá **no se pinta ningún fondo**.
 *
 * Si Claude Design vuelve a exportar la 01.C con estas dos cosas corregidas,
 * este archivo se puede regenerar literal.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * **Parametrizable.** Los defaults son exactamente los valores del `.dc` (PMS,
 * ícono `building-2`, "Arribos y salidas de hoy", 6 filas, 87%), así que sin
 * props esto es la transcripción fiel. `ProductBeat` le pasa la rampa, el
 * nombre y el ícono de cada producto — que es la decisión de que *"los otros
 * 9 productos van a ser DATOS, no animaciones nuevas"*.
 *
 * Los 7 `data-anim` de esta región se conservan — ver `docs/08-ganchos.md`.
 */

export type ModuleRow = {
  readonly kind: Kind;
  readonly name: string;
  readonly room: string;
  readonly dates: string;
};

export const PmsModuleCard: React.FC<{
  /** Nombre del módulo. Default: `"PMS"`, como el `.dc`. */
  readonly name?: string;
  /** Bajada bajo el nombre. Default: la del `.dc`. */
  readonly subtitle?: string;
  /** Rampa del producto — solo pinta chip, cifras y barra (CLAUDE.md §2a). */
  readonly ramp?: ProductRamp;
  readonly icon?: IconName;
  /** Cifra grande arriba a la derecha. Default: `6` (las filas del `.dc`). */
  readonly count?: number;
  readonly rows?: readonly ModuleRow[];
  /** Label del medidor de abajo. */
  readonly meterLabel?: string;
  /** Porcentaje del medidor, 0–100. */
  readonly meterPercent?: number;
  /**
   * Sub-productos que este paraguas contiene — GDS y B2B dentro de Channel
   * Manager, Huésped+ dentro de CRM (`docs/05-productos.md`).
   *
   * **Van en el acento del paraguas, sin color propio.** Si cada chip trajera
   * su color, la tarjeta pasaría de tener un acento a tener cuatro y se
   * rompería la regla de superficie de CLAUDE.md §2a. Además un chip es un
   * sub-producto: tiene que leerse como parte del paraguas, no como un
   * competidor.
   */
  readonly chips?: readonly string[];
}> = ({
  name = "PMS",
  subtitle = "Arribos y salidas de hoy",
  ramp = productRamps.pms,
  icon = "building2",
  count = 6,
  rows = pmsModuleRows,
  meterLabel = "Ocupación de hoy",
  meterPercent = 87,
  chips = [],
}) => {
  return (
    <div
      data-anim="module-card"
      style={{
        position: "relative",
        width: 720,
        flex: "none",
        // Superficie SÓLIDA — ver la nota de arriba. El `.dc` traía vidrio.
        background: ds.paper,
        borderRadius: radii.hero,
        boxShadow: shadows.elevated,
        padding: "36px 38px 38px",
        display: "flex",
        flexDirection: "column",
        gap: 28,
        fontFamily: uiFontFamily,
      }}
    >
      {/* ── Header: chip de color + nombre + cifra ─────────────────────── */}
      <div
        data-anim="module-header"
        style={{ display: "flex", alignItems: "center", gap: 16 }}
      >
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            // Acento de producto: chip. Uno de los tres lugares permitidos.
            background: ramp.base,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <Icon name={icon} size={28} color="#fff" />
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 28,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: "#0A0A0A",
            }}
          >
            {name}
          </span>
          <span style={{ fontSize: 16, color: "#555555" }}>{subtitle}</span>
        </div>
        <span
          data-anim="counter"
          style={{
            marginLeft: "auto",
            fontFamily: displayFontFamily,
            fontSize: 40,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: ramp.dark,
          }}
        >
          {count}
        </span>
      </div>

      {/* ── Chips de sub-productos ─────────────────────────────────────── */}
      {chips.length > 0 ? (
        <div
          data-anim="module-chips"
          style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -12 }}
        >
          {chips.map((c) => (
            <span
              key={c}
              style={{
                fontSize: 16,
                fontWeight: 500,
                // Acento del paraguas, no color propio.
                color: ramp.dark,
                background: ramp.light,
                borderRadius: 100,
                padding: "7px 18px",
                whiteSpace: "nowrap",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      ) : null}

      {/* ── Filas ──────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {rows.map((m) => (
          <div
            key={m.name + m.room}
            data-anim="module-row"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 2px",
              borderTop: "1px solid rgba(0,0,23,.09)",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                width: 62,
                fontSize: 13,
                fontWeight: 700,
                color: kindColor(m.kind),
              }}
            >
              <Icon name={kindIcon(m.kind)} size={15} />
              {m.kind}
            </span>
            <div
              style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}
            >
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#0A0A0A",
                  whiteSpace: "nowrap",
                }}
              >
                {m.name}
              </span>
              <span style={{ fontSize: 15, color: "#555555" }}>{m.room}</span>
            </div>
            <span
              style={{
                marginLeft: "auto",
                fontSize: 16,
                fontWeight: 500,
                color: "#2B2B33",
                whiteSpace: "nowrap",
              }}
            >
              {m.dates}
            </span>
          </div>
        ))}
      </div>

      {/* ── Medidor ────────────────────────────────────────────────────── */}
      <div
        data-anim="usability-meter"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          paddingTop: 4,
          borderTop: "1px solid rgba(0,0,23,.09)",
        }}
      >
        <span style={{ fontSize: 16, color: "#555555", whiteSpace: "nowrap" }}>
          {meterLabel}
        </span>
        <span
          style={{
            flex: 1,
            height: 10,
            borderRadius: 100,
            background: "rgba(0,0,23,.09)",
            overflow: "hidden",
            display: "block",
          }}
        >
          <span
            style={{
              display: "block",
              width: `${meterPercent}%`,
              height: "100%",
              borderRadius: 100,
              background: ramp.base,
            }}
          />
        </span>
        <span style={{ display: "flex", alignItems: "baseline", gap: 1 }}>
          <span
            data-anim="counter"
            style={{
              fontFamily: displayFontFamily,
              fontSize: 26,
              fontWeight: 500,
              color: ramp.dark,
            }}
          >
            {meterPercent}
          </span>
          <span
            style={{
              fontFamily: displayFontFamily,
              fontSize: 20,
              fontWeight: 500,
              color: ramp.dark,
            }}
          >
            %
          </span>
        </span>
      </div>
    </div>
  );
};

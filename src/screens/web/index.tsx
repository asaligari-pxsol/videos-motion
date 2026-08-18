import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { ProductFlow } from "../shared/ProductFlow";
import { productRamps } from "../../tokens";

/**
 * **Página Web y Publicidad** — transpilado de
 * `assets/claude-design/08 Pagina Web y Publicidad.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 08.A + 08.B | `WebPages` — el sitio armado por módulos, ocho páginas publicadas |
 * | 08.C + 08.D | `WebFunnel` — de dónde vino el tráfico y dónde convierte |
 * | 08.E | `WebFlow` |
 * | — | `WebModuleCard` — la tarjeta del módulo |
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## El producto que se demuestra con números, no con pantallas
 *
 * Es el único de los ocho donde la prueba es analítica: el flujo cierra con
 * *"Canal, país y dispositivo de cada reserva. **La campaña se ajusta con
 * eso.**"* Por eso el beat va de la estructura (las páginas) al resultado (el
 * embudo), y no al revés — primero se ve que el sitio se arma solo, después
 * que se puede medir.
 *
 * El embudo se dibuja con barras proporcionales y no con un gráfico de torta:
 * a 3-4 metros una torta no se lee (CLAUDE.md, regla dura #5).
 *
 * Ganchos: `module-card`, `module-row`, `counter`, `page-row`, `funnel-step`,
 * `channel-bar`, `flow`, `flow-step`.
 */

const ramp = productRamps.web;

/** 08.B · las páginas publicadas del sitio. */
export const pages = [
  { label: "Inicio", slug: "/", icon: "home" },
  { label: "Habitaciones", slug: "/habitaciones", icon: "bedDouble" },
  { label: "Servicios", slug: "/servicios", icon: "star" },
  { label: "Promociones", slug: "/promociones", icon: "gift" },
  { label: "Ubicación y Contacto", slug: "/contacto", icon: "phone" },
] as const;

/**
 * 08.D · el embudo del motor, medido con eventos GA4.
 *
 * Los anchos del `.dc` son proporcionales de verdad (100 % → 0,5 %), así que
 * los dos últimos escalones desaparecerían. Se dibujan con un piso de 2 % para
 * que se vean, y el número exacto queda al lado — el dato no se toca, la barra
 * es solo su lectura a 3-4 metros.
 */
export const funnel = [
  { label: "Buscaron habitaciones", event: "search_open", value: "3.105", rate: "", width: 100 },
  { label: "Encontraron disponibilidad", event: "has_inventory", value: "260", rate: "8,4 % de los que buscaron", width: 8.4 },
  { label: "Agregaron al carrito", event: "add_to_cart", value: "51", rate: "19,6 % de los que encontraron", width: 1.7 },
  { label: "Completaron reserva", event: "purchase", value: "13", rate: "25,5 % de los que agregaron", width: 0.5 },
] as const;

/**
 * 08.C · de dónde vinieron las sesiones del período.
 *
 * El `.dc` le da a cada canal un color distinto (azul, amarillo, verde,
 * violeta, magenta). **No se transpila así**: cinco de esos son acentos de
 * otros productos y meterlos en el beat de Web viola la regla de superficie
 * (CLAUDE.md §2a). Va el acento de Web, y la comparación la hace el largo.
 */
export const channels = [
  { label: "Directo", value: "1.203", pct: "46 %", width: 100 },
  { label: "Búsqueda orgánica", value: "651", pct: "25 %", width: 54 },
  { label: "PX Ads", value: "415", pct: "16 %", width: 35 },
  { label: "Referidos", value: "153", pct: "6 %", width: 13 },
  { label: "Redes", value: "23", pct: "1 %", width: 2 },
  { label: "Asistentes de IA", value: "35", pct: "1 %", width: 3 },
] as const;

export const webFlow = [
  { step: "01", icon: "layoutGrid", title: "Armás el sitio por módulos", body: "Ocho páginas publicadas desde el editor, sin tocar código." },
  { step: "02", icon: "bookOpen", title: "Cargás contenido", body: "Notas de experiencias de la zona: es el tráfico orgánico, el 25 % de las sesiones." },
  { step: "03", icon: "megaphone", title: "Lanzás la campaña", body: "PX Ads trae 415 sesiones, el 16 % del total del período." },
  { step: "04", icon: "shoppingCart", title: "El motor convierte", body: "Del buscador al pago: cada paso medido con eventos GA4." },
  { step: "05", icon: "barChart3", title: "Sabés de dónde vino", body: "Canal, país y dispositivo de cada reserva. La campaña se ajusta con eso." },
] as const;

export const WebModuleCard: React.FC<{
  readonly rowsIn?: number;
  readonly chips?: readonly string[];
}> = ({ rowsIn = pages.length, chips = [] }) => (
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
          background: ramp.base,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="globe" size={28} color="#fff" />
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
          Página Web
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>Sitio y campañas</span>
      </div>
      <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 4 }}>
        <span
          data-anim="counter"
          style={{ fontFamily: displayFontFamily, fontSize: 40, fontWeight: 500, color: ramp.dark }}
        >
          {rowsIn}
        </span>
        <span style={{ fontSize: 15, color: "#555" }}>páginas</span>
      </span>
    </div>

    {chips.length > 0 ? (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: -8 }}>
        {chips.map((c) => (
          <span key={c} style={dcChipStyle(ramp)}>{c}</span>
        ))}
      </div>
    ) : null}

    <div style={{ display: "flex", flexDirection: "column" }}>
      {pages.slice(0, rowsIn).map((p) => (
        <div
          key={p.slug}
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
              background: ramp.light,
              color: ramp.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <Icon name={p.icon} size={19} />
          </span>
          <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
            {p.label}
          </span>
          <span style={{ fontSize: 16, color: "#999999" }}>{p.slug}</span>
          <span
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              color: "#176A46",
              background: "#E4F4EC",
              borderRadius: 100,
              padding: "6px 13px",
            }}
          >
            Publicada
          </span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * **08.C + 08.D · El embudo y los canales.**
 *
 * `stepsIn` deja entrar los escalones del embudo de a uno; `barGrow` estira las
 * barras de canal de 0 a 1. Las dos animaciones son de datos llegando, que es
 * lo que la pantalla hace de verdad al abrirse.
 */
export const WebFunnel: React.FC<{
  readonly stepsIn?: number;
  readonly barGrow?: number;
}> = ({ stepsIn = funnel.length, barGrow = 1 }) => (
  <div style={{ display: "flex", gap: 26, fontFamily: uiFontFamily, alignItems: "flex-start" }}>
    <div
      style={{
        ...dcCardSurface,
        width: SCENE_WIDTH * 0.56,
        padding: "28px 30px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <span style={{ fontSize: 23, fontWeight: 700, color: "#0A0A0A" }}>
        Del buscador al pago
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {funnel.slice(0, stepsIn).map((f) => (
          <div
            key={f.label}
            data-anim="funnel-step"
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
                {f.label}
              </span>
              <span
                style={{
                  fontFamily: displayFontFamily,
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#0A0A0A",
                }}
              >
                {f.value}
              </span>
            </span>
            {/* El ancho ES el dato, con piso de 2 % para que el último escalón exista. */}
            <span
              style={{
                display: "block",
                height: 14,
                borderRadius: 100,
                background: ramp.base,
                width: `${Math.max(2, f.width) * barGrow}%`,
              }}
            />
            {f.rate ? (
              <span style={{ fontSize: 14.5, color: "#555555" }}>{f.rate}</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>

    <div
      style={{
        ...dcCardSurface,
        width: SCENE_WIDTH * 0.4,
        padding: "28px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <span style={{ fontSize: 23, fontWeight: 700, color: "#0A0A0A" }}>
        De dónde vino
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {channels.map((c) => (
          <div
            key={c.label}
            data-anim="channel-bar"
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            <span style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 16.5, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
                {c.label}
              </span>
              <span style={{ fontSize: 16, color: "#555555" }}>{c.value}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: ramp.dark, width: 58, textAlign: "right" }}>
                {c.pct}
              </span>
            </span>
            <span
              style={{
                display: "block",
                height: 10,
                borderRadius: 100,
                background: "rgba(0,0,23,.08)",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  height: "100%",
                  borderRadius: 100,
                  background: ramp.base,
                  // Normalizado sobre el canal más grande (Directo = 1.203),
                  // como lo calcula el propio `.dc`: con el porcentaje crudo
                  // las siete barras quedarían en el borde izquierdo y no se
                  // compararían entre sí.
                  width: `${c.width * barGrow}%`,
                }}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/**
 * **08.A + 08.B · El sitio armado por módulos.**
 *
 * El paso 01 del flujo: ocho páginas publicadas desde el editor. `built` deja
 * aparecer los módulos de a uno — el gesto de armar, no de mostrar armado.
 */
export const WebPages: React.FC<{ readonly built?: number }> = ({ built = pages.length }) => (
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
      <span style={{ fontSize: 24, fontWeight: 700, color: "#0A0A0A" }}>Páginas del sitio</span>
      <span
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 15,
          fontWeight: 600,
          color: "#fff",
          background: ramp.base,
          borderRadius: 9,
          padding: "10px 18px",
        }}
      >
        <Icon name="plus" size={16} color="#fff" />
        Nueva página
      </span>
    </div>

    {/* Grilla de módulos: es literalmente cómo se arma el sitio. */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
      {pages.slice(0, built).map((p) => (
        <div
          key={p.slug}
          data-anim="page-row"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: "22px 20px",
            borderRadius: 16,
            border: "1px solid #ECECF1",
          }}
        >
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: ramp.light,
              color: ramp.dark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name={p.icon} size={21} />
          </span>
          <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>{p.label}</span>
          <span style={{ fontSize: 15, color: "#999999" }}>{p.slug}</span>
        </div>
      ))}
    </div>
  </div>
);

/** **08.E.** El paso 04 lleva el acento del Motor: la conversión es suya. */
export const WebFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow steps={webFlow} product="web" accentOverrides={{ 3: "motor" }} revealed={revealed} />
);

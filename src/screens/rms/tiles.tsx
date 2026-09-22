import { Icon } from "../pms/icons";
import { displayFontFamily } from "../fonts";
import { tileBase } from "../shared/kit";
import { TILE_W } from "../../world/framing";
import { productRamps } from "../../tokens";

/**
 * **RMS · las cuatro regiones, en piezas verticales.**
 *
 * | Pieza | Región del `.dc` | Qué encuadra |
 * |---|---|---|
 * | `RmsKpis` | 05.A Diario | Ocupación · ADR · RevPAR · Revenue |
 * | `RmsPace` | 05.B Pace de revenue | El **+25,2 %** contra el año pasado |
 * | `RmsRateChart` | 05.C Tarifa hotel vs sugerida | Las dos líneas y el gap |
 * | `RmsDecisionTile` | 05.D Grilla de decisión | Se aceptan las sugerencias |
 *
 * **NO EDITAR** los datos (CLAUDE.md, regla dura #1) — salen de `renderVals()`.
 *
 * ## Por qué son verticales y no las pantallas del `.dc`
 *
 * Las pantallas del `.dc` son 1920×1000 apaisadas. El video es 1080×1920. Para
 * que una pieza apaisada entre completa hay que alejarse hasta zoom 0,66, y
 * ahí el cuerpo de 16px del `.dc` renderiza a **10,6px en cuadro**: ilegible en
 * un monitor, invisible a 3-4 metros.
 *
 * El arreglo no es agrandar la fuente ni alejar menos: es que **la cámara deje
 * de encuadrar la pantalla y encuadre una región**. A `TILE_W` (420px) con el
 * cuerpo de 16px del `.dc`, el zoom que calcula `framing.ts` da 2,0 y el texto
 * sale a 32px. Los datos, la estructura y los `data-anim` son los mismos; lo
 * que cambia es cuánto entra en un plano.
 *
 * Ganchos: `kpi`, `counter`, `pace-row`, `pace-delta`, `line-hotel`,
 * `line-suggested`, `recommendation`, `decision-row`, `decision-accept`.
 */

const ramp = productRamps.rms;

/**
 * La caja de una región. **Es `tileBase` del kit, no una copia.**
 *
 * Hasta el 16 sep 2026 este archivo repetía a mano las cinco declaraciones de
 * `tileBase` —`dcCardSurface`, `TILE_W`, `uiFontFamily`, `flex`, `column`—, y
 * `agentes/tiles.tsx` las repetía otra vez. El alias local se conserva para
 * que los cuatro componentes no cambien: `{...tile, padding, gap}` sigue
 * diciendo lo mismo y el render no se mueve un píxel.
 *
 * ⚠️ **Esto es el prerrequisito de B3.** El mecanismo de dos columnas se
 * agrega a `tileBase`; mientras hubiera una copia local, estas cuatro piezas
 * —y las cuatro de agentes— quedaban afuera del arreglo sin que nada avisara.
 */
const tile = tileBase;

/** 05.A · los cuatro KPI del diario. Las cifras cuentan hacia arriba. */
export const kpis = [
  { label: "OCUPACIÓN", value: 58.2, suffix: " %", decimals: 1, note: "Promedio últimos 60 días" },
  { label: "ADR", value: 30, prefix: "USD ", suffix: "", decimals: 0, note: "Promedio últimos 60 días" },
  { label: "REVPAR", value: 18, prefix: "USD ", suffix: "", decimals: 0, note: "Promedio últimos 60 días" },
  { label: "REVENUE TOTAL", value: 59, prefix: "USD ", suffix: "k", decimals: 0, note: "Acumulado últimos 60 días" },
] as const;

/**
 * **05.A · Diario.**
 *
 * `progress` va de 0 a 1 y cuenta las cuatro cifras hacia arriba a la vez. Es
 * el gancho `counter` del `.dc`: el RMS abre mostrando de dónde saca todo, que
 * son los datos del propio hotel.
 *
 * ## Apaisada: la fila de cuatro es del `.dc`, no inventada
 *
 * En retrato son cuatro KPI apilados y la pieza mide 722 px, o sea **221 por
 * encima del techo de 501**: el `focusH` mostraba dos KPI y medio y se comía
 * RevPAR y Revenue total. Era el recorte más grande que quedaba en el video
 * —el 30,6 % de la pieza— y encima se llevaba puesta la cifra que cierra el
 * argumento.
 *
 * La salida es la misma que en `AgentesTeam`: el `.dc` **ya dibuja esta región
 * apaisada**. La `05.A` pone los cuatro KPI en `grid-template-columns:
 * repeat(4, 1fr)` con `gap: 20` —una fila, cada tarjeta con label arriba, la
 * cifra en el medio y la nota abajo—, que es exactamente lo que se usa acá.
 * Regla dura #1 aplicada al revés: no se inventa estructura porque el `.dc` ya
 * la tiene.
 *
 * ⚠️ **Las celdas no repiten la superficie de tarjeta del `.dc`.** Allá cada
 * KPI es una tarjeta blanca con sombra porque el fondo del `main` es el gris
 * `#F2F2F4`; acá la pieza entera ya es `dcCardSurface`, así que cuatro
 * tarjetas blancas sobre blanco no se separarían de nada. Las separa el `gap`,
 * igual que en `team`.
 *
 * El ancho lo fija `KPIS_W` (700), y es el único de las apaisadas que no son
 * 840: el porqué está medido en `world/nodes/rmsPlanes.tsx`, con la tabla de
 * los tres stills. A 700 el zoom lo manda el ancho y no el alto —1680/700 =
 * 2,40—, así que el cuerpo sale a 38,4px y la cifra a 81,6: los dos con margen
 * sobre sus mínimos de 30 y 60.
 */
export const RmsKpis: React.FC<{
  readonly progress?: number;
  /** Ancho de la pieza. Sin esto es la columna de 420 de siempre. */
  readonly width?: number;
}> = ({ progress = 1, width }) => {
  const wide = width != null && width > TILE_W;
  return (
    <div style={{ ...tile, width: width ?? TILE_W, padding: "30px 28px", gap: 18 }}>
      <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>
        Tus propios datos
      </span>
      <div
        style={
          wide
            ? { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }
            : { display: "flex", flexDirection: "column" }
        }
      >
        {kpis.map((k) => {
          const v = k.value * progress;
          return (
            <div
              key={k.label}
              data-anim="kpi"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                // En fila el separador es el `gap` de la grilla; en columna, la
                // línea de arriba, que es lo que venía desde siempre.
                ...(wide ? {} : { padding: "16px 0", borderTop: "1px solid rgba(0,0,23,.09)" }),
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: ".06em", color: "#999999" }}>
                {k.label}
              </span>
              {/* 34px de componente × zoom 2,0 = 68px en cuadro: pasa el mínimo de
                  60 que pide una cifra (framing.ts → MIN_DISPLAY_PX). */}
              <span
                data-anim="counter"
                style={{
                  fontFamily: displayFontFamily,
                  fontSize: 34,
                  fontWeight: 600,
                  letterSpacing: "-0.02em",
                  color: "#0A0A0A",
                }}
              >
                {"prefix" in k ? k.prefix : ""}
                {v.toFixed(k.decimals)}
                {k.suffix}
              </span>
              <span style={{ fontSize: 16, color: "#555555" }}>{k.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 05.B · pace: on-the-books contra las mismas noches del año pasado. */
export const paceRows = [
  { metric: "Ocupación", otb: "45,3 %", stly: "45,2 %", delta: "+0,1 pp" },
  { metric: "ADR", otb: "USD 31,91", stly: "USD 25,52", delta: "+25,0 %" },
  { metric: "RevPAR", otb: "USD 14,45", stly: "USD 11,54", delta: "+25,2 %" },
  { metric: "Revenue", otb: "USD 25k", stly: "USD 20k", delta: "+25,2 %" },
] as const;

/** Los encabezados de la tabla del `.dc`, en su orden. */
const paceCols = ["MÉTRICA", "ON THE BOOKS", "AÑO PASADO", "DIFERENCIA"] as const;

/**
 * **05.B · Pace de revenue.**
 *
 * A 420px de ancho las cuatro columnas del `.dc` no entran, así que cada
 * métrica va en dos renglones: arriba el nombre y el delta, abajo el par
 * on-the-books contra el año pasado. Es la misma información y la misma
 * comparación; lo que cambia es que el delta queda en la línea que se lee
 * primero, que es el dato del que se trata la región.
 *
 * ## Apaisada: las cuatro columnas del `.dc`, que a 420 no entraban
 *
 * En retrato la pieza mide 528 contra el techo de 501: **27 px de más**, el
 * recorte más chico que quedaba en el video —un 5,1 %— pero recorte al fin, y
 * caía sobre la última fila, que es `Revenue`: justo la que lleva el +25,2 %
 * que da nombre a la región.
 *
 * Esos 27 px **no salen de apretar espaciados**, que es lo que resolvió `chat`
 * y `log`. Acá cada fila ocupa dos renglones **por construcción del componente**
 * —un `flexDirection: column` con el nombre arriba y el par abajo—, no porque
 * algo envuelva, así que ensanchar la pieza tal cual no movería el alto ni un
 * píxel: los dos renglones seguirían siendo dos.
 *
 * Lo que sí lo mueve es volver a la estructura del `.dc`. La `05.B` dibuja esto
 * como una **tabla de cuatro columnas** (`grid-template-columns: 1.1fr 1fr 1fr
 * 1fr`) con encabezado, y ahí cada métrica es **una sola fila**. El propio
 * comentario de arriba dice por qué no estaba: *"a 420px de ancho las cuatro
 * columnas del `.dc` no entran"*. A 616 entran, y es la tercera vez que el
 * reflow apaisado termina siendo la estructura que el `.dc` ya tenía —después
 * de `team` y de `kpis`.
 *
 * ⚠️ **Lo que no se toma del `.dc` es el resto de la tarjeta.** La `05.B`
 * completa lleva, además de la tabla, el bloque de barras de 400px con el
 * +25,2 % y la franja verde de recomendación. Esa tarjeta entera **no entra**:
 * su ancho mínimo lo fija su propio CSS —barras `400 flex:none` + `gap 24` +
 * tabla `min-width: 560` + padding 60 = **1044 px**— contra los 896 que es el
 * ancho máximo de una pieza que quiere leerse con cuerpo 16
 * (`maxWidthForLegibility(16)`). Y como el contenedor lleva `flex-wrap: wrap`,
 * por debajo de 1044 la tabla cae debajo de las barras y el alto se va muy por
 * encima de 501. No entra ni apaisada ni envuelta: por eso acá va la tabla y no
 * la pantalla.
 */
export const RmsPace: React.FC<{
  readonly rowsIn?: number;
  /** Ancho de la pieza. Sin esto es la columna de 420 de siempre. */
  readonly width?: number;
}> = ({ rowsIn = paceRows.length, width }) => {
  const wide = width != null && width > TILE_W;
  return wide ? (
    <div style={{ ...tile, width, padding: "30px 28px", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A", flex: 1 }}>Pace</span>
        <span
          style={{
            fontSize: 15,
            fontWeight: 600,
            color: "#fff",
            background: "#0A0A0A",
            borderRadius: 100,
            padding: "7px 15px",
          }}
        >
          Mes
        </span>
      </div>

      {/* La grilla del `.dc`: 1.1fr para la métrica, 1fr las otras tres. El
          encabezado y las filas comparten el mismo `gridTemplateColumns`, que es
          lo que mantiene las columnas alineadas sin medir nada a mano. */}
      <div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 1fr 1fr 1fr",
            gap: 14,
            paddingBottom: 12,
          }}
        >
          {paceCols.map((c) => (
            <span key={c} style={{ fontSize: 14, fontWeight: 600, letterSpacing: ".04em", color: "#999999" }}>
              {c}
            </span>
          ))}
        </div>
        {paceRows.slice(0, rowsIn).map((r) => (
          <div
            key={r.metric}
            data-anim="pace-row"
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 1fr 1fr 1fr",
              gap: 14,
              alignItems: "baseline",
              padding: "15px 0",
              borderTop: "1px solid rgba(0,0,23,.09)",
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A" }}>{r.metric}</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#0A0A0A" }}>{r.otb}</span>
            <span style={{ fontSize: 16, color: "#555555" }}>{r.stly}</span>
            <span
              data-anim="pace-delta"
              style={{ fontSize: 19, fontWeight: 700, color: "#176A46" }}
            >
              {r.delta}
            </span>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div style={{ ...tile, padding: "30px 28px", gap: 16 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A", flex: 1 }}>Pace</span>
      <span
        style={{
          fontSize: 15,
          fontWeight: 600,
          color: "#fff",
          background: "#0A0A0A",
          borderRadius: 100,
          padding: "7px 15px",
        }}
      >
        Mes
      </span>
    </div>

    {paceRows.slice(0, rowsIn).map((r) => (
      <div
        key={r.metric}
        data-anim="pace-row"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 7,
          padding: "15px 0",
          borderTop: "1px solid rgba(0,0,23,.09)",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 19, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
            {r.metric}
          </span>
          <span
            data-anim="pace-delta"
            style={{ fontSize: 19, fontWeight: 700, color: "#176A46" }}
          >
            {r.delta}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: 16 }}>
          <span style={{ color: "#0A0A0A", fontWeight: 600 }}>{r.otb}</span>
          <span style={{ color: "#999999" }}>vs</span>
          <span style={{ color: "#555555" }}>{r.stly}</span>
          <span style={{ color: "#999999" }}>año pasado</span>
        </div>
      </div>
    ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 05.C · Tarifa del hotel contra la sugerida
// ─────────────────────────────────────────────────────────────────────────

/** Las dos series del gráfico, en USD. El gap entre ellas es el argumento. */
const hotel = [38, 34, 34, 34, 42, 42, 40];
const sugerida = [51, 54, 59, 62, 63, 55, 58];
const xLabels = ["4/8", "9/8", "14/8", "19/8", "24/8", "29/8", "2/9"];

const CH_W = 364;
const CH_H = 210;
const Y_MIN = 28;
const Y_MAX = 70;

const px = (i: number, v: number) => {
  const x = (i / (hotel.length - 1)) * CH_W;
  const y = CH_H - ((v - Y_MIN) / (Y_MAX - Y_MIN)) * CH_H;
  return [x, y] as const;
};

const path = (serie: readonly number[], upTo: number) =>
  serie
    .slice(0, Math.max(2, upTo))
    .map((v, i) => {
      const [x, y] = px(i, v);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

/**
 * **05.C · Tarifa del hotel contra la sugerida.**
 *
 * `drawn` va de 0 a 1 y dibuja las dos líneas a la vez. El gap entre ellas
 * **es** el producto: lo que el hotel cobra hoy contra lo que el modelo dice
 * que puede cobrar. Por eso el gráfico va antes de la grilla de decisión — se
 * ve el tamaño de la diferencia antes de que alguien la acepte.
 */
export const RmsRateChart: React.FC<{
  readonly drawn?: number;
  readonly showGap?: boolean;
}> = ({ drawn = 1, showGap = true }) => {
  const upTo = Math.max(2, Math.round(drawn * hotel.length));
  const last = upTo - 1;
  const [gx, gyHotel] = px(last, hotel[last]);
  const [, gySug] = px(last, sugerida[last]);

  return (
    <div style={{ ...tile, padding: "30px 28px", gap: 18 }}>
      <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>
        Tu tarifa vs. la sugerida
      </span>

      <svg width={CH_W} height={CH_H} style={{ overflow: "visible" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1={0}
            x2={CH_W}
            y1={(i / 4) * CH_H}
            y2={(i / 4) * CH_H}
            stroke="#ECECF1"
            strokeWidth={1}
          />
        ))}
        {/* El gap dibujado como una banda: es el dato, no decoración. */}
        {showGap && upTo > 1 ? (
          <line
            x1={gx}
            x2={gx}
            y1={gySug}
            y2={gyHotel}
            stroke={ramp.base}
            strokeWidth={3}
            strokeDasharray="5 4"
            opacity={0.7}
          />
        ) : null}
        <path
          data-anim="line-hotel"
          d={path(hotel, upTo)}
          fill="none"
          stroke="#999999"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          data-anim="line-suggested"
          d={path(sugerida, upTo)}
          fill="none"
          stroke={ramp.base}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </svg>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#999999" }}>
        {xLabels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
        {[
          { c: "#999999", t: "Tu tarifa de hoy", v: "USD 40" },
          { c: ramp.base, t: "Sugerida por el modelo", v: "USD 58" },
        ].map((s) => (
          <span key={s.t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 17 }}>
            <span style={{ width: 22, height: 4, borderRadius: 2, background: s.c, flex: "none" }} />
            <span style={{ color: "#555555", flex: 1 }}>{s.t}</span>
            <span style={{ fontWeight: 700, color: "#0A0A0A" }}>{s.v}</span>
          </span>
        ))}
      </div>

      {showGap ? (
        <span
          data-anim="recommendation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 17,
            fontWeight: 600,
            color: ramp.dark,
            background: ramp.light,
            borderRadius: 12,
            padding: "13px 16px",
          }}
        >
          <Icon name="trendingUp" size={18} />
          +45 % sobre lo que cobrás hoy
        </span>
      ) : null}
    </div>
  );
};

/** 05.D · las fechas con sugerencia, recortadas a lo que entra en vertical. */
export const decisionTileRows = [
  { date: "11/8 Mar", hotel: "USD 38", suggested: "USD 51", delta: "+34,2 %" },
  { date: "12/8 Mié", hotel: "USD 34", suggested: "USD 54", delta: "+58,8 %" },
  { date: "13/8 Jue", hotel: "USD 34", suggested: "USD 59", delta: "+73,5 %" },
  { date: "14/8 Vie", hotel: "USD 34", suggested: "USD 62", delta: "+82,4 %" },
] as const;

/**
 * **05.D · La grilla de decisión.**
 *
 * El gesto del beat, y lo que separa al RMS de "la IA decide por vos": las
 * sugerencias **se aceptan una por una**. El paso 04 del flujo del `.dc` es
 * textual — *"Aceptás, rechazás o corregís. El modelo no publica solo."*
 */
export const RmsDecisionTile: React.FC<{
  readonly rowsIn?: number;
  readonly accepted?: number;
}> = ({ rowsIn = decisionTileRows.length, accepted = 0 }) => (
  <div style={{ ...tile, padding: "30px 28px", gap: 14 }}>
    <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>Vos decidís</span>

    {decisionTileRows.slice(0, rowsIn).map((r, i) => {
      const ok = i < accepted;
      return (
        <div
          key={r.date}
          data-anim="decision-row"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: "16px 14px",
            borderRadius: 14,
            background: ok ? "#E4F4EC" : "#F7F7F8",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
              {r.date}
            </span>
            <span style={{ fontSize: 16, color: "#999999", textDecoration: "line-through" }}>
              {r.hotel}
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: ramp.dark }}>{r.suggested}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#176A46", flex: 1 }}>
              {r.delta}
            </span>
            <span
              data-anim="decision-accept"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                fontSize: 16,
                fontWeight: 600,
                color: ok ? "#176A46" : "#0A0A0A",
                background: ok ? "transparent" : "#FFFFFF",
                border: ok ? "none" : "1px solid #D2D2D2",
                borderRadius: 9,
                padding: "9px 15px",
              }}
            >
              <Icon name={ok ? "checkCircle2" : "thumbsUp"} size={16} />
              {ok ? "Aplicada" : "Aceptar"}
            </span>
          </div>
        </div>
      );
    })}
  </div>
);

import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { displayFontFamily } from "../fonts";
import { tileBase } from "../shared/kit";
import { TILE_W } from "../../world/framing";
import { productRamps } from "../../tokens";

/**
 * **Agentes de IA · las regiones ricas.** Las tres del grupo C —`team`, la conversación
 * y el log— pasaron a **apaisadas de 840** el 18 sep 2026; la rutina ya salía de la 04.D.
 *
 * | Pieza | Región del `.dc` | Qué encuadra |
 * |---|---|---|
 * | `AgentesTeam` | 04.A El equipo | Los 7 agentes, cada uno con su especialidad y el producto que opera |
 * | `AgenteConversation` | 04.B | La conversación completa del Agente de Reservas |
 * | `AgenteSystemLog` | 04.B panel | **"Lo que hizo en el sistema"** — los 5 pasos, con "Sin intervención humana" |
 * | `AgenteRoutine` | 04.C | La rutina: DISPARADOR · CONDICIÓN · ACCIÓN |
 *
 * **NO EDITAR** los datos (CLAUDE.md, regla dura #1) — salen de `renderVals()`.
 *
 * ## Por qué estas cuatro y no la tarjeta módulo
 *
 * La tarjeta módulo dice *"4 agentes"*. `AgenteSystemLog` muestra a un agente
 * **operando el producto entero**: consultó disponibilidad en el PMS, leyó el
 * escenario del Motor, ofreció un pack de Promociones, creó la reserva y bajó
 * el cupo que el Channel Manager está propagando a 18 canales. Sin que nadie
 * tocara nada.
 *
 * Es el mejor plano del video porque es el único que demuestra el argumento
 * "all-in-one" en vez de enunciarlo: un solo agente cruzando cinco módulos.
 *
 * ## El log va CON la conversación, no en su lugar
 *
 * El `.dc` dibuja la 04.B como **una** pieza de dos columnas —chat 560 + rail de acciones
 * `flex: 1`—, y acá es **dos paradas**. Se mantuvo así al pasar a apaisado: cada parada
 * toma una de las dos columnas del `.dc` a ancho completo. Es exactamente lo que quiere decir "una
 * pantalla = varias paradas": el orden importa —primero se lee lo que el
 * huésped pidió, después lo que el sistema hizo— y separarlas lo refuerza.
 *
 * Ganchos: `agent-card`, `agent-avatar`, `bubble`, `typing`, `action-row`,
 * `action-live`, `no-human`, `workflow-step`, `workflow-kind`.
 */

const ramp = productRamps.agentes;

/**
 * La caja de una región. **Es `tileBase` del kit, no una copia.** Ver la nota
 * gemela en `rms/tiles.tsx`: los dos archivos repetían a mano las cinco
 * declaraciones de `tileBase`, y el mecanismo de dos columnas de B3 se agrega
 * ahí. El alias local se conserva para no tocar los cuatro componentes.
 */
const tile = tileBase;

/**
 * **Los siete chibis originales de Diseño**, uno por agente.
 *
 * ⚠️ No son los del personalizador de `AgenteWizardModal` (base de piel +
 * remera + una de las 8 piezas de pelo). Esos sirven para **el wizard**, que
 * es donde alguien arma un agente nuevo y elige peinado.
 *
 * Estos siete están dibujados de entrada, y cada uno lleva el color del
 * producto que opera: Reservas en rojo, Recepción en verde del PMS, Revenue en
 * violeta del RMS, Marketing en amarillo del CRM. Eso los vuelve la pieza que
 * **refuerza el código de color de todo el video** en un solo plano — el
 * equipo entero, con los ocho módulos leídos como colores.
 *
 * Optimizados de 6,8 MB a 880 KB (lanczos a 340px de ancho, RGBA intacto).
 */
/**
 * Los siete chibis, en el orden de `agents`. **Exportado** desde el 17 sep 2026 porque la
 * 04.D transpilada (`AgenteWorkflow`) dibuja el avatar del dueño de cada paso con el markup
 * del `.dc`, que no es el de acá.
 */
export const AVATARS = [
  "pxsol-ia",
  "reservas",
  "recepcion",
  "revenue",
  "customer-experience",
  "marketing",
  "operaciones",
] as const;

const Avatar: React.FC<{ readonly index: number; readonly size: number }> = ({ index, size }) => (
  <Img
    data-anim="agent-avatar"
    src={staticFile(`agentes/${AVATARS[index % AVATARS.length]}.png`)}
    style={{
      width: size,
      height: size,
      borderRadius: 100,
      objectFit: "cover",
      flex: "none",
      background: ramp.light,
    }}
  />
);

// ─────────────────────────────────────────────────────────────────────────
// 04.A · El equipo
// ─────────────────────────────────────────────────────────────────────────

/** Los 7 agentes. `product` es el módulo que cada uno opera de verdad. */
export const agents = [
  { name: "Pxsol IA", product: "Todo el sistema", tone: "agentes" },
  { name: "Reservas", product: "Motor de Reservas", tone: "motor" },
  { name: "Recepción", product: "PMS", tone: "pms" },
  { name: "Revenue", product: "RMS", tone: "rms" },
  { name: "Customer Experience", product: "GRO", tone: "agentes" },
  { name: "Marketing", product: "CRM", tone: "crm" },
  { name: "Operaciones", product: "PMS · Operaciones", tone: "pms" },
] as const;

/**
 * **04.A · El equipo.**
 *
 * Cada agente con el chip del producto que opera. Ese chip es el argumento de
 * la región: no es un chatbot, es un equipo repartido por módulo.
 *
 * ## Apaisada: la grilla de cuatro es del `.dc`, no inventada
 *
 * En retrato son siete filas apiladas y la pieza mide 769 px, o sea 268 por
 * encima del techo de 501: el `focusH` cortaba **a la mitad de la fila de
 * Customer Experience** y se perdían Marketing y Operaciones. Dos agentes de
 * siete, y un corte de fila por el medio que se lee como error de render.
 *
 * La salida no es reflowear a ojo. El `.dc` **ya dibuja esta región apaisada**:
 * `04.A` es `grid-template-columns: repeat(4, 1fr)` con tarjetas verticales
 * —avatar arriba, nombre, chip— y los siete entran en 4 + 3. Acá se usa esa
 * grilla, que es la regla dura #1 aplicada al revés: no se inventa estructura
 * porque el `.dc` ya la tiene.
 *
 * ⚠️ **Lo único que no se toma del `.dc` es el `role`**, la línea de texto que
 * describe qué hace cada agente. Medido: con el `role` la tarjeta pasa de ~173
 * a ~255 px y la pieza se va a 574, sobre el techo. Sin él entra en **448**, medido. El
 * chip del producto se queda porque **es el argumento de la región**; el `role`
 * es glosa y en un plano de 2,9 s no se lee.
 *
 * Los siete chibis quedan intactos y más grandes que en retrato (64 contra 54),
 * que era la condición de Diseño: `AgentesRoster` —la pantalla real del `.dc`—
 * se descartó justamente porque cuesta los chibis.
 */
export const AgentesTeam: React.FC<{
  readonly rowsIn?: number;
  /** Ancho de la pieza. Sin esto es la columna de 420 de siempre. */
  readonly width?: number;
}> = ({ rowsIn = agents.length, width }) => {
  const wide = width != null && width > TILE_W;
  return (
    <div style={{ ...tile, width: width ?? TILE_W, padding: "28px 26px", gap: 4 }}>
      <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A", marginBottom: 10 }}>
        El equipo
      </span>
      <div
        style={
          wide
            ? { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }
            : { display: "flex", flexDirection: "column" }
        }
      >
        {agents.slice(0, rowsIn).map((a, i) => {
          const r = productRamps[a.tone];
          const chip = (extra?: React.CSSProperties) => (
            <span
              style={{
                alignSelf: "flex-start",
                fontSize: 15,
                fontWeight: 600,
                color: r.dark,
                background: r.light,
                borderRadius: 100,
                padding: "5px 12px",
                ...extra,
              }}
            >
              {a.product}
            </span>
          );

          return wide ? (
            // `height: 100%` + `marginTop: auto` en el chip: las celdas de una fila de la
            // grilla ya se estiran a la más alta, así que el chip se apoya en el piso común
            // y los cuatro quedan alineados aunque un nombre envuelva —«Customer Experience»
            // es el único que lo hace—. Sin esto el chip cuelga del nombre y la fila queda
            // despareja. No cuesta alto: el piso lo pone la tarjeta más alta, que ya existía.
            <div
              key={a.name}
              data-anim="agent-card"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 10,
                height: "100%",
              }}
            >
              <Avatar index={i} size={64} />
              <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>{a.name}</span>
              {chip({ marginTop: "auto" })}
            </div>
          ) : (
            <div
              key={a.name}
              data-anim="agent-card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "13px 0",
                borderTop: i === 0 ? "none" : "1px solid rgba(0,0,23,.08)",
              }}
            >
              <Avatar index={i} size={54} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0, flex: 1 }}>
                <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>{a.name}</span>
                {chip()}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 04.B · La conversación
// ─────────────────────────────────────────────────────────────────────────

/**
 * El hilo real del Agente de Reservas.
 *
 * El agente es **nuestro** lado, así que va a la derecha y con el acento del
 * producto; el huésped a la izquierda en gris. Al revés se lee como que el
 * hotel es el que consulta.
 */
export const chat = [
  { who: "guest", text: "Hola, quiero algo para el finde largo. Somos dos." },
  { who: "agent", text: "Hola Camila. Para el 14 al 16 de agosto tengo Doble Superior con desayuno a US$ 234 la noche." },
  { who: "agent", text: "Ese fin de semana el hotel está al 87 %, así que la tarifa sube el lunes. Te puedo tomar la reserva ahora al valor de hoy." },
  { who: "guest", text: "¿Incluye el spa?" },
  { who: "agent", text: "No, pero tengo el pack Spa & Relax: las dos noches más circuito de spa para dos, US$ 412 en total." },
  { who: "guest", text: "Ese me interesa. Reservalo." },
] as const;

export const AgenteConversation: React.FC<{
  readonly bubblesIn?: number;
  readonly typing?: boolean;
  /** Ancho de la pieza. Sin esto es la columna de 420 de siempre. */
  readonly width?: number;
}> = ({ bubblesIn = chat.length, typing = false, width }) => {
  const wide = width != null && width > TILE_W;
  return (
  <div style={{ ...tile, width: width ?? TILE_W, padding: "26px 24px", gap: wide ? 8 : 12 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: wide ? 1 : 6 }}>
      <Avatar index={1} size={46} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 19, fontWeight: 700, color: "#0A0A0A" }}>Agente de Reservas</span>
        <span style={{ fontSize: 15, color: "#176A46" }}>En línea · responde en 4 s</span>
      </div>
    </div>

    {chat.slice(0, bubblesIn).map((m, i) => {
      const mine = m.who === "agent";
      return (
        <span
          key={i}
          data-anim="bubble"
          style={{
            alignSelf: mine ? "flex-end" : "flex-start",
            maxWidth: "88%",
            fontSize: 16.5,
            lineHeight: 1.45,
            color: mine ? "#1F2400" : "#2B2B33",
            background: mine ? ramp.light : "#F2F2F4",
            borderRadius: 16,
            borderBottomRightRadius: mine ? 5 : 16,
            borderBottomLeftRadius: mine ? 16 : 5,
            padding: wide ? "10px 16px" : "13px 16px",
          }}
        >
          {m.text}
        </span>
      );
    })}

    {typing ? (
      <span
        data-anim="typing"
        style={{
          alignSelf: "flex-end",
          display: "flex",
          gap: 5,
          background: ramp.light,
          borderRadius: 16,
          padding: "15px 18px",
        }}
      >
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            style={{ width: 7, height: 7, borderRadius: 100, background: ramp.dark, opacity: 0.55 }}
          />
        ))}
      </span>
    ) : null}
  </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 04.B · Lo que hizo en el sistema
// ─────────────────────────────────────────────────────────────────────────

/**
 * **Los cinco pasos, y los cinco módulos que tocan.**
 *
 * Es el plano que demuestra el "all-in-one": un agente solo cruzando PMS,
 * Motor, Promociones y Channel Manager en catorce segundos.
 */
export const actions = [
  { title: "Consultó disponibilidad", detail: "Tarifas y Disponibilidad · 14 → 16 ago", icon: "search", at: "0:02" },
  { title: "Leyó el escenario activo", detail: "FIN DE SEMANA (+15 %) aplicado al intervalo", icon: "dollarSign", at: "0:03" },
  { title: "Ofreció el pack", detail: "Spa & Relax · Promociones y Vouchers", icon: "gift", at: "0:11" },
  { title: "Creó la reserva", detail: "Motor directo · Camila Ferreyra · US$ 412", icon: "calendarPlus", at: "0:14" },
  { title: "Bajó el cupo", detail: "Channel Manager propagando a 18 canales", icon: "refreshCcw", at: "0:14", live: true },
] as const;

export const AgenteSystemLog: React.FC<{
  readonly rowsIn?: number;
  readonly showBadge?: boolean;
  /** Ancho de la pieza. Sin esto es la columna de 420 de siempre. */
  readonly width?: number;
}> = ({ rowsIn = actions.length, showBadge = true, width }) => {
  const wide = width != null && width > TILE_W;

  // Apaisada la chapa se sienta al lado del título, no debajo. A 840 el título termina
  // en la mitad de la tarjeta y la chapa sola ocupaba una línea entera —60 px— sobre un
  // presupuesto de 501. Además el `.dc` tampoco la pone debajo del título: en la 04.B va
  // al final del rail de acciones. Ninguna de las dos posiciones es "la del diseño", así
  // que se elige la que cabe.
  const badge = showBadge ? (
    <span
      data-anim="no-human"
      style={{
        alignSelf: "flex-start",
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontSize: 16,
        fontWeight: 600,
        color: ramp.dark,
        background: ramp.light,
        borderRadius: 100,
        padding: "9px 15px",
        margin: wide ? 0 : "6px 0 10px",
      }}
    >
      <Icon name="sparkles" size={17} />
      Sin intervención humana
    </span>
  ) : null;

  const titulo = (
    <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>
      Lo que hizo en el sistema
    </span>
  );

  return (
  <div style={{ ...tile, width: width ?? TILE_W, padding: "28px 26px", gap: wide ? 3 : 6 }}>
    {wide ? (
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 4 }}>
        {titulo}
        {badge}
      </div>
    ) : (
      <>
        {titulo}
        {badge}
      </>
    )}

    {actions.slice(0, rowsIn).map((a, i) => {
      const live = "live" in a && a.live;
      return (
        <div
          key={a.title}
          data-anim={live ? "action-live" : "action-row"}
          style={{
            display: "flex",
            gap: 13,
            padding: wide ? "10px 0" : "14px 0",
            borderTop: i === 0 ? "none" : "1px solid rgba(0,0,23,.08)",
          }}
        >
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 11,
              background: live ? ramp.light : "#F2F2F4",
              color: live ? ramp.dark : "#555555",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <Icon name={a.icon as IconName} size={20} />
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A", flex: 1 }}>
                {a.title}
              </span>
              <span
                style={{
                  fontFamily: displayFontFamily,
                  fontSize: 15,
                  color: live ? ramp.dark : "#999999",
                  fontWeight: live ? 700 : 400,
                }}
              >
                {a.at}
              </span>
            </div>
            <span style={{ fontSize: 16, lineHeight: 1.4, color: "#555555" }}>{a.detail}</span>
          </div>
        </div>
      );
    })}
  </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────
// 04.C · La rutina
// ─────────────────────────────────────────────────────────────────────────

/** DISPARADOR · CONDICIÓN · ACCIÓN — la rutina se arma, no se programa. */
export const workflow = [
  { kind: "Disparador", icon: "messageCircle", title: "Entra un mensaje por WhatsApp", body: "Cualquier consulta al número del hotel, a cualquier hora.", owner: 1 },
  { kind: "Condición", icon: "shuffle", title: "Si pregunta por disponibilidad", body: "El agente clasifica la intención antes de responder. Si es un reclamo, deriva a Customer Experience.", owner: 0 },
  { kind: "Acción", icon: "search", title: "Lee tarifas y disponibilidad reales", body: "Consulta el PMS en vivo, con el escenario del intervalo ya aplicado. No inventa precios.", owner: 1 },
  { kind: "Acción", icon: "calendarPlus", title: "Crea la reserva directa", body: "Entra al PMS como reserva de motor directo. Cero comisión de OTA.", owner: 1 },
  { kind: "Acción", icon: "check", title: "Avisa a Operaciones", body: "La habitación entra en la planilla de limpieza para la fecha de llegada.", owner: 6 },
] as const;

/**
 * **La rutina, en dos planos.**
 *
 * Los cinco pasos juntos miden 941px de alto. A `TILE_W` eso obliga a zoom
 * 1,83 y el cuerpo cae a 29,3px — por debajo del mínimo. Medido sobre el
 * still, además, se comía la zona segura: quedaban 32px arriba y 33 abajo
 * contra los 100 que pide el manual.
 *
 * La regla de cobertura dice qué hacer con eso: **si no entra, se subdivide**.
 * Y el corte natural ya está en los datos — disparador y condición son el
 * "cuándo", las tres acciones son el "qué hace". Son dos ideas, y ahora son
 * dos planos.
 */
export const AgenteRoutine: React.FC<{
  readonly stepsIn?: number;
  /** Desde qué paso arranca la ventana. */
  readonly from?: number;
  /** Hasta cuál llega, sin incluirlo. */
  readonly to?: number;
}> = ({ stepsIn = workflow.length, from = 0, to = workflow.length }) => (
  <div style={{ ...tile, padding: "28px 26px", gap: 12 }}>
    <span style={{ fontFamily: displayFontFamily, fontSize: 28, fontWeight: 400, color: "#0A0A0A" }}>
      {from === 0 ? "Rutina · cuándo se dispara" : "Rutina · qué hace"}
    </span>

    {workflow.slice(from, Math.min(to, from + stepsIn)).map((w) => (
      <div
        key={w.title}
        data-anim="workflow-step"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "16px 16px",
          borderRadius: 14,
          background: "#F7F7F8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            data-anim="workflow-kind"
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              letterSpacing: ".07em",
              textTransform: "uppercase",
              color: ramp.dark,
              background: ramp.light,
              borderRadius: 100,
              padding: "5px 11px",
            }}
          >
            {w.kind}
          </span>
          <Icon name={w.icon as IconName} size={18} color="#555555" />
          <span style={{ marginLeft: "auto" }}>
            <Avatar index={w.owner} size={30} />
          </span>
        </div>
        <span style={{ fontSize: 17.5, fontWeight: 600, color: "#0A0A0A" }}>{w.title}</span>
        <span style={{ fontSize: 16, lineHeight: 1.42, color: "#555555" }}>{w.body}</span>
      </div>
    ))}
  </div>
);

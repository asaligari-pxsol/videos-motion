import { Icon } from "../pms/icons";
import { displayFontFamily, uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface, dcChipStyle } from "../shared/dcSurface";
import { ProductFlow } from "../shared/ProductFlow";
import { productRamps } from "../../tokens";

/**
 * **CRM** — transpilado de `assets/claude-design/06 CRM.dc.html`.
 *
 * | Región | Componente |
 * |---|---|
 * | 06.A + 06.B | `CrmInbox` — la bandeja unificada con el hilo abierto y las plantillas |
 * | 06.C | `CrmModuleCard` — la tarjeta del módulo |
 * | 06.D | `CrmFlow` |
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## Por qué el CRM se cuenta con la bandeja y no con una ficha de contacto
 *
 * El argumento del producto está en el paso 01 del flujo: *"Correo, WhatsApp o
 * mensaje de una OTA. **Todo cae en la misma bandeja.**"* Un hotelero que hoy
 * salta entre tres pestañas entiende eso de un vistazo; una ficha de contacto
 * no le dice nada. Por eso el beat abre en la bandeja con los tres canales
 * visibles a la vez, cada uno con su ícono.
 *
 * El amarillo `#EAC300` es el acento del CRM y **solo** eso — el DS es textual
 * en que no es un color de marca (CLAUDE.md §2a).
 *
 * Ganchos: `module-card`, `module-row`, `counter`, `thread-row`, `thread-open`,
 * `template-pick`, `assign`, `flow`, `flow-step`.
 */

const ramp = productRamps.crm;

/** Canales de entrada, con el tono que les da el `.dc`. */
const CHANNEL = {
  Correo: { icon: "mail", fg: "#113D83", bg: "#E8F2FF" },
  WhatsApp: { icon: "messageCircle", fg: "#176A46", bg: "#E4F4EC" },
  Booking: { icon: "plane", fg: "#7A6600", bg: "rgba(241,194,0,.22)" },
} as const;

/** 06.C · los hilos de la bandeja. Nombres de demo (regla dura #3). */
export const cardThreads = [
  { name: "Camila Ferreyra", initials: "CF", subject: "Consulta por disponibilidad", channel: "Correo", avatarBg: "#2A6FDB" },
  { name: "Tomás Bidegain", initials: "TB", subject: "Cambio de fechas", channel: "WhatsApp", avatarBg: "#67B09D" },
  { name: "Renata Ovalle", initials: "RO", subject: "Factura de la estadía", channel: "Correo", avatarBg: "#C03676" },
  { name: "Ignacio Peralta", initials: "IP", subject: "Traslado desde el aeropuerto", channel: "WhatsApp", avatarBg: "#8519D9" },
  { name: "Booking.com", initials: "B", subject: "Consulta del huésped", channel: "Booking", avatarBg: "#113D83" },
] as const;

/** 06.B · las plantillas. Es el paso 03 del flujo hecho pantalla. */
export const templates = [
  { name: "Web check-in", use: "Antes de la llegada" },
  { name: "Medios de pago", use: "Consulta comercial" },
  { name: "Factura de la estadía", use: "Post check-out" },
  { name: "Política de cancelación", use: "Consulta comercial" },
] as const;

export const crmFlow = [
  { step: "01", icon: "inbox", title: "Entra la consulta", body: "Correo, WhatsApp o mensaje de una OTA. Todo cae en la misma bandeja." },
  { step: "02", icon: "userCheck", title: "Se asigna responsable", body: "El caso pasa de Sin responsable a una persona del equipo, o al agente de IA." },
  { step: "03", icon: "fileText", title: "Se responde con plantilla", body: "Web check-in, medios de pago, factura: la respuesta ya está escrita." },
  { step: "04", icon: "calendarPlus", title: "Se convierte en reserva", body: "Si la consulta cierra, entra al PMS como reserva directa." },
  { step: "05", icon: "star", title: "Se cierra el caso", body: "El estado pasa a Cerrado y el seguimiento posterior queda en el GRO." },
] as const;

/** Una fila de hilo: avatar con iniciales, asunto y el chip del canal. */
const ThreadRow: React.FC<{
  readonly t: (typeof cardThreads)[number];
  readonly open?: boolean;
  readonly compact?: boolean;
}> = ({ t, open = false, compact = false }) => {
  const ch = CHANNEL[t.channel as keyof typeof CHANNEL];
  return (
    <div
      data-anim={open ? "thread-open" : "thread-row"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: compact ? "13px 10px" : "16px 12px",
        borderTop: "1px solid rgba(0,0,23,.08)",
        background: open ? ramp.light : "transparent",
        borderRadius: open ? 12 : 0,
      }}
    >
      <span
        style={{
          width: compact ? 40 : 46,
          height: compact ? 40 : 46,
          borderRadius: 100,
          background: t.avatarBg,
          color: "#fff",
          fontSize: compact ? 15 : 17,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "none",
        }}
      >
        {t.initials}
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: compact ? 16.5 : 18, fontWeight: 600, color: "#0A0A0A" }}>
          {t.name}
        </span>
        <span style={{ fontSize: compact ? 15 : 16, color: "#555555" }}>{t.subject}</span>
      </div>
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          fontSize: 14,
          fontWeight: 500,
          color: ch.fg,
          background: ch.bg,
          borderRadius: 100,
          padding: "6px 13px",
          whiteSpace: "nowrap",
          flex: "none",
        }}
      >
        <Icon name={ch.icon} size={14} />
        {t.channel}
      </span>
    </div>
  );
};

export const CrmModuleCard: React.FC<{
  readonly rowsIn?: number;
  readonly chips?: readonly string[];
}> = ({ rowsIn = cardThreads.length, chips = [] }) => (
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
        {/* Sobre el amarillo del CRM el ícono va oscuro: el blanco no contrasta. */}
        <Icon name="inbox" size={28} color="#3A3100" />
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
          CRM
        </span>
        <span style={{ fontSize: 16, color: "#555555" }}>Una sola bandeja</span>
      </div>
      <span style={{ marginLeft: "auto", display: "flex", alignItems: "baseline", gap: 4 }}>
        <span
          data-anim="counter"
          style={{ fontFamily: displayFontFamily, fontSize: 40, fontWeight: 500, color: ramp.dark }}
        >
          {rowsIn}
        </span>
        <span style={{ fontSize: 15, color: "#555" }}>consultas</span>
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
      {cardThreads.slice(0, rowsIn).map((t) => (
        <ThreadRow key={t.name} t={t} compact />
      ))}
    </div>
  </div>
);

/**
 * **06.A + 06.B · La bandeja con el hilo abierto y la plantilla elegida.**
 *
 * `opened` marca cuál hilo se abre; `template` cuál plantilla se toma. Los dos
 * gestos juntos son los pasos 02 y 03 del flujo, y son la operación real: la
 * respuesta no se escribe, se elige.
 */
export const CrmInbox: React.FC<{
  readonly opened?: number;
  readonly template?: number;
  readonly assigned?: boolean;
  readonly rowsIn?: number;
}> = ({ opened = 0, template = -1, assigned = false, rowsIn = cardThreads.length }) => (
  <div style={{ display: "flex", gap: 26, fontFamily: uiFontFamily, alignItems: "flex-start" }}>
    <div
      style={{
        ...dcCardSurface,
        width: SCENE_WIDTH * 0.56,
        padding: "26px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <span style={{ fontSize: 23, fontWeight: 700, color: "#0A0A0A", padding: "0 10px" }}>
        Bandeja de entrada
      </span>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {cardThreads.slice(0, rowsIn).map((t, i) => (
          <ThreadRow key={t.name} t={t} open={i === opened} />
        ))}
      </div>
    </div>

    <div
      style={{
        ...dcCardSurface,
        width: SCENE_WIDTH * 0.4,
        padding: "26px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {/* El caso pasa de "Sin responsable" a alguien: es el paso 02. */}
      <div
        data-anim="assign"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 15,
          fontWeight: 600,
          color: assigned ? "#176A46" : "#999999",
          background: assigned ? "#E4F4EC" : "#F2F2F4",
          borderRadius: 100,
          padding: "9px 16px",
          alignSelf: "flex-start",
        }}
      >
        <Icon name="userCheck" size={16} />
        {assigned ? "Recepción · Sofía" : "Sin responsable"}
      </div>

      <span style={{ fontSize: 20, fontWeight: 700, color: "#0A0A0A" }}>
        Responder con plantilla
      </span>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {templates.map((tp, i) => {
          const picked = i === template;
          return (
            <span
              key={tp.name}
              data-anim="template-pick"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                borderRadius: 12,
                border: `1px solid ${picked ? ramp.base : "#ECECF1"}`,
                background: picked ? ramp.light : "transparent",
              }}
            >
              <Icon name="fileText" size={18} color={picked ? ramp.dark : "#555555"} />
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 16.5, fontWeight: 600, color: "#0A0A0A" }}>{tp.name}</span>
                <span style={{ fontSize: 14.5, color: "#555555" }}>{tp.use}</span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  </div>
);

/** **06.D.** El paso 04 lleva el acento del PMS: la consulta termina ahí. */
export const CrmFlow: React.FC<{ readonly revealed?: number }> = ({ revealed }) => (
  <ProductFlow steps={crmFlow} product="crm" accentOverrides={{ 3: "pms" }} revealed={revealed} />
);

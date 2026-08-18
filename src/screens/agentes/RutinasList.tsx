import { Icon } from "../pms/icons";
import { AppShell } from "../shared/AppShell";
import { activeItemFor } from "../shared/sidebar";
import { uiFontFamily } from "../fonts";
import { ACTIVA_BG, ACTIVA_FG, rutinaCard, rutinasHeader } from "./data";
import { AgentSparkles } from "./AgentesRoster";

/**
 * **04.C · `RutinasList`** — la pantalla "Rutinas".
 *
 * Transcrita de `assets/capturas/agentes-ia-rutinas.png`. **NO EDITAR**
 * (CLAUDE.md, regla dura #1).
 *
 * Es el **remate del video**: después del wizard, la cámara corta acá y se ve
 * la rutina con el badge "Activa". *"Tareas programadas que tus agentes
 * ejecutan por vos"* dice "el hotel funciona sin vos", que es una promesa más
 * grande que "la IA responde".
 *
 * Ganchos: `routine-card`, `routine-state`, `channel-chip`, `new-routine`.
 */

/** Chip de canal, con el ícono que le corresponde en la captura. */
const ChannelChip: React.FC<{
  readonly label: string;
  readonly tipo: "chat" | "pxsol" | "whatsapp";
}> = ({ label, tipo }) => {
  const mark =
    tipo === "whatsapp" ? (
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "none",
        }}
      >
        <Icon name="messageCircle" size={11} color="#fff" />
      </span>
    ) : tipo === "pxsol" ? (
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: 4,
          background: "#D20A11",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 9,
          fontWeight: 700,
          color: "#fff",
          flex: "none",
        }}
      >
        PX
      </span>
    ) : (
      <Icon name="messageCircle" size={16} color="#555" />
    );

  return (
    <span
      data-anim="channel-chip"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontSize: 15,
        color: "#2B2B33",
        border: "1px solid #E4E4E7",
        borderRadius: 100,
        padding: "8px 16px",
        whiteSpace: "nowrap",
      }}
    >
      {mark}
      {label}
    </span>
  );
};

export const RutinasList: React.FC = () => {
  return (
    <AppShell activeLabel={activeItemFor("agentes")} contentBackground="#FFFFFF">
      <div style={{ padding: "44px 52px", fontFamily: uiFontFamily }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: "#0A0A0A",
                letterSpacing: "-0.01em",
              }}
            >
              {rutinasHeader.titulo}
            </span>
            <span style={{ fontSize: 18, color: "#555555" }}>
              {rutinasHeader.subtitulo}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Toggle lista / grilla */}
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                border: "1px solid #E4E4E7",
                borderRadius: 100,
                padding: 5,
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 30,
                  borderRadius: 100,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#555",
                }}
              >
                <Icon name="list" size={17} />
              </span>
              <span
                style={{
                  width: 34,
                  height: 30,
                  borderRadius: 100,
                  background: "#F2F2F4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0A0A0A",
                }}
              >
                <Icon name="layoutGrid" size={17} />
              </span>
            </span>

            <span
              data-anim="new-routine"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 17,
                fontWeight: 600,
                color: "#fff",
                background: "#D20A11",
                borderRadius: 10,
                padding: "13px 22px",
                whiteSpace: "nowrap",
              }}
            >
              <Icon name="plus" size={18} color="#fff" />
              {rutinasHeader.cta}
            </span>
          </div>
        </div>

        {/* ── Tarjeta de rutina ─────────────────────────────────────────── */}
        <div
          data-anim="routine-card"
          style={{
            marginTop: 34,
            width: 620,
            border: "1px solid #E4E4E7",
            borderRadius: 16,
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <AgentSparkles size={26} />
            <span style={{ fontSize: 19, color: "#555555", flex: 1 }}>
              {rutinaCard.agente}
            </span>
            <span
              data-anim="routine-state"
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: ACTIVA_FG,
                background: ACTIVA_BG,
                borderRadius: 100,
                padding: "5px 16px",
              }}
            >
              {rutinaCard.estado}
            </span>
          </div>

          <span
            style={{
              fontSize: 23,
              fontWeight: 700,
              color: "#0A0A0A",
              lineHeight: 1.25,
            }}
          >
            {rutinaCard.titulo}
          </span>

          <span style={{ fontSize: 17, color: "#555555" }}>{rutinaCard.descripcion}</span>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {rutinaCard.canales.map((c) => (
              <ChannelChip key={c.label} label={c.label} tipo={c.tipo} />
            ))}
          </div>

          <div
            style={{
              marginTop: 6,
              paddingTop: 16,
              borderTop: "1px solid #ECECF1",
              display: "flex",
              justifyContent: "flex-end",
              gap: 22,
              color: "#555",
            }}
          >
            <Icon name="history" size={20} />
            <Icon name="pause" size={20} />
            <Icon name="pencil" size={20} />
          </div>
        </div>
      </div>
    </AppShell>
  );
};

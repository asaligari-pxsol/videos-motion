import { Icon } from "../pms/icons";
import { AppShell } from "../shared/AppShell";
import { activeItemFor } from "../shared/sidebar";
import { agentesHeader, agenteCard } from "./data";
import { uiFontFamily } from "../fonts";

/**
 * **04.A · `AgentesRoster`** — la pantalla "Agentes".
 *
 * Transcrita de `assets/capturas/agentes-ia-crear-agente.png` (el fondo,
 * detrás del modal). **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * Es la pantalla desde donde arranca el beat de cierre: el cursor hace clic en
 * "+ Crear agente" y se abre `AgenteWizardModal`.
 *
 * Datos reemplazados por demo — ver la nota de `data.ts`.
 *
 * Ganchos: `agent-card`, `agent-avatar`, `new-agent`.
 */

/** El avatar de sparkles rojo del agente. En la captura es un ícono, no una foto. */
export const AgentSparkles: React.FC<{ readonly size: number }> = ({ size }) => (
  <span
    data-anim="agent-avatar"
    style={{
      width: size,
      height: size,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#D20A11",
      flex: "none",
    }}
  >
    <Icon name="sparkles" size={size} color="#D20A11" />
  </span>
);

/** Chip de herramienta: gris muy claro, radio pill. */
const ToolChip: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      fontSize: 15,
      color: "#2B2B33",
      background: "#F2F2F4",
      borderRadius: 100,
      padding: "7px 16px",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

export const AgentesRoster: React.FC = () => {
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
              {agentesHeader.titulo}
            </span>
            <span style={{ fontSize: 18, color: "#555555" }}>
              {agentesHeader.subtitulo}
            </span>
          </div>

          {/* "+ Crear agente" — botón fantasma, no relleno. Así está en la captura. */}
          <span
            data-anim="new-agent"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 17,
              fontWeight: 600,
              color: "#0A0A0A",
              background: "#fff",
              border: "1px solid #D2D2D2",
              borderRadius: 10,
              padding: "12px 20px",
              whiteSpace: "nowrap",
            }}
          >
            <Icon name="plus" size={18} />
            {agentesHeader.cta}
          </span>
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: ".08em",
            color: "#999999",
          }}
        >
          {agentesHeader.seccion}
        </div>

        {/* ── Tarjeta del agente ─────────────────────────────────────────── */}
        <div
          data-anim="agent-card"
          style={{
            marginTop: 18,
            width: 520,
            border: "1px solid #E4E4E7",
            borderRadius: 16,
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <AgentSparkles size={30} />
            <span
              style={{
                fontSize: 21,
                fontWeight: 700,
                color: "#0A0A0A",
                lineHeight: 1.2,
                flex: 1,
              }}
            >
              {agenteCard.nombre}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 14, color: "#555" }}>
              <Icon name="pencil" size={19} />
              <Icon name="trash2" size={19} />
            </span>
          </div>

          <span style={{ fontSize: 16.5, lineHeight: 1.55, color: "#555555" }}>
            {agenteCard.mision}
          </span>

          <div
            style={{
              fontSize: 13.5,
              fontWeight: 600,
              letterSpacing: ".08em",
              color: "#999999",
            }}
          >
            {agenteCard.seccionHerramientas}
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {agenteCard.herramientas.map((h) => (
              <ToolChip key={h}>{h}</ToolChip>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
};

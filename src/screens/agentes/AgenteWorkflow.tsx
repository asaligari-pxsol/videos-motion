import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
import type { IconName } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { SCENE_WIDTH, dcCardSurface } from "../shared/dcSurface";
import { productRamps } from "../../tokens";
import { AVATARS, agents, workflow } from "./tiles";

/**
 * **04.D · Workflow automático** — transpilado de
 * `assets/claude-design/04 Agentes de IA.dc.html`, sección `data-component="AgentWorkflow"`.
 *
 * **NO EDITAR** (CLAUDE.md, regla dura #1).
 *
 * ## Por qué esta región se transpila recién ahora
 *
 * Las paradas `p8.routine-a` y `p8.routine-b` la dibujaban con `AgenteRoutine`, un tile
 * retrato de 420 px: el chip de tipo arriba, el título abajo, el cuerpo abajo de todo. **En
 * el `.dc` la pieza ya es apaisada** —`grid-template-columns: 130px 1fr`, el chip a la
 * izquierda y el título, el cuerpo y el dueño a la derecha— o sea el mismo caso que el
 * piloto `p7.sale`: la fuente lo tenía resuelto y el tile lo deshacía.
 *
 * ⚠️ **El inventario del `PLAN-REFLOW-2COL.md` daba `RutinasList` como fuente de
 * `routine-b`. No lo es**: `RutinasList` es la **04.C**, la lista de rutinas —una tarjeta con
 * chips de canal y sus botones—, y los pasos del workflow son la **04.D**, que hasta hoy no
 * estaba transpilada. Es la cuarta corrección al mismo inventario y siempre por lo mismo:
 * que exista una pantalla del mismo `.dc` no quiere decir que dibuje lo que la parada
 * muestra.
 *
 * Los rótulos de las dos regiones siguen diciendo `04.C` y quedan así hasta que se decida
 * renumerarlas: cambiarlos toca `docs/03-beats.md`, que es documento central.
 *
 * ## Lo que se apartó del export, y por qué
 *
 * | En el `.dc` | Acá |
 * |---|---|
 * | `#fff` + `border` + `border-radius: 18px` | `dcCardSurface` — sólida, radio 26, sombra tintada (§7 y §8b) |
 * | `kindFg`/`kindBg` **por producto**: agentes, azul, motor, motor, pms | **el acento del paraguas**, agentes, en los cinco |
 * | `background-image` en un `span` de 30 px | `<Img>` de Remotion, que es lo que el repo usa para los siete chibis |
 *
 * El segundo es el que importa y no es una licencia: los chips dicen `Disparador`,
 * `Condición` y `Acción`, que **no nombran un módulo**, así que sus colores serían
 * decoración y ahí manda la regla de superficie (CLAUDE.md §2a). El mismo criterio que ya
 * aplica `AgenteRoutine` desde que existe, y la razón por la que `dcChipStyle` vive en
 * `dcSurface.ts`.
 *
 * Los datos son los del `renderVals()` del export, verificados uno por uno: los cinco
 * `title` y `body` coinciden al carácter.
 *
 * Ganchos: `workflow`, `workflow-node`, `workflow-kind`, `agent-avatar`.
 */

const ramp = productRamps.agentes;

export const AgenteWorkflow: React.FC<{
  /** Desde qué paso arranca. */
  readonly from?: number;
  /** Hasta cuál llega, sin incluirlo. */
  readonly to?: number;
  /** Cuántos de esos entraron ya, para la cascada. */
  readonly stepsIn?: number;
  readonly width?: number;
}> = ({ from = 0, to = workflow.length, stepsIn = workflow.length, width = SCENE_WIDTH }) => (
  <div
    data-anim="workflow"
    style={{
      ...dcCardSurface,
      width,
      padding: "34px 36px 38px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
      fontFamily: uiFontFamily,
    }}
  >
    {workflow.slice(from, Math.min(to, from + stepsIn)).map((w) => {
      const owner = agents[w.owner];
      return (
        <div
          key={w.title}
          data-anim="workflow-node"
          style={{
            display: "grid",
            gridTemplateColumns: "130px 1fr",
            gap: 24,
            alignItems: "start",
            padding: "20px 0",
            borderTop: "1px solid #ECECF1",
          }}
        >
          <span
            data-anim="workflow-kind"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: ramp.dark,
              background: ramp.light,
              borderRadius: 100,
              padding: "7px 14px",
              justifySelf: "start",
            }}
          >
            {w.kind}
          </span>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: "#F6F7FB",
                color: "#0A0A0A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
              }}
            >
              <Icon name={w.icon as IconName} size={20} />
            </span>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: "#0A0A0A" }}>{w.title}</span>
              <span style={{ fontSize: 14.5, lineHeight: 1.55, color: "#2B2B33" }}>{w.body}</span>
            </div>

            <span
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#555555",
                whiteSpace: "nowrap",
              }}
            >
              <Img
                data-anim="agent-avatar"
                src={staticFile(`agentes/${AVATARS[w.owner % AVATARS.length]}.png`)}
                style={{ width: 30, height: 30, objectFit: "contain" }}
              />
              {owner.name}
            </span>
          </div>
        </div>
      );
    })}
  </div>
);

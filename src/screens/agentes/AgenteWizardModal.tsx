import { Img, staticFile } from "remotion";
import { Icon } from "../pms/icons";
import { uiFontFamily } from "../fonts";
import { PEINADOS, coloresPelo, wizard } from "./data";
import { demo } from "../shared/demo";

/**
 * **04.B · `AgenteWizardModal`** — el modal "Editar agente".
 *
 * Transcrito de `assets/capturas/agentes-ia-crear-agente.png`. **NO EDITAR**
 * (CLAUDE.md, regla dura #1).
 *
 * Es **la pieza del beat de cierre**. Un chat de IA lo tiene cualquiera; un
 * wizard para crear un agente con avatar, misión y herramientas es propio de
 * Pxsol. Por eso reemplazó a la conversación de chat que se había planeado.
 *
 * Se monta encima de `AgentesRoster`, con el velo oscuro.
 *
 * ## Animable desde afuera
 *
 * `step` y `nameTyped` son props para que `ProductBeat` maneje la interacción
 * sin tocar la pantalla: el cursor hace clic, se tipea el nombre
 * (`TypedSearch`), y la barra de progreso avanza por los 3 pasos.
 *
 * Ganchos: `modal-scrim`, `wizard`, `wizard-step`, `wizard-progress`,
 * `wizard-name`, `avatar-grid`, `hair-swatch`.
 */

/**
 * Un avatar del set de **Diseño** (`public/avatares-ia/`).
 *
 * Los PNG vienen **por capas**, no como avatares completos: una base de piel,
 * una remera, y ocho piezas de pelo que se superponen. Se apilan acá.
 *
 * La grilla de la captura tiene **9 casillas y hay 8 piezas de pelo**: la
 * primera casilla es **sin pelo** (solo base + remera). Por eso `hair` es
 * opcional.
 */
/** Cuál peinado está elegido. Índice sobre `HAIR_PIECES`. */
const SELECTED_HAIR = 2;

/**
 * Cuál swatch de color de pelo está elegido. Índice sobre `coloresPelo`.
 *
 * **Va el azul, no el negro que muestra la captura.** Los PNG del set vienen
 * con el pelo azul y teñirlos pediría filtros CSS o el set en seis colores.
 * Elegir el swatch azul deja la interfaz coherente sin ninguna de las dos
 * cosas — y a 96 px en movimiento nadie compara el swatch con el pelo
 * (decisión, 18 ago 2026).
 */
const SELECTED_HAIR_COLOR = 4;

const AVATAR_BASE = staticFile("avatares-ia/CHIBI_base-piel.png");
const AVATAR_SHIRT = staticFile("avatares-ia/CHIBI_remera.png");

/** Las 8 piezas de pelo, en el orden del set. */
const HAIR_PIECES = Array.from({ length: 8 }, (_, i) =>
  staticFile(`avatares-ia/CHIBI_pelo-0${i + 1}.png`),
);

const layer: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
};

/** El avatar compuesto, sin caja. Se usa en la grilla y en el grande. */
const Avatar: React.FC<{ readonly hair?: string }> = ({ hair }) => (
  <div style={{ position: "relative", width: "100%", height: "100%" }}>
    <Img src={AVATAR_BASE} style={layer} />
    <Img src={AVATAR_SHIRT} style={layer} />
    {hair ? <Img src={hair} style={layer} /> : null}
  </div>
);

/** Una casilla de la grilla de peinados. */
const AvatarTile: React.FC<{
  readonly selected: boolean;
  readonly hair?: string;
}> = ({ selected, hair }) => (
  <div
    style={{
      width: 96,
      height: 96,
      borderRadius: 12,
      // El borde rojo del seleccionado, como en la captura.
      border: selected ? "2px solid #D20A11" : "1px solid #E4E4E7",
      background: "#FAFAFB",
      overflow: "hidden",
      flex: "none",
      padding: 6,
    }}
  >
    <Avatar hair={hair} />
  </div>
);

export const AgenteWizardModal: React.FC<{
  /** Paso activo, 0-2. Lo maneja `ProductBeat`. */
  readonly step?: number;
  /** Cuánto del nombre se tipeó, para el cursor de texto. */
  readonly nameTyped?: string;
}> = ({ step = 0, nameTyped = demo.agente }) => {
  return (
    <>
      {/* Velo */}
      <div
        data-anim="modal-scrim"
        style={{ position: "absolute", inset: 0, background: "rgba(0,0,23,.55)" }}
      />

      <div
        data-anim="wizard"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 940,
          background: "#FFFFFF",
          borderRadius: 20,
          boxShadow: "0 30px 70px rgba(0,0,23,.50)",
          padding: "34px 38px 30px",
          fontFamily: uiFontFamily,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
            <span style={{ fontSize: 27, fontWeight: 700, color: "#0A0A0A" }}>
              {wizard.titulo}
            </span>
            <span style={{ fontSize: 18, color: "#D20A11" }}>{wizard.subtitulo}</span>
          </div>
          <Icon name="x" size={22} color="#555" />
        </div>

        {/* ── Barra de progreso de 3 pasos ──────────────────────────────── */}
        <div data-anim="wizard-progress" style={{ display: "flex", gap: 16 }}>
          {wizard.pasos.map((paso, i) => (
            <div
              key={paso}
              data-anim="wizard-step"
              style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}
            >
              <span
                style={{
                  height: 3,
                  borderRadius: 2,
                  background: i <= step ? "#D20A11" : "#E4E4E7",
                  display: "block",
                }}
              />
              <span
                style={{
                  fontSize: 16,
                  fontWeight: i === step ? 600 : 400,
                  color: i === step ? "#0A0A0A" : "#999999",
                }}
              >
                {paso}
              </span>
            </div>
          ))}
        </div>

        {/* ── Nombre ────────────────────────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A" }}>
            {wizard.labelNombre}
          </span>
          <div
            data-anim="wizard-name"
            style={{
              border: "2px solid #D20A11",
              borderRadius: 10,
              padding: "14px 18px",
              fontSize: 18,
              color: "#0A0A0A",
              display: "flex",
              alignItems: "center",
            }}
          >
            {nameTyped}
          </div>
        </div>

        {/* ── Aspecto ───────────────────────────────────────────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: "#0A0A0A" }}>
            {wizard.labelAspecto}
          </span>

          <div
            style={{
              border: "1px solid #E4E4E7",
              borderRadius: 14,
              padding: 20,
              display: "flex",
              gap: 26,
            }}
          >
            {/* Avatar grande */}
            <div
              style={{
                width: 158,
                height: 158,
                borderRadius: "50%",
                background: "#F2F2F4",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                overflow: "hidden",
                flex: "none",
              }}
            >
              {/* El grande es el mismo peinado que está seleccionado abajo. */}
              <div style={{ width: 132, height: 132, marginBottom: -6 }}>
                <Avatar hair={HAIR_PIECES[SELECTED_HAIR]} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
              <span style={{ fontSize: 16, color: "#555555" }}>{wizard.labelPeinado}</span>

              {/* 9 peinados: 5 arriba, 4 abajo */}
              <div
                data-anim="avatar-grid"
                style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 560 }}
              >
                {/*
                  9 casillas: la primera sin pelo, después las 8 piezas del
                  set. `PEINADOS` = 9 en `data.ts`.
                */}
                {Array.from({ length: PEINADOS }, (_, i) => (
                  <AvatarTile
                    key={i}
                    selected={i === SELECTED_HAIR + 1}
                    hair={i === 0 ? undefined : HAIR_PIECES[i - 1]}
                  />
                ))}
              </div>

              <span style={{ fontSize: 16, color: "#555555", marginTop: 4 }}>
                {wizard.labelColorPelo}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {coloresPelo.map((c, i) => (
                  <span
                    key={c}
                    data-anim="hair-swatch"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: c,
                      border: i === SELECTED_HAIR_COLOR ? "2px solid #D20A11" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {i === SELECTED_HAIR_COLOR ? (
                      <Icon name="check" size={16} color="#fff" />
                    ) : null}
                  </span>
                ))}
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: "1px solid #D2D2D2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#555",
                  }}
                >
                  <Icon name="pipette" size={16} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Acciones ──────────────────────────────────────────────────── */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 14 }}>
          <span
            style={{
              fontSize: 17,
              fontWeight: 500,
              color: "#0A0A0A",
              background: "#fff",
              border: "1px solid #D2D2D2",
              borderRadius: 10,
              padding: "13px 30px",
            }}
          >
            {wizard.cancelar}
          </span>
          <span
            style={{
              fontSize: 17,
              fontWeight: 500,
              color: "#fff",
              background: "#D20A11",
              borderRadius: 10,
              padding: "13px 34px",
            }}
          >
            {wizard.siguiente}
          </span>
        </div>
      </div>
    </>
  );
};

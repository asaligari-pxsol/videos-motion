import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera } from "./Camera";
import { Node } from "./Node";
import { CAMERA_KEYFRAMES, CAMERA_PATH, PATH_STATS, cameraAt } from "./cameraPath";
import { ALL_NODES, WIDE_SHOT_ZOOM, worldSize } from "./coords";
import { VIDEO_DURATION_FRAMES, assertIdleLoopsCleanly } from "./idle";
import { useDetail } from "./detail";
import { colors, ds, weight } from "../tokens";
import { introFontFamily } from "../scenes/intro/fonts";

/**
 * **Andamio de F1 — no es un beat del video y no va al render final.**
 *
 * Monta los 15 nodos como cajas de colores etiquetadas, con las posiciones
 * reales de `coords.ts` y el recorrido real de `cameraPath.ts`. Sirve para
 * verificar, **sin** pagar el costo de montar las pantallas de producto:
 *
 * 1. Que el encuadre caiga donde dice `CAMERA_PATH`
 * 2. Que el zoom se sienta parejo al acercarse (interpolación en log)
 * 3. Que la cámara **nunca se detenga** (doble keyframe llegada/push-in)
 * 4. Que el idle motion no sincronice a todos los nodos (fase por índice)
 * 5. Que el **contraste** de ritmo se lea: vuelos de 12-25 frames contra
 *    holds de 30-180
 *
 * El HUD de abajo es un instrumento de medición, no una pieza de diseño: dice
 * en qué régimen está la cámara (vuelo o hold) y cuánto dura ese tramo.
 *
 * Cuando F2 y F3 reemplacen las cajas por contenido real, este archivo se
 * borra.
 */

/**
 * Una caja del tamaño de un cuadro.
 *
 * La franja de celdas chicas de abajo **no es decoración**: a zoom 4,4 una
 * caja de color plano no muestra absolutamente nada, y el plano de detalle
 * quedaría sin verificar. Las celdas son lo que se lee en el extremo alto del
 * rango de zoom.
 */
const PreviewBox: React.FC<{
  readonly label: string;
  readonly color: string;
  readonly index: number;
}> = ({ label, color, index }) => {
  const { width, height } = useVideoConfig();
  const detail = useDetail();

  // Contraste automático: las cajas claras necesitan texto oscuro.
  const isLight = color === "#F9F9F9" || color === "#C3D100" || color === "#EAC300";
  const fg = isLight ? ds.ink : colors.white;

  return (
    <div
      style={{
        width,
        height,
        background: color,
        // Sin filete en el plano general: 6 px a escala 0,107 son 0,64 px de
        // pantalla, o sea una línea sub-píxel — la peor fuente de parpadeo que
        // hay. A esa distancia el borde tampoco aporta nada: la tarjeta ya se
        // separa del fondo por color.
        border: detail === "far" ? "none" : `6px solid ${fg}`,
        borderRadius: 24,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        fontFamily: introFontFamily,
        color: fg,
        textAlign: "center",
        padding: 80,
      }}
    >
      <div style={{ fontSize: 240, fontWeight: weight.semiBold, lineHeight: 1 }}>
        {index + 1}
      </div>

      {/*
        En el plano general el nodo mide ~115 px: acá abajo no se dibuja nada
        más. El número grande sí sobrevive porque a esa escala todavía se
        distingue. Todo lo demás sería sub-píxel — ilegible, y hirviendo con
        el idle (ver la medición en detail.ts).
      */}
      {detail === "far" ? null : (
      <div style={{ fontSize: 76, fontWeight: weight.medium, lineHeight: 1.15 }}>
        {label}
      </div>
      )}

      {/* Detalle fino — solo cuando la cámara está encima. */}
      {detail === "near" ? (
      <div
        style={{
          marginTop: 30,
          display: "flex",
          flexDirection: "column",
          gap: 7,
          width: "100%",
        }}
      >
        {["ocupación de hoy", "check-in pendientes", "tarifa media diaria"].map(
          (row, i) => (
            <div
              key={row}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 14,
                fontWeight: weight.regular,
                opacity: 0.7,
                // 2 px, no 1: un filete de 1 px cae en medio píxel de
                // dispositivo a la mayoría de los zooms y parpadea de grosor
                // frame a frame. Regla para las pantallas reales también.
                borderTop: `2px solid ${fg}`,
                paddingTop: 6,
              }}
            >
              <span>{row}</span>
              <span style={{ fontWeight: weight.semiBold }}>{(i + 1) * 29}</span>
            </div>
          ),
        )}
      </div>
      ) : null}
    </div>
  );
};

/**
 * En qué régimen está la cámara en este frame.
 *
 * Recorre las paradas acumulando vuelo + hold, igual que `buildKeyframes`.
 * Es el dato que importa para juzgar el contraste: sin esto hay que adivinar
 * si un tramo lento es un hold o un vuelo mal calibrado.
 */
const phaseAt = (frame: number) => {
  let cursor = 0;

  for (const stop of CAMERA_PATH) {
    if (frame < cursor + stop.travelFrames) {
      return { note: stop.note ?? "", flying: true, phaseFrames: stop.travelFrames };
    }
    cursor += stop.travelFrames;

    if (frame <= cursor + stop.holdFrames) {
      return { note: stop.note ?? "", flying: false, phaseFrames: stop.holdFrames };
    }
    cursor += stop.holdFrames;
  }

  const last = CAMERA_PATH[CAMERA_PATH.length - 1];
  return { note: last.note ?? "", flying: false, phaseFrames: last.holdFrames };
};

export const CameraRigPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Falla el render si el idle no cierra el loop — mejor que descubrirlo en
  // el stand, viendo un micro-salto cada 90 segundos.
  assertIdleLoopsCleanly(durationInFrames);

  const cam = cameraAt(frame, CAMERA_KEYFRAMES);
  const phase = phaseAt(frame);

  return (
    <AbsoluteFill style={{ background: "#0B0B0F", overflow: "hidden" }}>
      <Camera state={cam}>
        {ALL_NODES.map((n, i) => (
          <Node key={n.id} id={n.id}>
            <PreviewBox label={n.label} color={n.previewColor} index={i} />
          </Node>
        ))}
      </Camera>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          padding: "24px 32px",
          background: "rgba(0,0,23,.85)",
          color: colors.white,
          fontFamily: "monospace",
          fontSize: 26,
          lineHeight: 1.4,
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div style={{ color: phase.flying ? "#F64545" : "#C3D100" }}>
          f{String(frame).padStart(4, "0")}/{VIDEO_DURATION_FRAMES} ·{" "}
          {phase.flying ? `>> VUELO ${phase.phaseFrames}f` : `[] HOLD ${phase.phaseFrames}f`}
        </div>
        <div style={{ fontSize: 24 }}>{phase.note}</div>
        <div>
          x {cam.x.toFixed(0)} · y {cam.y.toFixed(0)} · zoom {cam.zoom.toFixed(3)}
        </div>
        <div style={{ color: ds.ink400, fontSize: 21 }}>
          hold:vuelo {PATH_STATS.holdToTravelRatio.toFixed(1)}:1 · zoom{" "}
          {WIDE_SHOT_ZOOM.toFixed(3)}–{PATH_STATS.maxZoom} ({PATH_STATS.zoomRange.toFixed(0)}×) ·{" "}
          {PATH_STATS.stops} paradas · mundo {worldSize.width.toFixed(0)}×
          {worldSize.height.toFixed(0)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

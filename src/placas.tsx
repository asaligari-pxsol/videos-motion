import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { colors, EASE_PXS, SHADOW_CARD, SHADOW_WINDOW } from "./tokens";
import { Placa, Rect } from "./guion";
import type { Formato } from "./motor";

/** Entrada de un elemento: 500 ms con `--ease-pxs`, sube 24 px y queda quieto. */
export const entra = (f: number, d: number, dist = 24): React.CSSProperties => {
  const t = interpolate(f, [d, d + 15], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { opacity: t, transform: `translateY(${(1 - t) * dist}px)` };
};

/** El resalte: caja grafito que se dibuja de izquierda a derecha. */
export const Resalte: React.FC<{ f: number; d: number; children: React.ReactNode; size: number }> = ({ f, d, children, size }) => {
  const t = interpolate(f, [d, d + 16], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <span style={{
      display: "inline-block", background: colors.black, color: "#fff", fontSize: size, padding: "0.12em 0.4em",
      borderRadius: 8, clipPath: `inset(0 ${(1 - t) * 100}% 0 0 round 8px)`, fontWeight: 400,
    }}>{children}</span>
  );
};

/**
 * La ventana de la portada: estados reales del PMS que se funden uno en otro, con un acercamiento
 * lento y continuo. Entra como cualquier elemento y se sale del cuadro por el borde, como la
 * ventana del resto del video.
 */
const VentanaPortada: React.FC<{ anim: { img: string; r: Rect }[]; f: number; len: number; x: number; y: number; w: number }> = ({ anim, f, len, x, y, w }) => {
  const r0 = anim[0].r;
  const h = Math.round((w * r0.h) / r0.w);
  const e = interpolate(f, [12, 30], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zoom = interpolate(f, [12, len], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Cada estado se sostiene y funde al siguiente en 12 frames.
  const tramo = (len - 34) / anim.length;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 18, overflow: "hidden",
      boxShadow: SHADOW_WINDOW, background: "#fff", opacity: e, transform: `translateY(${(1 - e) * 40}px)`,
    }}>
      {anim.map((a, i) => {
        const k = w / a.r.w;
        const t0 = 34 + tramo * i;
        const op = i === 0 ? 1 : interpolate(f, [t0 - 6, t0 + 6], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div key={i} style={{ position: "absolute", inset: 0, opacity: op, transform: `scale(${zoom})`, transformOrigin: "30% 40%" }}>
            <Img src={staticFile(`cap/${a.img}.png`)} style={{ position: "absolute", width: 1920 * k, left: -a.r.x * k, top: -a.r.y * k }} />
          </div>
        );
      })}
    </div>
  );
};

export const PlacaView: React.FC<{ placa: Placa; f: number; len: number; fmt: Formato; personas?: boolean }> = ({ placa, f, len, fmt, personas = false }) => {
  const sq = fmt.id === "c";
  const conAnim = placa.tipo === "intro" && !!placa.anim && !personas;
  const T = sq ? (conAnim ? 64 : 76) : conAnim ? 80 : 104;
  const pad = sq ? 80 : 150;

  if (placa.tipo === "intro") {
    return (
      <>
      {conAnim && (sq
        ? <VentanaPortada anim={placa.anim!} f={f} len={len} x={80} y={560} w={1100} />
        : <VentanaPortada anim={placa.anim!} f={f} len={len} x={1180} y={210} w={980} />)}
      <div style={{ position: "absolute", inset: 0, padding: pad, display: "flex", flexDirection: "column", justifyContent: conAnim && sq ? "flex-start" : "center", ...(conAnim && sq ? { paddingTop: 110 } : {}), ...(conAnim && !sq ? { paddingRight: 800 } : {}) }}>
        <div style={{ ...entra(f, 0), marginBottom: sq ? 50 : 64 }}>
          <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: sq ? 44 : 52 }} />
        </div>
        {placa.kicker && (
          <div style={{ ...entra(f, 6), fontSize: sq ? 26 : 30, color: colors.gray, fontWeight: 400, marginBottom: 18, letterSpacing: "0.02em" }}>
            {placa.kicker}
          </div>
        )}
        <div style={{ ...entra(f, 10), fontSize: T, fontWeight: 300, color: colors.black, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          {placa.titulo}
        </div>
        <div style={{ ...entra(f, 16), fontSize: T, fontWeight: 300, fontStyle: "italic", color: colors.black, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          {placa.enfasis}
        </div>
      </div>
      </>
    );
  }

  if (placa.tipo === "cierre") {
    // Jerarquía pedida (23/09): logo arriba y protagonista, frase al centro, llamado
    // al asesor abajo — los tres agrupados y centrados en el cuadro, no repartidos a los bordes.
    return (
      <div style={{ position: "absolute", inset: 0, padding: sq ? 80 : 150, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: sq ? 64 : 72 }}>
        <div style={{ ...entra(f, 0) }}>
          <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: sq ? 96 : 112 }} />
        </div>
        <div>
          <div style={{ ...entra(f, 6), fontSize: sq ? 64 : 88, fontWeight: 300, color: colors.black, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            {placa.titulo}
          </div>
          {placa.enfasis && (
            <div style={{ ...entra(f, 12), fontSize: sq ? 64 : 88, fontWeight: 300, fontStyle: "italic", color: colors.black, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              {placa.enfasis}
            </div>
          )}
        </div>
        <Resalte f={f} d={22} size={sq ? 38 : 44}>Hablá con tu asesor comercial.</Resalte>
      </div>
    );
  }

  // «Y además»: funciones que se nombran sin interfaz.
  return (
    <div style={{ position: "absolute", inset: 0, padding: pad, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ ...entra(f, 0), fontSize: sq ? 64 : 84, fontWeight: 300, fontStyle: "italic", color: colors.black, marginBottom: sq ? 44 : 56, letterSpacing: "-0.02em" }}>
        {placa.titulo}
      </div>
      <div style={{ display: "flex", flexDirection: sq ? "column" : "row", gap: 28 }}>
        {placa.items.map((it, i) => (
          <div key={it.t} style={{ ...entra(f, 10 + i * 8), flex: 1, background: colors.paper, borderRadius: 26, boxShadow: SHADOW_CARD, padding: sq ? "30px 34px" : "40px 44px" }}>
            <div style={{ fontSize: sq ? 38 : 44, fontWeight: 400, color: colors.black, marginBottom: 12 }}>{it.t}</div>
            <div style={{ fontSize: sq ? 26 : 30, fontWeight: 400, color: colors.gray, lineHeight: 1.35 }}>{it.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

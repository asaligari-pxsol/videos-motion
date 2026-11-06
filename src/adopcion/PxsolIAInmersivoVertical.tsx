// Video de adopción «Pxsol IA» · REEL 9:16 (05/11/2026).
// Misma narrativa, mismos velos con título y MISMA línea de tiempo que la versión inmersiva 16:9
// (PxsolIAInmersivo.tsx), para que la música y los efectos caigan en los mismos eventos.
//
// En vertical la pantalla entera no entra sin cortar texto, así que lo que se ve son RECORTES REALES
// de las capturas (public/cap4/pxsolia-video-*.png), elegidos sobre bloques completos y elevados como
// tarjetas. Ningún borde de recorte corta texto; nunca hay dos pantallas encimadas: son trozos de la
// misma pantalla, apilados. Zonas seguras de reel: todo el contenido vive entre y=270 (14 %) y y=1536 (80 %).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_CAM, EASE_PXS, FONT, colors, loadFonts } from "../tokens";
import rx from "../../public/cap4rects/pxsolia-rects.json";

const EJE_DESDE = 147, EJE_LEN = 72;
export const PXSOLIA_VERTICAL_TOTAL = 1290 + EJE_LEN;

type R = { x: number; y: number; w: number; h: number };
const RC = rx.rects as Record<string, R>;
const INK = colors.ink;
const GRIS = colors.gray;
const VERDE = "31,138,91";
const BG = "#F7F7F8";
const W = 1080;
const CY = 903; // centro de la zona segura
const SHADOW_POP = "0 2px 6px rgba(0,0,23,0.08), 0 22px 48px rgba(0,0,23,0.16), 0 48px 110px rgba(0,0,23,0.18)";

const prog = (f: number, a: number, d = 15, ease = EASE_PXS) => interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const T: React.CSSProperties = { fontFamily: FONT, color: INK, margin: 0 };
const src = (n: string) => staticFile(`cap4/pxsolia-video-${n}.png`);

// ── Velos con título (idénticos en tiempo a la 16:9) ────────────────────────
type Velo = { a: number; b: number; t?: string; e?: string; eb?: string; size?: number };
const VELOS: Velo[] = [
  { a: 0, b: 96, eb: "LUNES · 08:59", t: "¿Y si el lunes", e: "ya estuviera revisado?", size: 104 },
  { a: 120, b: 160, t: "Se lo pedís", e: "una vez." },
  { a: 288, b: 340, t: "Te confirma", e: "qué va a hacer." },
  { a: 446, b: 500, eb: "TODOS LOS DÍAS · 09:00", t: "Corre sola,", e: "todos los días." },
  { a: 556, b: 576 },
  { a: 618, b: 672, t: "Lo tedioso,", e: "ya está hecho." },
  { a: 858, b: 912, t: "Un equipo que trabaja", e: "mientras atendés." },
  { a: 998, b: 1052, t: "Siempre una persona", e: "DECIDE." },
];
const VEL_IN = 10, VEL_OUT = 12;
const veloOp = (f: number, v: Velo) => (v.a === 0 ? 1 : prog(f, v.a, VEL_IN)) * (1 - prog(f, v.b - VEL_OUT, VEL_OUT));

const Titular: React.FC<{ f: number; a: number; t: string; e: string; size: number }> = ({ f, a, t, e, size }) => {
  const ws = [...t.split(" ").filter(Boolean).map((x) => ({ x, i: false })), ...e.split(" ").filter(Boolean).map((x) => ({ x, i: true }))];
  return (
    <p style={{ ...T, width: 940, fontSize: size, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.06, textAlign: "center", textWrap: "balance" as never }}>
      {ws.map((o, k) => {
        const p = prog(f, a + k * 3, 14);
        return (
          <span key={k} style={{ display: "inline-block", whiteSpace: "pre", fontWeight: o.i ? 600 : 300, letterSpacing: o.i ? "-0.025em" : undefined, opacity: p, transform: `translateY(${(1 - p) * 22}px)` }}>
            {o.x}{k < ws.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
};

const Centro: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", left: 0, width: W, top: CY, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);

const Velos: React.FC<{ f: number }> = ({ f }) => (
  <>
    {VELOS.map((v) => {
      if (f < v.a || f >= v.b) return null;
      const o = veloOp(f, v);
      return (
        <AbsoluteFill key={v.a} style={{ opacity: o }}>
          <AbsoluteFill style={{ background: BG, opacity: v.t ? 0.95 : 1 }} />
          <div style={{ position: "absolute", left: -420, top: 1000, width: 1300, height: 1200, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,174,174,0.16), rgba(255,174,174,0))" }} />
          {v.t && (
            <Centro style={{ opacity: 1 - prog(f, v.b - VEL_OUT - 8, 7) }}>
              {v.eb && <p style={{ ...T, color: colors.red, fontSize: 34, fontWeight: 500, letterSpacing: "0.14em", marginBottom: 38, opacity: prog(f, v.a + 2, 12) }}>{v.eb}</p>}
              <Titular f={f} a={v.a + 6} t={v.t} e={v.e ?? ""} size={v.size ?? 96} />
            </Centro>
          )}
        </AbsoluteFill>
      );
    })}
  </>
);

// ── Recortes reales elevados ────────────────────────────────────────────────
type Crop = { id: string; img: string | ((f: number) => string); r: R; s: number; top: number; a: number; b: number; inA?: number };
const CROPS: Crop[] = [
  // Inicio: saludo, campo y chips
  { id: "inicio", img: "inicio", r: { x: 724, y: 232, w: 950, h: 466 }, s: 1.05, top: CY - 245, a: 84, b: 132, inA: 84 },
  // El pedido: se escribe (globo real del chat, a tamaño de lectura) y se envía con el botón real
  { id: "pedido", img: "chat", r: { x: 1030, y: 140, w: 648, h: 101 }, s: 1.4, top: 700, a: 150, b: 452, inA: 168 },
  { id: "enviar", img: "escrito", r: { x: 1296, y: 482, w: 368, h: 60 }, s: 1.6, top: 900, a: 150, b: 300, inA: 176 },
  // La rutina creada
  { id: "rutinaChat", img: "chat", r: { x: 793, y: 392, w: 707, h: 98 }, s: 1.38, top: 920, a: 300, b: 452, inA: 352 },
  // Rutinas: «Control de pagos pendientes», cuándo corre y «Activa»
  { id: "fila", img: "rutinas", r: { x: 195, y: 333, w: 425, h: 70 }, s: 1.6, top: 680, a: 452, b: 562 },
  { id: "frecuencia", img: "rutinas", r: { x: 908, y: 350, w: 404, h: 36 }, s: 1.6, top: 860, a: 452, b: 562, inA: 470 },
  { id: "activa", img: "rutinas", r: { x: 1534, y: 343, w: 94, h: 50 }, s: 1.6, top: 970, a: 452, b: 562, inA: 500 },
  // Ejecuciones: las últimas cuatro corridas
  { id: "ejec", img: "ejecuciones", r: { x: 594, y: 234, w: 846, h: 378 }, s: 1.17, top: CY - 221, a: 562, b: 634 },
  // La entrega
  { id: "titulo", img: "ejecucion", r: { x: 176, y: 128, w: 424, h: 84 }, s: 1.5, top: 540, a: 634, b: 862 },
  { id: "tabla", img: "ejecucion", r: { x: 483, y: 400, w: 717, h: 274 }, s: 1.38, top: 700, a: 634, b: 862 },
  // Oficina
  { id: "ofiA", img: "oficina", r: { x: 178, y: 244, w: 820, h: 346 }, s: 1.2, top: CY - 208, a: 862, b: 968 },
  { id: "ofiB", img: "oficina", r: { x: 1044, y: 244, w: 820, h: 346 }, s: 1.2, top: CY - 208, a: 962, b: 1012, inA: 962 },
  // Base de conocimiento: auditar la pregunta de la cuna y guardarla
  { id: "pregunta", img: (f) => (f < 1090 ? "auditar" : "auditarResp"), r: { x: 180, y: 226, w: 720, h: 162 }, s: 1.35, top: 600, a: 1012, b: 1206 },
  { id: "respuesta", img: "auditarResp", r: { x: 306, y: 399, w: 920, h: 52 }, s: 1.08, top: 862, a: 1012, b: 1206, inA: 1090 },
  { id: "guardar", img: "auditarResp", r: { x: 1510, y: 460, w: 326, h: 58 }, s: 1.6, top: 1090, a: 1012, b: 1206, inA: 1120 },
];
const left = (c: Crop) => (W - c.r.w * c.s) / 2;
const cropOp = (f: number, c: Crop) => {
  const ia = c.inA ?? c.a;
  const i = c.inA !== undefined ? prog(f, ia, 16) : 1;
  const o = c.id === "ofiA" ? 1 - prog(f, 958, 10) : c.id === "enviar" ? 1 - prog(f, 284, 10) : c.b >= 1200 ? 1 - prog(f, 1190, 14) : 1;
  return i * o;
};
/** Punto del layout de la captura → cuadro, dentro de un recorte. */
const mapIn = (c: Crop, x: number, y: number) => ({ x: left(c) + (x - c.r.x) * c.s, y: c.top + (y - c.r.y) * c.s });
const mapRect = (c: Crop, r: R): R => { const p = mapIn(c, r.x, r.y); return { x: p.x, y: p.y, w: r.w * c.s, h: r.h * c.s }; };
const byId = (id: string) => CROPS.find((c) => c.id === id)!;

// Tipeo del pedido dentro del globo: se destapa línea por línea (fondo real del globo #F4F4F5)
const GLOBO = "rgb(244,244,245)";
const TIPEO: { a: number; b: number; x0: number; x1: number; y: number; h: number }[] = [
  { a: 180, b: 214, x0: 1054, x1: 1612, y: 163, h: 27 },
  { a: 215, b: 234, x0: 1054, x1: 1566, y: 192, h: 27 },
];

const Recortes: React.FC<{ f: number }> = ({ f }) => (
  <>
    {CROPS.map((c) => {
      if (f < c.a || f >= c.b || CUSTOM.includes(c.id)) return null;
      const op = cropOp(f, c);
      if (op <= 0) return null;
      const ia = c.inA ?? c.a;
      const e = c.inA !== undefined ? prog(f, ia, 16) : 1;
      const intro = c.id === "inicio" ? 0.9 + 0.1 * prog(f, 84, 30, EASE_CAM) : 1;
      const img = typeof c.img === "function" ? c.img(f) : c.img;
      const k = c.s;
      const im: React.CSSProperties = { position: "absolute", left: -c.r.x * k, top: -c.r.y * k, width: 1920 * k, height: 1080 * k };
      const m = (r: R): React.CSSProperties => ({ position: "absolute", left: (r.x - c.r.x) * k, top: (r.y - c.r.y) * k, width: r.w * k, height: r.h * k });
      return (
        <div key={c.id} style={{ position: "absolute", left: left(c), top: c.top, width: c.r.w * k, height: c.r.h * k, overflow: "hidden", borderRadius: 18, background: "#fff", boxShadow: SHADOW_POP, opacity: op, transform: `translateY(${(1 - e) * 24}px) scale(${intro})` }}>
          <Img src={src(img)} style={im} />
          {c.id === "pedido" && f < 236 && TIPEO.map((t) => {
            const p = f < t.a ? 0 : f >= t.b ? 1 : (f - t.a) / (t.b - t.a);
            const x = t.x0 + (t.x1 - t.x0) * p;
            return <div key={t.a} style={{ ...m({ x, y: t.y, w: t.x1 + 2 - x, h: t.h }), background: GLOBO }} />;
          })}
          {c.id === "tabla" && ["fila1", "fila2", "fila3", "fila4"].map((n, j) => {
            const o = 1 - prog(f, 734 + j * 12, 10);
            return o > 0 ? <div key={n} style={{ ...m({ x: 483, y: RC[n].y + 1, w: 717, h: 53 }), background: "#fff", opacity: o }} /> : null;
          })}
        </div>
      );
    })}
    <EjecFilas f={f} />
    <Respuesta f={f} />
  </>
);

// ── Ejecuciones a tamaño de lectura (06/11, devolución: «se ve chico») ─────────────────
// La fila real mide 840 px de ancho con un hueco vacío al medio: en vertical quedaba a 1,17×. Ahora cada
// corrida es una tarjeta con DOS recortes reales de su fila (fecha + duración + «Tocá para ver…», y la
// pill «Exitosa»), a 2,15×. Mismo fondo que la fila real (la primera es gris #FAFAFB).
const EJ = { s: 2.15, x: 79, w: 922, h: 161, gap: 22, top: 548, pad: 28 };
const EJ_TXT = { dx: 622, dy: 10, w: 292, h: 62 };
const EJ_PILL = { dx: 1280, dy: 19, w: 94, h: 44 };
const ejTop = (i: number) => EJ.top + i * (EJ.h + EJ.gap);
const ejPillPos = (i: number) => ({ x: EJ.x + EJ.w - EJ.pad - EJ_PILL.w * EJ.s, y: ejTop(i) + (EJ.h - EJ_PILL.h * EJ.s) / 2 });
function ejPill(i: number): R {
  const p = ejPillPos(i), ry = RC[`ej${i}`].y;
  return { x: p.x + (RC.exitosa0.x - EJ_PILL.dx) * EJ.s, y: p.y + (ry + 23 - (ry + EJ_PILL.dy)) * EJ.s, w: RC.exitosa0.w * EJ.s, h: 36 * EJ.s };
}
const SHADOW_FILA = "0 2px 6px rgba(0,0,23,0.06), 0 16px 38px rgba(0,0,23,0.12)";

const Pedazo: React.FC<{ img: string; r: R; s: number; x: number; y: number }> = ({ img, r, s, x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, width: r.w * s, height: r.h * s, overflow: "hidden" }}>
    <Img src={src(img)} style={{ position: "absolute", left: -r.x * s, top: -r.y * s, width: 1920 * s, height: 1080 * s }} />
  </div>
);

const EjecFilas: React.FC<{ f: number }> = ({ f }) => {
  const c = byId("ejec");
  if (f < c.a || f >= c.b) return null;
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const ry = RC[`ej${i}`].y, top = ejTop(i), pp = ejPillPos(i);
        return (
          <div key={i} style={{ position: "absolute", left: EJ.x, top, width: EJ.w, height: EJ.h, borderRadius: 20, background: i === 0 ? "rgb(250,250,251)" : "#fff", border: "1.5px solid rgba(0,0,23,0.07)", boxSizing: "border-box", boxShadow: SHADOW_FILA, opacity: cropOp(f, c) }}>
            <Pedazo img="ejecuciones" r={{ x: EJ_TXT.dx, y: ry + EJ_TXT.dy, w: EJ_TXT.w, h: EJ_TXT.h }} s={EJ.s} x={EJ.pad - 1.5} y={(EJ.h - EJ_TXT.h * EJ.s) / 2 - 1.5} />
            <Pedazo img="ejecuciones" r={{ x: EJ_PILL.dx, y: ry + EJ_PILL.dy, w: EJ_PILL.w, h: EJ_PILL.h }} s={EJ.s} x={pp.x - EJ.x - 1.5} y={pp.y - top - 1.5} />
          </div>
        );
      })}
    </>
  );
};

// ── Respuesta de Auditar en dos renglones (06/11): el renglón real (322→1216 px) a 1,08× se leía chico.
// Se parte en el hueco después de «reserva» y se apilan los dos trozos reales a 1,85×. Se escribe igual
// que antes: se destapa de izquierda a derecha, primero un renglón y después el otro.
const RS = { s: 1.85, top: 862, padX: 32, padY: 26, gap: 8 };
const RL = [{ x: 314, w: 474 }, { x: 786, w: 436 }];
const RY = 410, RH = 32, R_TXT = [{ a: 322, b: 782 }, { a: 790, b: 1216 }];
const Respuesta: React.FC<{ f: number }> = ({ f }) => {
  const c = byId("respuesta");
  if (f < c.a || f >= c.b) return null;
  const op = cropOp(f, c);
  if (op <= 0) return null;
  const e = prog(f, c.inA ?? c.a, 16);
  const w = Math.max(...RL.map((l) => l.w)) * RS.s + 2 * RS.padX;
  const W1 = R_TXT[0].b - R_TXT[0].a, W2 = R_TXT[1].b - R_TXT[1].a;
  const d = prog(f, 1098, 34, (x) => x) * (W1 + W2);
  const tapa = [d <= 0 ? RL[0].x : R_TXT[0].a + Math.min(d, W1), d <= W1 ? RL[1].x : R_TXT[1].a + (d - W1)];
  return (
    <div style={{ position: "absolute", left: (W - w) / 2, top: RS.top, width: w, height: 2 * RH * RS.s + RS.gap + 2 * RS.padY, borderRadius: 18, background: "#fff", boxShadow: SHADOW_POP, opacity: op, transform: `translateY(${(1 - e) * 24}px)` }}>
      {RL.map((l, j) => {
        const y = RS.padY + j * (RH * RS.s + RS.gap);
        const tx = (tapa[j] - l.x) * RS.s;
        return (
          <React.Fragment key={j}>
            <Pedazo img="auditarResp" r={{ x: l.x, y: RY, w: l.w, h: RH }} s={RS.s} x={RS.padX} y={y} />
            {f < 1134 && tx < l.w * RS.s && <div style={{ position: "absolute", left: RS.padX + Math.max(0, tx), top: y, width: l.w * RS.s - Math.max(0, tx), height: RH * RS.s, background: "#fff" }} />}
          </React.Fragment>
        );
      })}
    </div>
  );
};
const CUSTOM = ["ejec", "respuesta"];

// ── Total: tarjeta propia debajo de la entrega ──────────────────────────────
const Total: React.FC<{ f: number }> = ({ f }) => {
  if (f < 796 || f >= 862) return null;
  const p = prog(f, 796, 18), o = 1 - prog(f, 850, 10);
  return (
    <div style={{ position: "absolute", left: 90, top: 1120, width: 900, borderRadius: 26, background: colors.paper, boxShadow: SHADOW_POP, padding: "34px 44px", boxSizing: "border-box", opacity: p * o, transform: `translateY(${(1 - p) * 24}px) scale(${0.94 + 0.06 * p})`, textAlign: "center" }}>
      <p style={{ ...T, color: GRIS, fontSize: 42, fontWeight: 400 }}>Total pendiente de cobro</p>
      <p style={{ ...T, color: colors.red, fontSize: 120, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 6 }}>$ 1.117.400</p>
      <p style={{ ...T, color: GRIS, fontSize: 42, fontWeight: 400, marginTop: 12, lineHeight: 1.2 }}>en 4 reservas directas.<br />Listo antes de abrir.</p>
    </div>
  );
};

// ── Señales: verdes, anillos rojos y cursor ─────────────────────────────────
const VERDES: { a: number; b: number; c: string; r: R; fr?: R }[] = [
  { a: 384, b: 446, c: "rutinaChat", r: RC.activaChat },
  { a: 524, b: 556, c: "activa", r: { x: 1542, y: 350, w: 77, h: 36 } },
  ...[0, 1, 2, 3].map((i) => ({ a: 584 + i * 6, b: 618, c: "ejec", r: RC.exitosa0, fr: ejPill(i) })),
];
const ANILLOS: { a: number; b: number; c: string; r: R }[] = [
  { a: 266, b: 296, c: "enviar", r: { x: 1599, y: 485, w: 54, h: 54 } }, // enviar
  { a: 1164, b: 1192, c: "guardar", r: RC.guardar },                    // Guardar en la base
];
const CURSOR: { a: number; b: number; c: string; p0: [number, number]; p1: [number, number]; frame?: boolean }[] = [
  { a: 240, b: 264, c: "enviar", p0: [1380, 600], p1: [1626, 512] },
  { a: 600, b: 622, c: "ejec", p0: [880, 1380], p1: [EJ.x + EJ.pad + 268 * EJ.s, EJ.top + 92], frame: true },
  { a: 1146, b: 1162, c: "guardar", p0: [1420, 640], p1: [1734, 489] },
];
const CLICS = [264, 616, 1162];

const Senales: React.FC<{ f: number }> = ({ f }) => {
  const cur = CURSOR.find((c) => f >= c.a - 8 && f < c.b + 22);
  let cursor: React.ReactNode = null;
  if (cur) {
    const c = byId(cur.c);
    const p = EASE_CAM(Math.min(1, Math.max(0, (f - cur.a) / (cur.b - cur.a))));
    const px = cur.p0[0] + (cur.p1[0] - cur.p0[0]) * p, py = cur.p0[1] + (cur.p1[1] - cur.p0[1]) * p;
    const L = cur.frame ? { x: px, y: py } : mapIn(c, px, py);
    const clic = CLICS.find((k) => f >= k - 2 && f < k + 6);
    const o = prog(f, cur.a - 8, 8) * (1 - prog(f, cur.b + 12, 10));
    cursor = (
      <g transform={`translate(${L.x} ${L.y}) scale(${(clic ? 0.86 : 1) * 1.25})`} opacity={o}>
        <path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill={colors.black} stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {VERDES.map((v, i) => {
        const c = byId(v.c);
        if (f < v.a || f >= v.b || f < c.a || f >= c.b) return null;
        const r = v.fr ?? mapRect(c, v.r); const p = prog(f, v.a, 12);
        const pulso = interpolate(f, [v.a, v.a + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const o = (1 - prog(f, v.b - 8, 8)) * cropOp(f, c);
        return (
          <g key={`v${i}`} opacity={o}>
            <rect x={r.x - 6} y={r.y - 6} width={r.w + 12} height={r.h + 12} rx={(r.h + 12) / 2} fill="none" stroke={`rgba(${VERDE},${0.9 * p})`} strokeWidth={3} />
            <rect x={r.x - 6 - pulso * 14} y={r.y - 6 - pulso * 14} width={r.w + 12 + pulso * 28} height={r.h + 12 + pulso * 28} rx={(r.h + 12 + pulso * 28) / 2} fill="none" stroke={`rgba(${VERDE},${0.5 * (1 - pulso)})`} strokeWidth={3.5} />
          </g>
        );
      })}
      {ANILLOS.map((a, i) => {
        if (f < a.a || f >= a.b) return null;
        const r = mapRect(byId(a.c), a.r);
        return [0, 10].map((d) => {
          const p = interpolate(f, [a.a + d, a.a + d + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const e = 6 + 22 * p;
          return f >= a.a + d ? <rect key={`a${i}${d}`} x={r.x - e} y={r.y - e} width={r.w + 2 * e} height={r.h + 2 * e} rx={(r.h + 2 * e) / 2} fill="none" stroke={colors.red} strokeWidth={3.5} opacity={0.9 * (1 - p)} /> : null;
        });
      })}
      {cursor}
    </svg>
  );
};

// ── Cierre ───────────────────────────────────────────────────────────────────
const Cierre: React.FC<{ f: number }> = ({ f }) => {
  if (f < 1200) return null;
  const g = f - 1200;
  const pr = prog(g, 44, 16);
  return (
    <Centro style={{ gap: 56 }}>
      <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 92, opacity: prog(g, 2, 14), transform: `translateY(${(1 - prog(g, 2, 14)) * 16}px)` }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Titular f={g} a={10} t="Los humanos, para los humanos." e="" size={76} />
        <Titular f={g} a={22} t="" e="Lo tedioso, para la IA." size={76} />
      </div>
      <div style={{ background: colors.black, borderRadius: 18, padding: "26px 40px", clipPath: `inset(0 ${(1 - pr) * 100}% 0 0 round 16px)` }}>
        <span style={{ ...T, color: colors.white, fontSize: 44, fontWeight: 500 }}>Pedile tu primera rutina a Pxsol IA.</span>
      </div>
    </Centro>
  );
};

export const PxsolIAInmersivoVertical: React.FC = () => {
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);
  const fr = useCurrentFrame();
  const f = fr < EJE_DESDE ? fr : fr < EJE_DESDE + EJE_LEN ? EJE_DESDE : fr - EJE_LEN;
  const enEje = fr >= EJE_DESDE && fr < EJE_DESDE + EJE_LEN;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: -520, top: 1050, width: 1400, height: 1300, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,174,174,0.16), rgba(255,174,174,0))" }} />
      <div style={{ position: "absolute", right: -520, top: -200, width: 1300, height: 1200, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(204,231,255,0.45), rgba(204,231,255,0))" }} />
      {f < 1210 && <Recortes f={f} />}
      <Total f={f} />
      <Senales f={f} />
      <Velos f={f} />
      {enEje && (
        <Centro style={{ opacity: 1 - prog(fr, EJE_DESDE + EJE_LEN - 9, 8) }}>
          <Titular f={fr} a={EJE_DESDE + 2} t="No hace falta aprender más sistemas," e="" size={82} />
          <Titular f={fr} a={EJE_DESDE + 20} t="" e="sólo saber preguntar y decidir." size={82} />
        </Centro>
      )}
      <Cierre f={f} />
    </AbsoluteFill>
  );
};

// Video de adopción «Pxsol IA» · v3 INMERSIVA (03/11/2026, pedido: «un video tipo los de ClickUp,
// que transcurre como "dentro" de la pantalla, iterando con títulos y motions»).
//
// Lenguaje:
// - La pantalla real del PMS ocupa TODO el cuadro (la cámara vive adentro). Sólo al principio y al final se ve
//   como una tarjeta que entra / sale.
// - Los títulos son el puente entre pantallas: un velo claro tapa la UI, entra el título grande al centro y,
//   debajo del velo, cambia la pantalla y la cámara. Al levantarse el velo, la cámara se zambulle en la acción.
// - Lo importante «sale» de la pantalla: el recorte REAL de la captura se eleva con sombra en capas (pop-out).
// - Cursor real que hace clic; el anillo rojo sólo en las decisiones humanas (enviar y «Guardar en la base»);
//   los estados se encienden en verde.
// - Énfasis de los titulares en SemiBold (600), NUNCA en itálica (regla, 06/11/2026).
// - Ningún encuadre corta texto a mitad de palabra; nunca hay dos pantallas encimadas a la vista.
// Pantallas: public/cap4/pxsolia-video-*.png (7680×4320, layout 1920×1080). Sin blur, sin glass, todo a 0°.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_CAM, EASE_PXS, FONT, colors, loadFonts } from "../tokens";
import rx from "../../public/cap4rects/pxsolia-rects.json";

// Frase eje de Producto (03/11): se intercala dentro del velo de «Se lo pedís una vez.», con la base congelada en
// el frame 147 (velo lleno y sin título) durante EJE_LEN frames; después todo sigue corrido.
const EJE_DESDE = 147, EJE_LEN = 72;
export const PXSOLIA_INMERSIVO_TOTAL = 1290 + EJE_LEN;

type R = { x: number; y: number; w: number; h: number };
type Cam = { x: number; y: number; w: number };
const RC = rx.rects as Record<string, R>;
const INK = colors.ink;
const GRIS = colors.gray;
const VERDE = "31,138,91";
const BG = "#F7F7F8";
const POP = EASE_PXS;
const SHADOW_POP = "0 2px 6px rgba(0,0,23,0.08), 0 22px 48px rgba(0,0,23,0.16), 0 48px 110px rgba(0,0,23,0.18)";

const prog = (f: number, a: number, d = 15, ease = EASE_PXS) => interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const T: React.CSSProperties = { fontFamily: FONT, color: INK, margin: 0 };

// ── Pantallas ────────────────────────────────────────────────────────────────
const IMGS: { img: string; desde: number }[] = [
  { img: "inicio", desde: 0 }, { img: "escrito", desde: 236 }, { img: "chat", desde: 300 },
  { img: "rutinas", desde: 458 }, { img: "ejecuciones", desde: 564 }, { img: "ejecucion", desde: 630 },
  { img: "oficina", desde: 870 }, { img: "auditar", desde: 1010 }, { img: "auditarResp", desde: 1090 },
];
const imgAt = (f: number) => [...IMGS].reverse().find((i) => f >= i.desde)!.img;

// ── Cámara (rectángulo del layout 1920×1080 que llena el cuadro; alto = w·9/16) ──
const SH = {
  full: { x: 0, y: 0, w: 1920 },
  campo: { x: 690, y: 356, w: 1010 },     // saludo, campo y chips completos
  chat: { x: 690, y: 110, w: 1010 },      // pedido + respuesta + tarjeta de la rutina
  rutinas: { x: 150, y: 96, w: 1750 },
  ejec: { x: 170, y: 110, w: 1400 },      // título + las 7 corridas
  entrega: { x: 420, y: 200, w: 1200 },
  tabla: { x: 460, y: 380, w: 1110 },
  ofiA: { x: 150, y: 224, w: 900 },       // Recepción + Operaciones
  ofiB: { x: 1000, y: 224, w: 900 },      // Reservas + Sofía
  audit: { x: 150, y: 110, w: 1000 },     // título, pestañas y las 4 preguntas
  cuna: { x: 180, y: 290, w: 1080 },      // pregunta + respuesta completa
  guardar: { x: 290, y: 292, w: 1560 },   // la fila entera hasta «Guardar en la base»
};
// Dos claves en frames seguidos = salto (siempre debajo de un velo).
const CAM: [number, Cam][] = [
  [0, SH.full], [150, SH.full], [176, SH.campo], [299, SH.campo],
  [300, SH.chat], [457, SH.chat],
  [458, SH.rutinas], [563, SH.rutinas],
  [564, SH.ejec], [629, SH.ejec],
  [630, SH.entrega], [700, SH.entrega], [726, SH.tabla], [869, SH.tabla],
  [870, SH.ofiA], [930, SH.ofiA], [968, SH.ofiB], [1009, SH.ofiB],
  [1010, SH.audit], [1066, SH.audit], [1086, SH.cuna], [1130, SH.cuna], [1146, SH.guardar], [1290, SH.guardar],
];
const camAt = (f: number): Cam => {
  for (let i = 0; i < CAM.length - 1; i++) {
    const [fa, a] = CAM[i], [fb, b] = CAM[i + 1];
    if (f >= fa && f <= fb) {
      const p = fb - fa <= 1 ? (f >= fb ? 1 : 0) : EASE_CAM((f - fa) / (fb - fa));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p };
    }
  }
  return CAM[CAM.length - 1][1];
};
/** Escala de la pantalla: entra como tarjeta (0,78 → 1) y sale al final. */
const escalaAt = (f: number) => {
  if (f < 120) return 0.78 + 0.22 * prog(f, 84, 32, EASE_CAM);
  if (f >= 1186) return 1 - 0.22 * prog(f, 1186, 24, EASE_CAM);
  return 1;
};
/** Layout → cuadro, con la cámara y la escala del frame. */
const mapR = (f: number, r: R): R => {
  const c = camAt(f), s = escalaAt(f), k = (1920 / c.w) * s;
  const ox = 960 - 960 * s, oy = 540 - 540 * s;
  return { x: ox + (r.x - c.x) * k, y: oy + (r.y - c.y) * k, w: r.w * k, h: r.h * k };
};
const mapP = (f: number, x: number, y: number) => { const r = mapR(f, { x, y, w: 0, h: 0 }); return { x: r.x, y: r.y }; };

// ── Velos con título: el puente entre pantallas ──────────────────────────────
type Velo = { a: number; b: number; t?: string; e?: string; eb?: string; size?: number };
const VELOS: Velo[] = [
  { a: 0, b: 96, eb: "LUNES · 08:59", t: "¿Y si el lunes", e: "ya estuviera revisado?", size: 112 },
  { a: 120, b: 160, t: "Se lo pedís", e: "una vez." },
  { a: 288, b: 340, t: "Te confirma", e: "qué va a hacer." },
  { a: 446, b: 500, eb: "TODOS LOS DÍAS · 09:00", t: "Corre sola,", e: "todos los días." },
  { a: 556, b: 576 }, // cambio de página sin título
  { a: 618, b: 672, t: "Lo tedioso,", e: "ya está hecho." },
  { a: 858, b: 912, t: "Un equipo que trabaja", e: "mientras atendés." },
  { a: 998, b: 1052, t: "Siempre una persona", e: "DECIDE." },
];
const VEL_IN = 10, VEL_OUT = 12;
const veloOp = (f: number, v: Velo) => (v.a === 0 ? 1 : prog(f, v.a, VEL_IN)) * (1 - prog(f, v.b - VEL_OUT, VEL_OUT));

const Titular: React.FC<{ f: number; a: number; t: string; e: string; size: number }> = ({ f, a, t, e, size }) => {
  const ws = [...t.split(" ").filter(Boolean).map((x) => ({ x, i: false })), ...e.split(" ").filter(Boolean).map((x) => ({ x, i: true }))];
  return (
    <p style={{ ...T, width: 1720, fontSize: size, fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.04, textAlign: "center" }}>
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

const Velos: React.FC<{ f: number }> = ({ f }) => (
  <>
    {VELOS.map((v) => {
      if (f < v.a || f >= v.b) return null;
      const o = veloOp(f, v);
      return (
        <AbsoluteFill key={v.a} style={{ opacity: o }}>
          <AbsoluteFill style={{ background: BG, opacity: v.t ? 0.93 : 1 }} />
          {/* un único halo rosa suave, en degradé (≤ 16 %) */}
          <div style={{ position: "absolute", left: -420, top: 380, width: 1400, height: 1200, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,174,174,0.16), rgba(255,174,174,0))" }} />
          {v.t && (
            // el título se va ANTES de que se levante el velo: nunca queda encimado sobre la interfaz
            <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", opacity: 1 - prog(f, v.b - VEL_OUT - 8, 7) }}>
              {v.eb && <p style={{ ...T, color: colors.red, fontSize: 32, fontWeight: 500, letterSpacing: "0.14em", marginBottom: 34, opacity: prog(f, v.a + 2, 12) }}>{v.eb}</p>}
              <Titular f={f} a={v.a + 6} t={v.t} e={v.e ?? ""} size={v.size ?? 104} />
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      );
    })}
  </>
);

// ── Pantalla a sangre ────────────────────────────────────────────────────────
const src = (n: string) => staticFile(`cap4/pxsolia-video-${n}.png`);

// Tipeo del pedido: se descubre la captura «escrito» dentro del campo, línea por línea.
const TIPEO: { a: number; b: number; r: R }[] = [
  { a: 180, b: 214, r: { x: 742, y: 416, w: 904, h: 25 } },
  { a: 215, b: 234, r: { x: 742, y: 441, w: 574, h: 25 } },
];

const Pantalla: React.FC<{ f: number }> = ({ f }) => {
  const c = camAt(f), s = escalaAt(f), k = 1920 / c.w;
  const cur = imgAt(f);
  const i = IMGS.findIndex((x) => x.img === cur);
  const prev = i > 0 && f < IMGS[i].desde + 8 ? IMGS[i - 1].img : null;
  const im = (o = 1): React.CSSProperties => ({ position: "absolute", left: -c.x * k, top: -c.y * k, width: 1920 * k, height: 1080 * k, opacity: o });
  const m = (r: R) => ({ left: (r.x - c.x) * k, top: (r.y - c.y) * k, width: r.w * k, height: r.h * k });
  const filas = ["fila1", "fila2", "fila3", "fila4"].map((n, j) => ({ r: { x: 466, y: RC[n].y + 1, w: 1100, h: 53 }, a: 734 + j * 12 }));
  const totalTapa = { r: { x: 466, y: RC.total.y - 6, w: 1100, h: 34 }, a: 784 };
  const pr = prog(f, 1098, 34, (x) => x);
  const tapaResp = { x: 312 + pr * 1010, y: 401, w: 1822 - (312 + pr * 1010), h: 47 };
  const sale = 1 - prog(f, 1196, 14);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, overflow: "hidden", transform: `scale(${s})`, borderRadius: s < 0.999 ? 22 / s : 0, boxShadow: s < 0.999 ? SHADOW_POP : "none", background: "#fff", opacity: sale }}>
      {prev && <Img src={src(prev)} style={im()} />}
      <Img src={src(cur)} style={im(prev ? prog(f, IMGS[i].desde, 8) : 1)} />
      {TIPEO.map((t) => {
        if (f < t.a || f >= 246) return null;
        const p = f >= t.b ? 1 : (f - t.a) / (t.b - t.a);
        const clip = `inset(${t.r.y * k}px ${(1920 - (t.r.x + t.r.w * p)) * k}px ${(1080 - (t.r.y + t.r.h)) * k}px ${t.r.x * k}px)`;
        return <Img key={t.a} src={src("escrito")} style={{ ...im(), clipPath: clip }} />;
      })}
      {cur === "ejecucion" && filas.map((fi, j) => { const o = 1 - prog(f, fi.a, 10); return o > 0 ? <div key={j} style={{ position: "absolute", ...m(fi.r), background: "#fff", opacity: o }} /> : null; })}
      {cur === "ejecucion" && (1 - prog(f, totalTapa.a, 10)) > 0 && <div style={{ position: "absolute", ...m(totalTapa.r), background: "#fff", opacity: 1 - prog(f, totalTapa.a, 10) }} />}
      {cur === "auditarResp" && f < 1134 && tapaResp.w > 0 && <div style={{ position: "absolute", ...m(tapaResp), background: "#fff" }} />}
    </div>
  );
};

// ── Pop-outs: el recorte REAL de la pantalla se eleva ───────────────────────
const POPS: { a: number; b: number; img: string; r: R; esc?: number }[] = [
  { a: 362, b: 440, img: "chat", r: { x: 788, y: 387, w: 886, h: 108 } },                    // la rutina creada, «Activa»
  { a: 512, b: 556, img: "rutinas", r: { x: 179, y: 322, w: 1674, h: 91 }, esc: 1.05 },       // «Control de pagos pendientes»
];
const PopOuts: React.FC<{ f: number }> = ({ f }) => (
  <>
    {POPS.map((p, j) => {
      if (f < p.a || f >= p.b) return null;
      const e = prog(f, p.a, 16, POP) * (1 - prog(f, p.b - 10, 10));
      const r = mapR(f, p.r);
      const c = camAt(f), k = 1920 / c.w;
      const sc = 1 + ((p.esc ?? 1.1) - 1) * e;
      return (
        <React.Fragment key={j}>
          <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * e }} />
          <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, overflow: "hidden", borderRadius: 14 * k, background: "#fff", boxShadow: SHADOW_POP, opacity: Math.min(1, e * 3), transform: `translateY(${-10 * e}px) scale(${sc})` }}>
            <Img src={src(p.img)} style={{ position: "absolute", left: -p.r.x * k, top: -p.r.y * k, width: 1920 * k, height: 1080 * k }} />
          </div>
        </React.Fragment>
      );
    })}
  </>
);

// ── Señales: verdes, anillos rojos y cursor ─────────────────────────────────
const VERDES: { a: number; b: number; r: R; pop?: number }[] = [
  { a: 384, b: 440, r: RC.activaChat, pop: 362 },
  { a: 524, b: 556, r: RC.activaR2, pop: 512 },
  ...[0, 1, 2, 3].map((i) => ({ a: 584 + i * 6, b: 618, r: { x: RC.exitosa0.x, y: RC[`ej${i}`].y + 23, w: RC.exitosa0.w, h: 36 } })),
];
const ANILLOS: { a: number; b: number; r: R }[] = [
  { a: 266, b: 296, r: { x: 1599, y: 478, w: 54, h: 54 } }, // enviar
  { a: 1164, b: 1192, r: RC.guardar },                       // Guardar en la base
];
// Cursor: tramos [desde, hasta, punto A, punto B] en el layout; clic en `clics`.
const CURSOR: { a: number; b: number; p0: [number, number]; p1: [number, number] }[] = [
  { a: 240, b: 264, p0: [1400, 640], p1: [1626, 505] },
  { a: 600, b: 622, p0: [1100, 760], p1: [900, 280] },
  { a: 1146, b: 1162, p0: [1500, 640], p1: [1734, 489] },
];
const CLICS = [264, 616, 1162];

const Senales: React.FC<{ f: number }> = ({ f }) => {
  const POPmap = (r: R, pop?: number) => {
    // si el estado está dentro de un pop-out, sigue su elevación
    const base = mapR(f, r);
    const P = POPS.find((p) => p.a === pop);
    if (!P || f < P.a || f >= P.b) return base;
    const e = prog(f, P.a, 16, POP) * (1 - prog(f, P.b - 10, 10));
    const pr = mapR(f, P.r), sc = 1 + ((P.esc ?? 1.1) - 1) * e;
    const cx = pr.x + pr.w / 2, cy = pr.y + pr.h / 2;
    return { x: cx + (base.x - cx) * sc, y: cy + (base.y - cy) * sc - 10 * e, w: base.w * sc, h: base.h * sc };
  };
  const cur = CURSOR.find((c) => f >= c.a - 8 && f < c.b + 22);
  let cursor: React.ReactNode = null;
  if (cur) {
    const p = EASE_CAM(Math.min(1, Math.max(0, (f - cur.a) / (cur.b - cur.a))));
    const L = mapP(f, cur.p0[0] + (cur.p1[0] - cur.p0[0]) * p, cur.p0[1] + (cur.p1[1] - cur.p0[1]) * p);
    const clic = CLICS.find((c) => f >= c - 2 && f < c + 6);
    const o = prog(f, cur.a - 8, 8) * (1 - prog(f, cur.b + 12, 10));
    cursor = (
      <g transform={`translate(${L.x} ${L.y}) scale(${clic ? 0.86 : 1})`} opacity={o}>
        <path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill={colors.black} stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {VERDES.map((v, i) => {
        if (f < v.a || f >= v.b) return null;
        const r = POPmap(v.r, v.pop); const p = prog(f, v.a, 12); const pulso = interpolate(f, [v.a, v.a + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const o = 1 - prog(f, v.b - 8, 8);
        return (
          <g key={`v${i}`} opacity={o}>
            <rect x={r.x - 5} y={r.y - 5} width={r.w + 10} height={r.h + 10} rx={(r.h + 10) / 2} fill="none" stroke={`rgba(${VERDE},${0.9 * p})`} strokeWidth={2.5} />
            <rect x={r.x - 5 - pulso * 12} y={r.y - 5 - pulso * 12} width={r.w + 10 + pulso * 24} height={r.h + 10 + pulso * 24} rx={(r.h + 10 + pulso * 24) / 2} fill="none" stroke={`rgba(${VERDE},${0.5 * (1 - pulso)})`} strokeWidth={3} />
          </g>
        );
      })}
      {ANILLOS.map((a, i) => {
        if (f < a.a || f >= a.b) return null;
        const r = mapR(f, a.r);
        return [0, 10].map((d) => {
          const p = interpolate(f, [a.a + d, a.a + d + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const e = 6 + 20 * p;
          return f >= a.a + d ? <rect key={`a${i}${d}`} x={r.x - e} y={r.y - e} width={r.w + 2 * e} height={r.h + 2 * e} rx={(r.h + 2 * e) / 2} fill="none" stroke={colors.red} strokeWidth={3} opacity={0.9 * (1 - p)} /> : null;
        });
      })}
      {cursor}
    </svg>
  );
};

// ── Total: sale de la entrega como tarjeta propia ───────────────────────────
const Total: React.FC<{ f: number }> = ({ f }) => {
  if (f < 796 || f >= 860) return null;
  const p = prog(f, 796, 18, POP), o = 1 - prog(f, 848, 10);
  const r = mapR(f, RC.total);
  return (
    <>
      <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * p * o }} />
      <div style={{ position: "absolute", left: 960 - 400, top: Math.max(120, r.y - 260) - (1 - p) * -30, width: 800, borderRadius: 26, background: colors.paper, boxShadow: SHADOW_POP, padding: "36px 44px", boxSizing: "border-box", opacity: p * o, transform: `scale(${0.94 + 0.06 * p})` }}>
        <p style={{ ...T, color: GRIS, fontSize: 34, fontWeight: 400 }}>Total pendiente de cobro</p>
        <p style={{ ...T, color: colors.red, fontSize: 116, fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 6 }}>$ 1.117.400</p>
        <p style={{ ...T, color: GRIS, fontSize: 34, fontWeight: 400, marginTop: 12, lineHeight: 1.2 }}>en 4 reservas directas.<br />Listo antes de abrir.</p>
      </div>
    </>
  );
};

// ── Cierre ───────────────────────────────────────────────────────────────────
const Cierre: React.FC<{ f: number }> = ({ f }) => {
  if (f < 1200) return null;
  const g = f - 1200;
  const pr = prog(g, 44, 16);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 52 }}>
      <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 104, opacity: prog(g, 2, 14), transform: `translateY(${(1 - prog(g, 2, 14)) * 16}px)` }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Titular f={g} a={10} t="Los humanos, para los humanos." e="" size={86} />
        <Titular f={g} a={22} t="" e="Lo tedioso, para la IA." size={86} />
      </div>
      <div style={{ background: colors.black, borderRadius: 16, padding: "26px 44px", clipPath: `inset(0 ${(1 - pr) * 100}% 0 0 round 16px)` }}>
        <span style={{ ...T, color: colors.white, fontSize: 50, fontWeight: 500 }}>Pedile tu primera rutina a Pxsol IA.</span>
      </div>
    </AbsoluteFill>
  );
};

export const PxsolIAInmersivo: React.FC = () => {
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);
  const fr = useCurrentFrame();
  const f = fr < EJE_DESDE ? fr : fr < EJE_DESDE + EJE_LEN ? EJE_DESDE : fr - EJE_LEN;
  const enEje = fr >= EJE_DESDE && fr < EJE_DESDE + EJE_LEN;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <div style={{ position: "absolute", left: -500, top: 420, width: 1400, height: 1200, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,174,174,0.16), rgba(255,174,174,0))" }} />
      {f < 1210 && <Pantalla f={f} />}
      <PopOuts f={f} />
      <Total f={f} />
      <Senales f={f} />
      <Velos f={f} />
      {enEje && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", opacity: 1 - prog(fr, EJE_DESDE + EJE_LEN - 9, 8) }}>
          <Titular f={fr} a={EJE_DESDE + 2} t="No hace falta aprender más sistemas," e="" size={94} />
          <Titular f={fr} a={EJE_DESDE + 20} t="" e="sólo saber preguntar y decidir." size={94} />
        </AbsoluteFill>
      )}
      <Cierre f={f} />
    </AbsoluteFill>
  );
};

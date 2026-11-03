// Video de adopción «Pxsol IA» (02/11/2026, pedido: «hacelo vos en 4K en vez de Claude Design»).
// Guion: Downloads/PXSOL IA · VIDEO ADOPCIÓN Q4/PROMPT 1 · video adopción Pxsol IA · Claude Design.md
// 16:9, 42 s, sin voz. Render con --scale=2 → 3840×2160.
//
// Pantallas REALES: las de `pxsolia` recapturadas a 4x (public/cap4/pxsolia-video-*.png, 7680×4320)
// con scripts/escenarios/pxsolia-video.mjs, para que la cámara pueda acercarse sin perder nitidez.
// Las posiciones de los elementos salen de public/cap4rects/pxsolia-rects.json (layout 1920×1080).
//
// Firma de motion de este video: «el hilo de ejecución». Una línea roja fina une cada paso; los
// estados («Activa», «Exitosa») se encienden en verde; el único anillo rojo que late es el de las
// decisiones humanas (enviar y «Guardar en la base»). Sin órbitas, sin pantalla partida, sin odómetros.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_CAM, EASE_PXS, FONT, SHADOW_CARD, SHADOW_WINDOW, colors, loadFonts } from "../tokens";
import rx from "../../public/cap4rects/pxsolia-rects.json";

export const PXSOLIA_ADOPCION_TOTAL = 1260;

type R = { x: number; y: number; w: number; h: number };
type Cam = { x: number; y: number; w: number };
const RC = rx.rects as Record<string, R>;
const INK = colors.ink;
const GRIS = colors.gray;
const VERDE = "31,138,91";

// Ventana: entera dentro del cuadro (03/11, «hay glitches y cosas cortadas»). Nada desborda.
const WX = 780, WY = 200, WW = 1060, WH = 680;

const prog = (f: number, a: number, d = 15, ease = EASE_PXS) => interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const entra = (f: number, a: number, d = 15): React.CSSProperties => { const p = prog(f, a, d); return { opacity: p, transform: `translateY(${(1 - p) * 16}px)` }; };
const T: React.CSSProperties = { fontFamily: FONT, color: INK, margin: 0 };

// ── Línea de tiempo ──────────────────────────────────────────────────────────
// Escenas: gancho 0–105 · pedido 105–300 · confirma 300–450 · corre sola 450–600 · entrega 600–840 ·
// equipo 840–990 · decide una persona 990–1170 · cierre 1170–1260 (30 fps).
// cross = fundido sobre la misma toma (misma pantalla, cambia un estado); si no, cambio de página:
// la pantalla vieja se apaga a blanco, la cámara salta a la toma nueva y la nueva se enciende.
// Así nunca se ven dos capturas encimadas ni texto cortado durante un paneo.
const IMGS: { img: string; desde: number; cross?: boolean }[] = [
  { img: "inicio", desde: 105 }, { img: "escrito", desde: 258, cross: true },
  { img: "chat", desde: 300 }, { img: "rutinas", desde: 450 }, { img: "ejecuciones", desde: 525 },
  { img: "ejecucion", desde: 600 }, { img: "oficina", desde: 840 }, { img: "auditar", desde: 990 },
  { img: "auditarResp", desde: 1070, cross: true },
];
const DIP_OUT = 7, DIP_IN = 9;
/** Opacidad del contenido de la ventana: baja a blanco antes de cada cambio de página y vuelve después. */
const dipAt = (f: number) => {
  let o = 1;
  for (const im of IMGS) {
    if (im.cross || im.desde === 105) continue;
    if (f >= im.desde - DIP_OUT && f < im.desde) o = Math.min(o, 1 - prog(f, im.desde - DIP_OUT, DIP_OUT));
    if (f >= im.desde && f < im.desde + DIP_IN) o = Math.min(o, prog(f, im.desde, DIP_IN));
  }
  return o;
};

// Cámara: rectángulo visible (layout 1920×1080) interpolado en línea recta entre claves; quieta entre ellas.
// Tomas encuadradas sobre bloques COMPLETOS: ningún borde de la toma corta texto (03/11).
// Alto visible = w × 680/1060. Los saltos (dos claves en frames seguidos) ocurren con la ventana en blanco.
const SH = {
  inicio: { x: 700, y: 215, w: 1000 },      // saludo, campo y chips enteros
  chat: { x: 700, y: 118, w: 1000 },        // pedido + respuesta + tarjeta de la rutina
  rutinas: { x: 165, y: 118, w: 1470 },     // título, nombres, frecuencia y estado (corta antes de los íconos)
  ejecuciones: { x: 165, y: 118, w: 1300 }, // página entera
  entrega: { x: 165, y: 118, w: 1365 },     // título + «Exitosa» + la entrega (corta antes de los botones)
  tabla: { x: 470, y: 280, w: 1100 },       // la entrega de cerca, con todas las columnas
  oficinaA: { x: 170, y: 226, w: 840 },     // Recepción + Operaciones con sus globos
  oficinaB: { x: 1036, y: 226, w: 840 },    // Reservas + Sofía con sus globos
  auditar: { x: 165, y: 118, w: 880 },      // título, pestañas y las 4 preguntas completas
  cuna: { x: 180, y: 300, w: 1080 },        // pregunta + respuesta completa
  guardar: { x: 288, y: 300, w: 1555 },     // fila entera hasta «Guardar en la base»
};
const CAM: [number, Cam][] = [
  [105, SH.inicio], [299, SH.inicio],
  [300, SH.chat], [449, SH.chat],
  [450, SH.rutinas], [524, SH.rutinas],
  [525, SH.ejecuciones], [599, SH.ejecuciones],
  [600, SH.entrega], [640, SH.entrega], [664, SH.tabla], [839, SH.tabla],
  [840, SH.oficinaA], [900, SH.oficinaA], [935, SH.oficinaB], [989, SH.oficinaB],
  [990, SH.auditar], [1040, SH.auditar], [1058, SH.cuna], [1118, SH.cuna], [1132, SH.guardar], [1170, SH.guardar],
];
const camAt = (f: number): Cam => {
  if (f <= CAM[0][0]) return CAM[0][1];
  for (let i = 0; i < CAM.length - 1; i++) {
    const [fa, a] = CAM[i], [fb, b] = CAM[i + 1];
    if (f >= fa && f <= fb) {
      const p = fb === fa ? 1 : EASE_CAM((f - fa) / (fb - fa));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p };
    }
  }
  return CAM[CAM.length - 1][1];
};
/** Punto del layout → punto del cuadro, con la cámara de ese frame. */
const mapR = (c: Cam, r: R): R => { const k = WW / c.w; return { x: WX + (r.x - c.x) * k, y: WY + (r.y - c.y) * k, w: r.w * k, h: r.h * k }; };

// ── Hilos, encendidos y anillos ─────────────────────────────────────────────
// Hilo: nace en un punto y llega al siguiente paso. `desde` = punto de partida en el layout (o el margen).
const HILOS: { a: number; fin: number; r: R }[] = [
  { a: 368, fin: 450, r: RC.activaChat },
  { a: 506, fin: 525, r: RC.activaR2 }, // «Activa» de «Control de pagos pendientes» (fila 2)
  { a: 582, fin: 600, r: RC.exitosa0 },
  { a: 706, fin: 840, r: RC.total },
  { a: 1132, fin: 1170, r: RC.guardar },
];
const VERDES: { a: number; r: R; fin: number }[] = [
  { a: 372, r: RC.activaChat, fin: 450 },
  { a: 510, r: RC.activaR2, fin: 525 },
  ...[0, 1, 2, 3].map((i) => ({ a: 584 + i * 6, r: { x: RC.exitosa0.x, y: RC[`ej${i}`].y + 23, w: RC.exitosa0.w, h: 36 }, fin: 600 })),
];
const ANILLOS: { a: number; r: R; fin: number }[] = [{ a: 270, r: RC.enviar ?? { x: 1599, y: 485, w: 54, h: 54 }, fin: 300 }, { a: 1138, r: RC.guardar, fin: 1170 }];

// Tipeo: se descubre la captura siguiente dentro del campo, línea por línea.
const TIPEO: { a: number; b: number; img: string; r: R }[] = [
  { a: 150, b: 192, img: "escrito", r: { x: 742, y: 416, w: 904, h: 25 } },
  { a: 193, b: 222, img: "escrito", r: { x: 742, y: 441, w: 574, h: 25 } },
];

const Ventana: React.FC<{ f: number }> = ({ f }) => {
  const c = camAt(f);
  const k = WW / c.w;
  const pe = prog(f, 105, 20);
  const ps = 1 - prog(f, 1160, 10);
  const imgStyle = (o = 1): React.CSSProperties => ({ position: "absolute", left: -c.x * k, top: -c.y * k, width: 1920 * k, height: 1080 * k, opacity: o });
  const src = (n: string) => staticFile(`cap4/pxsolia-video-${n}.png`);
  // Visibles: la actual y, sólo en un fundido «cross», la anterior debajo.
  const vis = IMGS.filter((im, i) => f >= im.desde && (i === IMGS.length - 1 || f < IMGS[i + 1].desde || (IMGS[i + 1].cross && f < IMGS[i + 1].desde + 10)));
  const dip = dipAt(f);
  // Filas de la entrega: tapadas y descubiertas de a una (el encabezado de la tabla queda).
  const filas = ["fila1", "fila2", "fila3", "fila4"].map((n, i) => ({ r: { x: 466, y: RC[n].y + 1, w: 1100, h: 53 }, a: 664 + i * 12 }));
  const totalTapa = { r: { x: 466, y: RC.total.y - 6, w: 1100, h: 34 }, a: 712 };
  // Respuesta de la cuna: el texto aparece de izquierda a derecha dentro del campo.
  const pr = prog(f, 1076, 40, (x) => x);
  const tapaResp = { x: 312 + pr * 1010, y: 401, w: 1822 - (312 + pr * 1010), h: 47 };
  const m = (r: R) => ({ left: (r.x - c.x) * k, top: (r.y - c.y) * k, width: r.w * k, height: r.h * k });
  if (f < 105 || f >= 1170) return null;
  return (
    <div style={{ position: "absolute", left: WX, top: WY, width: WW, height: WH, borderRadius: 18, overflow: "hidden", background: "#fff", boxShadow: SHADOW_WINDOW, opacity: pe * ps, transform: `translateY(${(1 - pe) * 24}px)` }}>
      <div style={{ position: "absolute", inset: 0, opacity: dip }}>
      {vis.map((im) => <Img key={im.img} src={src(im.img)} style={imgStyle(im.cross ? prog(f, im.desde, 9) : 1)} />)}
      {TIPEO.map((t) => {
        if (f < t.a || f >= 268) return null; // sigue hasta que «escrito» terminó de fundirse (sin parpadeo)
        const p = f >= t.b ? 1 : (f - t.a) / (t.b - t.a);
        // inset relativo a la IMAGEN (1920×1080 escalada), no a la ventana: antes revelaba en el lugar equivocado.
        const clip = `inset(${t.r.y * k}px ${(1920 - (t.r.x + t.r.w * p)) * k}px ${(1080 - (t.r.y + t.r.h)) * k}px ${t.r.x * k}px)`;
        return <Img key={t.a} src={src(t.img)} style={{ ...imgStyle(), clipPath: clip }} />;
      })}
      {f >= 600 && f < 850 && filas.map((fi, i) => {
        const o = 1 - prog(f, fi.a, 10);
        return o > 0 ? <div key={i} style={{ position: "absolute", ...m(fi.r), background: "#fff", opacity: o }} /> : null;
      })}
      {f >= 600 && f < 850 && (1 - prog(f, totalTapa.a, 10)) > 0 && <div style={{ position: "absolute", ...m(totalTapa.r), background: "#fff", opacity: 1 - prog(f, totalTapa.a, 10) }} />}
      {f >= 1070 && f < 1116 && tapaResp.w > 0 && <div style={{ position: "absolute", ...m(tapaResp), background: "#fff" }} />}
      </div>
    </div>
  );
};

const Senales: React.FC<{ f: number }> = ({ f }) => {
  const c = camAt(f);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      {VERDES.map((v, i) => {
        if (f < v.a || f >= v.fin) return null;
        const r = mapR(c, v.r); const p = prog(f, v.a, 12); const pulso = interpolate(f, [v.a, v.a + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <g key={`v${i}`}>
            <rect x={r.x - 5} y={r.y - 5} width={r.w + 10} height={r.h + 10} rx={(r.h + 10) / 2} fill="none" stroke={`rgba(${VERDE},${0.9 * p})`} strokeWidth={2} />
            <rect x={r.x - 5 - pulso * 10} y={r.y - 5 - pulso * 10} width={r.w + 10 + pulso * 20} height={r.h + 10 + pulso * 20} rx={(r.h + 10 + pulso * 20) / 2} fill="none" stroke={`rgba(${VERDE},${0.5 * (1 - pulso)})`} strokeWidth={3} />
          </g>
        );
      })}
      {HILOS.map((h, i) => {
        if (f < h.a || f >= h.fin) return null;
        // Del titular (y ≈ 470) a la altura del paso, sólo por la calle entre el titular y la ventana.
        const r = mapR(c, h.r); const p = prog(f, h.a, 20);
        const yt = Math.max(WY + 30, Math.min(WY + WH - 30, r.y + r.h / 2));
        const y0 = 470, xA = 742, xB = 762;
        const L1 = xB - xA, L2 = Math.abs(yt - y0), L3 = WX - xB, LT = L1 + L2 + L3;
        const d = `M ${xA} ${y0} H ${xB} V ${yt} H ${WX}`;
        return (
          <g key={`h${i}`}>
            <path d={d} fill="none" stroke={colors.red} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={LT} strokeDashoffset={LT * (1 - p)} />
            <circle cx={WX} cy={yt} r={4.5} fill={colors.red} opacity={p >= 0.98 ? 1 : 0} />
          </g>
        );
      })}
      {ANILLOS.map((a, i) => {
        if (f < a.a || f >= a.fin) return null;
        const r = mapR(c, a.r);
        return [0, 10].map((d) => {
          const p = interpolate(f, [a.a + d, a.a + d + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const e = 6 + 16 * p;
          return f >= a.a + d ? <rect key={`a${i}${d}`} x={r.x - e} y={r.y - e} width={r.w + 2 * e} height={r.h + 2 * e} rx={(r.h + 2 * e) / 2} fill="none" stroke={colors.red} strokeWidth={2.5} opacity={0.9 * (1 - p)} /> : null;
        });
      })}
    </svg>
  );
};

/** Titular palabra por palabra; la parte en itálica nunca sube el peso. */
const Titular: React.FC<{ f: number; a: number; t: string; e: string; size?: number; w?: number; center?: boolean }> = ({ f, a, t, e, size = 80, w = 620, center = false }) => {
  const ws = [...t.split(" ").filter(Boolean).map((x) => ({ x, i: false })), ...e.split(" ").filter(Boolean).map((x) => ({ x, i: true }))];
  return (
    <p style={{ ...T, width: w, fontSize: size, fontWeight: 300, letterSpacing: "-0.025em", lineHeight: 1.06, textAlign: center ? "center" : "left" }}>
      {ws.map((o, k) => (
        <span key={k} style={{ display: "inline-block", whiteSpace: "pre", fontStyle: o.i ? "italic" : "normal", ...entra(f, a + k * 4, 14) }}>{o.x}{k < ws.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
};
const Eyebrow: React.FC<{ f: number; a: number; t: string }> = ({ f, a, t }) => (
  <p style={{ ...T, color: colors.red, fontSize: 20, fontWeight: 500, letterSpacing: "0.12em", marginBottom: 26, ...entra(f, a, 12) }}>{t}</p>
);

const TITULOS: { a: number; b: number; t: string; e: string; eb?: string }[] = [
  { a: 112, b: 300, t: "Se lo pedís", e: "una vez." },
  { a: 304, b: 450, t: "Te confirma", e: "qué va a hacer." },
  { a: 454, b: 600, t: "Corre sola,", e: "todos los días.", eb: "TODOS LOS DÍAS · 09:00" },
  { a: 604, b: 840, t: "Lo tedioso,", e: "ya está hecho." },
  { a: 844, b: 990, t: "Un equipo que trabaja", e: "mientras atendés." },
  { a: 994, b: 1170, t: "Siempre una persona", e: "DECIDE." },
];

const Total: React.FC<{ f: number }> = ({ f }) => {
  if (f < 600 || f >= 840) return null;
  const p = prog(f, 728, 18);
  const o = 1 - prog(f, 830, 10);
  return (
    <div style={{ position: "absolute", left: 120, top: 640, width: 600, borderRadius: 22, background: colors.paper, boxShadow: SHADOW_CARD, padding: "30px 36px", boxSizing: "border-box", opacity: p * o, transform: `translateY(${(1 - p) * 20}px)` }}>
      <p style={{ ...T, color: GRIS, fontSize: 22, fontWeight: 400 }}>Total pendiente de cobro</p>
      <p style={{ ...T, color: colors.red, fontSize: 84, fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.05, marginTop: 6 }}>$ 1.117.400</p>
      <p style={{ ...T, color: GRIS, fontSize: 22, fontWeight: 300, marginTop: 8 }}>en 4 reservas directas.</p>
    </div>
  );
};

const Gancho: React.FC<{ f: number }> = ({ f }) => {
  if (f >= 105) return null;
  const o = 1 - prog(f, 95, 10);
  return (
    <div style={{ position: "absolute", left: 120, top: 330, opacity: o }}>
      <Eyebrow f={f} a={4} t="LUNES · 08:59" />
      <Titular f={f} a={12} t="¿Y si el lunes" e="ya estuviera revisado?" size={112} w={1200} />
    </div>
  );
};

const Cierre: React.FC<{ f: number }> = ({ f }) => {
  if (f < 1170) return null;
  const g = f - 1170;
  const pr = prog(g, 48, 16);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 52 }}>
      <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 104, ...entra(g, 2, 16) }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Titular f={g} a={12} t="Lo tedioso para la IA." e="" size={76} w={1400} center />
        <Titular f={g} a={26} t="" e="Lo humano, para vos." size={76} w={1400} center />
      </div>
      <div style={{ background: colors.black, borderRadius: 14, padding: "20px 34px", clipPath: `inset(0 ${(1 - pr) * 100}% 0 0 round 14px)` }}>
        <span style={{ ...T, color: colors.white, fontSize: 40, fontWeight: 400 }}>Entrá a Pxsol IA en tu PMS.</span>
      </div>
    </AbsoluteFill>
  );
};

export const PxsolIAAdopcion: React.FC = () => {
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F7F7F8" }}>
      {/* Un único halo rosa muy suave (≤16 %), quieto. */}
      <div style={{ position: "absolute", left: -500, top: 420, width: 1400, height: 1200, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,174,174,0.16), rgba(255,174,174,0))" }} />
      <Gancho f={f} />
      {TITULOS.map((t) => {
        if (f < t.a - 4 || f >= t.b) return null;
        const o = 1 - prog(f, t.b - 10, 10);
        return (
          <div key={t.a} style={{ position: "absolute", left: 120, top: t.a === 604 ? 300 : 380, opacity: o }}>
            {t.eb && <Eyebrow f={f} a={t.a} t={t.eb} />}
            <Titular f={f} a={t.a + 4} t={t.t} e={t.e} />
          </div>
        );
      })}
      <Ventana f={f} />
      <Senales f={f} />
      <Total f={f} />
      <Cierre f={f} />
    </AbsoluteFill>
  );
};

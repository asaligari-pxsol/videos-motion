import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame,
} from "remotion";
import { colors, EASE_CAM, EASE_PXS, FONT, loadFonts, SHADOW_CARD, SHADOW_WINDOW } from "./tokens";
import { centro, Lado, PasoResuelto, Rect, resolver, Video } from "./guion";
import { VIDEOS } from "./videos";
import { VITRINA } from "./vitrina";
import { PIEZAS } from "./piezas";
import { entra, PlacaView } from "./placas";
import { Foto } from "./fotos";

// ─────────────────────────────────────────────────────────────────────────────
// Formatos
// ─────────────────────────────────────────────────────────────────────────────

export type Formato = {
  id: "h" | "c";
  w: number;
  h: number;
  /** Zona donde tiene que entrar el encuadre legible, según el lado. */
  zona: (lado: Lado) => Rect;
  /** Zona para el encuadre «ventana entera». */
  full: Rect;
  sub: { bottom: number; size: number; maxW: number };
  seccion: { x: number; y: number; size: number };
};

// Márgenes de seguridad ≥6 %. La banda de abajo queda reservada al subtítulo.
export const HORIZONTAL: Formato = {
  id: "h", w: 1920, h: 1080,
  zona: (l) => l === "izq" ? { x: 116, y: 110, w: 1020, h: 760 }
    : l === "der" ? { x: 784, y: 110, w: 1020, h: 760 }
    : { x: 116, y: 110, w: 1688, h: 760 },
  full: { x: 116, y: 80, w: 1688, h: 900 },
  sub: { bottom: 70, size: 38, maxW: 1560 },
  seccion: { x: 116, y: 56, size: 26 },
};
// Vitrina del PWA (05/10/2026): la ventana ocupa el cuadro entero, sin banda de subtítulo; el
// marco redondeado lo pone el PWA. Se comporta como el 16:9 en todo lo demás.
export const VITRINA_FMT: Formato = {
  ...HORIZONTAL,
  zona: () => ({ x: 0, y: 0, w: 1920, h: 1080 }),
  full: { x: 0, y: 0, w: 1920, h: 1080 },
};
export const CUADRADO: Formato = {
  id: "c", w: 1080, h: 1080,
  zona: (l) => l === "todo" ? { x: 66, y: 120, w: 948, h: 700 } : { x: 66, y: 120, w: 948, h: 430 },
  full: { x: 40, y: 150, w: 1000, h: 620 },
  sub: { bottom: 70, size: 38, maxW: 920 },
  seccion: { x: 66, y: 50, size: 26 },
};

const UI_W = 1920;
const UI_H = 1080;
const FULL: Rect = { x: 0, y: 0, w: UI_W, h: UI_H };
/** Con capturas a 2x, 2 es el máximo sin perder nitidez. */
const MAX_S = 2;

type Cam = { s: number; cx: number; cy: number; zx: number; zy: number };

const encuadre = (r: Rect | "full", fmt: Formato, lado: Lado): Cam => {
  const rect = r === "full" ? FULL : r;
  const z = r === "full" && lado === "todo" ? fmt.full : fmt.zona(lado);
  const s = Math.min(z.w / rect.w, z.h / rect.h, MAX_S);
  return { s, cx: rect.x + rect.w / 2, cy: rect.y + rect.h / 2, zx: z.x + z.w / 2, zy: z.y + z.h / 2 };
};


const igual = (a: Cam, b: Cam) =>
  Math.abs(a.s - b.s) < 1e-4 && Math.abs(a.cx - b.cx) < 0.5 && Math.abs(a.cy - b.cy) < 0.5
  && Math.abs(a.zx - b.zx) < 0.5 && Math.abs(a.zy - b.zy) < 0.5;

// Tiempos (frames a 30 fps).
const T_FADE = 9; // transición de UI ~300 ms
const T_PANEL = 14; // drawer entrando ~470 ms
const CAM_F = 36; // reencuadre 1,2 s, como la referencia
const CUR_F = 24; // viaje del cursor

const tTrans = (p: PasoResuelto, prevImg: string | null) =>
  p.placa ? 0 : p.img === prevImg ? 0 : p.trans === "corte" ? 0 : typeof p.trans === "object" ? T_PANEL : T_FADE;

// ─────────────────────────────────────────────────────────────────────────────
// Escena
// ─────────────────────────────────────────────────────────────────────────────

type Resuelto = PasoResuelto & { imgR: string; camF: Cam; camIni: Cam; camDesde: number };

const preparar = (video: Video, fmt: Formato, personas: boolean): Resuelto[] => {
  const rs = resolver(video.pasos, personas);
  let img = rs.find((p) => p.img)?.img ?? "";
  let prev: Cam | null = null;
  let prevPlaca = true;
  let prevImg: string | null = null;
  return rs.map((p) => {
    if (p.img) img = p.img;
    const cam = encuadre(fmt.id === "c" ? p.camSqR : p.camR, fmt, p.ladoR);
    // Detrás de una placa la cámara corta: nadie la ve moverse.
    const ini = !prev || prevPlaca ? cam : prev;
    const r: Resuelto = { ...p, imgR: img, camF: cam, camIni: ini, camDesde: p.desde + tTrans(p, prevImg) };
    prev = cam;
    prevPlaca = !!p.placa;
    prevImg = img;
    return r;
  });
};

/** Avance del reencuadre del paso (0 → 1). 1 si el paso no mueve la cámara. */
const camT = (r: Resuelto, f: number) => igual(r.camIni, r.camF) ? 1 : interpolate(f, [r.camDesde, r.camDesde + CAM_F], [0, 1], {
  easing: EASE_CAM, extrapolateLeft: "clamp", extrapolateRight: "clamp",
});
type Transf = { s: number; tx: number; ty: number };

/**
 * Límite de ventana: si la ventana es más grande que el cuadro su borde no entra al cuadro; si
 * es más chica, no se sale. Continuo en el cruce (las dos ramas dan 0 cuando miden igual).
 */
const lim = (t: number, tam: number, cuadro: number) =>
  tam >= cuadro ? Math.min(0, Math.max(cuadro - tam, t)) : Math.max(0, Math.min(cuadro - tam, t));

/** Transformación final de un encuadre. Con pieza al costado (`libre`) no se limita. */
const aTransf = (c: Cam, libre: boolean, fmt: Formato): Transf => {
  const rx = c.zx - c.cx * c.s, ry = c.zy - c.cy * c.s;
  return libre ? { s: c.s, tx: rx, ty: ry } : { s: c.s, tx: lim(rx, UI_W * c.s, fmt.w), ty: lim(ry, UI_H * c.s, fmt.h) };
};

/** El rectángulo de UI que se ve en el cuadro con esa transformación. */
const visible = (t: Transf, fmt: Formato) => ({ x: -t.tx / t.s, y: -t.ty / t.s, w: fmt.w / t.s });

const Captura: React.FC<{ nombre: string; style?: React.CSSProperties }> = ({ nombre, style }) => (
  <Img src={staticFile(`cap/${nombre}.png`)} style={{ position: "absolute", left: 0, top: 0, width: UI_W, height: UI_H, ...style }} />
);

export const Escena: React.FC<{ videoId: string; fmtId: "h" | "c"; personas?: boolean; durs?: number[]; vitrina?: string }> = ({ videoId, fmtId, personas = false, vitrina }) => {
  const video = vitrina ? VITRINA[vitrina] : VIDEOS.find((v) => v.id === videoId)!;
  const fmt = vitrina ? VITRINA_FMT : fmtId === "h" ? HORIZONTAL : CUADRADO;
  const f = useCurrentFrame();
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);

  const pasos = React.useMemo(() => preparar(video, fmt, personas), [video, fmt, personas]);
  const k = Math.max(0, pasos.findIndex((p) => f >= p.desde && f < p.hasta));
  const p = pasos[k] ?? pasos[pasos.length - 1];
  const ant = k > 0 ? pasos[k - 1] : null;
  // ── Cámara ──
  // Cada extremo del reencuadre es una transformación ya resuelta (escala + posición, con el
  // límite de ventana aplicado). Entre los dos NO se interpolan centro y zoom por separado: se
  // interpola en línea recta el RECTÁNGULO VISIBLE (en px de UI). Así cada punto de la pantalla
  // se mueve en un solo sentido, sin el «amague» hacia arriba o al costado antes de acomodarse
  // que daba la versión anterior (centro lineal + zoom exponencial + límite por frame).
  const libre = p.ladoR !== "todo";
  const antLibre = ant && !ant.placa ? ant.ladoR !== "todo" : libre;
  const tC = camT(p, f);
  const noLim = libre || !!p.sinLimite;
  const antNoLim = ant && !ant.placa ? antLibre || !!ant.sinLimite : noLim;
  const a0 = aTransf(p.camIni, antNoLim, fmt), a1 = aTransf(p.camF, noLim, fmt);
  const v0 = visible(a0, fmt), v1 = visible(a1, fmt);
  const vx = v0.x + (v1.x - v0.x) * tC, vy = v0.y + (v1.y - v0.y) * tC, vw = v0.w + (v1.w - v0.w) * tC;
  const sC = fmt.w / vw;
  const tx = -vx * sC, ty = -vy * sC;
  const proj = (x: number, y: number): [number, number] => [tx + x * sC, ty + y * sC];

  // ── capas de la ventana ──
  const rel = f - p.desde;
  const cambiaImg = ant && ant.imgR !== p.imgR && !p.placa;
  let capas: React.ReactNode;
  if (!cambiaImg || p.trans === "corte") capas = <Captura nombre={p.imgR} />;
  else if (typeof p.trans === "object") {
    const pr = p.trans.panel;
    const a = interpolate(rel, [0, T_PANEL - 2], [0, 1], { easing: EASE_PXS, extrapolateRight: "clamp" });
    const dx = interpolate(rel, [0, T_PANEL], [UI_W - pr.x, 0], { easing: EASE_PXS, extrapolateRight: "clamp" });
    capas = (
      <>
        <Captura nombre={ant!.imgR} />
        <Captura nombre={p.imgR} style={{ opacity: a, clipPath: `inset(0 ${UI_W - pr.x}px 0 0)` }} />
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${dx}px)` }}>
          <Captura nombre={p.imgR} style={{ clipPath: `inset(${pr.y}px 0 ${UI_H - pr.y - pr.h}px ${pr.x}px)` }} />
        </div>
      </>
    );
  } else {
    const a = interpolate(rel, [0, T_FADE], [0, 1], { easing: EASE_PXS, extrapolateRight: "clamp" });
    capas = (
      <>
        <Captura nombre={ant!.imgR} />
        <Captura nombre={p.imgR} style={{ opacity: a }} />
      </>
    );
  }

  const ventana = (
    <div style={{
      position: "absolute", left: 0, top: 0, width: UI_W, height: UI_H, transformOrigin: "0 0",
      transform: `translate(${tx}px, ${ty}px) scale(${sC})`,
      borderRadius: vitrina ? 0 : 18, overflow: "hidden", boxShadow: vitrina ? "none" : SHADOW_WINDOW, background: "#0A0A0A",
    }}>
      {capas}
    </div>
  );

  // En el cuadrado, con pieza abajo, la ventana se recorta al borde de su zona: la pieza nunca
  // queda encima de la interfaz.
  // El recorte entra y sale fundido con el reencuadre, no de golpe.
  const pesoCorte = libre ? (antLibre ? 1 : tC) : (antLibre ? 1 - tC : 0);
  const corteMax = fmt.h - (fmt.zona("izq").y + fmt.zona("izq").h + 24);
  const corte = fmt.id === "c" ? corteMax * pesoCorte : 0;
  // En 16:9, con foto al costado, la ventana se recorta en el borde de su zona (esquinas
  // redondeadas): la foto nunca queda encima de la interfaz. También fundido con el reencuadre.
  // Las piezas que ocupan un lado entero (el celular del Web Check-in) recortan la ventana igual que una foto.
  const recortaLado = (q?: Resuelto | null) => !!q && !q.placa && (!!q.foto || q.pieza === "celular");
  const esFoto = recortaLado(p), antFoto = recortaLado(ant);
  const pesoFoto = esFoto ? (antFoto ? 1 : tC) : (antFoto ? 1 - tC : 0);
  const ladoFoto = (esFoto ? p.ladoR : ant?.ladoR) ?? "der";
  // El corte cae en el borde natural del bloque que el paso muestra (el lado del rectángulo de
  // cámara): así nunca corta un texto al medio. Nunca invade el panel de la foto.
  const rectF = (esFoto ? p.camR : ant?.camR) ?? "full";
  const rF = rectF === "full" ? { x: 0, y: 0, w: UI_W, h: UI_H } : rectF;
  const zF = fmt.zona(ladoFoto === "izq" ? "izq" : "der");
  const bordeIzq = Math.max(zF.x - 40, rF.x * sC + tx - 14);
  const bordeDer = Math.min(zF.x + zF.w + 40, (rF.x + rF.w) * sC + tx + 14);
  const izq = fmt.id === "h" && ladoFoto === "der" ? Math.max(0, bordeIzq) * pesoFoto : 0;
  const der = fmt.id === "h" && ladoFoto === "izq" ? Math.max(0, fmt.w - bordeDer) * pesoFoto : 0;
  const recorta = corte > 0.5 || izq > 0.5 || der > 0.5;
  const ventanaFinal = recorta
    ? <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${der}px ${corte}px ${izq}px round ${izq > 0.5 || der > 0.5 ? 18 : 0}px)` }}>{ventana}</div>
    : ventana;

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${colors.lightBlue} 0%, ${colors.white} 70%)`, fontFamily: FONT, overflow: "hidden" }}>
      {ventanaFinal}
      <Piezas pasos={pasos} f={f} fmt={fmt} proj={proj} s={sC} />
      <Fotos pasos={pasos} f={f} fmt={fmt} />
      <Foco p={p} f={f} fmt={fmt} proj={proj} s={sC} />
      <Cursor pasos={pasos} f={f} proj={proj} loop={!!vitrina} />
      <Seccion pasos={pasos} f={f} fmt={fmt} />
      {video.subEnPantalla !== false && <Subtitulo pasos={pasos} f={f} fmt={fmt} />}
      <Titular pasos={pasos} f={f} fmt={fmt} />
      <Placas pasos={pasos} f={f} fmt={fmt} personas={personas} />
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Cursor
// ─────────────────────────────────────────────────────────────────────────────

const Cursor: React.FC<{ pasos: Resuelto[]; f: number; proj: (x: number, y: number) => [number, number]; loop?: boolean }> = ({ pasos, f, proj, loop }) => {
  // Puntos de llegada: [frame, x, y, click]
  const kf: [number, number, number, boolean][] = [];
  for (const p of pasos) {
    if (!p.cur) continue;
    const [x, y] = centro(p.cur);
    kf.push([p.desde + (p.curAt ?? p.dur - 8), x, y, !!p.click]);
  }
  const actual = pasos.find((p) => f >= p.desde && f < p.hasta);
  if (!kf.length || !actual || actual.placa) return null;
  // Durante una pieza complementaria sin acción el cursor se va (fundido de 8 frames) para no
  // posarse sobre la pieza, y vuelve igual al paso siguiente.
  const oculto = (q: Resuelto | undefined) => !!q && (!!q.pieza || !!q.foto) && !q.cur;
  const ia = pasos.indexOf(actual);
  let fade = 1;
  if (oculto(actual)) fade = oculto(pasos[ia - 1]) ? 0 : interpolate(f - actual.desde, [0, 8], [1, 0], { extrapolateRight: "clamp" });
  else if (oculto(pasos[ia - 1])) fade = interpolate(f - actual.desde, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  if (fade <= 0) return null;
  let x = 1500, y = 760;
  const sig = kf.findIndex((k) => k[0] > f);
  const prevK = sig === -1 ? kf[kf.length - 1] : sig > 0 ? kf[sig - 1] : null;
  if (prevK) { x = prevK[1]; y = prevK[2]; }
  if (sig !== -1) {
    const [t1, x1, y1] = kf[sig];
    const t0 = t1 - CUR_F;
    if (f >= t0) {
      const t = interpolate(f, [t0, t1], [0, 1], { easing: EASE_CAM });
      // Leve arco: la mano no viaja en línea recta.
      const ox = x, oy = y;
      x = ox + (x1 - ox) * t;
      y = oy + (y1 - oy) * t - Math.sin(Math.PI * t) * Math.min(40, Math.hypot(x1 - ox, y1 - oy) * 0.08);
    }
  }
  // Aparece sólo después de la primera placa, con un fundido corto.
  const primero = pasos.find((p) => !p.placa)!;
  // En loop (vitrina) siempre visible: el último cuadro empalma con el primero.
  const vis = loop ? 1 : interpolate(f, [primero.desde + 6, primero.desde + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ultimoClick = [...kf].reverse().find((k) => k[3] && k[0] <= f);
  const dc = ultimoClick ? f - ultimoClick[0] : 99;
  const esc = dc >= 0 && dc < 8 ? interpolate(dc, [0, 3, 8], [1, 0.82, 1]) : 1;
  const [sx, sy] = proj(x, y);
  return (
    <svg width={40} height={40} viewBox="0 0 24 24" style={{
      position: "absolute", left: sx - 6, top: sy - 3, opacity: vis * fade, transform: `scale(${esc})`, transformOrigin: "6px 3px",
      filter: "drop-shadow(0 2px 3px rgba(0,0,23,0.35))",
    }}>
      <path d="M4 2.5 L4 19.5 L8.6 15.4 L11.6 21.8 L14.4 20.5 L11.5 14.3 L17.6 14 Z" fill="#fff" stroke="#1A1A1A" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Subtítulo — la caja de resalte (grafito, texto blanco) que se dibuja por clip-path.
// ─────────────────────────────────────────────────────────────────────────────

type Tramo = { desde: number; hasta: number; v: string };
const tramos = (pasos: Resuelto[], key: (p: Resuelto) => string | null): Tramo[] => {
  const out: Tramo[] = [];
  for (const p of pasos) {
    const v = key(p);
    const last = out[out.length - 1];
    if (v && last && last.v === v && last.hasta === p.desde) last.hasta = p.hasta;
    else if (v) out.push({ desde: p.desde, hasta: p.hasta, v });
  }
  return out;
};

const Subtitulo: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato }> = ({ pasos, f, fmt }) => {
  const ts = React.useMemo(() => tramos(pasos, (p) => p.subR), [pasos]);
  const t = ts.find((x) => f >= x.desde && f < x.hasta);
  if (!t) return null;
  const abre = interpolate(f, [t.desde + 4, t.desde + 20], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cierra = interpolate(f, [t.hasta - 7, t.hasta], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: fmt.sub.bottom, display: "flex", justifyContent: "center" }}>
      <div style={{
        maxWidth: fmt.sub.maxW, background: colors.black, color: "#fff", fontSize: fmt.sub.size, fontWeight: 400,
        lineHeight: 1.3, padding: "0.32em 0.6em", borderRadius: 8, textAlign: "center",
        clipPath: `inset(0 ${(1 - abre) * 100}% 0 0 round 8px)`, opacity: cierra, letterSpacing: "-0.005em",
      }}>
        {t.v}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Foco (05/10/2026): la pantalla queda entera; el resto se oscurece y el módulo se levanta
// agrandado sobre la ventana, dentro de la zona del lado. Nunca corta la interfaz.
// ─────────────────────────────────────────────────────────────────────────────

const Foco: React.FC<{ p: Resuelto; f: number; fmt: Formato; proj: (x: number, y: number) => [number, number]; s: number }> = ({ p, f, fmt, proj, s }) => {
  const r = p.foco;
  if (!r || p.placa) return null;
  const rel = f - p.desde;
  // Sube y vuelve a su lugar (no se funde): si el paso tiene clic, vuelve antes, así el cursor
  // toca el botón real.
  const fin = p.click ? [p.hasta - 38, p.hasta - 20] : [p.hasta - 24, p.hasta - 4];
  const a = interpolate(rel, [18, 40], [0, 1], { easing: EASE_CAM, extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    * interpolate(f, fin, [1, 0], { easing: EASE_CAM, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z = fmt.zona(p.ladoR);
  const kMax = Math.min(MAX_S / s, (z.w * 0.94) / (r.w * s), (z.h * 0.9) / (r.h * s), 1.9);
  const k = 1 + (Math.max(1, kMax) - 1) * a;
  const [x0, y0] = proj(r.x, r.y);
  const W = r.w * s * k, H = r.h * s * k;
  const c0x = x0 + (r.w * s) / 2, c0y = y0 + (r.h * s) / 2;
  const Wf = r.w * s * Math.max(1, kMax), Hf = r.h * s * Math.max(1, kMax);
  const c1x = Math.min(Math.max(c0x, z.x + Wf / 2), z.x + z.w - Wf / 2);
  const c1y = Math.min(Math.max(c0y, z.y + Hf / 2), z.y + z.h - Hf / 2);
  const cx = c0x + (c1x - c0x) * a, cy = c0y + (c1y - c0y) * a;
  const [wx, wy] = proj(0, 0);
  const sombra = a;
  return (
    <>
      <div style={{ position: "absolute", left: wx, top: wy, width: UI_W * s, height: UI_H * s, borderRadius: 18 * s, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: x0 - wx, top: y0 - wy, width: r.w * s, height: r.h * s, borderRadius: 10, boxShadow: `0 0 0 6000px rgba(0,0,23,${0.34 * sombra})` }} />
      </div>
      <div style={{
        position: "absolute", left: cx - W / 2, top: cy - H / 2, width: W, height: H, overflow: "hidden", borderRadius: 14,
        boxShadow: sombra > 0.01 ? SHADOW_WINDOW : "none", background: "#fff",
        opacity: interpolate(rel, [14, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}>
        <Img src={staticFile(`cap/${p.imgR}.png`)} style={{ position: "absolute", width: UI_W * s * k, height: UI_H * s * k, left: -r.x * s * k, top: -r.y * s * k }} />
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Titular de venta (05/10/2026): sin locución, el mensaje lo lleva el texto al costado.
// Pesos Light/Regular con énfasis en itálica. Sin renglón rojo arriba («muy IA»).
// ─────────────────────────────────────────────────────────────────────────────

const Titular: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato }> = ({ pasos, f, fmt }) => {
  const ts = React.useMemo(() => tramos(pasos, (p) => p.titR ? JSON.stringify([p.titR, p.ladoR]) : null), [pasos]);
  const t = ts.find((x) => f >= x.desde && f < x.hasta);
  if (!t || fmt.id !== "h") return null;
  const [tit, lado] = JSON.parse(t.v) as [{ k?: string; t: string; e?: string }, Lado];
  const g = f - t.desde;
  const sale = interpolate(f, [t.hasta - 9, t.hasta], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const x = lado === "izq" ? 1200 : 116;
  return (
    <div style={{ position: "absolute", left: x, top: 0, width: 600, height: fmt.h, display: "flex", flexDirection: "column", justifyContent: "center", opacity: sale }}>
      {tit.k && <div style={{ ...entra(g, 4), fontSize: 30, color: colors.gray, fontWeight: 400, marginBottom: 20, letterSpacing: "0.02em" }}>{tit.k}</div>}
      <div style={{ ...entra(g, 8), fontSize: 64, fontWeight: 300, color: colors.black, lineHeight: 1.08, letterSpacing: "-0.02em" }}>{tit.t}</div>
      {tit.e && <div style={{ ...entra(g, 14), fontSize: 64, fontWeight: 300, fontStyle: "italic", color: colors.black, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{tit.e}</div>}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Rótulo de sección
// ─────────────────────────────────────────────────────────────────────────────

const Seccion: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato }> = ({ pasos, f, fmt }) => {
  const ts = React.useMemo(() => tramos(pasos, (p) => p.seccionR), [pasos]);
  const t = ts.find((x) => f >= x.desde && f < x.hasta);
  if (!t) return null;
  const a = interpolate(f, [t.desde, t.desde + 15], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b = interpolate(f, [t.hasta - 8, t.hasta], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", left: fmt.seccion.x, top: fmt.seccion.y, background: colors.paper, color: colors.black,
      fontSize: fmt.seccion.size, fontWeight: 400, padding: "10px 20px", borderRadius: 12, boxShadow: SHADOW_CARD,
      opacity: a * b, transform: `translateY(${(1 - a) * -10}px)`,
    }}>
      {t.v}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Piezas complementarias y placas
// ─────────────────────────────────────────────────────────────────────────────

const Piezas: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato; proj: (x: number, y: number) => [number, number]; s: number }> = ({ pasos, f, fmt, proj, s }) => {
  const ts = React.useMemo(() => tramos(pasos, (p) => p.pieza ?? null), [pasos]);
  const t = ts.find((x) => f >= x.desde && f < x.hasta);
  if (!t) return null;
  const P = PIEZAS[t.v];
  if (!P) throw new Error(`No existe la pieza «${t.v}»`);
  return <P f={f - t.desde} len={t.hasta - t.desde} fmt={fmt} proj={proj} s={s} />;
};

const Fotos: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato }> = ({ pasos, f, fmt }) => {
  const ts = React.useMemo(() => tramos(pasos, (p) => p.foto ? `${p.foto.k}|${p.ladoR}` : null), [pasos]);
  const t = ts.find((x) => f >= x.desde && f < x.hasta);
  if (!t) return null;
  const [k, lado] = t.v.split("|");
  return <Foto k={k} ladoUI={lado as "izq" | "der"} f={f - t.desde} len={t.hasta - t.desde} fmt={fmt} />;
};

const Placas: React.FC<{ pasos: Resuelto[]; f: number; fmt: Formato; personas: boolean }> = ({ pasos, f, fmt, personas }) => {
  const i = pasos.findIndex((p) => f >= p.desde && f < p.hasta);
  const p = pasos[i];
  if (!p?.placa) return null;
  const antPlaca = i > 0 && !!pasos[i - 1].placa;
  const sigPlaca = i < pasos.length - 1 && !!pasos[i + 1].placa;
  const esPrimero = i === 0;
  const esUltimo = i === pasos.length - 1;
  const a = esPrimero || antPlaca ? 1 : interpolate(f - p.desde, [0, 12], [0, 1], { easing: EASE_PXS, extrapolateRight: "clamp" });
  const b = esUltimo || sigPlaca ? 1 : interpolate(f, [p.hasta - 12, p.hasta], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ background: colors.white, opacity: Math.min(a, b) }}>
      <PlacaView placa={p.placa} f={f - p.desde} len={p.dur} fmt={fmt} personas={personas} />
    </AbsoluteFill>
  );
};

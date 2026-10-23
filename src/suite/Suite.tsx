// Video «Suite de marketing de PXSOL» (07/10/2026). Nace del de Studio (src/studio/Studio.tsx) con
// la devolución: es para la campaña paraguas, no para Studio (Studio es SÓLO Ads), así que
// arranca presentando la suite y muestra el recorrido ADS → REDES → MYLINKS → WEB Y MOTOR, con un
// puente entre herramienta y herramienta que dice qué aporta cada una y cómo lleva a la siguiente.
// Guion: docs/GUION-SUITE.md. 16:9, 4K (render con --scale=2), SIN voz en off.
//
// Mismo lenguaje que Studio (aprobado): fondo #F9F9F9 liso, Work Sans Light con énfasis en
// itálica, «modo guía» sobre las pantallas reales (public/cap/studio-*.png y suite-*.png, hotel
// renombrado a «Hotel Bahía Serena»). Logos de Meta y Google: los oficiales, los dos con nombre.
//
// Copy de la campaña paraguas de verano (07/10): «El verano no avisa» · «Preparate para la
// temporada de verano» · «Impulsá las reservas de tu hotel con IA». Lo de IA, sólo donde la ficha
// de Nexus lo respalda (Ads: audiencias y creatividades; Redes: piezas generadas con IA).
//
// Música a 120 bpm: 1 compás = 60 frames. Todo cambio de escena y cada guía cae en un compás.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CalendarDays, Globe, Link2, Megaphone, Search } from "lucide-react";
import { EASE_PXS, FONT, SHADOW_CARD, SHADOW_WINDOW, colors, loadFonts } from "../tokens";

const INK = colors.ink;
const GRIS = colors.gray;
const ADS = "#3CAEE7"; // --prod-ads: sólo en la cápsula de Ads
export const SUITE_TOTAL = 4320;

type R = { x: number; y: number; w: number; h: number };
type Guia = { desde: number; r: R; t: string; e: string; img?: string };

// ── Animación ────────────────────────────────────────────────────────────────
const prog = (f: number, a: number, d = 15) => interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_PXS });
const salida = (f: number, fin: number, d = 10) => interpolate(f, [fin - d, fin], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** Entrada de un elemento: fundido + 16 px hacia arriba. Después queda quieto. */
const entra = (f: number, a: number, d = 15): React.CSSProperties => {
  const p = prog(f, a, d);
  return { opacity: p, transform: `translateY(${(1 - p) * 16}px)` };
};

const T: React.CSSProperties = { fontFamily: FONT, color: INK, margin: 0 };

/** Titular palabra por palabra. `e` va en itálica (el énfasis nunca sube el peso). */
const Palabras: React.FC<{ f: number; a: number; t?: string; e?: string; size: number; paso?: number; peso?: number; align?: "center" | "left"; color?: string }> = ({ f, a, t = "", e = "", size, paso = 5, peso = 300, align = "center", color = INK }) => {
  const ws = [...t.split(" ").filter(Boolean).map((w) => ({ w, i: false })), ...e.split(" ").filter(Boolean).map((w) => ({ w, i: true }))];
  return (
    <p style={{ ...T, color, fontSize: size, fontWeight: peso, letterSpacing: "-0.02em", lineHeight: 1.12, textAlign: align }}>
      {ws.map((x, k) => (
        <span key={k} style={{ display: "inline-block", whiteSpace: "pre", fontStyle: x.i ? "italic" : "normal", ...entra(f, a + k * paso, 14) }}>
          {x.w}{k < ws.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
};

const Capsula: React.FC<{ icono: React.ReactNode; texto: string; fondo: string; style?: React.CSSProperties }> = ({ icono, texto, fondo, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14, height: 64, padding: "0 28px 0 22px", borderRadius: 100, background: fondo, ...style }}>
    {icono}
    <span style={{ ...T, color: colors.white, fontSize: 28, fontWeight: 400 }}>{texto}</span>
  </div>
);
const ic = (C: typeof Search, s = 28, c: string = colors.white) => <C size={s} color={c} strokeWidth={1.8} />;

// ── Escena 1 · el gancho ─────────────────────────────────────────────────────
const CONSULTA = "hotel bahía serena precio";
const Gancho: React.FC<{ f: number }> = ({ f }) => {
  const a1 = salida(f, 60, 8);
  const typed = Math.max(0, Math.min(CONSULTA.length, Math.floor((f - 70) / 1.8)));
  const otas = ["booking", "expedia", "despegar"];
  return (
    <AbsoluteFill>
      {f < 60 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: a1 }}>
          {/* Campaña paraguas de verano (07/10): «El verano no avisa». */}
          <Palabras f={f} a={4} t="El verano" size={132} paso={7} />
          <Palabras f={f} a={20} e="no avisa." size={132} paso={7} />
        </AbsoluteFill>
      )}
      {f >= 60 && (
        <AbsoluteFill style={{ alignItems: "center" }}>
          <div style={{ position: "absolute", top: 110, width: "100%" }}><Palabras f={f} a={62} t="Tu huésped ya te busca en Google…" size={64} /></div>
          <div style={{ position: "absolute", top: 240, width: 1100, height: 116, borderRadius: 100, background: colors.paper, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", gap: 26, padding: "0 44px", ...entra(f, 64, 15) }}>
            {ic(Search, 40, GRIS)}
            <span style={{ ...T, fontSize: 46, fontWeight: 300 }}>
              {CONSULTA.slice(0, typed)}
              {f < 118 && <span style={{ display: "inline-block", width: 3, height: 52, background: INK, marginLeft: 4, verticalAlign: "middle" }} />}
            </span>
          </div>
          <div style={{ position: "absolute", top: 410, display: "flex", gap: 36 }}>
            {otas.map((o, k) => (
              <div key={o} style={{ display: "flex", flexDirection: "column", alignItems: "center", ...entra(f, 120 + k * 15) }}>
                <span style={{ ...T, color: GRIS, fontSize: 24, fontWeight: 400, marginBottom: -6 }}>Patrocinado</span>
                <Img src={staticFile(`terceros/tarjeta-${o}.png`)} style={{ width: 400 }} />
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", top: 800, width: "100%" }}><Palabras f={f} a={180} t="…y termina reservando" e="por la OTA." size={72} /></div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ── Escena 2 · portada ───────────────────────────────────────────────────────
const CAPS = {
  ads: (s?: React.CSSProperties) => <Capsula icono={ic(Megaphone)} texto="Ads" fondo={ADS} style={s} />,
  rrss: (s?: React.CSSProperties) => <Capsula icono={ic(CalendarDays)} texto="Redes Sociales" fondo={colors.black} style={s} />,
  links: (s?: React.CSSProperties) => <Capsula icono={ic(Link2)} texto="MyLinks" fondo={colors.black} style={s} />,
  web: (s?: React.CSSProperties) => <Capsula icono={ic(Globe)} texto="Web y motor" fondo={colors.black} style={s} />,
};
// ── El mapa de la suite: las cuatro herramientas en fila, unidas por una línea ─────────────────
// Se usa en la portada (se arma), en cada puente (se enciende la siguiente) y en el repaso.
const NODOS: { k: string; fondo: string; icono: typeof Search; texto: string }[] = [
  { k: "ads", fondo: ADS, icono: Megaphone, texto: "Ads" },
  { k: "rrss", fondo: colors.black, icono: CalendarDays, texto: "Redes Sociales" },
  { k: "links", fondo: colors.black, icono: Link2, texto: "MyLinks" },
  { k: "web", fondo: colors.black, icono: Globe, texto: "Web y motor" },
];
const SLOT = 380, SG = 60, MX0 = (1920 - (4 * SLOT + 3 * SG)) / 2;
const cx = (i: number) => MX0 + i * (SLOT + SG) + SLOT / 2;
/** `on[i]`: 0→1 cuánto está encendido el nodo i (apagado = contorno gris). `linea`: 0→3, hasta dónde
 *  llega la línea llena. `aparece[i]`: frame de entrada de cada nodo (para la portada). */
const Mapa: React.FC<{ f: number; top: number; on: number[]; linea: number; aparece?: number[] }> = ({ f, top, on, linea, aparece }) => (
  <div style={{ position: "absolute", top, left: 0, width: 1920, height: 64 }}>
    {[0, 1, 2].map((i) => {
      const x0 = cx(i), x1 = cx(i + 1), lleno = Math.max(0, Math.min(1, linea - i));
      const vis = aparece ? prog(f, aparece[i + 1], 15) : 1;
      return (
        <div key={i} style={{ position: "absolute", left: x0, top: 31, width: (x1 - x0) * vis, height: 2, background: "#D5D7DE" }}>
          <div style={{ width: `${lleno * 100}%`, height: 2, background: INK }} />
        </div>
      );
    })}
    {NODOS.map((n, i) => {
      const o = on[i] ?? 0;
      const st = aparece ? entra(f, aparece[i]) : {};
      return (
        <div key={n.k} style={{ position: "absolute", left: cx(i), top: 0, transform: "translateX(-50%)" }}>
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 14, height: 64, padding: "0 28px 0 22px", borderRadius: 100, background: colors.white, boxShadow: "inset 0 0 0 2px #D5D7DE", whiteSpace: "nowrap", ...st }}>
            {ic(n.icono, 28, GRIS)}
            <span style={{ ...T, color: GRIS, fontSize: 28, fontWeight: 400 }}>{n.texto}</span>
            <div style={{ position: "absolute", inset: 0, borderRadius: 100, background: n.fondo, display: "flex", alignItems: "center", gap: 14, padding: "0 28px 0 22px", opacity: o }}>
              {ic(n.icono)}
              <span style={{ ...T, color: colors.white, fontSize: 28, fontWeight: 400 }}>{n.texto}</span>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

// ── Escena 2 · portada: la suite y el recorrido completo ─────────────────────────────────────
const Portada: React.FC<{ f: number }> = ({ f }) => {
  const ap = [60, 75, 90, 105]; // corcheas: cada nodo es una nota de la música
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 200, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 22, ...entra(f, 2) }}>
        <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 58 }} />
        <span style={{ ...T, fontSize: 52, fontWeight: 300, color: GRIS }}>Suite de marketing</span>
      </div>
      <div style={{ position: "absolute", top: 330, width: "100%" }}>
        <Palabras f={f} a={14} t="Preparate para" e="la temporada de verano." size={92} />
      </div>
      <Mapa f={f} top={600} on={ap.map((x) => prog(f, x + 6, 12))} linea={3 * prog(f, ap[1], ap[3] - ap[1] + 10)} aparece={ap} />
      <div style={{ position: "absolute", top: 780, width: "100%" }}>
        <Palabras f={f} a={160} t="Cuatro herramientas que trabajan" e="juntas." size={56} />
      </div>
    </AbsoluteFill>
  );
};

// ── Puentes: qué aportó la herramienta y cómo lleva a la siguiente ───────────────────────────
// Primer renglón con la herramienta que termina encendida; la línea avanza y, justo en el compás 1
// (frame 60), se enciende la siguiente; segundo renglón, qué hace ésa.
const Puente: React.FC<{ f: number; de: number; a1: [string, string]; a2: [string, string] }> = ({ f, de, a1, a2 }) => {
  const on = NODOS.map((_, i) => (i <= de ? 1 : i === de + 1 ? prog(f, 60, 12) : 0));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 300, width: "100%" }}><Palabras f={f} a={4} t={a1[0]} e={a1[1]} size={72} /></div>
      <Mapa f={f} top={508} on={on} linea={de + prog(f, 46, 14)} />
      <div style={{ position: "absolute", top: 660, width: "100%" }}><Palabras f={f} a={66} t={a2[0]} e={a2[1]} size={72} /></div>
    </AbsoluteFill>
  );
};

// ── Repaso: el recorrido completo ────────────────────────────────────────────────────────────
const Repaso: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", top: 300, width: "100%" }}><Palabras f={f} a={4} t="Cuatro herramientas," e="un solo recorrido." size={84} /></div>
    <Mapa f={f} top={540} on={[1, 1, 1, 1]} linea={3} />
    <div style={{ position: "absolute", top: 680, width: "100%" }}><Palabras f={f} a={50} t="Del primer clic" e="a la reserva directa." size={56} /></div>
  </AbsoluteFill>
);

// ── Escena 3 · el recorrido del huésped (propuesta comercial Studio, Q3-2026) ──
const ETAPAS = [
  { n: "01", t: "Inspiración", q: "glamping en la costa" },
  { n: "02", t: "Comparación", q: "hotel boutique frente al mar" },
  { n: "03", t: "Verificación", q: "hotel bahía serena precio" },
  { n: "04", t: "Post-reserva", q: "check in hotel bahía serena" },
];
const Recorrido: React.FC<{ f: number }> = ({ f }) => {
  const W = 400, G = 26, X0 = (1920 - (4 * W + 3 * G)) / 2;
  const k1 = salida(f, 240, 10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 120, width: "100%" }}>
        {f < 240 ? <div style={{ opacity: k1 }}><Palabras f={f} a={4} t="Tu huésped no decide" e="en un solo momento." size={68} /></div>
          : <Palabras f={f} a={242} t="Meta genera la demanda." e="Google la captura." size={68} />}
      </div>
      {ETAPAS.map((s, k) => (
        <div key={s.n} style={{ position: "absolute", left: X0 + k * (W + G), top: 340, width: W, height: 290, borderRadius: 20, background: colors.paper, boxShadow: SHADOW_CARD, padding: "34px 32px", boxSizing: "border-box", display: "flex", flexDirection: "column", ...entra(f, k * 60, 15) }}>
          <span style={{ ...T, fontSize: 24, color: GRIS, fontWeight: 400 }}>{s.n}</span>
          <span style={{ ...T, fontSize: 44, fontWeight: 400, marginTop: 10 }}>{s.t}</span>
          <span style={{ ...T, marginTop: "auto", alignSelf: "flex-start", fontSize: 26, fontStyle: "italic", fontWeight: 300, background: "#F1F2F6", borderRadius: 14, padding: "12px 18px", lineHeight: 1.25 }}>«{s.q}»</span>
        </div>
      ))}
      {/* Quién trabaja cada etapa: Meta la de inspiración; Google, comparación y verificación.
          Los dos con su logo oficial con nombre (07/10: «Google escrito como texto queda raro»). */}
      <div style={{ position: "absolute", top: 676, left: X0, width: W, display: "flex", justifyContent: "center", ...entra(f, 252) }}>
        <div style={{ height: 76, padding: "0 30px", borderRadius: 100, background: colors.paper, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={staticFile("terceros/meta-lockup.png")} style={{ height: 28 }} />
          <span style={{ ...T, fontSize: 26, color: GRIS, fontStyle: "italic", fontWeight: 300 }}>genera</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 676, left: X0 + W + G, width: 2 * W + G, display: "flex", justifyContent: "center", ...entra(f, 266) }}>
        <div style={{ height: 76, padding: "0 30px", borderRadius: 100, background: colors.paper, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={staticFile("terceros/google.svg")} style={{ height: 34, marginTop: 6 }} />
          <span style={{ ...T, fontSize: 26, color: GRIS, fontStyle: "italic", fontWeight: 300 }}>captura</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Modo guía sobre una pantalla real ────────────────────────────────────────
const WX = 84, WY = 236, WW = 1250, K = WW / 1920, WH = 1080 * K;
const GX = WX + WW + 56, GW = 1920 - GX - 84;

const Ventana: React.FC<{ f: number; imgs: { img: string; desde: number }[]; guias: Guia[]; entraEn: number }> = ({ f, imgs, guias, entraEn }) => {
  const pe = prog(f, entraEn, 18);
  // Guía activa e interpolación del recuadro entre una y otra (14 frames; después, quieto).
  const i = guias.reduce((acc, g, k) => (f >= g.desde ? k : acc), -1);
  const g = guias[Math.max(i, 0)];
  const prev = guias[Math.max(i - 1, 0)];
  const pm = i <= 0 ? 1 : prog(f, g.desde, 14);
  const r = { x: prev.r.x + (g.r.x - prev.r.x) * pm, y: prev.r.y + (g.r.y - prev.r.y) * pm, w: prev.r.w + (g.r.w - prev.r.w) * pm, h: prev.r.h + (g.r.h - prev.r.h) * pm };
  const velo = i < 0 ? 0 : prog(f, guias[0].desde, 14);
  const PAD = 8;
  return (
    <>
      <div style={{ position: "absolute", left: WX, top: WY, width: WW, height: WH, borderRadius: 16, overflow: "hidden", boxShadow: SHADOW_WINDOW, background: "#000", opacity: pe, transform: `scale(${0.97 + 0.03 * pe})` }}>
        {imgs.map((im, k) => {
          const o = k === 0 ? 1 : prog(f, im.desde, 9);
          return o > 0 ? <Img key={im.img} src={staticFile(`cap/${im.img}.png`)} style={{ position: "absolute", inset: 0, width: WW, height: WH, opacity: o }} /> : null;
        })}
        {velo > 0 && (
          <div style={{
            position: "absolute", left: (r.x - PAD) * K, top: (r.y - PAD) * K, width: (r.w + 2 * PAD) * K, height: (r.h + 2 * PAD) * K, borderRadius: 10,
            boxShadow: `0 0 0 3000px rgba(0,0,23,${0.5 * velo})`, outline: `3px solid rgba(210,10,17,${velo})`, outlineOffset: 0,
          }} />
        )}
      </div>
      {guias.map((gg, k) => {
        const fin = guias[k + 1]?.desde ?? 1e9;
        if (f < gg.desde || f >= fin) return null;
        const o = salida(f, fin, 8);
        const cy = WY + (gg.r.y + gg.r.h / 2) * K;
        const top = Math.max(WY, Math.min(WY + WH - 300, cy - 150));
        return (
          <div key={k} style={{ position: "absolute", left: GX, top, width: GW, borderRadius: 20, background: colors.paper, boxShadow: SHADOW_CARD, padding: "34px 34px 38px", boxSizing: "border-box", opacity: o }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, ...entra(f, gg.desde + 12, 12) }}>
              <span style={{ width: 46, height: 46, borderRadius: 100, background: colors.red, color: colors.white, fontFamily: FONT, fontSize: 24, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center" }}>{k + 1}</span>
              <span style={{ ...T, fontSize: 22, color: GRIS }}>de {guias.length}</span>
            </div>
            <div style={{ marginTop: 22 }}><Palabras f={f} a={gg.desde + 16} t={gg.t} e={gg.e} size={46} paso={3} align="left" /></div>
          </div>
        );
      })}
    </>
  );
};

const Cabecera: React.FC<{ f: number; cap: React.ReactNode; t: string; e: string }> = ({ f, cap, t, e }) => (
  <div style={{ position: "absolute", left: WX, top: 92, display: "flex", alignItems: "center", gap: 28 }}>
    <div style={entra(f, 2)}>{cap}</div>
    <Palabras f={f} a={8} t={t} e={e} size={56} paso={4} align="left" />
  </div>
);

const ESC4: Guia[] = [
  { desde: 60, r: { x: 152, y: 224, w: 420, h: 146 }, t: "Cuánto invertiste", e: "en Google y Meta." },
  { desde: 180, r: { x: 1024, y: 224, w: 418, h: 146 }, t: "Cuántas reservas", e: "volvieron." },
  { desde: 300, r: { x: 1650, y: 418, w: 150, h: 380 }, t: "Qué campaña", e: "rinde más." },
  { desde: 420, r: { x: 142, y: 404, w: 1248, h: 396 }, t: "Cada paso del huésped,", e: "medido." },
  { desde: 540, r: { x: 1410, y: 404, w: 480, h: 396 }, t: "De dónde llega", e: "tu tráfico." },
];
const ESC6: Guia[] = [
  { desde: 120, r: { x: 1500, y: 344, w: 390, h: 206 }, t: "Conectá Instagram", e: "y Facebook." },
  { desde: 240, r: { x: 1300, y: 338, w: 180, h: 44 }, t: "Creá y programá", e: "tus publicaciones." },
  { desde: 360, r: { x: 140, y: 398, w: 1342, h: 262 }, t: "Mirá qué sale", e: "y cuándo." },
  { desde: 480, r: { x: 140, y: 688, w: 1342, h: 266 }, t: "Qué funcionó", e: "en cada red." },
];
const ESC7: Guia[] = [
  { desde: 120, r: { x: 932, y: 174, w: 530, h: 52 }, t: "Un solo link", e: "para tu bio." },
  { desde: 240, r: { x: 142, y: 578, w: 1250, h: 170 }, t: "Que reserven", e: "directo desde ahí." },
  { desde: 360, r: { x: 1526, y: 168, w: 356, h: 566 }, t: "Así lo ve", e: "tu huésped." },
  { desde: 480, r: { x: 398, y: 650, w: 92, h: 345 }, t: "Cuántos clics", e: "trae cada uno." },
];

// Web y motor (rects de public/cap/suite.json, en px de UI)
const ESC_WEB: Guia[] = [
  { desde: 60, r: { x: 300, y: 715, w: 1320, h: 78 }, t: "Tu huésped busca", e: "en tu web." },
  { desde: 180, r: { x: 300, y: 367, w: 1320, h: 346 }, t: "Ve habitaciones", e: "y precios." },
  { desde: 300, r: { x: 1150, y: 288, w: 470, h: 536 }, t: "Y reserva directo,", e: "sin intermediarios." },
];

// ── Escena 5 · beneficio ─────────────────────────────────────────────────────
const Beneficio: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 36 }}>
      <span style={{ ...T, fontSize: 300, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, ...entra(f, 4, 18) }}>0%</span>
      <Palabras f={f} a={18} t="de comisión" e="por reserva." size={76} paso={5} align="left" />
    </div>
    <div style={{ marginTop: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {/* Ficha de Ads en Nexus (03/10): «audiencias y creatividades con IA» en el setup y la optimización. */}
      <Palabras f={f} a={90} t="Fee fijo" e="mensual." size={60} />
      <Palabras f={f} a={135} t="Especialistas" e="sólo en hotelería." size={60} />
      <Palabras f={f} a={180} t="Audiencias y creatividades" e="con IA." size={60} />
    </div>
  </AbsoluteFill>
);

// ── Escena 8 · cierre (estructura aprobada de la serie: logo arriba, frase, resalte) ──
const Cierre: React.FC<{ f: number }> = ({ f }) => {
  const pr = prog(f, 120, 18);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 56 }}>
      <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 112, ...entra(f, 2, 18) }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Palabras f={f} a={20} t="El verano no avisa." size={72} />
        <Palabras f={f} a={44} t="Preparate para la temporada." size={72} />
        <Palabras f={f} a={68} e="Impulsá las reservas de tu hotel con IA." size={72} />
      </div>
      <div style={{ background: colors.black, borderRadius: 14, padding: "20px 34px", clipPath: `inset(0 ${(1 - pr) * 100}% 0 0 round 14px)` }}>
        <span style={{ ...T, color: colors.white, fontSize: 44, fontWeight: 400 }}>Hablá con tu asesor comercial.</span>
      </div>
    </AbsoluteFill>
  );
};

// ── Línea de tiempo ──────────────────────────────────────────────────────────
const ESCENAS: { a: number; b: number; C: React.FC<{ f: number }> }[] = [
  { a: 0, b: 240, C: Gancho },
  { a: 240, b: 480, C: Portada },
  { a: 480, b: 840, C: Recorrido },
  {
    a: 840, b: 1500, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.ads()} t="Tu inversión," e="a la vista." />
      <Ventana f={f} entraEn={6} imgs={[{ img: "studio-adsinv", desde: 0 }, { img: "studio-analytics", desde: 420 }]} guias={ESC4} />
    </>),
  },
  { a: 1500, b: 1740, C: Beneficio },
  { a: 1740, b: 1920, C: ({ f }) => <Puente f={f} de={0} a1={["Ads te pone", "frente al huésped."]} a2={["Tus redes hacen", "que no te olvide."]} /> },
  {
    a: 1920, b: 2520, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.rrss()} t="Tus publicaciones," e="creadas con IA." />
      <Ventana f={f} entraEn={60} imgs={[{ img: "studio-rrss", desde: 0 }]} guias={ESC6} />
    </>),
  },
  { a: 2520, b: 2700, C: ({ f }) => <Puente f={f} de={1} a1={["Cada publicación", "invita a conocerte."]} a2={["MyLinks lo junta todo", "en un solo link."]} /> },
  {
    a: 2700, b: 3300, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.links()} t="Todos tus links," e="en uno." />
      <Ventana f={f} entraEn={60} imgs={[{ img: "studio-mylinks", desde: 0 }]} guias={ESC7} />
    </>),
  },
  { a: 3300, b: 3480, C: ({ f }) => <Puente f={f} de={2} a1={["Y desde ese link,", "un clic…"]} a2={["…y está en tu web,", "listo para reservar."]} /> },
  {
    a: 3480, b: 3900, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.web()} t="Tu web," e="donde se reserva." />
      <Ventana f={f} entraEn={6} imgs={[{ img: "suite-sitio", desde: 0 }, { img: "suite-resultados", desde: 170 }, { img: "suite-checkout", desde: 290 }]} guias={ESC_WEB} />
    </>),
  },
  { a: 3900, b: 4080, C: Repaso },
  { a: 4080, b: 4320, C: Cierre },
];

/** `escala`: cuántos frames de salida dura cada frame del guion (1 = 120 bpm). La versión con
 *  «It Will Be OK» de LiQWYD (100 bpm exactos) usa 1,2: cada compás pasa de 60 a 72 frames y todo
 *  —cortes, guías, entradas del mapa— sigue cayendo en los tiempos fuertes del tema. El frame
 *  fraccionario no se redondea, así la animación no saltea cuadros. */
const SuiteBase: React.FC<{ escala: number }> = ({ escala }) => {
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);
  const frame = useCurrentFrame() / escala;
  return (
    <AbsoluteFill style={{ background: colors.white }}>
      {ESCENAS.map(({ a, b, C }) => {
        if (frame < a || frame >= b) return null;
        const f = frame - a;
        // Salida: todo el plano se funde en los últimos 10 frames (el cierre queda hasta el final).
        const o = b === SUITE_TOTAL ? 1 : salida(frame, b, 10);
        return <AbsoluteFill key={a} style={{ opacity: o }}><C f={f} /></AbsoluteFill>;
      })}
    </AbsoluteFill>
  );
};

export const Suite: React.FC = () => <SuiteBase escala={1} />;
// Música: «It Will Be OK» de LiQWYD, CC BY 3.0 (va el crédito en la descripción). 100 bpm.
export const LIQWYD_ESCALA = 1.2;
export const SUITE_LIQWYD_TOTAL = Math.round(SUITE_TOTAL * LIQWYD_ESCALA);
export const SuiteLiqwyd: React.FC = () => <SuiteBase escala={LIQWYD_ESCALA} />;

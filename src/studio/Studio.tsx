// Video «Pxsol Studio · Ads + Redes Sociales + MyLinks» (pedido, 06/10/2026).
// Guion: docs/GUION-STUDIO.md. 16:9, 4K (render con --scale=2), SIN voz en off: se entiende con
// tipografía cinética y con el «modo guía» sobre las pantallas reales del `11`
// (public/cap/studio-*.png, hotel renombrado a «Hotel Bahía Serena»).
//
// Lenguaje propio, distinto de la serie del PMS: de la referencia (Top 3 Claude Code Skills) se
// toma el ritmo —palabra por palabra, mezcla de tamaños e itálicas—; la estética es la del sistema
// de Pxsol: fondo #F9F9F9 liso (sin grilla), Work Sans Light con énfasis en itálica, tarjetas
// sólidas con sombra ink, rojo sólo como acento (el trazo de la guía y el número).
//
// Música a 120 bpm: 1 compás = 60 frames. Todo cambio de escena y cada guía cae en un compás.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CalendarDays, Link2, Megaphone, Search } from "lucide-react";
import { EASE_PXS, FONT, SHADOW_CARD, SHADOW_WINDOW, colors, loadFonts } from "../tokens";

const INK = colors.ink;
const GRIS = colors.gray;
const ADS = "#3CAEE7"; // --prod-ads: sólo en la cápsula de Ads
export const STUDIO_TOTAL = 3180;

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
          <Palabras f={f} a={4} t="Tu huésped" size={132} paso={7} />
          <Palabras f={f} a={20} e="ya te eligió." size={132} paso={7} />
        </AbsoluteFill>
      )}
      {f >= 60 && (
        <AbsoluteFill style={{ alignItems: "center" }}>
          <div style={{ position: "absolute", top: 110, width: "100%" }}><Palabras f={f} a={62} t="Te busca en Google…" size={64} /></div>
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
};
const Portada: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 44 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, ...entra(f, 2) }}>
      <Img src={staticFile("marca/pxsol-logo.svg")} style={{ height: 58 }} />
      <span style={{ ...T, fontSize: 52, fontWeight: 300, color: GRIS }}>Studio</span>
    </div>
    <div>
      <Palabras f={f} a={12} t="Atraé huéspedes." size={112} />
      <Palabras f={f} a={26} e="Publicá con orden." size={112} />
    </div>
    <div style={{ display: "flex", gap: 20 }}>
      {CAPS.ads(entra(f, 52))}{CAPS.rrss(entra(f, 60))}{CAPS.links(entra(f, 68))}
    </div>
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
      {/* Quién trabaja cada etapa: Meta la de inspiración; Google, comparación y verificación. */}
      <div style={{ position: "absolute", top: 676, left: X0, width: W, display: "flex", justifyContent: "center", ...entra(f, 252) }}>
        <div style={{ height: 76, padding: "0 30px", borderRadius: 100, background: colors.paper, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", gap: 16 }}>
          <Img src={staticFile("terceros/meta.png")} style={{ height: 30 }} />
          <span style={{ ...T, fontSize: 26, color: GRIS, fontStyle: "italic", fontWeight: 300 }}>genera</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 676, left: X0 + W + G, width: 2 * W + G, display: "flex", justifyContent: "center", ...entra(f, 266) }}>
        <div style={{ height: 76, padding: "0 30px", borderRadius: 100, background: colors.paper, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ ...T, fontSize: 32, fontWeight: 400 }}>Google</span>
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
  { desde: 480, r: { x: 146, y: 118, w: 776, h: 48 }, t: "Calendario, analítica", e: "y tu marca." },
  { desde: 600, r: { x: 140, y: 688, w: 1342, h: 266 }, t: "Qué funcionó", e: "en cada red." },
];
const ESC7: Guia[] = [
  { desde: 120, r: { x: 932, y: 174, w: 530, h: 52 }, t: "Un solo link", e: "para tu bio." },
  { desde: 240, r: { x: 142, y: 578, w: 1250, h: 170 }, t: "Que reserven", e: "directo desde ahí." },
  { desde: 360, r: { x: 1526, y: 168, w: 356, h: 566 }, t: "Así lo ve", e: "tu huésped." },
  { desde: 480, r: { x: 398, y: 650, w: 92, h: 345 }, t: "Cuántos clics", e: "trae cada uno." },
];

// ── Escena 5 · beneficio ─────────────────────────────────────────────────────
const Beneficio: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 36 }}>
      <span style={{ ...T, fontSize: 300, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, ...entra(f, 4, 18) }}>0%</span>
      <Palabras f={f} a={18} t="de comisión" e="por reserva." size={76} paso={5} align="left" />
    </div>
    <div style={{ marginTop: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <Palabras f={f} a={120} t="Fee fijo" e="mensual." size={64} />
      <Palabras f={f} a={180} t="Especialistas" e="sólo en hotelería." size={64} />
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
        <Palabras f={f} a={20} t="Atraé huéspedes." size={76} />
        <Palabras f={f} a={44} t="Publicá con orden." size={76} />
        <Palabras f={f} a={68} e="Potenciá tu venta directa." size={76} />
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
  { a: 240, b: 360, C: Portada },
  { a: 360, b: 720, C: Recorrido },
  {
    a: 720, b: 1380, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.ads()} t="Tu inversión," e="a la vista." />
      <Ventana f={f} entraEn={6} imgs={[{ img: "studio-adsinv", desde: 0 }, { img: "studio-analytics", desde: 420 }]} guias={ESC4} />
    </>),
  },
  { a: 1380, b: 1620, C: Beneficio },
  {
    a: 1620, b: 2340, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.rrss()} t="Todo tu contenido," e="en un solo lugar." />
      <Ventana f={f} entraEn={60} imgs={[{ img: "studio-rrss", desde: 0 }]} guias={ESC6} />
    </>),
  },
  {
    a: 2340, b: 2940, C: ({ f }) => (<>
      <Cabecera f={f} cap={CAPS.links()} t="Todos tus links," e="en uno." />
      <Ventana f={f} entraEn={60} imgs={[{ img: "studio-mylinks", desde: 0 }]} guias={ESC7} />
    </>),
  },
  { a: 2940, b: 3180, C: Cierre },
];

export const Studio: React.FC = () => {
  const [handle] = useState(() => delayRender("fuentes"));
  useEffect(() => { Promise.resolve(loadFonts()).then(() => continueRender(handle)); }, [handle]);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: colors.white }}>
      {ESCENAS.map(({ a, b, C }) => {
        if (frame < a || frame >= b) return null;
        const f = frame - a;
        // Salida: todo el plano se funde en los últimos 10 frames (el cierre queda hasta el final).
        const o = b === STUDIO_TOTAL ? 1 : salida(frame, b, 10);
        return <AbsoluteFill key={a} style={{ opacity: o }}><C f={f} /></AbsoluteFill>;
      })}
    </AbsoluteFill>
  );
};

import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { Banknote, Bath, Check, Coffee, CreditCard, FileText, GlassWater, Landmark, UtensilsCrossed, Wine } from "lucide-react";
import { colors, EASE_CAM, EASE_PXS, SHADOW_CARD } from "./tokens";
import { entra } from "./placas";
import type { Formato } from "./motor";
import { ARRASTRE } from "./constantes";

/**
 * Piezas complementarias: lo que acompaña a la interfaz en Caja, Inventario y Facturación.
 *
 * Reglas: entran, se quedan quietas, se van. Ningún ícono de producto inventado: los íconos son
 * Lucide —la librería que usa el propio PMS— y los logos son los archivos oficiales. Los datos
 * salen de las mismas capturas (montos, nombres, números de comprobante).
 */

export type PiezaProps = {
  f: number;
  len: number;
  fmt: Formato;
  proj: (x: number, y: number) => [number, number];
  s: number;
};

/** El panel libre que deja el encuadre `lado`: en 16:9 al costado, en cuadrado abajo. */
const panel = (fmt: Formato, lado: "izq" | "der") =>
  fmt.id === "c"
    ? { x: 66, y: 580, w: 948, h: 290 }
    : lado === "izq" ? { x: 116, y: 130, w: 620, h: 720 } : { x: 1184, y: 130, w: 620, h: 720 };

const sale = (f: number, len: number) => interpolate(f, [len - 10, len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Tarjeta: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: colors.paper, borderRadius: 20, boxShadow: SHADOW_CARD, display: "flex", alignItems: "center", ...style }}>{children}</div>
);

const ICON = { strokeWidth: 1.8, color: colors.black } as const;

// ── Caja · medios de pago ─────────────────────────────────────────────────────
const MEDIOS: { t: string; icon?: React.ReactNode; logos?: string[] }[] = [
  { t: "Efectivo", icon: <Banknote size={34} {...ICON} /> },
  { t: "Transferencia", icon: <Landmark size={34} {...ICON} /> },
  { t: "Tarjetas", icon: <CreditCard size={34} {...ICON} />, logos: ["pagos/visa.svg", "pagos/mastercard.svg"] },
  { t: "Mercado Pago", logos: ["pagos/mercado-pago.svg"] },
  { t: "Cheque", icon: <FileText size={34} {...ICON} /> },
];

const Medios: React.FC<PiezaProps> = ({ f, len, fmt }) => {
  const P = panel(fmt, "izq");
  const sq = fmt.id === "c";
  return (
    <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, opacity: sale(f, len),
      display: sq ? "grid" : "flex", gridTemplateColumns: "1fr 1fr", flexDirection: "column", gap: sq ? 14 : 18, justifyContent: "center" }}>
      {MEDIOS.map((m, i) => (
        <Tarjeta key={m.t} style={{ ...entra(f, 4 + i * 6), padding: sq ? "14px 22px" : "20px 28px", gap: 20, height: sq ? 72 : 96 }}>
          {m.icon}
          <span style={{ fontSize: sq ? 28 : 34, color: colors.black, fontWeight: 400, flex: 1 }}>{m.t}</span>
          {m.logos?.map((l) => <Img key={l} src={staticFile(l)} style={{ height: sq ? 28 : 36 }} />)}
        </Tarjeta>
      ))}
    </div>
  );
};

// ── Caja · el cobro que entra en su cuenta ───────────────────────────────────
/** Fila «Tarjeta de Crédito Visa» de la captura `caja-rec` (px de UI). */
const FILA_VISA = { x: 136, y: 623, w: 1594, h: 50 };

const Movimiento: React.FC<PiezaProps> = ({ f, len, fmt, proj, s }) => {
  const P = panel(fmt, "izq");
  const sq = fmt.id === "c";
  const [rx, ry] = proj(FILA_VISA.x, FILA_VISA.y);
  const rw = FILA_VISA.w * s, rh = FILA_VISA.h * s;
  // 0-15 entra · 15-45 quieto · 45-75 viaja a la fila · 75+ la fila se ilumina
  const viaje = interpolate(f, [45, 75], [0, 1], { easing: EASE_CAM, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cw = sq ? 460 : 520, ch = sq ? 96 : 112;
  const x0 = P.x + (P.w - cw) / 2, y0 = sq ? P.y + 20 : P.y + P.h / 2 - ch / 2;
  const x1 = rx + 380 * s, y1 = ry + rh / 2 - ch / 2;
  const x = x0 + (x1 - x0) * viaje, y = y0 + (y1 - y0) * viaje;
  const chipOp = interpolate(f, [70, 80], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const luz = interpolate(f, [74, 96], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barrido = interpolate(f, [74, 104], [-0.3, 1.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <div style={{ position: "absolute", left: rx, top: ry, width: rw, height: rh, opacity: luz * sale(f, len), borderRadius: 6,
        background: `linear-gradient(90deg, rgba(210,10,17,0.07), rgba(210,10,17,0.07)), linear-gradient(100deg, transparent ${barrido * 100 - 15}%, rgba(255,255,255,0.9) ${barrido * 100}%, transparent ${barrido * 100 + 15}%)` }} />
      <Tarjeta style={{ ...entra(f, 2), position: "absolute", left: x, top: y, width: cw, height: ch, padding: "0 26px", gap: 18, opacity: chipOp * (entra(f, 2).opacity as number) }}>
        <CreditCard size={36} {...ICON} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: sq ? 22 : 24, color: colors.gray }}>Cobro con tarjeta</div>
          <div style={{ fontSize: sq ? 30 : 34, color: colors.black }}>Tarjeta de Crédito Visa</div>
        </div>
        <Img src={staticFile("pagos/visa.svg")} style={{ height: 30 }} />
      </Tarjeta>
    </>
  );
};

// ── Inventario · productos ───────────────────────────────────────────────────
const PRODUCTOS = [
  { t: "Malbec Reserva 750 ml", c: "Bebidas", icon: Wine },
  { t: "Agua sin gas 500 ml", c: "Bebidas", icon: GlassWater },
  { t: "Tabla de fiambres", c: "Cocina", icon: UtensilsCrossed },
  { t: "Café en grano 1 kg", c: "Cocina", icon: Coffee },
  { t: "Amenities baño", c: "Insumos", icon: Bath },
];

const Productos: React.FC<PiezaProps> = ({ f, len, fmt }) => {
  const P = panel(fmt, "der");
  const sq = fmt.id === "c";
  return (
    <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, opacity: sale(f, len),
      display: "grid", gridTemplateColumns: sq ? "1fr 1fr" : "1fr", gap: sq ? 14 : 18, alignContent: "center" }}>
      {PRODUCTOS.map((p, i) => {
        const I = p.icon;
        return (
          <Tarjeta key={p.t} style={{ ...entra(f, 4 + i * 6), padding: sq ? "12px 20px" : "18px 26px", gap: 20, height: sq ? 76 : 100 }}>
            <div style={{ width: sq ? 48 : 60, height: sq ? 48 : 60, borderRadius: 14, background: colors.white, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <I size={sq ? 28 : 34} {...ICON} />
            </div>
            <div>
              <div style={{ fontSize: sq ? 25 : 32, color: colors.black }}>{p.t}</div>
              <div style={{ fontSize: sq ? 20 : 24, color: colors.gray }}>{p.c}</div>
            </div>
          </Tarjeta>
        );
      })}
    </div>
  );
};

// ── Inventario · los que están por debajo del mínimo ─────────────────────────
/** Filas «Tabla de fiambres» y «Café en grano 1 kg» de `inventario-lista` (px de UI). */
const FILAS_BAJAS = [{ x: 143, y: 374, w: 1746, h: 66 }, { x: 143, y: 441, w: 1746, h: 66 }];

const Alerta: React.FC<PiezaProps> = ({ f, len, proj, s }) => (
  <>
    {FILAS_BAJAS.map((r, i) => {
      const [x, y] = proj(r.x, r.y);
      const d = 10 + i * 10;
      const luz = interpolate(f, [d, d + 18], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const b = interpolate(f, [d, d + 30], [-0.3, 1.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: r.w * s, height: r.h * s, opacity: luz * sale(f, len),
          background: `linear-gradient(90deg, rgba(210,10,17,0.06), rgba(210,10,17,0.06)), linear-gradient(100deg, transparent ${b * 100 - 15}%, rgba(255,255,255,0.9) ${b * 100}%, transparent ${b * 100 + 15}%)` }} />
      );
    })}
  </>
);

// ── Facturación · el comprobante electrónico ─────────────────────────────────
/**
 * Pieza ilustrativa, no pantalla del PMS: el comprobante que sale de la emisión que se ve en
 * `factura-form4` → `factura-emitida` (Factura B 14388, Sosa Martina, $ 234.600,00, emisor
 * y CUIT de la sucursal de facturación de la captura). El CAE es ficticio.
 */
const Comprobante: React.FC<PiezaProps> = ({ f, len, fmt }) => {
  const sq = fmt.id === "c";
  const W = sq ? 620 : 560, H = sq ? 300 : 600;
  const P = panel(fmt, "izq");
  const x = sq ? (1080 - W) / 2 : P.x, y = sq ? P.y : P.y + (P.h - H) / 2;
  const L = (d: number) => entra(f, d, 10);
  const fs = sq ? 0.8 : 1;
  const sello = interpolate(f, [54, 66], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fila = (a: string, b: string, d: number, fuerte = false) => (
    <div style={{ ...L(d), display: "flex", justifyContent: "space-between", fontSize: (fuerte ? 30 : 24) * fs, color: fuerte ? colors.black : colors.gray, padding: `${8 * fs}px 0` }}>
      <span>{a}</span><span style={{ color: colors.black }}>{b}</span>
    </div>
  );
  return (
    <div style={{ ...entra(f, 0), position: "absolute", left: x, top: y, width: W, height: H, background: colors.paper, borderRadius: 26,
      boxShadow: SHADOW_CARD, padding: `${36 * fs}px ${40 * fs}px`, boxSizing: "border-box", opacity: (entra(f, 0).opacity as number) * sale(f, len),
      display: "flex", flexDirection: "column" }}>
      <div style={{ ...L(6), display: "flex", alignItems: "center", gap: 18 * fs, marginBottom: 18 * fs }}>
        <div style={{ width: 64 * fs, height: 64 * fs, border: `2px solid ${colors.black}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 * fs, color: colors.black }}>B</div>
        <div>
          <div style={{ fontSize: 30 * fs, color: colors.black }}>Factura electrónica</div>
          <div style={{ fontSize: 22 * fs, color: colors.gray, display: "flex", alignItems: "center", gap: 12 }}>
            N° 14388 · 22/09/2026
            {/* Pill de estado: verde sólo dentro de la interfaz simulada (nodo aislado, revertible). */}
            <span data-nodo="verde-emitida" style={{ opacity: sello, background: "#DDF5E6", color: "#176A46", fontSize: 20 * fs, padding: `${4 * fs}px ${14 * fs}px`, borderRadius: 100 }}>Emitida</span>
          </div>
        </div>
      </div>
      {!sq && fila("Emisor", "HOTEL INTERNACIONAL S.A.", 12)}
      {!sq && fila("CUIT", "30-71234567-8", 16)}
      {fila("Receptor", "Sosa Martina", 20)}
      {fila("Concepto", "Alojamiento", 24)}
      <div style={{ flex: 1 }} />
      {fila("Total", "$ 234.600,00", 30, true)}
      <div style={{ ...L(40), display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 * fs, paddingTop: 16 * fs, borderTop: `1px solid #ECECF1` }}>
        <div style={{ fontSize: 20 * fs, color: colors.gray }}>CAE 76384512093847</div>
        <Img src={staticFile("logos/arca.svg")} style={{ height: 22 * fs }} />
      </div>
    </div>
  );
};

// ── Facturación · los entes de cada mercado ──────────────────────────────────
const LOGOS = [
  { src: "logos/arca.svg", h: 40 },
  { src: "logos/sii.png", h: 58 },
  { src: "logos/siigo.png", h: 80 },
  { src: "logos/tra.png", h: 62 },
];

const Logos: React.FC<PiezaProps> = ({ f, len, fmt }) => {
  const sq = fmt.id === "c";
  const P = panel(fmt, "der");
  const cw = sq ? 222 : 296, chh = sq ? 120 : 190;
  return (
    <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, display: "flex", alignItems: "center", justifyContent: "center", opacity: sale(f, len) }}>
      <div style={{ display: "grid", gridTemplateColumns: sq ? "repeat(4, 1fr)" : "1fr 1fr", gap: sq ? 14 : 28 }}>
        {LOGOS.map((l, i) => (
          <Tarjeta key={l.src} style={{ ...entra(f, 4 + i * 6), width: cw, height: chh, justifyContent: "center", borderRadius: 22 }}>
            <Img src={staticFile(l.src)} style={{ height: l.h * (sq ? 0.62 : 0.9), maxWidth: cw - (sq ? 30 : 60), objectFit: "contain" }} />
          </Tarjeta>
        ))}
      </div>
    </div>
  );
};

// ── Plano · arrastrar una reserva de la 107 a la 104 ──────────────────────
/**
 * La barra «Arce Julieta» se toma de la captura `planoEventos-dndAntes` (fila 107) y viaja pegada al
 * cursor hasta la fila 104; debajo va `planoEventos-dndSin` (el plano sin esa barra). La trayectoria es
 * la MISMA que la del cursor (motor.tsx: viaje de 24 frames con EASE_CAM y el mismo arco), así
 * la barra no se despega de la mano. Al soltar, el paso siguiente es `planoEventos-dndDespues`.
 */
const Arrastre: React.FC<PiezaProps> = ({ f, proj, s }) => {
  const { desde: b, dy, llegada } = ARRASTRE;
  const t = interpolate(f, [llegada - 24, llegada], [0, 1], { easing: EASE_CAM, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arco = Math.sin(Math.PI * t) * Math.min(40, Math.abs(dy) * 0.08);
  const alzada = interpolate(f, [0, 6, llegada - 2, llegada + 2], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const [x, y] = proj(b.x, b.y + dy * t - arco);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: b.w * s, height: b.h * s, overflow: "hidden", borderRadius: 6 * s,
      transform: `scale(${1 + 0.03 * alzada})`, boxShadow: `0 ${10 * alzada}px ${24 * alzada}px rgba(0,0,23,${0.28 * alzada})` }}>
      <Img src={staticFile("cap/planoEventos-dndAntes.png")} style={{ position: "absolute", left: -b.x * s, top: -b.y * s, width: 1920 * s, height: 1080 * s }} />
    </div>
  );
};

// ── Web Check-in · lo que ve el huésped ────────────────────────────────────
/**
 * ⚠️ RECREADA: no hay captura de la vista del huésped («recrealo con toda la info que
 * tenés»). Los campos son los que el PMS configura en «Ficha de Web Check-In» (Datos personales:
 * nacimiento, documento, nacionalidad) y los que llegan al historial de la reserva. El
 * formulario se completa solo, se envía y confirma. Sin logo de hotel inventado.
 */
const CAMPOS: [string, string][] = [
  ["Nombre y apellido", "Martina Sosa"],
  ["Nacionalidad", "Argentina"],
  ["Tipo y número de documento", "DNI · 35.123.456"],
  ["Fecha de nacimiento", "14/03/1991"],
];
const Celular: React.FC<PiezaProps> = ({ f, len, fmt }) => {
  const sq = fmt.id === "c";
  const W = 380, H = 780, k = sq ? 0.86 : 0.96;
  const P = sq ? { x: 0, y: 110, w: 1080, h: 720 } : panel(fmt, "izq");
  const x = P.x + (P.w - W * k) / 2, y = P.y + (P.h - H * k) / 2;
  const tipeo = (i: number) => interpolate(f, [18 + i * 14, 28 + i * 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const envio = 18 + CAMPOS.length * 14 + 8;
  const exito = interpolate(f, [envio + 6, envio + 16], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulso = f >= envio && f < envio + 6 ? 0.96 : 1;
  const velo = sq ? interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" }) * sale(f, len) : 0;
  return (
    <>
      {sq && <div style={{ position: "absolute", inset: 0, background: colors.white, opacity: velo * 0.9 }} />}
      <div style={{ ...entra(f, 2), position: "absolute", left: x, top: y, width: W, height: H, transform: `scale(${k}) translateY(${(1 - (entra(f, 2).opacity as number)) * 24}px)`, transformOrigin: "0 0",
        opacity: (entra(f, 2).opacity as number) * sale(f, len), background: "#111", borderRadius: 52, padding: 12, boxSizing: "border-box", boxShadow: SHADOW_CARD }}>
        <div style={{ position: "relative", width: "100%", height: "100%", background: "#fff", borderRadius: 42, overflow: "hidden", fontFamily: "Inter, system-ui, sans-serif" }}>
          <div style={{ height: 44, display: "flex", justifyContent: "center", alignItems: "center" }}><div style={{ width: 110, height: 28, borderRadius: 20, background: "#111" }} /></div>
          <div style={{ padding: "8px 26px" }}>
            <div style={{ fontSize: 15, color: colors.gray }}>Hotel Internacional</div>
            <div style={{ fontSize: 28, fontWeight: 600, color: colors.black, marginTop: 4 }}>Web Check-in</div>
            <div style={{ fontSize: 16, color: colors.gray, marginTop: 6, lineHeight: 1.4 }}>Hola Martina, completá tus datos antes de llegar. Reserva #11952310 · 22 → 24 sept.</div>
            {CAMPOS.map(([l, v], i) => {
              const t = tipeo(i);
              const txt = v.slice(0, Math.round(v.length * t));
              return (
                <div key={l} style={{ marginTop: 18 }}>
                  <div style={{ fontSize: 14, color: "#55555C", marginBottom: 6 }}>{l}</div>
                  <div style={{ border: `1.5px solid ${t > 0 && t < 1 ? colors.black : "#D4D4D8"}`, borderRadius: 10, padding: "0 14px", height: 48, boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 17, color: colors.black }}>{txt}</div>
                </div>
              );
            })}
            <div style={{ marginTop: 26, background: colors.red, color: "#fff", borderRadius: 12, padding: "15px 0", textAlign: "center", fontSize: 18, fontWeight: 600, transform: `scale(${pulso})` }}>Enviar check-in</div>
          </div>
          {/* Confirmación (verde sólo dentro de la interfaz simulada) */}
          <div data-nodo="verde-checkin" style={{ position: "absolute", inset: 0, background: "#fff", opacity: exito, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 30, textAlign: "center" }}>
            <div style={{ width: 84, height: 84, borderRadius: "50%", background: "#DDF5E6", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.8 + 0.2 * exito})` }}><Check size={46} color="#176A46" strokeWidth={2.4} /></div>
            <div style={{ fontSize: 26, fontWeight: 600, color: colors.black, marginTop: 22 }}>¡Check-in listo!</div>
            <div style={{ fontSize: 17, color: colors.gray, marginTop: 10, lineHeight: 1.45 }}>Te esperamos el martes 22 de septiembre en Hotel Internacional.</div>
          </div>
        </div>
      </div>
    </>
  );
};

export const PIEZAS: Record<string, React.FC<PiezaProps>> = {
  celular: Celular,
  arrastre: Arrastre,
  medios: Medios,
  movimiento: Movimiento,
  productos: Productos,
  alerta: Alerta,
  comprobante: Comprobante,
  logos: Logos,
};

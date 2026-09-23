import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { colors, EASE_PXS, SHADOW_CARD } from "./tokens";
import type { Formato } from "./motor";

/**
 * Fotos de situaciones (versión «situaciones y personas»). Generadas con IA por Diseño y
 * recortadas en Photoroom (23/09/2026).
 *
 * Criterio: la foto muestra la situación real que la pantalla resuelve, en el mismo
 * paso — «que el hotelero entienda mejor».
 * Estética (sistema Pxsol): la foto va SIEMPRE dentro de una tarjeta sólida (radio 26, sombra
 * tintada ink, sin hairline), nunca a sangre. Entra, se queda quieta, se va.
 * `sube`: en las que tienen recorte, la persona rompe el borde superior de la tarjeta — el recorte
 * se dibuja alineado con la foto y sólo se deja salir por arriba.
 */
type Conf = { forma: "v" | "h"; fx: number; sube?: number };
export const FOTOS: Record<string, Conf> = {
  llegada: { forma: "h", fx: 0.62 },
  recepcionista: { forma: "v", fx: 0.3, sube: 0.3 },
  pintura: { forma: "h", fx: 0.45 },
  posnet: { forma: "h", fx: 0.55 },
  efectivo: { forma: "h", fx: 0.62 },
  celular: { forma: "h", fx: 0.5 },
  frigobar: { forma: "v", fx: 0.63 },
  reposicion: { forma: "v", fx: 0.42, sube: 0.2 },
  desayuno: { forma: "h", fx: 0.6 },
  comprobante: { forma: "h", fx: 0.5 },
  mail: { forma: "v", fx: 0.56, sube: 0.26 },
  webcheckin: { forma: "h", fx: 0.4 },
  housekeeping: { forma: "v", fx: 0.62, sube: 0.22 },
};

const CON_RECORTE = new Set(["llegada", "recepcionista", "posnet", "celular", "frigobar", "reposicion", "mail", "webcheckin", "housekeeping"]);
const RATIO = 1116 / 2000;

export const Foto: React.FC<{ k: string; ladoUI: "izq" | "der"; f: number; len: number; fmt: Formato }> = ({ k, ladoUI, f, len, fmt }) => {
  const c = FOTOS[k];
  if (!c) throw new Error(`No existe la foto «${k}»`);
  const sq = fmt.id === "c";
  // Panel libre: del lado opuesto a la interfaz (16:9) o abajo (cuadrado).
  const P = sq ? { x: 66, y: 580, w: 948, h: 290 } : ladoUI === "der" ? { x: 116, y: 110, w: 620, h: 760 } : { x: 1184, y: 110, w: 620, h: 760 };
  const [cw, ch] = sq ? [640, 290] : c.forma === "v" ? [540, 660] : [620, 414];
  const cx = P.x + (P.w - cw) / 2;
  const sube = !sq && c.sube && CON_RECORTE.has(k) ? c.sube : 0;
  const cy = P.y + (P.h - ch) / 2 + (sube ? (ch * sube) / (1 - sube) / 2 : 0);

  // La foto cubre la tarjeta; con `sube`, además sobra por arriba lo que asoma del recorte.
  const IH0 = sube ? ch / (1 - sube) : ch;
  const IW = Math.max(cw, IH0 / RATIO);
  const IH = IW * RATIO;
  const ix = Math.min(0, Math.max(cw - IW, cw / 2 - c.fx * IW));
  const iy = sube ? ch - IH : (ch - IH) / 2;

  const t = interpolate(f, [4, 19], [0, 1], { easing: EASE_PXS, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(f, [len - 10, len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const base: React.CSSProperties = { position: "absolute", left: cx, top: cy, width: cw, height: ch, opacity: t * out, transform: `translateY(${(1 - t) * 24}px)` };
  const img: React.CSSProperties = { position: "absolute", left: ix, top: iy, width: IW, height: IH };

  return (
    <>
      <div style={{ ...base, borderRadius: 26, overflow: "hidden", boxShadow: SHADOW_CARD, background: colors.paper }}>
        <Img src={staticFile(`fotos/${k}.jpg`)} style={img} />
      </div>
      {sube > 0 && (
        // Recorte alineado con la foto: recortado a la tarjeta por los costados y abajo, libre arriba.
        <div style={{ ...base, clipPath: `inset(-${IH}px 0 0 0 round 0 0 26px 26px)` }}>
          <Img src={staticFile(`fotos/${k}-recorte.png`)} style={img} />
        </div>
      )}
    </>
  );
};

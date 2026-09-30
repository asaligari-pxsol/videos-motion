// Piezas comunes de los videos de producto (CRM y los cortos, 30/09/2026). Mismo lenguaje que la
// serie del PMS (src/videos.ts): portada con estados reales al costado, cierre aprobado.
import { Paso, Rect, s } from "../guion";

export type Rects = Record<string, Rect>;
export type Anim = { img: string; r: Rect }[];

/** Portada: kicker = nombre del producto. */
export const intro = (kicker: string, titulo: string, enfasis: string, anim?: Anim): Paso =>
  ({ img: null, dur: s(4.5), placa: { tipo: "intro", titulo, enfasis, kicker, anim } });
export const cierre = (titulo: string, enfasis?: string): Paso => ({ img: null, dur: s(5.5), placa: { tipo: "cierre", titulo, enfasis } });

// Encuadres que se repiten en el cromo del 11 (px de UI, 1920×1080).
export const FLY: Rect = { x: 0, y: 88, w: 470, h: 800 };
export const VISTA: Rect = { x: 112, y: 88, w: 1102, h: 760 };
export const CAJON: Rect = { x: 800, y: 0, w: 1120, h: 1080 };

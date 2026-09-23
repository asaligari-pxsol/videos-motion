import { Easing, staticFile } from "remotion";

/**
 * Tokens de la serie. Salen de `pxsol-design-system/sistema/tokens.md`; si algo choca, gana ese
 * archivo. El negro de texto es el Negro Grafito del manual (#1A1A1A), igual que en
 * `pxsol-hotelga-tv`: el conflicto de los tres negros sigue abierto y queda aislado acá.
 */
export const colors = {
  white: "#F9F9F9",
  black: "#1A1A1A",
  red: "#D20A11",
  lightBlue: "#E7F1FA",
  ink: "#000017",
  gray: "#55555C",
  paper: "#FFFFFF",
} as const;

/** Easing de marca para entradas de elementos (`--ease-pxs`). */
export const EASE_PXS = Easing.bezier(0.22, 0.61, 0.36, 1);
/**
 * Easing de la cámara. **Desvío declarado:** la cámara no usa `--ease-pxs` sino un ease-in-out
 * simétrico, porque la referencia de Cloudbeds que se eligió arranca y frena suave; con un
 * ease-out puro la cámara «salta» al arrancar, que es justo el tirón que no queremos.
 */
export const EASE_CAM = Easing.bezier(0.65, 0, 0.35, 1);

export const FPS = 30;

/** Sombra en capas tintada con ink — nunca negro puro. Sombra O hairline, nunca las dos. */
export const SHADOW_WINDOW =
  "0 2px 6px rgba(0,0,23,0.06), 0 18px 40px rgba(0,0,23,0.10), 0 40px 90px rgba(0,0,23,0.12)";
export const SHADOW_CARD = "0 1px 3px rgba(0,0,23,0.06), 0 10px 28px rgba(0,0,23,0.10)";

export const FONT = "Work Sans Pxsol";

let fontsLoaded = false;
export const loadFonts = () => {
  if (fontsLoaded || typeof document === "undefined") return;
  fontsLoaded = true;
  const faces = [
    new FontFace(FONT, `url(${staticFile("fonts/WorkSans-VariableFont_wght.ttf")})`, { weight: "100 900", style: "normal" }),
    new FontFace(FONT, `url(${staticFile("fonts/WorkSans-Italic-VariableFont_wght.ttf")})`, { weight: "100 900", style: "italic" }),
  ];
  faces.forEach((f) => document.fonts.add(f));
  return Promise.all(faces.map((f) => f.load()));
};

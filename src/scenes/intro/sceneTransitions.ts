import { Easing, interpolate } from "remotion";
import { z } from "zod";

/**
 * Scale transition (docs/03-beats.md): el tercer tipo de corte de la
 * intro, junto con el flash de un frame y el camera pass-through. Sin
 * esto los seis cortes eran de solo dos tipos y se sentía repetitivo
 * aunque cada uno estuviera bien hecho.
 *
 * - El beat que **sale** escala hacia adentro (`exitScaleTo`, < 1) con
 *   fade — como si la cámara retrocediera.
 * - El beat que **entra** escala desde afuera (`enterScaleFrom`, > 1)
 *   hasta 1 — sin fade, el "reveal" ya lo da el que sale encogiéndose.
 * - Se solapan `overlapFrames`: durante esa ventana, el beat siguiente ya
 *   está montado detrás (mismo mecanismo de `<Sequence from={...}>` con
 *   el reloj adelantado que usa el camera pass-through — ver
 *   `Beat1Sistemas.tsx`).
 *
 * Mapa de cortes de la intro (docs/03-beats.md):
 * - Beat1→2 y Beat4→5: camera pass-through
 * - Beat2→3, Beat3→4, Beat6→7: **scale transition**
 * - Beat5→6: flash de un frame (se deja uno solo para no perder el recurso)
 *
 * El schema queda expuesto en la composición "Intro" (`Root.tsx`), no en
 * cada beat individual: es un parámetro que tiene sentido juzgar viendo
 * el corte completo (dos beats a la vez), no un beat aislado. Cada beat
 * afectado recibe `scaleTransition` como prop opcional (default acá
 * mismo) para que sus composiciones standalone sigan funcionando solas.
 */
export const ScaleTransitionSchema = z.object({
  /** A qué escala llega el beat que sale, al final de su ventana de solape. */
  exitScaleTo: z.number().min(0.5).max(1),
  /** Desde qué escala arranca el beat que entra. */
  enterScaleFrom: z.number().min(1).max(1.5),
  /** Cuántos frames dura el solape, en cada punta. */
  overlapFrames: z.number().min(2).max(30),
});

export type ScaleTransitionConfig = z.infer<typeof ScaleTransitionSchema>;

export const DEFAULT_SCALE_TRANSITION: ScaleTransitionConfig = {
  exitScaleTo: 0.85,
  enterScaleFrom: 1.15,
  overlapFrames: 9,
};

/** Escala del beat que sale: 1 hasta los últimos `overlapFrames`, decae a `exitScaleTo`. */
export const scaleTransitionExitScale = (
  frame: number,
  durationInFrames: number,
  config: ScaleTransitionConfig,
): number =>
  interpolate(
    frame,
    [durationInFrames - config.overlapFrames, durationInFrames],
    [1, config.exitScaleTo],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      output: "perceptual-scale",
    },
  );

/** Opacidad del beat que sale, mismo tramo que `scaleTransitionExitScale`. */
export const scaleTransitionExitOpacity = (
  frame: number,
  durationInFrames: number,
  config: ScaleTransitionConfig,
): number =>
  interpolate(
    frame,
    [durationInFrames - config.overlapFrames, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

/** Escala del beat que entra: arranca en `enterScaleFrom`, decae a 1 en `overlapFrames`. Sin fade. */
export const scaleTransitionEnterScale = (
  frame: number,
  config: ScaleTransitionConfig,
): number =>
  interpolate(frame, [0, config.overlapFrames], [config.enterScaleFrom, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

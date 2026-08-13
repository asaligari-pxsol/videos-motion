import { z } from "zod";

/**
 * Rangos de "secondary animation" por palabra (docs/03-beats.md): sin
 * esto, todas las palabras de un `StaggeredWord` hacían exactamente lo
 * mismo con un desfase — se sentía mecánico aunque el easing estuviera
 * bien. Cada palabra ahora tira sus propios valores de rotación, escala
 * inicial y duración de entre estos rangos, más su propio desfase de
 * salida (no todas salen juntas al final del beat).
 *
 * Los RANGOS son el schema Zod expuesto en la composición standalone de
 * cada beat que usa `StaggeredWord` (Beat1, Beat3, Beat5 — ver Root.tsx):
 * eso es lo que queda ajustable desde el panel de Props del Studio. El
 * valor puntual de cada palabra sale de estos rangos vía un
 * pseudo-random determinístico seedeado por índice (mismo criterio que
 * `perspective3d.ts`: nada de `Math.random()`, el render tiene que ser
 * igual frame a frame y en cualquier worker).
 */
export const WordVarianceSchema = z.object({
  /** Rotación de entrada, en grados, rango ±. Vuelve a 0° al asentarse. */
  rotationRangeDeg: z.number().min(0).max(10),
  /** Escala inicial mínima y máxima (la entrada arranca en un valor random entre ambas, sube a 1). */
  scaleStartMin: z.number().min(0.5).max(1),
  scaleStartMax: z.number().min(0.5).max(1),
  /** Duración base de la entrada, en frames, ± el jitter. */
  entranceDurationBase: z.number().min(4).max(40),
  entranceDurationJitter: z.number().min(0).max(15),
  /** Cada palabra sale `index * exitStaggerFrames` más tarde que la anterior. */
  exitStaggerFrames: z.number().min(0).max(10),
  /** Cuánto dura la salida de cada palabra individual. */
  exitDurationFrames: z.number().min(2).max(20),
});

export type WordVariance = z.infer<typeof WordVarianceSchema>;

export const DEFAULT_WORD_VARIANCE: WordVariance = {
  rotationRangeDeg: 2,
  scaleStartMin: 0.92,
  scaleStartMax: 1,
  entranceDurationBase: 16,
  entranceDurationJitter: 4,
  exitStaggerFrames: 3,
  exitDurationFrames: 10,
};

/** Pseudo-random determinístico en [0, 1), seedeado por un número entero. */
const seededRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Rotación de entrada de la palabra `index`, entre -rangeDeg y +rangeDeg. */
export const wordRotationDeg = (index: number, rangeDeg: number): number =>
  (seededRandom(index * 7 + 3) * 2 - 1) * rangeDeg;

/** Escala inicial de la palabra `index`, entre min y max. */
export const wordScaleStart = (index: number, min: number, max: number): number =>
  min + seededRandom(index * 11 + 5) * (max - min);

/** Duración de entrada de la palabra `index`, alrededor de `base` ± `jitter`. */
export const wordEntranceDuration = (index: number, base: number, jitter: number): number =>
  Math.round(base + (seededRandom(index * 13 + 9) * 2 - 1) * jitter);

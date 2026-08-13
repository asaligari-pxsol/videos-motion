/**
 * Helpers de perspectiva 3D para las técnicas firma "Mosaico → colapso en
 * mazo → logo" y "Vórtice radial" (CLAUDE.md, docs/03-beats.md).
 *
 * Son funciones puras: no leen el frame ni el DOM. La escena que las use
 * calcula `driftFrame` / `collapseProgress` / `spinProgress` con
 * `useCurrentFrame()` + `interpolate()` (convención de animación del
 * proyecto) y se los pasa acá.
 *
 * Ninguna usa `Math.random()`: el jitter por tarjeta es determinístico,
 * seedeado por índice, para que el render sea igual frame a frame y en
 * cualquier worker de Remotion.
 */

/** Pseudo-random determinístico en [0, 1), seedeado por un número entero. */
const seededRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export type PerspectiveTileStyle = {
  readonly transformStyle: "preserve-3d";
  readonly perspective: number;
  readonly transform: string;
};

type MosaicTileParams = {
  /** Posición de la tarjeta (0-based). */
  readonly index: number;
  /** Cantidad total de tarjetas del mosaico. */
  readonly total: number;
  /** Columnas de la grilla dispersa. */
  readonly columns: number;
  /** Frame para la deriva lenta (normalmente `frame`). */
  readonly driftFrame: number;
  /** 0 = grilla dispersa, 1 = colapsado en mazo. */
  readonly collapseProgress: number;
  readonly tileWidth: number;
  readonly tileHeight: number;
  readonly gap?: number;
};

/**
 * Pose de una tarjeta dentro del mosaico. Interpola entre:
 * - `collapseProgress = 0`: grilla suelta, cada tarjeta rotada 2-4° con
 *   deriva lenta.
 * - `collapseProgress = 1`: mazo apilado en el centro, listo para
 *   convertirse en el logo.
 */
export const mosaicTileTransform = ({
  index,
  total,
  columns,
  driftFrame,
  collapseProgress,
  tileWidth,
  tileHeight,
  gap = 24,
}: MosaicTileParams): PerspectiveTileStyle => {
  const row = Math.floor(index / columns);
  const col = index % columns;
  const rows = Math.ceil(total / columns);

  const gridX = (col - (columns - 1) / 2) * (tileWidth + gap);
  const gridY = (row - (rows - 1) / 2) * (tileHeight + gap);

  // Rotación fija de la tarjeta (2-4°), determinística por índice.
  const baseRotation = 2 + seededRandom(index) * 2;
  const rotationSign = index % 2 === 0 ? 1 : -1;

  // Deriva lenta: un flote suave, desfasado por tarjeta.
  const driftPhase = seededRandom(index + 100) * Math.PI * 2;
  const driftY = Math.sin(driftFrame / 90 + driftPhase) * 10;
  const driftRotation = Math.sin(driftFrame / 120 + driftPhase) * 1.5;

  // Pose de mazo: todas centradas, apiladas en Z, con un giro leve y
  // consistente para leerse como un mazo de cartas.
  const stackRotation = (index - total / 2) * 0.6;
  const stackZ = index * 2;

  const x = gridX * (1 - collapseProgress);
  const y = gridY * (1 - collapseProgress) + driftY * (1 - collapseProgress);
  const z = stackZ * collapseProgress;
  const rotateZ =
    (baseRotation * rotationSign + driftRotation) * (1 - collapseProgress) +
    stackRotation * collapseProgress;

  return {
    transformStyle: "preserve-3d",
    perspective: 1600,
    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateZ(${rotateZ}deg)`,
  };
};

type RadialVortexParams = {
  /** Posición de la tarjeta (0-based). */
  readonly index: number;
  /** Cantidad total de tarjetas en el círculo. */
  readonly total: number;
  /** Radio del círculo, en px. */
  readonly radius: number;
  /** 0 = de frente, apuntando hacia afuera. 1 = de canto (transición). */
  readonly spinProgress: number;
  /** Rotación del círculo completo, para la deriva lenta. */
  readonly rotationOffsetDeg?: number;
};

/**
 * Pose de una tarjeta en el vórtice radial: en círculo, inclinada para
 * apuntar hacia afuera, girando lento sobre su eje hasta quedar de canto
 * — momento que funciona como transición al plano siguiente (ver
 * docs/03-beats.md, técnica 4).
 */
export const radialVortexTransform = ({
  index,
  total,
  radius,
  spinProgress,
  rotationOffsetDeg = 0,
}: RadialVortexParams): PerspectiveTileStyle => {
  const angleDeg = (360 / total) * index + rotationOffsetDeg;
  const angleRad = (angleDeg * Math.PI) / 180;

  const x = Math.cos(angleRad) * radius;
  const y = Math.sin(angleRad) * radius;

  // Tangente al círculo (apunta hacia afuera) al arrancar, girando sobre su
  // propio eje hasta quedar de canto (90°) y mostrar el bisel metálico.
  const edgeOnDeg = 90 * spinProgress;

  return {
    transformStyle: "preserve-3d",
    perspective: 1600,
    transform: `translate3d(${x}px, ${y}px, 0px) rotateZ(${angleDeg + 90}deg) rotateY(${edgeOnDeg}deg)`,
  };
};

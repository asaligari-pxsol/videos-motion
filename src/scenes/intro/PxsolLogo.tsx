/**
 * Logo Pxsol — geometría real de `assets/marca/PXSOL-logo-color.svg` /
 * `PXSOL-logo-blanco.svg` (Manual de Marca 2026), copiada acá como paths
 * literales en vez de referenciada como imagen: así el trazo de la X se
 * puede animar por separado (docs/02-tokens.md, "Logotipo").
 *
 * Estructura del SVG fuente (idéntica en ambas versiones, viewBox
 * `0 0 420 199`): 4 paths de relleno para las letras P·S·O·L, más un
 * quinto path — el trazo angular rojo (`#D20A11` en las dos versiones) que
 * hace de X. Nunca tipear "PXSOL": la X es una forma gráfica propia, no
 * una letra (CLAUDE.md, regla dura #2c).
 */
const LETTER_PATHS = [
  "M70.3692 66.1652C70.3692 76.1403 66.7339 83.78 59.4644 89.0918C52.194 94.4045 41.8446 97.0648 28.425 97.0648H17.3739V132.789H0V37.2949H30.6022C43.8852 37.2949 53.8247 39.7392 60.4481 44.6095C67.0619 49.4888 70.3692 56.6681 70.3692 66.1652ZM17.3739 83.9334H26.603C35.5217 83.9334 42.0632 82.5442 46.2264 79.7482C50.3993 76.9609 52.4761 72.6049 52.4761 66.6884C52.4761 61.2047 50.6091 57.11 46.8822 54.4043C43.1562 51.7076 37.335 50.3547 29.436 50.3547H17.3651V83.9237L17.3739 83.9334Z",
  "M242.211 106.85C242.211 115.346 238.795 122.002 231.962 126.836C225.129 131.67 215.7 134.087 203.683 134.087C191.667 134.087 181.827 132.41 174.166 129.064V114.299C179.012 116.347 184.16 117.952 189.617 119.134C195.065 120.306 200.148 120.893 204.849 120.893C211.728 120.893 216.812 119.72 220.082 117.366C223.353 115.012 224.992 111.855 224.992 107.896C224.992 104.324 223.49 101.294 220.483 98.8134C217.476 96.3329 211.272 93.3932 201.871 89.9925C192.177 86.4666 185.344 82.4347 181.372 77.9074C177.4 73.3796 175.414 67.932 175.414 61.5826C175.414 53.6096 178.566 47.3413 184.861 42.7686C191.156 38.1959 199.62 35.9141 210.234 35.9141C220.847 35.9141 230.541 37.9163 240.617 41.9208L235.087 54.6558C225.64 51.0843 217.203 49.2985 209.787 49.2985C204.166 49.2985 199.902 50.3988 196.996 52.5995C194.09 54.8001 192.633 57.7043 192.633 61.321C192.633 63.8012 193.215 65.9298 194.381 67.6886C195.548 69.4563 197.46 71.1158 200.121 72.6851C202.791 74.2546 207.582 76.3199 214.515 78.8903C222.314 81.8036 228.035 84.5273 231.671 87.0528C235.306 89.5782 237.966 92.428 239.669 95.6119C241.364 98.787 242.211 102.539 242.211 106.85Z",
  "M345.976 84.9122C345.976 100.461 341.649 112.538 333.003 121.16C324.357 129.783 312.104 134.094 296.261 134.094C280.417 134.094 267.9 129.819 259.291 121.26C250.691 112.701 246.391 100.543 246.391 84.7774C246.391 69.0116 250.718 56.908 259.363 48.457C268.01 40.0061 280.363 35.7852 296.398 35.7852C312.432 35.7852 324.412 40.0782 333.04 48.6554C341.667 57.2326 345.976 69.3183 345.976 84.9034V84.9122ZM264.848 84.9122C264.848 96.6738 267.49 105.585 272.774 111.663C278.059 117.742 285.884 120.781 296.251 120.781C306.619 120.781 314.363 117.778 319.62 111.762C324.876 105.756 327.509 96.8086 327.509 84.921C327.509 73.0342 324.904 64.3217 319.693 58.2699C314.482 52.218 306.72 49.1876 296.398 49.1876C286.076 49.1876 278.113 52.218 272.81 58.2699C267.499 64.3217 264.848 73.2056 264.848 84.921V84.9122Z",
  "M357.63 132.789V37.2949H375.004V119.396H420V132.789H357.63Z",
] as const;

const X_PATH =
  "M71.0967 37.0957L103.075 80.4238L52.4023 149.168L74.9232 155.851L116.777 99.0124L182.244 187.824L216.691 198.043L130.324 80.631L189.76 0L154.603 10.5073L116.485 62.0698L93.1627 30.4306L71.0967 37.0957Z";

/** Aspect ratio del logotipo completo, del viewBox original (15x × 7x). */
const VIEWBOX_WIDTH = 420;
const VIEWBOX_HEIGHT = 199;

/**
 * Logo Pxsol, en la versión de contraste correcta según el manual:
 * `"color"` (letras Negro Grafito) sobre fondos claros, `"blanco"` (letras
 * Blanco) sobre fondos oscuros — nunca una versión sin contraste
 * suficiente. La X es siempre roja en las dos.
 *
 * `xRevealProgress` (0 a 1) anima el trazo de la X "dibujándose": el path
 * original de la X es un relleno sólido, no un trazo, así que no admite
 * `stroke-dasharray` directamente. Se simula con un segundo path idéntico
 * en modo stroke (el contorno se dibuja con dasharray) que hace un
 * crossfade al relleno sólido cuando el progreso se acerca a 1.
 *
 * Sin rotar, sin deformar, sin glow ni sombra dura — el manual lo prohíbe
 * explícitamente (docs/02-tokens.md, "Logotipo"). El aspect ratio nunca
 * se toca: `heightPx` sale de `widthPx` según el viewBox original.
 */
export const PxsolLogo: React.FC<{
  readonly variant: "color" | "blanco";
  readonly widthPx: number;
  readonly xRevealProgress: number;
}> = ({ variant, widthPx, xRevealProgress }) => {
  const letterFill = variant === "color" ? "#1A1A1A" : "#F9F9F9";
  const heightPx = (widthPx * VIEWBOX_HEIGHT) / VIEWBOX_WIDTH;

  const STROKE_DASH = 1600; // generoso — HandDrawnStroke.tsx usa el mismo truco
  const strokeOpacity = xRevealProgress >= 0.85 ? (1 - xRevealProgress) / 0.15 : 1;
  const fillOpacity = xRevealProgress >= 0.85 ? (xRevealProgress - 0.85) / 0.15 : 0;

  return (
    <svg
      width={widthPx}
      height={heightPx}
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
    >
      {LETTER_PATHS.map((d) => (
        <path key={d.slice(0, 12)} d={d} fill={letterFill} />
      ))}
      <path d={X_PATH} fill="#D20A11" opacity={fillOpacity} />
      <path
        d={X_PATH}
        fill="none"
        stroke="#D20A11"
        strokeWidth={4}
        strokeLinejoin="round"
        strokeDasharray={STROKE_DASH}
        strokeDashoffset={STROKE_DASH * (1 - xRevealProgress)}
        opacity={strokeOpacity}
      />
    </svg>
  );
};

import { CAMERA_PATH, PATH_STATS } from "../src/world/cameraPath";

/** `npm run recorrido` — el CAMERA_PATH de punta a punta, con zoom y duración. */
let c = 0;
console.log("FRAMES        DUR    VUELO  ZOOM   QUÉ ENCUADRA");
for (const s of CAMERA_PATH) {
  const a = c + s.travelFrames;
  const b = a + s.holdFrames;
  console.log(
    `${String(a).padStart(4)}–${String(b).padEnd(5)} ${(s.holdFrames / 30).toFixed(1).padStart(5)}s  ` +
      `${String(s.travelFrames).padStart(4)}  ${s.zoom.toFixed(2).padStart(5)}  ${s.note ?? ""}`,
  );
  c = b;
}
console.log(`\nTOTAL ${c} frames · ${JSON.stringify(PATH_STATS)}`);

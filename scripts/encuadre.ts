import { framingReport, assertRegionsFrameWell } from "../src/world/nodes/regions";

/**
 * `npm run encuadre` — verifica que toda parada encuadre una unidad de
 * contenido completa y legible. Ver `src/world/framing.ts` para las reglas.
 */
console.log(framingReport());
try {
  assertRegionsFrameWell();
  console.log("\n✓ Todas las regiones pasan las tres reglas (entera · ≥30px · zoom ≤3,0).");
} catch (e) {
  console.log("\n" + (e as Error).message);
  process.exitCode = 1;
}

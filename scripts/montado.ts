import { CAMERA_PATH, firstArrivalFrame } from "../src/world/cameraPath";
import { NODE_REGIONS } from "../src/world/nodes/regions";

/**
 * `npm run montado` — qué componente está **en cuadro** en cada parada.
 *
 * `ProductScene` y `ProductCard` eligen qué montar con una cadena de `if`
 * sobre `t = frame - startFrame`, y `startFrame` es la llegada al **nodo** (la
 * parada del nombre), no a la parada que se está mirando. Este script cruza el
 * rango real de `t` de cada hold contra los umbrales de esas cadenas.
 *
 * Estar montado no es estar en cuadro: durante la parada de tarjeta la escena
 * también existe en el DOM, 1800 px más abajo. Solo cuenta la parada cuyo `dy`
 * apunta a esa pieza.
 */

type Rama = { readonly name: string; readonly from: number };

/** Umbrales de `ProductScene`, y el trozo del `note` que identifica su parada. */
const ESCENAS: Record<string, { marca: RegExp; ramas: readonly Rama[] }> = {
  "p2-motor": {
    marca: /escenarios, el agente/,
    ramas: [
      { name: "MotorScenarios  (02.F Escenarios)", from: 0 },
      { name: "MotorAgentChat  (02.G conversación)", from: 46 },
      { name: "MotorFlow       (02.H flujo)", from: 122 },
    ],
  },
  "p4-channel": {
    marca: /sincronizar masivamente/,
    ramas: [
      { name: "ChannelBulkSync (03.C Sincronizar masivamente)", from: 0 },
      { name: "ChannelFlow     (03.G flujo)", from: 150 },
    ],
  },
  "p3-web": {
    marca: /el sitio por módulos/,
    ramas: [
      { name: "WebPages        (08.A+B Gestor de sitios)", from: 0 },
      { name: "WebFunnel       (08.C+D Analytics)", from: 60 },
      { name: "WebFlow         (08.E flujo)", from: 130 },
    ],
  },
  "p6-crm": {
    marca: /se abre el hilo/,
    ramas: [
      { name: "CrmInbox        (06.A Bandeja + 06.B Plantillas)", from: 0 },
      { name: "CrmFlow         (06.D flujo)", from: 92 },
    ],
  },
  "p7-erp": {
    marca: /la venta baja el stock/,
    ramas: [
      { name: "ErpPosSale      (09.E+F venta y stock)", from: 0 },
      { name: "ErpCash         (09.A+B Caja Diaria)", from: 66 },
      { name: "ErpFlow         (09.G flujo)", from: 122 },
    ],
  },
};

const cual = (ramas: readonly Rama[], t: number): string => {
  let hit = ramas[0].name;
  for (const r of ramas) if (t >= r.from) hit = r.name;
  return hit;
};

console.log("PARADA DE ESCENA                       FRAMES       t REAL      QUÉ ESTÁ EN CUADRO");
const nuncaVisto: string[] = [];

for (const [node, { marca, ramas }] of Object.entries(ESCENAS)) {
  let cursor = 0;
  let encontrada = false;
  for (const stop of CAMERA_PATH) {
    const a = cursor + stop.travelFrames;
    const b = a + stop.holdFrames;
    cursor = b;
    if (!marca.test(stop.note ?? "")) continue;
    encontrada = true;
    const start = firstArrivalFrame[node];
    const t0 = a - start;
    const t1 = b - start;
    const vistos = new Set<string>();
    for (let t = t0; t <= t1; t++) vistos.add(cual(ramas, t));
    console.log(
      `${node.padEnd(12)} ${(stop.note ?? "").slice(0, 24).padEnd(25)} ${String(a).padStart(4)}–${String(b).padEnd(5)} ` +
        `${String(t0).padStart(4)}→${String(t1).padEnd(4)}  ${[...vistos].join("\n" + " ".repeat(56))}`,
    );
    for (const r of ramas) if (!vistos.has(r.name)) nuncaVisto.push(`${node.padEnd(12)} ${r.name}`);
  }
  if (!encontrada) console.log(`${node.padEnd(12)} (sin parada de escena en el CAMERA_PATH)`);
}

console.log("\n══ EXISTE PERO NUNCA SE RENDERIZA ══");
for (const x of nuncaVisto) console.log("  " + x);

console.log("\n══ Productos con layout nuevo por regiones ══");
for (const n of Object.keys(NODE_REGIONS))
  console.log(`  ${n}: ${NODE_REGIONS[n].map((r) => r.id).join(" · ")}`);

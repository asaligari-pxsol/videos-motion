// figma-motion-luz.js — recurso «luz y sombra sobre la foto» (MOTION-PROMO.md)
// Se pega en use_figma. Arma, sobre la foto APAGADA de un frame, los tramos de la foto
// ENCENDIDA (CROP exacto) y les pone el encendido: parpadeo de lámpara, vida suave y apagado
// en orden inverso para que el loop arranque y termine a oscuras.
//
// Antes: luz-ventanas-grilla.py (fachadas) o luz-foto-apagar.py (guirnaldas, focos) y subir
// las dos versiones con upload_assets. La foto del frame lleva la versión apagada.
//
// CONFIG ─────────────────────────────────────────────────────────────────────────────
const CFG = {
  frameId: 'NODO:DEL:FRAME',
  litHash: 'HASH_FOTO_ENCENDIDA',
  img: { w: 1792, h: 2400 },               // píxeles de la foto
  foto: { x: 0, y: 473.6, escala: 1080 / 1792 }, // dónde está la foto dentro del frame
  // Tramos en píxeles de la foto: [x, y, w, h, grupo]. grupo 0 se enciende primero (p. ej. el
  // 2027 dibujado con ventanas), grupo 1 después. Fachadas: sale de tramos.json. Guirnaldas:
  // cortar la guirnalda en ~40 tramos siguiendo el recorrido, en el orden de la cadena.
  tramos: [],
  orden: 'cadena',       // 'cadena' = en el orden de la lista · 'azar' = grupo 1 al azar
  D: 10,                 // duración (stories 10 s)
  inicio: [1.15, 3.9],   // segundo en que arranca cada grupo
  paso: [0.055, 0.024],  // separación entre tramos de cada grupo
  vida: 12,              // cuántos tramos titilan suave a mitad de la pieza (0 = ninguno)
  apagar: 8.2,           // arranca el apagado en orden inverso
  nombreGrupo: 'LUZ · tramos (se encienden)',
};
// ─────────────────────────────────────────────────────────────────────────────────────
const f = await figma.getNodeByIdAsync(CFG.frameId);
const r3 = v => Math.round(v * 1000) / 1000;
const bz = (a, b, c, d) => ({ type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: a, y1: b, x2: c, y2: d } });
const LIN = { type: 'LINEAR', easingFunctionCubicBezier: { x1: 0, y1: 0, x2: 1, y2: 1 } };
const EXPO = bz(0.16, 1, 0.3, 1), EIN = bz(0.7, 0, 0.84, 0);
function track(n, keys) {
  const kf = []; let last = -1;
  for (const [t, v, e] of keys) { const tt = r3(Math.max(t, last + 0.001)); kf.push({ easing: e || LIN, value: { type: 'FLOAT', value: v }, timelinePosition: tt }); last = tt; }
  // baseValue = encendido: el PNG / la miniatura muestra la foto con todas las luces.
  n.applyManualKeyframeTrack({ type: 'PROPERTY', name: 'OPACITY' }, { baseValue: { type: 'FLOAT', value: 1 }, keyframes: kf });
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const g = figma.createFrame(); f.appendChild(g); g.name = CFG.nombreGrupo; g.fills = []; g.clipsContent = false;
g.x = 0; g.y = 0; g.resize(f.width, f.height);
const s = CFG.foto.escala, { w: IW, h: IH } = CFG.img;
const nodos = CFG.tramos.map(([x, y, w, h, grupo = 1], i) => {
  const p = figma.createRectangle(); g.appendChild(p); p.name = `tramo ${String(i + 1).padStart(2, '0')} · grupo ${grupo}`;
  p.x = CFG.foto.x + x * s; p.y = CFG.foto.y + y * s; p.resize(w * s, h * s);
  // CROP con imageTransform = recorte exacto de la foto. Nunca FILL: recorta y corre la imagen.
  p.fills = [{ type: 'IMAGE', imageHash: CFG.litHash, scaleMode: 'CROP', imageTransform: [[w / IW, 0, x / IW], [0, h / IH, y / IH]] }];
  return { p, grupo };
});
const t0 = new Map();
for (const grupo of [0, 1]) {
  let lista = nodos.filter(n => n.grupo === grupo);
  if (grupo === 1 && CFG.orden === 'azar') lista = lista.map(n => [rnd(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  lista.forEach((n, i) => t0.set(n, CFG.inicio[grupo] + i * CFG.paso[grupo]));
}
const vivos = new Set(); while (vivos.size < Math.min(CFG.vida, nodos.length)) vivos.add(Math.floor(rnd() * nodos.length));
const N = nodos.length;
nodos.forEach((n, i) => {
  const t = t0.get(n);
  const keys = [[0, 0], [t, 0], [t + 0.06, 0.7], [t + 0.13, 0.25], [t + 0.5, 1, EXPO]]; // parpadeo de lámpara
  if (vivos.has(i)) { const a = 5 + rnd() * 2; keys.push([a, 1], [a + 0.22, 0.5], [a + 0.65, 1, EXPO]); }
  const off = CFG.apagar + (N - 1 - i) * Math.min(0.02, 0.9 / N);
  keys.push([off, 1], [off + 0.28, 0, EIN], [CFG.D, 0]);
  track(n.p, keys);
});
f.setTimelineDuration(f.id, CFG.D);
return { tramos: N, ultimoEncendido: r3(Math.max(...t0.values()) + 0.5) };

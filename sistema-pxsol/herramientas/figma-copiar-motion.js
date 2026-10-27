// figma-copiar-motion.js — pegar en use_figma (Plugin API).
// Copia el motion de un frame master (p. ej. el 4:5 aprobado) a otro formato que no tiene motion.
// Ver sistema/EXPORT-ADS-Y-COLOR.md §5. Cambiar los dos ids y la duración.
const master = await figma.getNodeByIdAsync('ID_MASTER');
const target = await figma.getNodeByIdAsync('ID_DESTINO');
const DURACION = 12;

// Índice de capas por ruta: nombre + número de hermano (para los nombres repetidos).
const index = (root) => {
  const map = new Map();
  const walk = (n, p) => {
    if (!('children' in n)) return;
    const cnt = {};
    for (const c of n.children) {
      cnt[c.name] = (cnt[c.name] || 0) + 1;
      const cp = p + '/' + c.name + '#' + cnt[c.name];
      map.set(cp, c); walk(c, cp);
    }
  };
  walk(root, ''); return map;
};
const F = (name) => ({ type: 'PROPERTY', name });
const limpiar = (n) => {
  for (const k of Object.keys(n.manualKeyframeTracks || {})) n.removeManualKeyframeTrack(F(k));
  if ('children' in n) n.children.forEach(limpiar);
};

const mi = index(master), ti = index(target);
limpiar(target);
const k = target.height / master.height; // escala de los desplazamientos
const conv = (v, prop, ratio) => v.type === 'FLOAT'
  ? { type: 'FLOAT', value: prop === 'OPACITY' ? v.value * ratio : prop.startsWith('TRANSLATION') ? v.value * k : v.value }
  : { type: v.type, value: { ...v.value } };

const sinPar = [];
for (const [p, mn] of mi) {
  const t = mn.manualKeyframeTracks; if (!t || !Object.keys(t).length) continue;
  // Si la capa está en otro grupo en el destino, probar la ruta alternativa.
  const alt = p.startsWith('/bloque texto#1/') ? p.replace('/bloque texto#1', '') : '/bloque texto#1' + p;
  const tn = ti.get(p) || ti.get(alt);
  if (!tn) { sinPar.push(p); continue; }
  const ratio = mn.opacity ? tn.opacity / mn.opacity : 1; // respeta la opacidad propia de la capa
  for (const [prop, tr] of Object.entries(t)) {
    tn.applyManualKeyframeTrack(F(prop), {
      baseValue: conv(tr.baseValue, prop, ratio),
      keyframes: tr.keyframes.map(kf => ({ easing: kf.easing, value: conv(kf.value, prop, ratio), timelinePosition: kf.timelinePosition })),
    });
  }
}
target.setTimelineDuration(target.id, DURACION);
return { sinPar }; // revisar: lo que no encontró su par queda quieto

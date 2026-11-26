// figma-motion-ads-webinar.js · motor de motion PRO para ADS de webinar (Plugin API, use_figma). 20/11/2026.
// Primer uso: ads del webinar Uruguay 2027 (Figma WEBINARS 2387:951, variantes A datos, B speakers, C oscura).
// Receta: memorias motion-v2-senior-figma + motion-organicos-ux-ui. Ads = 12 s, loop sin salto.
//  · Limpia antes todos los tracks del frame (los clones traen motion viejo de CRM/PPT).
//  · Fijos: FONDO, HALO, logo de marca. Las fotos/objetos no laten: entran una vez y quedan quietos.
//  · Entrada en orden de lectura, todo arriba antes de ~1,8 s; CTA al final; vida de a un efecto
//    (shimmer 3,2 · press 4,6 · ping 6,2 · shimmer 7,4 · press 8,6); salida inversa desde D − 1,05.
//  · Hijos de auto layout: sólo opacidad + escala (no translación).
//  · Se puede re-ejecutar: limpia los tracks y reusa las «MÁSCARA ·» existentes.
//  · Ojo con los nombres: «pasaporte (detrás de la mochila)» matcheaba /mochila/ (corregido).
const EXPO = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.16, y1: 1, x2: 0.3, y2: 1 } };
const EIN  = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.7, y1: 0, x2: 0.84, y2: 0 } };
const INOUT= { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.65, y1: 0, x2: 0.35, y2: 1 } };
const BACK = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.34, y1: 1.45, x2: 0.64, y2: 1 } };
const LIN  = { type: 'LINEAR', easingFunctionCubicBezier: { x1: 0, y1: 0, x2: 1, y2: 1 } };
const PR = (name) => ({ type: 'PROPERTY', name });
const FL = (v) => ({ type: 'FLOAT', value: v });
const VE = (v) => ({ type: 'VECTOR', value: { x: v, y: v } });
const r3 = (x) => Math.round(x * 1000) / 1000;
const D = 12, SAL = D - 1.05;
function limpiar(n) { // los efectos (blur, sombra) se guardan como INDEXED_ITEM: effects → índice → campo
  const tr = n.manualKeyframeTracks || {};
  for (const k of Object.keys(tr)) {
    if (k === 'effects') { for (const [i, fields] of Object.entries(tr[k])) for (const f of Object.keys(fields)) n.removeManualKeyframeTrack({ type: 'INDEXED_ITEM', collection: 'effects', index: +i, field: f }); }
    else n.removeManualKeyframeTrack(PR(k));
  }
  if ('children' in n) n.children.forEach(limpiar);
}
function track(node, prop, mk, keys, vis) {
  const kf = []; let last = -1;
  for (const [t, v, e] of keys) { const tt = r3(Math.max(t, last + 0.001)); kf.push({ easing: e || LIN, value: mk(v), timelinePosition: tt }); last = tt; }
  node.applyManualKeyframeTrack(PR(prop), { baseValue: mk(vis), keyframes: kf });
}
function io(node, prop, mk, hid, vis, s, dur, ex, e) {
  track(node, prop, mk, [[0, hid], [s, hid], [s + dur, vis, e || EXPO], [ex, vis], [ex + 0.45, hid, EIN], [D, hid]], vis);
}
const fade = (n, s, d, ex) => io(n, 'OPACITY', FL, 0, n.opacity, s, d, ex);
const moveY = (n, px, s, d, ex, e) => io(n, 'TRANSLATION_Y', FL, px, 0, s, d, ex, e);
const moveX = (n, px, s, d, ex, e) => io(n, 'TRANSLATION_X', FL, px, 0, s, d, ex, e);
const grow = (n, from, s, d, ex, e) => io(n, 'SCALE_XY', VE, from, 1, s, d, ex, e || EXPO);
const pop = (n, s, ex) => { fade(n, s, 0.3, ex); grow(n, 0.5, s, 0.6, ex, BACK); };
const enAL = (n) => n.parent && n.parent.type === 'FRAME' && n.parent.layoutMode && n.parent.layoutMode !== 'NONE';
function entra(n, s, ex, px) { // tarjeta/objeto: sube con fade; en auto layout, escala
  fade(n, s, 0.5, ex);
  if (enAL(n)) grow(n, 0.9, s, 0.7, ex); else moveY(n, px == null ? 72 : px, s, 0.85, ex);
}
function mask(node) {
  const par = node.parent; const idx = par.children.indexOf(node);
  const m = figma.createFrame(); m.name = 'MÁSCARA · ' + node.name.slice(0, 36); m.fills = []; m.clipsContent = true;
  par.insertChild(idx, m); m.x = node.x - 12; m.y = node.y - 12; m.resize(Math.max(1, node.width + 24), node.height + 24);
  m.appendChild(node); node.x = 12; node.y = 12; return m;
}
function texto(t, s, ex) { if (!/^MÁSCARA/.test(t.parent.name)) mask(t); moveY(t, t.height + 30, s, 0.85, ex); }
function ping(n, t) { track(n, 'SCALE_XY', VE, [[0, 1], [t, 1], [t + 0.2, 1.08, EXPO], [t + 0.55, 1, BACK], [D, 1]], 1); }
// ---- visuales por variante (cada uno devuelve el último arranque)
function visualA(g, s, ex, log) {
  const ph = g.children.find(c => /^CELULAR/.test(c.name)), pol = g.children.find(c => /POLAROID/.test(c.name)),
        val = g.children.find(c => /valija/i.test(c.name)), sh = g.children.find(c => /sombra/i.test(c.name));
  if (sh) { fade(sh, s + 0.2, 0.6, ex); grow(sh, 0.4, s + 0.2, 0.8, ex); }
  if (ph) { fade(ph, s, 0.5, ex); moveY(ph, 160, s, 1.0, ex); }
  if (pol) { fade(pol, s + 0.22, 0.35, ex); moveY(pol, -110, s + 0.22, 0.75, ex, BACK); }
  if (val) { fade(val, s + 0.36, 0.35, ex); moveY(val, -110, s + 0.36, 0.75, ex, BACK); }
  log.push('visual A: celular sube ' + r3(s) + ', polaroid y valija caen'); return s + 0.36;
}
function visualB(g, s, ex, log) {
  let t = s; const kids = g.children;
  for (const c of kids.filter(c => /ÓRBITA|LÍNEA/.test(c.name) && c.type === 'ELLIPSE')) { fade(c, s, 0.9, ex); grow(c, 0.82, s, 1.1, ex); }
  const sh = kids.find(c => /sombra/i.test(c.name)); if (sh) { fade(sh, s + 0.2, 0.6, ex); grow(sh, 0.4, s + 0.2, 0.8, ex); }
  for (const c of kids.filter(c => /micr|CELULAR|toallas/i.test(c.name)).sort((a, b) => a.x - b.x)) { fade(c, t, 0.45, ex); moveY(c, 130, t, 0.95, ex); t += 0.12; }
  for (const c of kids.filter(c => c.type === 'INSTANCE')) { pop(c, t, ex); t += 0.09; }
  log.push('visual B: objetos suben, órbitas se abren, chips pop hasta ' + r3(t)); return t;
}
function visualC(g, s, ex, log) {
  const kids = g.children;
  const moc = kids.find(c => /mochila/i.test(c.name) && !/pasaporte/i.test(c.name)), pas = kids.find(c => /pasaporte/i.test(c.name)), sh = kids.find(c => /SOMBRA|sombra/.test(c.name));
  const cards = kids.filter(c => /^TARJETA/.test(c.name)).sort((a, b) => a.y - b.y);
  if (sh) { fade(sh, s + 0.2, 0.6, ex); grow(sh, 0.4, s + 0.2, 0.8, ex); }
  if (moc) { fade(moc, s, 0.4, ex); moveY(moc, -120, s, 0.8, ex, BACK); }
  if (pas) { fade(pas, s + 0.18, 0.35, ex); moveY(pas, -100, s + 0.18, 0.75, ex, BACK); }
  let t = s + 0.45;
  cards.forEach((c, i) => { fade(c, t, 0.45, ex); moveX(c, i === 0 ? -170 : 170, t, 0.8, ex);
    const st = c.findOne(n => n.type === 'TEXT' && /comisión|Respondida/i.test(n.characters)); if (st) pop(st.parent, t + 0.4, ex);
    t += 0.28; });
  log.push('visual C: mochila y pasaporte caen, tarjetas entran desde los costados'); return t;
}
async function animarAd(id) {
  const fr = await figma.getNodeByIdAsync(id); limpiar(fr);
  const fonts = new Map(); for (const tx of fr.findAllWithCriteria({ types: ['TEXT'] })) if (tx.characters.length) for (const f of tx.getRangeAllFontNames(0, tx.characters.length)) fonts.set(f.family + '|' + f.style, f);
  for (const f of fonts.values()) await figma.loadFontAsync(f);
  const log = [fr.name];
  const kids = fr.children.filter(n => n.visible && !/^(FONDO|HALO|logo)/i.test(n.name));
  const cta = kids.find(n => /^cta/.test(n.name));
  const visual = kids.find(n => /^VISUAL/.test(n.name));
  const resto = kids.filter(n => n !== cta && n !== visual).sort((a, b) => (a.y - b.y) || (a.x - b.x));
  // el visual entra en su lugar de lectura (por y), pero nunca después de 0,9 s
  const orden = resto.slice(); if (visual) { let i = orden.findIndex(n => n.y > visual.y); if (i < 0) i = orden.length; orden.splice(i, 0, visual); }
  const N = orden.length, step = N > 1 ? Math.min(0.18, 1.25 / (N - 1)) : 0; let ultimo = 0.15;
  const pings = [];
  orden.forEach((n, i) => {
    const s = 0.15 + i * step, ex = SAL + (N - 1 - i) * 0.035; ultimo = Math.max(ultimo, s);
    if (n === visual) { const v = /celular Tarifas/.test(n.name) ? visualA : /^VISUAL C/.test(n.name) ? visualC : visualB;
      const fin = v(n, Math.min(s, 0.9), ex, log); ultimo = Math.max(ultimo, Math.min(fin, 1.9));
      if (v === visualB) pings.push(...n.children.filter(c => c.type === 'INSTANCE'));
      if (v === visualC) pings.push(...n.children.filter(c => /^TARJETA/.test(c.name)).map(c => c.findOne(x => x.type === 'TEXT' && /comisión|Respondida/i.test(x.characters))).filter(Boolean).map(t => t.parent));
      return; }
    const tn = n.type === 'FRAME' && /^MÁSCARA/.test(n.name) ? n.children[0] : n; // re-ejecución: el texto ya está en su máscara
    if (tn.type === 'TEXT' && /^(titular|bajada|con)$/.test(tn.name)) { texto(tn, s, ex); log.push('texto ' + tn.name + ' ' + r3(s)); return; }
    if (/^pill/i.test(n.name)) { pop(n, s, ex); log.push('pill ' + r3(s)); return; }
    if (/^datos/.test(n.name)) { let t = s; for (const col of n.children) { fade(col, t, 0.45, ex); grow(col, 0.86, t, 0.7, ex, BACK); t += 0.13; } ultimo = Math.max(ultimo, t);
      pings.push(n.children[1]); log.push('datos de a uno desde ' + r3(s)); return; }
    if (/^speakers/.test(n.name)) { entra(n, s, ex); let t = s + 0.3; for (const it of n.children) { const av = it.children[0]; if (av) pop(av, t, ex); t += 0.14; } log.push('speakers ' + r3(s)); return; }
    if (/^fuente/.test(n.name)) { fade(n, Math.max(s, 1.2), 0.6, ex); return; }
    entra(n, s, ex); log.push('entra ' + n.name.slice(0, 24) + ' ' + r3(s));
  });
  if (cta) { const s = Math.min(ultimo + 0.25, 2.1), op = cta.opacity;
    track(cta, 'OPACITY', FL, [[0, 0], [s, 0], [s + 0.4, op, EXPO], [SAL, op], [SAL + 0.4, 0, EIN], [D, 0]], op);
    track(cta, 'SCALE_XY', VE, [[0, 0.86], [s, 0.86], [s + 0.6, 1, BACK], [4.6, 1], [4.75, 0.95, EXPO], [5.1, 1, BACK], [8.6, 1], [8.75, 0.95, EXPO], [9.1, 1, BACK], [SAL, 1], [D, 1]], 1);
    const sh = cta.findOne(n => /SHIMMER/.test(n.name));
    if (sh) { const dx = cta.width - sh.x + sh.width; track(sh, 'TRANSLATION_X', FL, [[0, 0], [3.2, 0], [3.95, dx, INOUT], [3.96, 0], [7.4, 0], [8.15, dx, INOUT], [8.16, 0], [D, 0]], 0); }
    log.push('CTA ' + r3(s) + ' · shimmer 3,2/7,4 · press 4,6/8,6'); }
  // ping de vida a las 6,2 (un efecto por vez), escalonado
  pings.forEach((p, i) => { try { ping(p, 6.2 + i * 0.12); } catch (e) {} });
  fr.setTimelineDuration(fr.id, D);
  return log;
}

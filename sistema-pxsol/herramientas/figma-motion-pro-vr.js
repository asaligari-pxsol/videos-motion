// figma-motion-pro-vr.js · motor de motion «PRO» para RRSS de VR (Plugin API, use_figma). 16/11/2026.
// Evolución de figma-motion-senior-vr.js. Receta: memorias motion-v2-senior-figma, motion-organicos-ux-ui y vr-stop-scroll-tamanos.
// Uso: definir FRAMES = [[id, rol]] con rol 'portada' | 'interna' | 'cierre' | 'placa' | 'story'.
// Reglas para Nexus:
//  · Portada de carrusel: completa desde el cuadro 0 (el feed muestra el primer cuadro). Sólo vida: flecha, ping de etiqueta.
//  · Internas y cierre: 8 s. Placas sueltas y stories: 10 s. Todo leído antes de 2,5 s. Salida inversa al final para que el loop cierre.
//  · baseValue = valor VISIBLE (el PNG de FB y el estático muestran eso).
//  · Nunca se mueven: fotos, bloques sólidos, degradés, logo de marca, guía.
//  · No correr dos veces sobre el mismo frame (los textos quedan dentro de «MÁSCARA ·»). Para rehacer, deshacer con quitarMotion().
const EXPO = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.16, y1: 1, x2: 0.3, y2: 1 } };
const EIN  = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.7, y1: 0, x2: 0.84, y2: 0 } };
const INOUT= { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.65, y1: 0, x2: 0.35, y2: 1 } };
const BACK = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.34, y1: 1.45, x2: 0.64, y2: 1 } };
const LIN  = { type: 'LINEAR', easingFunctionCubicBezier: { x1: 0, y1: 0, x2: 1, y2: 1 } };
const PR = (name) => ({ type: 'PROPERTY', name });
const FL = (v) => ({ type: 'FLOAT', value: v });
const VE = (v) => ({ type: 'VECTOR', value: { x: v, y: v } });
const r3 = (x) => Math.round(x * 1000) / 1000;
function track(node, prop, mk, keys, vis) {
  const kf = []; let last = -1;
  for (const [t, v, e] of keys) { const tt = r3(Math.max(t, last + 0.001)); kf.push({ easing: e || LIN, value: mk(v), timelinePosition: tt }); last = tt; }
  node.applyManualKeyframeTrack(PR(prop), { baseValue: mk(vis), keyframes: kf });
}
// entra en s (dur), queda, sale en ex (0,45 s) y queda oculto hasta D
function io(node, prop, mk, hid, vis, s, dur, ex, D, e) {
  ex = Math.min(ex, D - 0.5);
  track(node, prop, mk, [[0, hid], [s, hid], [s + dur, vis, e || EXPO], [ex, vis], [ex + 0.45, hid, EIN], [D, hid]], vis);
}
const fade = (n, s, d, ex, D) => io(n, 'OPACITY', FL, 0, n.opacity, s, d, ex, D);
const rise = (n, px, s, d, ex, D, e) => io(n, 'TRANSLATION_Y', FL, px, 0, s, d, ex, D, e);
const pop  = (n, s, ex, D) => { fade(n, s, 0.35, ex, D); io(n, 'SCALE_XY', VE, 0.5, 1, s, 0.6, ex, D, BACK); };
function mask(node, name) { // envuelve en un frame con clip, en el mismo lugar
  const par = node.parent; const idx = par.children.indexOf(node);
  const m = figma.createFrame(); m.name = name + ' · ' + node.name.slice(0, 36); m.fills = []; m.clipsContent = true;
  par.insertChild(idx, m); m.x = node.x - 10; m.y = node.y - 10; m.resize(Math.max(1, node.width + 20), node.height + 20);
  m.appendChild(node); node.x = 10; node.y = 10; return m;
}
const ESTATICO = /^(foto|bloque|banda|degrad|gu[ií]a|logo|separaci|velo|halo)/i;
async function cargarFuentes(fr) {
  const fonts = new Map();
  for (const tx of fr.findAllWithCriteria({ types: ['TEXT'] })) if (tx.characters.length) for (const f of tx.getRangeAllFontNames(0, tx.characters.length)) fonts.set(f.family + '|' + f.style, f);
  for (const f of fonts.values()) await figma.loadFontAsync(f);
}
// Titulares y bajadas: suben desde la máscara
function textoMascara(t, s, ex, D, log) {
  mask(t, 'MÁSCARA');
  rise(t, t.height + 30, s, 0.85, ex, D);
  log.push('texto «' + t.characters.slice(0, 22).replace(/\n/g, ' ') + '» ' + r3(s));
}
// Interior de tarjetas: cada pieza de UI en secuencia
function interior(card, s0, ex, D, log) {
  let t = s0; const kids = card.children.slice().filter(c => c.visible && !/^separaci|^logo/i.test(c.name)).sort((a, b) => (a.y - b.y) || (a.x - b.x));
  const esCal = /calendario/i.test(card.name), esChat = /chat/i.test(card.name);
  let n = 0;
  for (const c of kids) {
    if (esCal) { // sólo las fechas pico: se marcan en secuencia
      if (c.type === 'ELLIPSE') { pop(c, t, ex, D); t += 0.12; n++; }
      continue;
    }
    if (/^mensaje/i.test(c.name)) { fade(c, t, 0.35, ex, D); rise(c, 26, t, 0.55, ex, D, BACK); t += 0.5; n++; continue; } // chat: llegan de a uno
    if (/^bloqueo/i.test(c.name)) { // barra que se pinta de izquierda a derecha
      const m = mask(c, 'BARRIDO'); io(c, 'TRANSLATION_X', FL, -c.width - 10, 0, t, 0.7, ex, D, INOUT); t += 0.45; n++; continue;
    }
    if (c.type === 'TEXT' && c.fontSize >= 60) { textoMascara(c, t, ex, D, log); t += 0.14; n++; continue; }
    if (c.type === 'TEXT') { fade(c, t, 0.4, ex, D); rise(c, 14, t, 0.5, ex, D); t += esChat ? 0.06 : 0.07; n++; continue; }
    if (/etiqueta|canal|bot[oó]n|chip/i.test(c.name) || c.type === 'VECTOR' || (c.type === 'FRAME' && c.width < 260 && c.height < 120)) { pop(c, t, ex, D); t += 0.1; n++; continue; }
    if (c.type === 'ELLIPSE' || c.type === 'RECTANGLE') { pop(c, t, ex, D); t += 0.08; n++; continue; }
  }
  log.push('  interior ' + n + ' piezas hasta ' + r3(t));
  return t;
}
async function animar(id, rol) {
  const fr = await figma.getNodeByIdAsync(id);
  await cargarFuentes(fr);
  const D = (rol === 'portada' || rol === 'interna' || rol === 'cierre') ? 8 : 10;
  const log = [fr.name + ' · ' + rol + ' · ' + D + ' s'];
  const kids = fr.children.slice();
  const cta = kids.find(n => /^CTA/.test(n.name));
  const flecha = kids.find(n => /^flecha/i.test(n.name));
  if (flecha) { track(flecha, 'TRANSLATION_X', FL, [[0, 0], [3.4, 0], [3.65, 18, EXPO], [4.0, 0, BACK], [5.2, 0], [5.45, 18, EXPO], [5.8, 0, BACK], [D, 0]], 0); log.push('flecha empuja 3,4 y 5,2'); }
  if (rol === 'portada') { // completa siempre: sólo vida
    const pills = fr.findAll(n => n.name === 'etiqueta');
    for (const p of pills) track(p, 'SCALE_XY', VE, [[0, 1], [2.4, 1], [2.6, 1.07, EXPO], [2.95, 1, BACK], [D, 1]], 1);
    if (pills.length) log.push('ping de etiqueta 2,4');
    fr.setTimelineDuration(fr.id, D); return log;
  }
  const entran = kids.filter(n => n !== cta && n !== flecha && n.visible && !ESTATICO.test(n.name) && !/^tachado/i.test(n.name)).sort((a, b) => (a.y - b.y) || (a.x - b.x));
  const N = entran.length, step = N > 1 ? Math.min(0.2, 1.3 / (N - 1)) : 0;
  const sal = D - 1.05; let ultimo = 0.15;
  entran.forEach((n, i) => {
    const s = 0.15 + i * step, ex = sal + (N - 1 - i) * 0.035; ultimo = Math.max(ultimo, s);
    try {
      if (/^comilla/i.test(n.name)) { // la comilla gigante aparece lenta, detrás
        const op = n.opacity; io(n, 'OPACITY', FL, 0, op, Math.max(0, s - 0.15), 1.4, ex, D); rise(n, 60, Math.max(0, s - 0.15), 1.6, ex, D); log.push('comilla lenta ' + r3(s)); return;
      }
      if (n.type === 'TEXT') { textoMascara(n, s, ex, D, log);
        if (n.name === 'tarea') { // el tachado se dibuja después de leer la tarea
          const y = n.parent.y + 10; const line = fr.children.find(l => /^tachado/i.test(l.name) && Math.abs(l.y - (y + n.height * 0.52)) < 30);
          if (line) { mask(line, 'TRAZO'); io(line, 'TRANSLATION_X', FL, -line.width - 10, 0, s + 0.75, 0.55, ex, D, INOUT); log.push('  tachado ' + r3(s + 0.75)); }
        }
        return; }
      if (n.name === 'etiqueta' || /^canal/i.test(n.name)) { pop(n, s, ex, D); log.push('pop «' + n.name + '» ' + r3(s)); return; }
      // tarjetas, mockups y contenedores: suben con fade y se arman por dentro
      fade(n, s, 0.6, ex, D); rise(n, 80, s, 0.9, ex, D);
      log.push('tarjeta «' + n.name.slice(0, 26) + '» ' + r3(s));
      if ('children' in n) { const fin = interior(n, s + 0.35, ex - 0.02, D, log); ultimo = Math.max(ultimo, Math.min(fin - 0.4, 2.2)); }
    } catch (e) { log.push('ERROR ' + n.name + ': ' + e.message); }
  });
  if (cta) { const s = Math.min(ultimo + 0.3, 2.3);
    track(cta, 'OPACITY', FL, [[0, 0], [s, 0], [s + 0.45, cta.opacity, EXPO], [sal, cta.opacity], [sal + 0.4, 0, EIN], [D, 0]], cta.opacity);
    track(cta, 'SCALE_XY', VE, [[0, 0.88], [s, 0.88], [s + 0.6, 1, BACK], [4.6, 1], [4.75, 0.95, EXPO], [5.1, 1, BACK], [sal, 1], [D, 1]], 1);
    log.push('CTA ' + r3(s) + ', se presiona 4,6'); }
  fr.setTimelineDuration(fr.id, D);
  return log;
}

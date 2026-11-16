// figma-motion-senior-vr.js: motor de motion «senior» para piezas RRSS de VR (Plugin API, use_figma).
// Receta: memoria motion-v2-senior-figma + motion-organicos-ux-ui.
// Uso: definir FRAMES = [[id, rol]] con rol 'portada' | 'interna' | 'post' | 'story' y pegar al final del script.
// No se mueven: fotos, velos, halos, mockups, celulares ni logo de marca.
// Sí se mueven: textos (suben dentro de una máscara), etiquetas y globitos (pop), tarjetas y pantallas (suben),
// filas y KPIs de las pantallas (se arman en secuencia), CTA (entra al final y se presiona), flecha de deslizar y brillo.
const EXPO = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.16, y1: 1, x2: 0.3, y2: 1 } };
const EIN  = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.7, y1: 0, x2: 0.84, y2: 0 } };
const INOUT= { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.65, y1: 0, x2: 0.35, y2: 1 } };
const BACK = { type: 'CUSTOM_CUBIC_BEZIER', easingFunctionCubicBezier: { x1: 0.34, y1: 1.45, x2: 0.64, y2: 1 } };
const LIN  = { type: 'LINEAR', easingFunctionCubicBezier: { x1: 0, y1: 0, x2: 1, y2: 1 } };
const P = (name) => ({ type: 'PROPERTY', name });
const FL = (v) => ({ type: 'FLOAT', value: v });
const VE = (v) => ({ type: 'VECTOR', value: { x: v, y: v } });
const r3 = (x) => Math.round(x * 1000) / 1000;

// OJO: baseValue = valor VISIBLE (el estático/PNG muestra el baseValue). Si se pone el oculto, la pieza quieta sale vacía.
// En los patrones de entrada el visible es la clave 2; en los de «vida» (brillo, flecha, CTA) es la clave 0.
function track(node, prop, mk, keys, base) { // keys: [[t, value, easing]]
  const kf = []; let last = -1;
  for (const [t, v, e] of keys) { const tt = r3(Math.max(t, last + 0.001)); kf.push({ easing: e || LIN, value: mk(v), timelinePosition: tt }); last = tt; }
  const vis = base !== undefined ? base : (keys.length >= 5 ? keys[2][1] : keys[0][1]);
  node.applyManualKeyframeTrack(P(prop), { baseValue: mk(vis), keyframes: kf });
}
// OJO 2: no correr dos veces sobre el mismo frame: la segunda vez lee la opacidad 0 que dejó la primera
// y los textos ya están dentro de «MÁSCARA ·». Para rehacer, clonar de nuevo el original.
// Los frames de REIMPACTO tienen «bloque texto» (sin auto-layout): abrirlo y animar cada hijo por separado.
function limpiar(n) {
  for (const k of Object.keys(n.manualKeyframeTracks || {})) { try { n.removeManualKeyframeTrack(P(k)); } catch (e) {} }
  if ('children' in n && n.type !== 'INSTANCE') n.children.forEach(limpiar);
}
const QUIETO = /foto|velo|halo|mockup|pantalla real|iphone|celular|mano|fondo|bg|gu[ií]a|imagen|image|photo|shimmer/i;
const esLogo = (n) => /logo/i.test(n.name) && !/globito|isotipo/i.test(n.name);

// Entrada + salida en loop. hidden/visible por propiedad.
function entra(node, props, s, dur, D, salida, easeIn) {
  const ex = Math.min(D - 0.5, salida);
  for (const [prop, mk, hid, vis] of props) {
    track(node, prop, mk, [[0, hid], [s, hid], [s + dur, vis, easeIn || EXPO], [ex, vis], [ex + 0.45, hid, EIN], [D, hid]]);
  }
}

async function animar(frameId, rol) {
  const fr = await figma.getNodeByIdAsync(frameId);
  limpiar(fr);
  const D = rol === 'portada' || rol === 'interna' ? 8 : rol === 'story' ? 10 : 10;
  const log = { frame: fr.name, rol, D, items: [] };
  const hijos = fr.children.slice();
  // flecha, CTA, brillo
  const cta = hijos.find(n => /^cta|bot[oó]n/i.test(n.name) && n.type !== 'TEXT');
  const flecha = hijos.find(n => /deslizar|afordancia|flecha/i.test(n.name));
  const host = hijos.find(n => /shimmer/i.test(n.name));
  const franja = host && 'children' in host ? host.children[0] : null;
  // brillo: barre una vez a los 3 s
  if (franja) { const x0 = franja.x; track(franja, 'TRANSLATION_X', FL, [[0, 0], [3.0, 0], [4.1, fr.width + Math.abs(x0) + 200, INOUT], [D, fr.width + Math.abs(x0) + 200]]); log.items.push('brillo 3,0 s'); }
  if (flecha) { track(flecha, 'TRANSLATION_X', FL, [[0, 0], [4.2, 0], [4.45, 16, EXPO], [4.8, 0, BACK], [5.9, 0], [6.15, 16, EXPO], [6.5, 0, BACK], [D, 0]]); log.items.push('flecha empuja 4,2 y 5,9'); }

  if (rol === 'portada') { // completa desde el cuadro 0: sólo vida
    if (cta) { track(cta, 'SCALE_XY', VE, [[0, 1], [4.6, 1], [4.75, 0.955, EXPO], [5.1, 1, BACK], [D, 1]]); log.items.push('CTA se presiona 4,6'); }
    fr.setTimelineDuration(fr.id, D); return log;
  }
  // elementos que entran, en orden de lectura
  const entran = hijos.filter(n => n !== cta && n !== flecha && n !== host && n.visible && !esLogo(n) && !(QUIETO.test(n.name) && n.type !== 'TEXT') && !(n.type === 'RECTANGLE' || n.type === 'ELLIPSE' || n.type === 'VECTOR' || n.type === 'LINE'));
  entran.sort((a, b) => (a.y - b.y) || (a.x - b.x));
  const n = entran.length, step = n > 1 ? Math.min(0.22, 1.45 / (n - 1)) : 0;
  const salidaBase = D - 1.05;
  let t = 0.15, ultimo = 0;
  const fonts = new Map();
  for (const tx of fr.findAllWithCriteria({ types: ['TEXT'] })) if (tx.characters.length) for (const f of tx.getRangeAllFontNames(0, tx.characters.length)) fonts.set(f.family + '|' + f.style, f);
  for (const f of fonts.values()) await figma.loadFontAsync(f);
  entran.forEach((node, i) => {
    const s = 0.15 + i * step; ultimo = s;
    const sal = salidaBase + (n - 1 - i) * 0.035;
    const op = node.opacity;
    const nm = node.name;
    try {
      if (node.type === 'TEXT') { // máscara + sube
        const par = node.parent; const idx = par.children.indexOf(node);
        const m = figma.createFrame(); m.name = 'MÁSCARA · ' + nm.slice(0, 40); m.fills = []; m.clipsContent = true;
        par.insertChild(idx, m); m.x = node.x; m.y = node.y - 10; m.resize(Math.max(1, node.width + 20), node.height + 24);
        m.appendChild(node); node.x = 0; node.y = 10;
        track(node, 'TRANSLATION_Y', FL, [[0, node.height + 40], [s, node.height + 40], [s + 0.85, 0, EXPO], [sal, 0], [sal + 0.45, -(node.height + 40), EIN], [D, -(node.height + 40)]]);
        log.items.push(`texto «${nm.slice(0, 24)}» ${r3(s)}`);
      } else if (/etiqueta|chip|pill|label|globito|isotipo|medall|badge|bandera/i.test(nm) || (node.width < 260 && node.height < 260)) { // pop
        entra(node, [['OPACITY', FL, 0, op], ['SCALE_XY', VE, 0.45, 1]], s, 0.6, D, sal, BACK);
        log.items.push(`pop «${nm.slice(0, 24)}» ${r3(s)}`);
      } else { // tarjeta o pantalla: sube 72 + fade, y adentro se arma
        entra(node, [['OPACITY', FL, 0, op], ['TRANSLATION_Y', FL, 72, 0]], s, 0.85, D, sal);
        const filas = 'findAll' in node ? node.findAll(c => (c.type === 'FRAME' || c.type === 'INSTANCE') && /^(tr\/|card\/|f\/|kpi|fila|row|item|res\/|reserva|msg|mensaje|chat|evento|bloque)/i.test(c.name)).slice(0, 14) : [];
        filas.forEach((c, j) => {
          const s2 = s + 0.35 + j * 0.07; const sal2 = sal - 0.02;
          entra(c, [['OPACITY', FL, 0, c.opacity], ['TRANSLATION_Y', FL, 22, 0]], s2, 0.5, D, sal2);
        });
        log.items.push(`tarjeta «${nm.slice(0, 24)}» ${r3(s)}${filas.length ? ' + ' + filas.length + ' filas' : ''}`);
      }
    } catch (e) { log.items.push(`ERROR ${nm}: ${e.message}`); }
  });
  if (cta) {
    const s = Math.min(ultimo + 0.25, 1.9);
    track(cta, 'OPACITY', FL, [[0, 0], [s, 0], [s + 0.5, cta.opacity, EXPO], [salidaBase, cta.opacity], [salidaBase + 0.4, 0, EIN], [D, 0]]);
    track(cta, 'SCALE_XY', VE, [[0, 0.9], [s, 0.9], [s + 0.55, 1, BACK], [4.6, 1], [4.75, 0.955, EXPO], [5.1, 1, BACK], [salidaBase, 1], [D, 1]]);
    log.items.push('CTA entra ' + r3(s) + ' y se presiona 4,6');
  }
  fr.setTimelineDuration(fr.id, D);
  return log;
}

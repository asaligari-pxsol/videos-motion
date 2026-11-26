// Pegar en use_figma. Cambiar SECTION_ID por la sección de la PPT (frames 1920x1080 llamados «NN — TÍTULO»).
// Crea la página «EXPORT SLIDES (temporal, borrar)» con dos clones por hoja:
//   BG     = sólo fondo y halos (FONDO / BLOB / HALO)  → fondo de la diapositiva, SIN texto
//   DECOR  = todo lo demás, con los textos OCULTOS y cada elemento envuelto en un WRAP con 80 px de margen
// Escala los clones x2 (los recortes salen a 2x) y devuelve, por hoja: textos (para texto nativo en Slides),
// formas (tarjetas, pastillas, barras y paneles → formas nativas) e ids a exportar con get_screenshot.
// Si la respuesta es muy larga, correr con WANT = ['01','02',…] por tandas.
const SECTION_ID = '0000:000';
const WANT = null;
const src = await figma.getNodeByIdAsync(SECTION_ID);
const frames = src.children.filter(n => n.type === 'FRAME').sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
let pg = figma.root.children.find(p => p.name === 'EXPORT SLIDES (temporal, borrar)');
if (!pg) { pg = figma.createPage(); pg.name = 'EXPORT SLIDES (temporal, borrar)'; }
await figma.setCurrentPageAsync(pg);
for (const c of [...pg.children]) c.remove();
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const isBg = n => /^(FONDO|BLOB|HALO)/.test(n.name);
const isShape = n => /^(CARD|Pill|PASO|PANEL|BARRA|CONTENT)/.test(n.name);
const keepText = n => /^(CARD|Pill|PASO|PANEL|CONTENT|BANDERA)/.test(n.name);
const out = {};
let i = 0;
for (const f of frames) {
  const key = f.name.slice(0, 2); if (WANT && !WANT.includes(key)) continue;
  const bg = f.clone(); pg.appendChild(bg); bg.x = 0; bg.y = i * 1300; bg.name = 'BG ' + f.name;
  for (const k of [...bg.children]) if (!isBg(k)) k.remove();
  const D = f.clone(); pg.appendChild(D); D.x = 2200; D.y = i * 1300; D.name = 'DECOR ' + f.name; i++;
  for (const k of [...D.children]) if (isBg(k)) k.remove();
  const fx = D.absoluteTransform[0][2], fy = D.absoluteTransform[1][2];
  const rel = n => { const b = n.absoluteBoundingBox; return [Math.round(b.x - fx), Math.round(b.y - fy), Math.round(b.width), Math.round(b.height)]; };
  const texts = [], shapes = [];
  for (const top of [...D.children]) {
    const cand = top.type === 'TEXT' ? [top] : (keepText(top) && 'findAll' in top ? top.findAll(n => n.type === 'TEXT') : []);
    for (const t of cand) {
      if (!t.visible || t.characters.trim() === '') continue;
      const segs = t.getStyledTextSegments(['fontName', 'fontSize', 'fills', 'lineHeight']).map(s => [s.start, s.end, s.fontName.style, s.fontSize,
        (s.fills[0] && s.fills[0].type === 'SOLID') ? hex(s.fills[0].color) : '#000000', (s.fills[0] && s.fills[0].opacity != null) ? +s.fills[0].opacity.toFixed(2) : 1,
        s.lineHeight.unit === 'PIXELS' ? Math.round(s.lineHeight.value) : (s.lineHeight.unit === 'PERCENT' ? Math.round(s.fontSize * s.lineHeight.value / 100) : 0)]);
      texts.push([...rel(t).slice(0, 2), Math.round(t.width), Math.round(t.height), t.textAlignHorizontal[0], t.characters, segs]);
      t.visible = false;
    }
    if (isShape(top)) {
      const f0 = (top.fills || []).find(p => p.visible !== false);
      shapes.push({ n: top.name.slice(0, 24), b: rel(top), r: typeof top.cornerRadius === 'number' ? top.cornerRadius : 0,
        fill: f0 && f0.type === 'SOLID' ? [hex(f0.color), +(f0.opacity ?? 1).toFixed(2)] : null,
        stroke: (top.strokes || []).filter(s => s.visible !== false && s.type === 'SOLID').map(s => [hex(s.color), +(s.opacity ?? 1).toFixed(2), top.strokeWeight]),
        shadow: (top.effects || []).some(e => e.visible !== false && e.type === 'DROP_SHADOW'),
        // OJO: si la pastilla es auto-layout, al ocultar el texto se achica. El ancho se recalcula en build_editable.py midiendo el texto.
        inner: 'findAll' in top ? top.findAll(q => q.type !== 'TEXT' && q.visible && /^(foto|LOGO|ÍCONO|Frame|FLECHA|punto)/.test(q.name)).map(q => [q.id, q.name.slice(0, 18), ...rel(q)]) : [] });
    }
  }
  const images = [];
  for (const top of [...D.children]) {
    if (top.type === 'TEXT' || !top.visible || isShape(top)) continue;
    const PAD = 80, b = top.absoluteRenderBounds || top.absoluteBoundingBox;
    const w = figma.createFrame(); w.name = 'WRAP ' + top.name; w.fills = []; w.clipsContent = true;
    D.insertChild(D.children.indexOf(top), w);
    const x0 = Math.floor(b.x - fx - PAD), y0 = Math.floor(b.y - fy - PAD);
    w.x = x0; w.y = y0; w.resize(Math.ceil(b.width + 2 * PAD), Math.ceil(b.height + 2 * PAD));
    const ox = top.x, oy = top.y; w.appendChild(top); top.x = ox - x0; top.y = oy - y0;
    images.push([w.id, x0, y0, top.name.slice(0, 24)]);
  }
  out[key] = { bg: bg.id, texts, shapes, images };
}
for (const F of pg.children) if (Math.abs(F.width - 1920) < 1) F.rescale(2);
return out;

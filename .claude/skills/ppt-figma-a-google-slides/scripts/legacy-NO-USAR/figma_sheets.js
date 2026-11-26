// Pegar en use_figma (reemplazar SECTION_ID). Arma una página temporal «EXPORT · PPT (temporal)» con una
// «hoja de capas» por slide, de 1920 x 5400: fila 0 = fondo fijo, 1/2 = contenido sobre negro/blanco,
// 3/4 = visual sobre negro/blanco (con eso se calcula la transparencia exacta). Devuelve meta.json.
// Clasificación por nombre de capa (convención de las PPT de Pxsol en Figma):
//   visual    = OBJETO / NOTEBOOK / NAVEGADOR / CELULAR / FOTO / POLAROID / SOMBRA / MOCKUP
//   contenido = CARD / PASO / PANEL / BANDERA / BARRA
//   todo lo demás (fondo, halos, pill, titular, subtítulo, fuentes, pie, logos) queda FIJO en el fondo.
const SECTION_ID = 'XXXX:YYY';
const sec = await figma.getNodeByIdAsync(SECTION_ID);
const ks = [...sec.children].filter(c => /^\d\d — /.test(c.name)).sort((a, b) => parseInt(a.name) - parseInt(b.name));
let pg = figma.root.children.find(p => p.name === 'EXPORT · PPT (temporal)');
if (!pg) { pg = figma.createPage(); pg.name = 'EXPORT · PPT (temporal)'; }
await pg.loadAsync(); [...pg.children].forEach(c => c.remove());
const VIS = /^(OBJETO|NOTEBOOK|NAVEGADOR|CELULAR|FOTO|POLAROID|SOMBRA|MOCKUP)/, CON = /^(CARD|PASO|PANEL|BANDERA|BARRA)/;
const cls = c => VIS.test(c.name) ? 'v' : CON.test(c.name) ? 'c' : 's';
const meta = []; let x = 0;
for (const s of ks) {
  const idx = parseInt(s.name), sx = s.absoluteTransform[0][2], sy = s.absoluteTransform[1][2];
  const items = { c: [], v: [] };
  for (const c of s.children) { const k = cls(c); if (k === 's') continue; const b = c.absoluteRenderBounds || c.absoluteBoundingBox; items[k].push({ name: c.name.slice(0, 40), x: b.x - sx, y: b.y - sy, w: b.width, h: b.height }); }
  const sheet = figma.createFrame(); pg.appendChild(sheet); sheet.name = 'SHEET ' + String(idx).padStart(2, '0');
  sheet.resize(1920, 1080 * 5); sheet.x = x; sheet.y = 0; sheet.fills = []; sheet.clipsContent = true; x += 2100;
  const bg = s.clone(); sheet.appendChild(bg); bg.x = 0; bg.y = 0; [...bg.children].forEach(c => { if (cls(c) !== 's') c.remove(); });
  for (const [k, row, col] of [['c', 1, 0], ['c', 2, 1], ['v', 3, 0], ['v', 4, 1]]) {
    const cell = figma.createFrame(); sheet.appendChild(cell); cell.name = k + (col ? ' white' : ' black');
    cell.resize(1920, 1080); cell.x = 0; cell.y = 1080 * row; cell.clipsContent = true;
    cell.fills = [{ type: 'SOLID', color: { r: col, g: col, b: col } }];
    for (const c of s.children) { if (cls(c) !== k) continue; const cl = c.clone(); cell.appendChild(cl); cl.x = c.x; cl.y = c.y; }
  }
  meta.push({ i: idx, title: s.name.replace(/^\d\d — /, ''), sheet: sheet.id, c: items.c, v: items.v });
}
return JSON.stringify(meta);

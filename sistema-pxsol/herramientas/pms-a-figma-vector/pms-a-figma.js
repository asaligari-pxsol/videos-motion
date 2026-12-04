// PMS real → Figma en VECTOR (texto vivo, nítido a cualquier tamaño). 04/12/2026, Tarifas y Disponibilidad.
// Se pega en la consola del PMS (o con javascript_tool de Claude in Chrome) con la sesión YA abierta por la persona.
// NO modifica la página: lee el DOM, arma una copia posicionada en absoluto y la anonimiza en el texto copiado.
// Después se manda a Figma con la URL de un solo uso de la tool html_to_figma (POST directo desde la página,
// porque la extensión bloquea leer el HTML de vuelta). Ver LEEME.md.

window.__anon = function (h) {
  // Pares [real, ficticio]: completar con el nombre REAL del hotel y del usuario de la sesión antes de correr.
  (window.__ANON_PARES || [['NOMBRE DEL HOTEL REAL', 'Hotel Los Álamos'], ['NOMBRE DEL USUARIO REAL', 'Laura Gómez']])
    .forEach(([a, b]) => { h = h.split(a).join(b); });
  // precios con coma decimal: +9 %, mismos decimales · enteros de 2 cifras: +9 %
  h = h.replace(/>(\d{1,3}),(\d{1,2})</g, (m, a, b) => '>' + (parseFloat(a + '.' + b) * 1.09).toFixed(b.length).replace('.', ',') + '<');
  h = h.replace(/>(\d{2})</g, (m, a) => '>' + Math.round(parseInt(a) * 1.09) + '<');
  return h;
};

window.__serialize3 = function (root) {
  const VW = innerWidth, VH = innerHeight, out = [];
  const P = ['color', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'text-transform'];
  // OJO: font-family va con comillas simples; con dobles rompe el style="" y se pierden tamaño y peso.
  const sty = cs => P.map(q => q + ':' + cs.getPropertyValue(q)).join(';') + ";font-family:'Public Sans',sans-serif";
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const inter = (a, b) => ({ l: Math.max(a.l, b.l), t: Math.max(a.t, b.t), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) });
  const empty = c => c.r - c.l <= 0.5 || c.b - c.t <= 0.5;
  const R = r => ({ l: r.left, t: r.top, r: r.right, b: r.bottom });
  const f = v => (+v).toFixed(2);
  const wrap = (c, inner) => `<div style="left:${f(c.l)}px;top:${f(c.t)}px;width:${f(c.r - c.l)}px;height:${f(c.b - c.t)}px;overflow:hidden">${inner}</div>`;
  const rel = (r, c) => ({ left: r.left - c.l, top: r.top - c.t });
  const tr = c => !c || c === 'transparent' || /,\s*0\)$/.test(c);
  // íconos de fuente (MDI) en ::before → PNG 4x
  function glyph(el, pseudo, clip, o) {
    const ps = getComputedStyle(el, pseudo); let ct = ps.content;
    if (!ct || ct === 'none' || ct === 'normal' || ct === '""') return; ct = ct.replace(/^"|"$/g, '');
    if (!/[-\u{F0000}-\u{FFFFF}]/u.test(ct)) return;
    const r = el.getBoundingClientRect(); const fs = parseFloat(ps.fontSize); const S = 4;
    const w = Math.ceil(Math.max(r.width, fs)), h = Math.ceil(Math.max(r.height, fs));
    const cv = document.createElement('canvas'); cv.width = w * S; cv.height = h * S; const x = cv.getContext('2d'); x.scale(S, S);
    x.font = `${ps.fontWeight} ${fs}px ${ps.fontFamily}`; x.fillStyle = ps.color; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(ct, w / 2, h / 2);
    const p = rel(r, clip); out.push(wrap(clip, `<img src="${cv.toDataURL()}" style="position:absolute;left:${f(p.left)}px;top:${f(p.top)}px;width:${w}px;height:${h}px;opacity:${o}">`));
  }
  function walk(el, clip, op) {
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (el.tagName === 'OL' && cs.position === 'fixed') return; // toasts
    const o = op * parseFloat(cs.opacity); if (o < 0.02) return;
    const r = el.getBoundingClientRect(); const rc = R(r); const vc = inter(rc, clip);
    if (el instanceof SVGSVGElement) {
      if (empty(vc)) return; const c = el.cloneNode(true); c.setAttribute('width', r.width); c.setAttribute('height', r.height); c.removeAttribute('class');
      const s = [el, ...el.querySelectorAll('*')], d = [c, ...c.querySelectorAll('*')];
      s.forEach((x, i) => { const k = getComputedStyle(x); ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-opacity', 'stroke-opacity'].forEach(p => d[i].style.setProperty(p, k.getPropertyValue(p).replace(/"/g, "'"))); d[i].removeAttribute('class'); });
      const p = rel(r, clip); out.push(wrap(clip, `<div style="left:${f(p.left)}px;top:${f(p.top)}px;width:${f(r.width)}px;height:${f(r.height)}px;opacity:${o}">${c.outerHTML.replace(/"/g, "'")}</div>`)); return;
    }
    if (el.tagName === 'IMG') {
      if (empty(vc)) return; const p = rel(r, clip); let src = ''; const isAvatar = r.width < 40 && r.top < 60 && r.left > 1200;
      if (!isAvatar) { try { const cv = document.createElement('canvas'); cv.width = el.naturalWidth || r.width * 4; cv.height = el.naturalHeight || r.height * 4; cv.getContext('2d').drawImage(el, 0, 0, cv.width, cv.height); src = cv.toDataURL(); } catch (e) { src = ''; } }
      out.push(wrap(clip, src ? `<img src="${src}" style="position:absolute;left:${f(p.left)}px;top:${f(p.top)}px;width:${f(r.width)}px;height:${f(r.height)}px;border-radius:${cs.borderRadius}">` : `<div style="left:${f(p.left)}px;top:${f(p.top)}px;width:${f(r.width)}px;height:${f(r.height)}px;border-radius:${cs.borderRadius};background:#d8c7b4"></div>`)); return;
    }
    if (!empty(vc)) {
      const bw = ['top', 'right', 'bottom', 'left'].map(s => parseFloat(cs['border-' + s + '-width'])), bc = ['top', 'right', 'bottom', 'left'].map(s => cs['border-' + s + '-color']);
      const isTri = r.width - bw[1] - bw[3] <= 0.5 && r.height - bw[0] - bw[2] <= 0.5 && bc.some(tr) && bc.some(c => !tr(c)) && bw.some(w => w > 0);
      if (isTri) { // triangulitos hechos con bordes CSS (marca de restricción) → SVG
        const W = r.width, H = r.height, cx = bw[3], cy = bw[0];
        const polys = [[[0, 0], [W, 0], [cx, cy]], [[W, 0], [W, H], [cx, cy]], [[0, H], [W, H], [cx, cy]], [[0, 0], [0, H], [cx, cy]]];
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}' viewBox='0 0 ${W} ${H}'>` + polys.map((pp, i) => (bw[i] > 0 && !tr(bc[i])) ? `<polygon points='${pp.map(q => q.join(',')).join(' ')}' fill='${bc[i]}'/>` : '').join('') + '</svg>';
        const p = rel(r, clip); out.push(wrap(clip, `<div style="left:${f(p.left)}px;top:${f(p.top)}px;width:${f(W)}px;height:${f(H)}px">${svg}</div>`));
      } else {
        const st = []; let draw = false; const bg = cs.backgroundColor;
        if (!tr(bg)) { st.push('background:' + bg); draw = true; }
        if (cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('url(')) { st.push('background-image:' + cs.backgroundImage.replace(/"/g, "'")); draw = true; }
        ['top', 'right', 'bottom', 'left'].forEach((s, i) => { if (bw[i] > 0 && cs['border-' + s + '-style'] !== 'none' && !tr(bc[i])) { st.push(`border-${s}:${bw[i]}px ${cs['border-' + s + '-style']} ${bc[i]}`); draw = true; } });
        if (cs.boxShadow && cs.boxShadow !== 'none') { st.push('box-shadow:' + cs.boxShadow); draw = true; }
        if (draw) { if (cs.borderRadius !== '0px') st.push('border-radius:' + cs.borderRadius); if (o < 1) st.push('opacity:' + o.toFixed(3)); const p = rel(r, clip); out.push(wrap(clip, `<div style="left:${f(p.left)}px;top:${f(p.top)}px;width:${f(r.width)}px;height:${f(r.height)}px;${st.join(';')}"></div>`)); }
      }
      glyph(el, '::before', clip, o); glyph(el, '::after', clip, o);
      if (el.tagName === 'INPUT') { const v = el.value || el.placeholder; if (v) { const pc = el.value ? cs : getComputedStyle(el, '::placeholder'); const p = rel(r, clip); out.push(wrap(clip, `<span style="left:${f(p.left + parseFloat(cs.paddingLeft))}px;top:${f(p.top)}px;height:${f(r.height)}px;line-height:${f(r.height)}px;white-space:pre;${sty(cs)};color:${pc.color}">${esc(v)}</span>`)); } }
    }
    const nclip = (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') ? inter(clip, rc) : clip; if (empty(nclip)) return;
    for (const ch of el.childNodes) {
      if (ch.nodeType === 3) {
        const t = ch.textContent.replace(/\s+/g, ' ').trim(); if (!t) continue;
        const rg = document.createRange(); rg.selectNodeContents(ch); const rr = rg.getBoundingClientRect(); if (empty(inter(R(rr), nclip))) continue;
        let txt = t; if (cs.textOverflow === 'ellipsis' && rr.right > nclip.r + 1) { const w = nclip.r - rr.left; const k = Math.max(1, Math.floor(t.length * w / rr.width) - 1); txt = t.slice(0, k).trimEnd() + '…'; }
        const p = rel(rr, nclip); out.push(wrap(nclip, `<span style="left:${f(p.left)}px;top:${f(p.top)}px;height:${f(rr.height)}px;line-height:${f(rr.height)}px;white-space:pre;opacity:${o};${sty(cs)}">${esc(txt)}</span>`));
      } else if (ch.nodeType === 1) walk(ch, nclip, o);
    }
  }
  walk(root || document.body, { l: 0, t: 0, r: VW, b: VH }, 1);
  return out;
};

// Un documento por pantalla (un POST por URL de html_to_figma; varias juntas con cssSelector se cuelgan).
window.__doc = function (title) {
  const body = window.__anon(window.__serialize3().join('\n'));
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>html,body{margin:0;padding:0}body{width:${innerWidth}px;height:${innerHeight}px;position:relative;overflow:hidden;background:#fff}#s{position:relative;width:${innerWidth}px;height:${innerHeight}px;overflow:hidden}#s div,#s span{position:absolute;box-sizing:border-box;margin:0;padding:0}</style></head><body><div id="s">${body}</div></body></html>`;
};
// Uso:  fetch(SUBMIT_URL,{method:'POST',headers:{'Content-Type':'text/html'},body:__doc('PMS REAL · …')})
//       (sin await si son varias: la consola corta a los 45 s)

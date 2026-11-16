import asyncio, json, sys
from playwright.async_api import async_playwright
OUT = sys.argv[1]
PAGES = {
  'home': 'https://www.pxsol.com/es-ar/',
  'pms': 'https://www.pxsol.com/es-ar/producto/pms-para-hoteles',
  'ads': 'https://www.pxsol.com/es-ar/producto/hotel-ads',
  'web': 'https://www.pxsol.com/es-ar/producto/pagina-web-hoteles',
  'crm': 'https://www.pxsol.com/es-ar/producto/crm-hoteles',
  'motor': 'https://www.pxsol.com/es-ar/producto/motor-de-reservas-hoteles',
  'channel': 'https://www.pxsol.com/es-ar/producto/channel-manager-hoteles',
  'rms': 'https://www.pxsol.com/es-ar/producto/rms-para-hoteles',
  'redes': 'https://www.pxsol.com/es-ar/producto/redes-sociales-hoteles',
}
JS = r'''() => {
  const cs = el => getComputedStyle(el);
  const txt = el => (el.innerText||'').trim().replace(/\s+/g,' ').slice(0,90);
  const vis = el => { const r = el.getBoundingClientRect(); return r.width>0 && r.height>0 && !el.closest('[data-pxsol-global]'); };
  const T = sel => [...document.querySelectorAll(sel)].filter(vis).slice(0,14).map(el => {
    const s = cs(el); const spans = [...el.querySelectorAll('span,em,strong,b')].map(x=>({t:txt(x),c:cs(x).color,w:cs(x).fontWeight,st:cs(x).fontStyle})).filter(x=>x.t).slice(0,3);
    return {t:txt(el), fs:s.fontSize, lh:s.lineHeight, fw:s.fontWeight, fst:s.fontStyle, c:s.color, ls:s.letterSpacing, al:s.textAlign, ff:s.fontFamily.split(',')[0], spans};
  });
  // fondos de secciones y bloques grandes
  const bgs = [];
  document.querySelectorAll('body *').forEach(el => {
    if (!vis(el)) return; const r = el.getBoundingClientRect(); if (r.width < 600 || r.height < 200) return;
    const s = cs(el); const bc = s.backgroundColor, bi = s.backgroundImage;
    if ((bc && bc !== 'rgba(0, 0, 0, 0)') || (bi && bi !== 'none' && !bi.startsWith('url'))) bgs.push({tag:el.tagName, cls:(el.className||'').toString().slice(0,60), w:Math.round(r.width), h:Math.round(r.height), bc, bi:bi.slice(0,220), rad:s.borderRadius});
  });
  // tarjetas: cajas medianas con radio y fondo o borde
  const cards = []; const seen = new Set();
  document.querySelectorAll('body *').forEach(el => {
    if (!vis(el) || cards.length > 40) return; const r = el.getBoundingClientRect(); if (r.width < 180 || r.width > 900 || r.height < 90) return;
    const s = cs(el); const rad = parseFloat(s.borderRadius); if (!(rad >= 10)) return;
    const hasBg = s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none'; const hasB = parseFloat(s.borderTopWidth) > 0;
    if (!hasBg && !hasB) return; const k = s.backgroundColor+s.backgroundImage+s.borderTopColor+s.borderRadius+s.boxShadow; if (seen.has(k)) return; seen.add(k);
    const ti = el.querySelector('h3,h4,h5,strong,b');
    cards.push({cls:(el.className||'').toString().slice(0,60), w:Math.round(r.width), h:Math.round(r.height), bc:s.backgroundColor, bi:s.backgroundImage.slice(0,160), b:s.borderTopWidth+' '+s.borderTopStyle+' '+s.borderTopColor, rad:s.borderRadius, sh:s.boxShadow.slice(0,160), pad:s.padding, title: ti ? {t:txt(ti), fs:cs(ti).fontSize, fw:cs(ti).fontWeight, c:cs(ti).color} : null});
  });
  // botones y píldoras
  const btns = [...document.querySelectorAll('a,button,span,div')].filter(el => { if(!vis(el)) return false; const s=cs(el); const r=el.getBoundingClientRect(); return r.height>=28 && r.height<=64 && r.width<420 && parseFloat(s.borderRadius)>=14 && (s.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(s.borderTopWidth)>0) && txt(el).length>1 && txt(el).length<60; })
    .slice(0,30).map(el => { const s=cs(el); const r=el.getBoundingClientRect(); return {t:txt(el), tag:el.tagName, h:Math.round(r.height), bc:s.backgroundColor, c:s.color, fs:s.fontSize, fw:s.fontWeight, rad:s.borderRadius, b:s.borderTopWidth+' '+s.borderTopColor, pad:s.padding}; });
  const uniq = (a,f) => { const m = new Map(); a.forEach(x => { const k=f(x); if(!m.has(k)) m.set(k,x); }); return [...m.values()]; };
  return {title:document.title, bodyBg:cs(document.body).backgroundColor, htmlBg:cs(document.documentElement).backgroundColor, bodyFont:cs(document.body).fontFamily, bodyColor:cs(document.body).color, h1:T('h1'), h2:T('h2'), h3:T('h3'), p:T('main p, section p').slice(0,6),
    bgs:uniq(bgs, x=>x.bc+x.bi), cards, btns:uniq(btns, x=>x.bc+x.c+x.fs+x.rad), H:document.documentElement.scrollHeight};
}'''
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(channel='chrome')
    res = {}
    for k, url in PAGES.items():
      pg = await b.new_page(viewport={'width':1440,'height':900}, device_scale_factor=1)
      try:
        await pg.goto(url, wait_until='networkidle', timeout=60000)
      except Exception as e:
        res[k] = {'error': str(e)[:200]}; await pg.close(); continue
      await pg.wait_for_timeout(1500)
      H = await pg.evaluate('document.documentElement.scrollHeight'); y = 0
      while y < H: await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(150); y += 700
      await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(800)
      res[k] = await pg.evaluate(JS); res[k]['url'] = url
      await pg.screenshot(path=f'{OUT}/{k}.png', full_page=True)
      await pg.close(); print('ok', k, res[k]['H'])
    json.dump(res, open(f'{OUT}/analisis.json','w',encoding='utf8'), ensure_ascii=False, indent=1)
    await b.close()
asyncio.run(main())

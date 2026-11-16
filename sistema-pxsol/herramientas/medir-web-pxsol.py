import asyncio, json, sys
from playwright.async_api import async_playwright
P=['es-ar/','es-ar/precios','es-ar/producto/pms-para-hoteles','es-ar/producto/channel-manager-hoteles','es-ar/producto/motor-de-reservas-hoteles','es-ar/producto/crm-hoteles','es-ar/producto/pagina-web-hoteles','es-ar/producto/hotel-ads','es-ar/producto/agentes-ia','es-ar/producto/aplicacion-conversaciones','es-ar/producto/rms-para-hoteles','es-ar/producto/pos-para-hoteles','es-ar/producto/erp-para-hoteles','es-ar/producto/gds','es-ar/producto/huesped-gest-app','es-ar/producto/reputacion-online-para-hoteles','es-ar/producto/soluciones-de-pago','es-ar/producto/redes-sociales-hoteles','es-ar/producto/pxsol-b2b']
JS=r"""()=>{
const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
const inChrome=e=>e.closest('[data-pxsol-global]');
const st=(e)=>{const c=getComputedStyle(e);return {ff:c.fontFamily.split(',')[0].replace(/"/g,''),fw:c.fontWeight,fs:c.fontSize,lh:c.lineHeight,ls:c.letterSpacing,col:c.color,al:c.textAlign,tt:c.textTransform,fst:c.fontStyle}};
const out={h:[],acc:[],p:[],eyebrow:[],btn:[],card:[],sec:[],cont:[]};
for(const e of document.querySelectorAll('h1,h2,h3,h4')){ if(!vis(e)||inChrome(e))continue; const t=e.innerText.trim(); if(!t)continue;
  out.h.push({tag:e.tagName,t:t.slice(0,60).split('\n').join(' '),...st(e)});
  for(const s of e.querySelectorAll('span,em,strong,b,i')){ const cs=getComputedStyle(s), ce=getComputedStyle(e); if(cs.color!==ce.color||cs.fontStyle!==ce.fontStyle||cs.fontWeight!==ce.fontWeight) out.acc.push({tag:e.tagName,t:s.innerText.trim().slice(0,30),col:cs.color,fst:cs.fontStyle,fw:cs.fontWeight,bg:cs.backgroundImage.slice(0,80)}); } }
for(const e of document.querySelectorAll('p')){ if(!vis(e)||inChrome(e))continue; const t=e.innerText.trim(); if(t.length<25)continue; out.p.push(st(e)); }
for(const e of document.querySelectorAll('span,div,p,small,h6,label')){ if(!vis(e)||inChrome(e)||e.children.length>2)continue; const c=getComputedStyle(e); const t=e.innerText.trim(); if(t.length<3||t.length>45)continue;
  if(c.textTransform==='uppercase'&&parseFloat(c.fontSize)<=16) out.eyebrow.push({t,...st(e),bg:c.backgroundColor,rad:c.borderRadius,pad:c.padding}); }
for(const e of document.querySelectorAll('a,button')){ if(!vis(e)||inChrome(e))continue; const c=getComputedStyle(e); const r=e.getBoundingClientRect(); const t=e.innerText.trim(); if(!t||t.length>40)continue;
  const filled=c.backgroundColor!=='rgba(0, 0, 0, 0)'||c.backgroundImage!=='none'||c.borderStyle!=='none'&&parseFloat(c.borderWidth)>0;
  if(filled&&r.height>=32&&r.height<=72) out.btn.push({t,h:Math.round(r.height),pad:c.padding,rad:c.borderRadius,bg:c.backgroundColor,bgi:c.backgroundImage.slice(0,90),bd:c.border,col:c.color,fw:c.fontWeight,fs:c.fontSize,tt:c.textTransform,sh:c.boxShadow.slice(0,90)}); }
for(const e of document.querySelectorAll('div,article,li,a')){ if(!vis(e)||inChrome(e))continue; const c=getComputedStyle(e); const r=e.getBoundingClientRect();
  if(r.width<180||r.width>760||r.height<80)continue; const rad=parseFloat(c.borderRadius); const hasB=c.borderStyle!=='none'&&parseFloat(c.borderWidth)>0; const hasS=c.boxShadow!=='none';
  if(rad>=8&&(hasB||hasS)) out.card.push({w:Math.round(r.width),rad:c.borderRadius,bd:hasB?c.border:'',sh:hasS?c.boxShadow.slice(0,120):'',bg:c.backgroundColor,bgi:c.backgroundImage.slice(0,60),pad:c.padding}); }
for(const e of document.querySelectorAll('section, main > div, [class*="section"]')){ if(!vis(e)||inChrome(e))continue; const c=getComputedStyle(e); const r=e.getBoundingClientRect(); if(r.width<900||r.height<200)continue;
  out.sec.push({cls:(e.className||'').toString().slice(0,40),h:Math.round(r.height),w:Math.round(r.width),bg:c.backgroundColor,bgi:c.backgroundImage.slice(0,110),pt:c.paddingTop,pb:c.paddingBottom,mt:c.marginTop,mx:c.marginLeft,rad:c.borderRadius}); }
for(const e of document.querySelectorAll('.container,[class*="wrap"],[class*="container"]')){ if(!vis(e)||inChrome(e))continue; const c=getComputedStyle(e); if(c.maxWidth!=='none') out.cont.push(c.maxWidth+' pad '+c.paddingLeft); }
out.bodyff=getComputedStyle(document.body).fontFamily; out.bodybg=getComputedStyle(document.body).backgroundColor;
return out;}"""
async def m(outdir):
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome'); pg=await b.new_page(viewport={'width':1440,'height':900})
        res={}
        for path in P:
            u='https://www.pxsol.com/'+path
            try:
                await pg.goto(u, timeout=60000); await pg.wait_for_timeout(2000)
                H=await pg.evaluate('document.documentElement.scrollHeight'); y=0
                while y<H: await pg.mouse.wheel(0,600); await pg.wait_for_timeout(150); y+=600; H=await pg.evaluate('document.documentElement.scrollHeight')
                await pg.wait_for_timeout(1200)
                res[path]=await pg.evaluate(JS)
                await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(800)
                name=path.strip('/').replace('/','_') or 'home'
                await pg.screenshot(path=f'{outdir}/{name}.png', full_page=True)
                print('ok',path,len(res[path]['h']))
            except Exception as ex: print('ERR',path,ex)
        json.dump(res,open(f'{outdir}/audit.json','w',encoding='utf-8'),ensure_ascii=False)
        await b.close()
asyncio.run(m(sys.argv[1]))

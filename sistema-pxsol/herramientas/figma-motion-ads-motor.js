// figma-motion-ads-motor.js · motion «pro» para ads de Motor de Reservas (Colombia, 25/11/2026).
// Receta: motion-v2-senior-figma + motion-organicos-ux-ui + playbook (modo pauta afuera, modo interfaz adentro del motor).
// Entrada en orden de lectura (todo leído < 2,5 s) → el motor TRABAJA (fechas, huéspedes, código, «Ver tarifas»)
// → vida, un efecto por vez → salida inversa → loop sin salto (t=0 == t=D). Fotos, mockups, celular y logo: quietos.
// Uso (use_figma): pegar este archivo y al final `const out=[]; for (const id of IDS) out.push(await animar(id)); return out;`
// No correr dos veces sobre un frame sin revisar: es idempotente en máscaras/barra/brillo, pero limpia y reescribe pistas.
const EXPO={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.16,y1:1,x2:0.3,y2:1}};
const EIN={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.7,y1:0,x2:0.84,y2:0}};
const INOUT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.65,y1:0,x2:0.35,y2:1}};
const BACK={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.45,x2:0.64,y2:1}};
const LIN={type:'LINEAR',easingFunctionCubicBezier:{x1:0,y1:0,x2:1,y2:1}};
const P=n=>({type:'PROPERTY',name:n}); const FL=v=>({type:'FLOAT',value:v}); const VE=v=>({type:'VECTOR',value:{x:v,y:v}});
const r3=x=>Math.round(x*1000)/1000;
function track(node,prop,mk,keys,base){const kf=[];let last=-1;for(const[t,v,e]of keys){const tt=r3(Math.max(t,last+0.001));kf.push({easing:e||LIN,value:mk(v),timelinePosition:tt});last=tt;}
 node.applyManualKeyframeTrack(P(prop),{baseValue:mk(base),keyframes:kf});}
function limpiar(n){for(const k of Object.keys(n.manualKeyframeTracks||{})){try{n.removeManualKeyframeTrack(P(k));}catch(e){}} if('children' in n&&n.type!=='INSTANCE')n.children.forEach(limpiar);}
// hid -> vis en [s, s+dur]; vis -> out en [x, x+dx]; vuelve a hid en D (loop)
function io(node,prop,mk,hid,vis,out,s,dur,x,dx,D,eIn){track(node,prop,mk,[[0,hid],[s,hid],[s+dur,vis,eIn||EXPO],[x,vis],[x+dx,out,EIN],[x+dx+0.01,hid],[D,hid]],vis);} // salto invisible a hid: el tramo out->hid no cruza lo visible
function mask(t){ if(t.parent.name.startsWith('MÁSCARA'))return t.parent; const par=t.parent,idx=par.children.indexOf(t);const m=figma.createFrame();m.name='MÁSCARA · '+t.name.slice(0,40);m.fills=[];m.clipsContent=true;
 if(par.layoutMode&&par.layoutMode!=='NONE'){const hs=t.layoutSizingHorizontal;par.insertChild(idx,m);m.layoutMode='HORIZONTAL';m.primaryAxisSizingMode='AUTO';m.counterAxisSizingMode='AUTO';m.paddingLeft=m.paddingRight=m.paddingTop=m.paddingBottom=0;m.appendChild(t);if(hs==='FILL'){m.layoutSizingHorizontal='FILL';t.layoutSizingHorizontal='FILL';}}
 else{par.insertChild(idx,m);m.x=t.x;m.y=t.y;m.resize(t.width,t.height);m.appendChild(t);t.x=0;t.y=0;} return m;}
async function animar(id){
 const D=10, fr=await figma.getNodeByIdAsync(id); limpiar(fr); const k=fr.width/1440; const L=[];
 const fonts=new Map();for(const tx of fr.findAllWithCriteria({types:['TEXT']}))if(tx.characters.length)for(const f of tx.getRangeAllFontNames(0,tx.characters.length))fonts.set(f.family+'|'+f.style,f);for(const f of fonts.values())await figma.loadFontAsync(f);
 const root=n=>fr.children.find(c=>c.name.startsWith(n)); const B=root('BLOQUE TEXTO'); const q=n=>B.findOne(c=>c.name===n);
 const ent=[]; // [s, fn(tiempoDeSalida)]
 const pop=(n,s)=>ent.push([s,x=>{io(n,'OPACITY',FL,0,n.opacity,0,s,0.5,x,0.4,D);io(n,'SCALE_XY',VE,0.45,1,0.8,s,0.6,x,0.4,D,BACK);}]);
 const sube=(t,s,dur=0.85)=>{mask(t);const h=t.height+40*k;ent.push([s,x=>io(t,'TRANSLATION_Y',FL,h,0,-h,s,dur,x,0.45,D)]);};
 pop(root('BANDERA'),0.10); L.push('bandera 0,10');
 const desc=root('DESCRIPTOR'); if(desc){sube(desc,0.18);L.push('descriptor 0,18');}
 const pill=q('PILL URGENCIA'); pop(pill,0.30); L.push('pastilla 0,30');
 sube(q('Titular L1'),0.42);
 const R=q('RESALTE'); let bar=R.children.find(c=>c.name==='BLOQUE resalte');
 if(!bar){bar=figma.createRectangle();bar.name='BLOQUE resalte';R.insertChild(0,bar);bar.layoutPositioning='ABSOLUTE';bar.x=0;bar.y=0;bar.resize(R.width,R.height);bar.fills=JSON.parse(JSON.stringify(R.fills));bar.cornerRadius=R.cornerRadius||0;R.fills=[];}
 R.clipsContent=true; const W=R.width; const rt=R.children.find(c=>c.type==='TEXT');
 ent.push([0.62,x=>track(bar,'TRANSLATION_X',FL,[[0,-W],[0.62,-W],[1.22,0,INOUT],[x,0],[x+0.5,W,EIN],[x+0.51,-W],[D,-W]],0)]);
 ent.push([0.90,x=>io(rt,'TRANSLATION_Y',FL,rt.height+30*k,0,-(rt.height+30*k),0.90,0.8,x-0.1,0.4,D)]); L.push('titular 0,42 + resalte se barre 0,62');
 const baj=q('Bajada'); if(baj){sube(baj,1.05);L.push('bajada 1,05');}
 const card=q('Tarjeta beneficios');
 if(card){ent.push([1.0,x=>io(card,'OPACITY',FL,0,1,0,1.0,0.6,x,0.4,D)]);ent.push([1.0,x=>io(card,'TRANSLATION_Y',FL,72*k,0,0,1.0,0.8,x,0.4,D)]);
  card.children.filter(c=>c.name.startsWith('Beneficio')).forEach((row,j)=>{const ck=row.children.find(c=>c.name==='Check'),tx=row.children.find(c=>c.type==='TEXT');const s=1.2+j*0.12;
   ent.push([s,x=>{io(ck,'OPACITY',FL,0,1,0,s,0.3,x,0.3,D);io(ck,'SCALE_XY',VE,0.3,1,0.6,s,0.5,x,0.3,D,BACK);}]);
   ent.push([s+0.06,x=>io(tx,'TRANSLATION_Y',FL,tx.height+10*k,0,-(tx.height+10*k),s+0.06,0.75,x,0.4,D)]);}); L.push('tarjeta 1,0 + checks que se tildan 1,2–1,44');}
 fr.children.filter(c=>c.name.startsWith('RECORTE')&&c.visible).sort((a,b)=>b.width-a.width).forEach((r,j)=>{const s=1.15+j*0.25;
  ent.push([s,x=>{io(r,'OPACITY',FL,0,1,0,s,0.35,x,0.4,D);io(r,'TRANSLATION_Y',FL,-110*k,0,-110*k,s,0.75,x,0.45,D,BACK);}]);L.push(`recorte «${r.name.slice(10,26)}» cae ${s}`);});
 const cta=q('CTA'); const sc=card?1.75:1.55; cta.clipsContent=true;
 ent.push([sc,x=>{track(cta,'OPACITY',FL,[[0,0],[sc,0],[sc+0.45,1,EXPO],[x,1],[x+0.4,0,EIN],[D,0]],1);
  track(cta,'SCALE_XY',VE,[[0,0.9],[sc,0.9],[sc+0.55,1,BACK],[4.8,1],[4.95,0.955,EXPO],[5.3,1,BACK],[x,1],[x+0.4,0.9,EIN],[D,0.9]],1);}]); L.push(`CTA ${sc}, se presiona 4,8`);
 const sh=cta.children.find(c=>/SHIMMER/.test(c.name)); if(sh){const tr=cta.width-sh.x+60*k;track(sh,'TRANSLATION_X',FL,[[0,0],[5.6,0],[6.5,tr,INOUT],[6.51,0],[D,0]],0);L.push('brillo del CTA 5,6');}
 const punto=pill.findOne(c=>c.name==='Punto rojo'); if(punto){track(punto,'OPACITY',FL,[[0,1],[7.2,1],[7.4,0.15,INOUT],[7.6,1,INOUT],[7.8,0.15,INOUT],[8.0,1,INOUT],[D,1]],1);L.push('punto rojo titila 7,2');}
 ent.sort((a,b)=>a[0]-b[0]); const n=ent.length; ent.forEach(([s,fn],i)=>fn(8.95+(n-1-i)*0.035));
 // EL MOTOR TRABAJA (modo interfaz)
 const host=root('CELULAR')||root('MOCKUP'); const bus=host.findOne(c=>c.name==='Buscador del motor');
 const campos=bus.children.filter(c=>c.name.startsWith('Campo'));
 campos.forEach((c,j)=>{c.clipsContent=true;const v=c.children.filter(t=>t.type==='TEXT')[1];const s=2.35+j*0.25;const dy=v.height+12*k;
  track(v,'TRANSLATION_Y',FL,[[0,dy],[s,dy],[s+0.45,0,EXPO],[8.85,0],[9.15,dy,EIN],[D,dy]],0);
  track(v,'OPACITY',FL,[[0,0],[s,0],[s+0.3,1,EXPO],[8.85,1],[9.15,0,EIN],[D,0]],1);});
 const btn=bus.findOne(c=>c.name==='Botón Ver tarifas'); btn.clipsContent=true; const tb=3.55;
 track(btn,'SCALE_XY',VE,[[0,1],[tb,1],[tb+0.15,0.94,EXPO],[tb+0.5,1,BACK],[D,1]],1);
 let br=btn.children.find(c=>c.name==='BRILLO · Ver tarifas');
 if(!br){br=figma.createRectangle();br.name='BRILLO · Ver tarifas';btn.appendChild(br);if(btn.layoutMode&&btn.layoutMode!=='NONE')br.layoutPositioning='ABSOLUTE';
  const bw=Math.max(40,btn.height*1.1);br.resize(bw,btn.height);br.x=-bw;br.y=0;
  br.fills=[{type:'GRADIENT_LINEAR',gradientTransform:[[1,0,0],[0,1,0]],gradientStops:[{color:{r:1,g:1,b:1,a:0},position:0},{color:{r:1,g:1,b:1,a:0.45},position:0.5},{color:{r:1,g:1,b:1,a:0},position:1}]}];}
 track(br,'TRANSLATION_X',FL,[[0,0],[tb+0.2,0],[tb+0.95,btn.width+br.width,INOUT],[tb+0.96,0],[D,0]],0);
 L.push(`motor: ${campos.length} campos se cargan 2,35–${r3(2.35+(campos.length-1)*0.25)}; «Ver tarifas» se presiona ${tb} y brilla`);
 fr.setTimelineDuration(fr.id,D); return {frame:fr.name,L};
}

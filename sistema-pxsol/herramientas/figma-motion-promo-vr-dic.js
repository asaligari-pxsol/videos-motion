// figma-motion-promo-vr-dic.js · motion PRO para la promo VR «Primer mes gratis» (dic 2026) · Plugin API (use_figma).
// GRÁFICAS DE PRODUCTOS · ✅ VACATION RENTAL · sección 3842:15186. Uso: return await animar('<id frame>').
// Basado en figma-motion-promo-etiqueta.js (aprobado 24/11). 10 s · todo leído antes de 2,3 s · vida de a un efecto · salida inversa.
// Cada objeto promo entra como lo que es: CUPÓN se desliza y GRATIS se estampa · TICKET se imprime (sale de una ranura) ·
// VOUCHER llega desde el borde · LIBRETA cae con rebote. Edificios suben. Dentro del celular el producto trabaja
// (reservas del calendario caen / filas de la liquidación se arman). Brillo de luz enmascarado por la forma del objeto.
// No se animan: FOTO, panel, logo, cuerpo del celular, guía. No correr dos veces sobre el mismo frame (lo saltea).
const EXPO={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.16,y1:1,x2:0.3,y2:1}};
const EIN={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.7,y1:0,x2:0.84,y2:0}};
const BACK={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.45,x2:0.64,y2:1}};
const SOFT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.25,x2:0.64,y2:1}};
const INOUT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.65,y1:0,x2:0.35,y2:1}};
const PRINT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.45,y1:0.05,x2:0.25,y2:1}};
const LIN={type:'LINEAR',easingFunctionCubicBezier:{x1:0,y1:0,x2:1,y2:1}};
const PR=n=>({type:'PROPERTY',name:n}),FL=v=>({type:'FLOAT',value:v}),VE=v=>({type:'VECTOR',value:{x:v,y:v}});
const r3=x=>Math.round(x*1000)/1000;
function track(node,prop,mk,keys,vis){const kf=[];let last=-1;for(const [t,v,e] of keys){const tt=r3(Math.max(t,last+0.001));kf.push({easing:e||LIN,value:mk(v),timelinePosition:tt});last=tt;}node.applyManualKeyframeTrack(PR(prop),{baseValue:mk(vis),keyframes:kf});}
function io(node,prop,mk,hid,vis,s,dur,ex,D,e,life){ex=Math.min(ex,D-0.5);const k=[[0,hid],[s,hid],[s+dur,vis,e||EXPO]];for(const l of (life||[]))k.push(l);k.push([ex,vis],[ex+0.45,hid,EIN],[D,hid]);track(node,prop,mk,k,vis);}
const fade=(n,s,d,ex,D)=>io(n,'OPACITY',FL,0,n.opacity,s,d,ex,D);
function pulse(t,a){return [[t,1],[t+0.16,a,EXPO],[t+0.55,1,SOFT]];}
function mask(node,pad){pad=pad||12;const par=node.parent;const idx=par.children.indexOf(node);const m=figma.createFrame();m.name='MÁSCARA · '+node.name.slice(0,36);m.fills=[];m.clipsContent=true;par.insertChild(idx,m);m.x=node.x-pad;m.y=node.y-pad;m.resize(Math.max(1,node.width+2*pad),node.height+2*pad);m.appendChild(node);node.x=pad;node.y=pad;return m;}
function slot(node){const par=node.parent;const idx=par.children.indexOf(node);const m=figma.createFrame();m.name='MÁSCARA · ranura · '+node.name.slice(0,24);m.fills=[];m.clipsContent=true;par.insertChild(idx,m);const p=90;m.x=node.x-p;m.y=node.y;m.resize(node.width+2*p,node.height+p+40);m.appendChild(node);node.x=p;node.y=0;return m;}
function sheen(obj,base,s,D){const fr=figma.createFrame();fr.name='BRILLO · luz que recorre';fr.fills=[];fr.clipsContent=false;fr.resize(obj.width,obj.height);obj.appendChild(fr);fr.x=0;fr.y=0;
 const m=base.clone();m.effects=[];m.name='forma (máscara)';fr.appendChild(m);m.x=base.x;m.y=base.y;m.isMask=true;
 const r=figma.createRectangle();r.name='haz de luz';const w=obj.width*0.42;r.resize(w,obj.height*1.5);fr.appendChild(r);r.x=-w-20;r.y=-obj.height*0.25;
 r.fills=[{type:'GRADIENT_LINEAR',gradientTransform:[[1,0,0],[0,1,0]],gradientStops:[{position:0,color:{r:1,g:1,b:1,a:0}},{position:0.5,color:{r:1,g:1,b:1,a:0.6}},{position:1,color:{r:1,g:1,b:1,a:0}}]}];
 const dx=obj.width+w+40;track(r,'TRANSLATION_X',FL,[[0,0],[s,0],[s+1.1,dx,INOUT],[s+1.11,0],[D,0]],0);}
async function fuentes(fr){const fonts=new Map();for(const tx of fr.findAllWithCriteria({types:['TEXT']}))if(tx.characters.length)for(const f of tx.getRangeAllFontNames(0,tx.characters.length))fonts.set(f.family+'|'+f.style,f);for(const f of fonts.values())await figma.loadFontAsync(f);}
async function animar(id){
 const fr=await figma.getNodeByIdAsync(id);
 if(fr.findOne(n=>/^MÁSCARA/.test(n.name)))return [fr.name+' YA TIENE MOTION, salteado'];
 await fuentes(fr);
 const D=10,SAL=D-1.05,W=fr.width,H=fr.height,log=[fr.name];
 const by=re=>fr.children.find(n=>re.test(n.name));
 const plan=[];const add=(re,s,kind)=>{const n=by(re);if(n)plan.push([n,s,kind]);};
 add(/^RECORTE · edificio/,0.05,'edificio');add(/^etiqueta/,0.08,'pop');add(/^titular/,0.16,'texto');add(/^bajada/,0.42,'texto');
 add(/^CUPÓN/,0.62,'cupon');add(/^TICKET/,0.62,'ticket');add(/^VOUCHER/,0.62,'voucher');add(/^LIBRETA/,0.55,'libreta');
 add(/^MOCKUP/,1.0,'pantalla');add(/^CTA/,1.62,'cta');
 const ord=plan.slice().sort((a,b)=>b[1]-a[1]);const exOf=new Map();ord.forEach(([n],i)=>exOf.set(n.id,SAL+i*0.035));
 const txt=(o,s)=>o.findAll(c=>c.type==='TEXT'&&c.characters===s)[0];
 for(const [n,s,kind] of plan){const ex=exOf.get(n.id);try{
  if(kind==='texto'){const d=kind==='texto'&&/^titular/.test(n.name)?1.0:0.85;mask(n);io(n,'TRANSLATION_Y',FL,n.height+30,0,s,d,ex,D);}
  else if(kind==='pop'){fade(n,s,0.3,ex,D);io(n,'SCALE_XY',VE,0.6,1,s,0.6,ex,D,BACK);}
  else if(kind==='edificio'){fade(n,s,0.6,ex+0.2,D);io(n,'TRANSLATION_Y',FL,170,0,s,1.15,ex+0.2,D,EXPO);}
  else if(kind==='cta'){io(n,'OPACITY',FL,0,n.opacity,s,0.4,ex,D);io(n,'SCALE_XY',VE,0.86,1,s,0.6,ex,D,BACK,pulse(4.6,0.95));}
  else if(kind==='cupon'){ // se desliza desde la izquierda; GRATIS se estampa; vida: brillo + latido de GRATIS
   fade(n,s,0.35,ex,D);io(n,'TRANSLATION_X',FL,-(n.x+n.width+60),0,s,0.95,ex,D,BACK);
   const g=txt(n,'GRATIS');if(g){io(g,'OPACITY',FL,0,g.opacity,s+0.62,0.2,ex-0.01,D);io(g,'SCALE_XY',VE,1.45,1,s+0.62,0.6,ex-0.01,D,BACK,pulse(6.6,1.08));}
   for(const [t,dl] of [['HASTA EL',0.78],['31/12',0.86]]){const c=txt(n,t);if(c){io(c,'OPACITY',FL,0,c.opacity,s+dl,0.35,ex-0.01,D);io(c,'TRANSLATION_Y',FL,12,0,s+dl,0.5,ex-0.01,D);}}
   const b=n.children.find(c=>/cuerpo/.test(c.name));if(b)sheen(n,b,3.0,D);}
  else if(kind==='ticket'){ // se imprime: baja desde una ranura; el $0 se estampa; vida: brillo + latido del $0
   const paper=n.children.find(c=>/papel/.test(c.name));if(paper)sheen(n,paper,3.0,D);
   slot(n);io(n,'TRANSLATION_Y',FL,-n.height-10,0,s,1.15,ex,D,PRINT);
   const z=txt(n,'$0');if(z){io(z,'OPACITY',FL,0,z.opacity,s+1.0,0.2,ex-0.01,D);io(z,'SCALE_XY',VE,1.5,1,s+1.0,0.6,ex-0.01,D,BACK,pulse(6.6,1.1));}
   const pl=n.children.find(c=>c.name==='bonificado');if(pl){io(pl,'OPACITY',FL,0,1,s+1.12,0.3,ex-0.01,D);io(pl,'SCALE_XY',VE,0.6,1,s+1.12,0.55,ex-0.01,D,BACK);}}
  else if(kind==='voucher'){ // llega desde el borde derecho, como si te lo dieran en mano
   fade(n,s,0.3,ex,D);io(n,'TRANSLATION_X',FL,W-n.x+40,0,s,1.0,ex,D,BACK);
   const g=txt(n,'GRATIS');if(g){io(g,'OPACITY',FL,0,g.opacity,s+0.72,0.2,ex-0.01,D);io(g,'SCALE_XY',VE,1.45,1,s+0.72,0.6,ex-0.01,D,BACK,pulse(6.6,1.08));}
   for(const [t,dl] of [['VÁLIDO HASTA EL',0.88],['31/12',0.96]]){const c=txt(n,t);if(c){const life=t==='31/12'?pulse(5.6,1.1):null;io(c,'OPACITY',FL,0,c.opacity,s+dl,0.35,ex-0.01,D);io(c,'TRANSLATION_Y',FL,12,0,s+dl,0.5,ex-0.01,D,EXPO,life);}}
   const p=n.children.find(c=>/cartulina/.test(c.name));if(p)sheen(n,p,3.0,D);}
  else if(kind==='libreta'){ // cae desde arriba con rebote suave; la hoja se escribe
   fade(n,s,0.25,ex,D);io(n,'TRANSLATION_Y',FL,-(n.y+n.height+60),0,s,1.05,ex,D,SOFT);
   let i=0;for(const t of ['DICIEMBRE','TU PRIMER MES','GRATIS','Pxsol Vacation Rentals']){const c=txt(n,t);if(!c)continue;const st=s+0.7+i*0.1;i++;
    if(t==='GRATIS'){io(c,'OPACITY',FL,0,c.opacity,st,0.2,ex-0.01,D);io(c,'SCALE_XY',VE,1.45,1,st,0.6,ex-0.01,D,BACK,pulse(6.6,1.08));}
    else{io(c,'OPACITY',FL,0,c.opacity,st,0.35,ex-0.01,D);io(c,'TRANSLATION_Y',FL,12,0,st,0.5,ex-0.01,D);}}
   const pl=n.children.find(c=>c.name==='altas nuevas');if(pl){io(pl,'OPACITY',FL,0,1,s+1.05,0.3,ex-0.01,D);io(pl,'SCALE_XY',VE,0.6,1,s+1.05,0.55,ex-0.01,D,BACK,pulse(5.6,1.1));}
   const p=n.children.find(c=>/^libreta$/.test(c.name));if(p)sheen(n,p,3.0,D);}
  else if(kind==='pantalla'){ // el cuerpo del celular no se anima; adentro el producto trabaja
   const bars=n.findAll(c=>c.type==='FRAME'&&c.name==='res');bars.sort((a,b)=>(a.parent.y-b.parent.y)||(a.x-b.x));
   bars.forEach((b,i)=>{const st=s+i*0.05;io(b,'OPACITY',FL,0,b.opacity,st,0.3,ex-0.01,D);io(b,'TRANSLATION_X',FL,-28,0,st,0.55,ex-0.01,D,EXPO,i===0?pulse(5.6,1.12):null);});
   const res=n.findOne(c=>c.name==='resumen'&&c.type==='FRAME');
   if(res){res.children.forEach((r,i)=>{const st=s+i*0.07;const life=r.name==='total'?pulse(5.6,1.06):null;io(r,'OPACITY',FL,0,r.opacity,st,0.3,ex-0.01,D);io(r,'TRANSLATION_Y',FL,10,0,st,0.5,ex-0.01,D,EXPO,life);});
    const tr=n.findAll(c=>c.type==='FRAME'&&c.name==='tr');tr.forEach((r,i)=>{const st=s+0.5+i*0.05;io(r,'OPACITY',FL,0,r.opacity,st,0.3,ex-0.01,D);});}}
  log.push(kind+' '+s);}catch(e){log.push('ERR '+n.name+' '+e.message);}}
 try{fr.setTimelineDuration(fr.id,D);}catch(e){try{fr.setTimelineDuration(D);}catch(e2){log.push('dur? '+e2.message);}}
 return log;}

// figma-motion-promo-vr-v6.js · motion PRO de las placas promo VR v6 (franjas Verde luz + ticket/calendario + edificios + mockups).
// GRÁFICAS DE PRODUCTOS · ✅ VACATION RENTAL · sección 3889:15522. Uso (use_figma): return await animarV6('<id frame>');
// Receta aprobada (MOTION-PROMO.md): 10 s · todo leído antes de 2,3 s · vida de a UN efecto por vez · salida inversa · loop sin salto.
// Orden de lectura = orden de entrada:
//   0,05 edificios suben (la propiedad horizontal ARMA LA ESCENA) · 0,20 portero sube
//   0,08 etiqueta de público (pop) · 0,16 titular sube por máscara · 0,35 GRATIS se ESTAMPA (6·3)
//   0,62 TICKET se IMPRIME desde una ranura · +1,0 el $0 se estampa · +1,12 BONIFICADO pop
//   0,90 «las altas cierran el» · 1,00 los días del calendario caen de a uno · el 31 se estampa último
//   1,00 mockup (notebook / celulares) sube · 1,35 pastilla de urgencia pop · 1,45 SELLO «VENCE EL 31/12» se estampa
//   1,62 CTA
// v2 (27/11): + VOUCHER (llega del borde), LIBRETA (cae, el 31 se estampa), numeral 31 (se estampa), pastilla DE DICIEMBRE, pantallas vectoriales que trabajan.
// Una sola urgencia late a 5,6 (sello > 31 > libreta > calendario > pastilla ÚLTIMOS) y un solo GRATIS a 6,6.
// Vida: brillo sobre el ticket 3,0 · CTA se presiona 4,6 · latido de la urgencia (sello o 31) 5,6 · latido del $0 / GRATIS 6,6.
// No se animan: fondo, logo, franjas (las mueve figma-motion-cinta-ticker.js, en continuo). No correr dos veces (se saltea).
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
function mask(node,pad){pad=pad||14;const par=node.parent;const idx=par.children.indexOf(node);const m=figma.createFrame();m.name='MÁSCARA · '+node.name.slice(0,36);m.fills=[];m.clipsContent=true;par.insertChild(idx,m);m.x=node.x-pad;m.y=node.y-pad;m.resize(Math.max(1,node.width+2*pad),node.height+2*pad);m.appendChild(node);node.x=pad;node.y=pad;return m;}
function slot(node){const par=node.parent;const idx=par.children.indexOf(node);const m=figma.createFrame();m.name='MÁSCARA · ranura · '+node.name.slice(0,24);m.fills=[];m.clipsContent=true;par.insertChild(idx,m);const p=110;m.x=node.x-p;m.y=node.y;m.resize(node.width+2*p,node.height+p+60);m.appendChild(node);node.x=p;node.y=0;return m;}
function sheen(obj,base,s,D){const fr=figma.createFrame();fr.name='BRILLO · luz que recorre';fr.fills=[];fr.clipsContent=false;fr.resize(obj.width,obj.height);obj.appendChild(fr);fr.x=0;fr.y=0;
 const m=base.clone();m.effects=[];m.name='forma (máscara)';fr.appendChild(m);m.x=base.x;m.y=base.y;m.isMask=true;
 const r=figma.createRectangle();r.name='haz de luz';const w=obj.width*0.42;r.resize(w,obj.height*1.5);fr.appendChild(r);r.x=-w-20;r.y=-obj.height*0.25;
 r.fills=[{type:'GRADIENT_LINEAR',gradientTransform:[[1,0,0],[0,1,0]],gradientStops:[{position:0,color:{r:1,g:1,b:1,a:0}},{position:0.5,color:{r:1,g:1,b:1,a:0.55}},{position:1,color:{r:1,g:1,b:1,a:0}}]}];
 const dx=obj.width+w+40;track(r,'TRANSLATION_X',FL,[[0,0],[s,0],[s+1.1,dx,INOUT],[s+1.11,0],[D,0]],0);}
async function fuentes(fr){const fonts=new Map();for(const tx of fr.findAllWithCriteria({types:['TEXT']}))if(tx.characters.length)for(const f of tx.getRangeAllFontNames(0,tx.characters.length))fonts.set(f.family+'|'+f.style,f);for(const f of fonts.values())await figma.loadFontAsync(f);}
// agrupa el recorte del ticket con su texto vivo (MULTIPLY) para que se impriman juntos
function agruparTicket(fr){const tk=fr.children.find(n=>/^RECORTE · ticket/.test(n.name));if(!tk)return null;
 const txs=fr.children.filter(n=>n.type==='TEXT'&&n.blendMode==='MULTIPLY');const g=figma.createFrame();g.name='TICKET · recorte + texto vivo';g.fills=[];g.clipsContent=false;
 fr.insertChild(fr.children.indexOf(tk),g);g.x=tk.x;g.y=tk.y;g.resize(tk.width,tk.height);
 for(const n of [tk,...txs]){const ax=n.x-g.x,ay=n.y-g.y;g.appendChild(n);n.x=ax;n.y=ay;}return g;}

// agrupa un recorte-objeto (voucher, libreta) con todo texto de primer nivel cuyo centro cae dentro de él
function agruparObjeto(fr,re,nombre){const ob=fr.children.find(n=>re.test(n.name));if(!ob)return null;
 const inside=n=>{const cx=n.x+n.width/2,cy=n.y+n.height/2;return cx>ob.x&&cx<ob.x+ob.width&&cy>ob.y&&cy<ob.y+ob.height;};
 const txs=fr.children.filter(n=>n.type==='TEXT'&&inside(n)&&fr.children.indexOf(n)>fr.children.indexOf(ob));
 const g=figma.createFrame();g.name=nombre;g.fills=[];g.clipsContent=false;fr.insertChild(fr.children.indexOf(ob),g);g.x=ob.x;g.y=ob.y;g.resize(ob.width,ob.height);
 for(const n of [ob,...txs]){const ax=n.x-g.x,ay=n.y-g.y;g.appendChild(n);n.x=ax;n.y=ay;}return g;}

async function animarV6(id){
 const fr=await figma.getNodeByIdAsync(id);
 if(fr.findOne(n=>/^MÁSCARA/.test(n.name)))return [fr.name+' YA TIENE MOTION, salteado'];
 await fuentes(fr);
 const D=10,SAL=D-1.05,log=[fr.name];
 const kids=()=>fr.children;
 const T=s=>kids().find(n=>n.type==='TEXT'&&n.characters===s);
 const Tstart=s=>kids().find(n=>n.type==='TEXT'&&n.characters.startsWith(s));
 const plan=[];const add=(n,s,kind)=>{if(n)plan.push([n,s,kind]);};
 const ticket=agruparTicket(fr);
 kids().filter(n=>/^RECORTE · edificio/.test(n.name)).forEach((n,i)=>add(n,0.05+i*0.08,'edificio'));
 add(kids().find(n=>/^RECORTE · portero/.test(n.name)),0.2,'portero');
 const pills=kids().filter(n=>n.name==='etiqueta');
 add(pills.find(p=>!p.findOne(t=>t.type==='TEXT'&&(t.characters.startsWith('ÚLTIMOS')||t.characters==='DE DICIEMBRE'))),0.08,'pop');
 add(Tstart('Primer mes gratis'),0.16,'titular');add(T('PRIMER MES'),0.16,'titular');
 add(T('GRATIS'),0.35,'gratis');add(T('en Pxsol Vacation Rentals'),0.42,'texto');
 add(ticket,0.62,'ticket');
 add(agruparObjeto(fr,/^RECORTE · voucher/,'VOUCHER · recorte + texto vivo'),0.62,'voucher');
 add(agruparObjeto(fr,/^RECORTE · libreta/,'LIBRETA · recorte + texto vivo'),0.55,'libreta');
 add(T('31'),0.95,'numeral');
 add(pills.find(p=>p.findOne(t=>t.type==='TEXT'&&t.characters==='DE DICIEMBRE')),1.2,'pop');
 add(T('LAS ALTAS CIERRAN EL'),0.9,'texto');
 add(kids().find(n=>/^CALENDARIO/.test(n.name)),1.0,'calendario');
 kids().filter(n=>/^MOCKUP/.test(n.name)).forEach((n,i)=>add(n,1.0+i*0.1,'mockup'));
 add(pills.find(p=>p.findOne(t=>t.type==='TEXT'&&t.characters.startsWith('ÚLTIMOS'))),1.35,'pop');
 add(kids().find(n=>/^SELLO/.test(n.name)),1.45,'sello');
 add(kids().find(n=>n.name==='CTA'),1.62,'cta');
 const ord=plan.slice().sort((a,b)=>b[1]-a[1]);const exOf=new Map();ord.forEach(([n],i)=>exOf.set(n.id,SAL+i*0.035));
 const hasSello=plan.some(p=>p[2]==='sello');
 const urg=['sello','numeral','libreta','calendario'].find(k=>plan.some(p=>p[2]===k))||'ultimos';
 const mainGratis=plan.some(p=>p[2]==='gratis');
 for(const [n,s,kind] of plan){const ex=exOf.get(n.id);try{
  if(kind==='titular'||kind==='texto'){mask(n);io(n,'TRANSLATION_Y',FL,n.height+30,0,s,kind==='titular'?1.0:0.85,ex,D);}
  else if(kind==='gratis'){io(n,'OPACITY',FL,0,n.opacity,s,0.2,ex,D);io(n,'SCALE_XY',VE,1.45,1,s,0.65,ex,D,BACK,pulse(6.6,1.06));}
  else if(kind==='pop'){const isU=urg==='ultimos'&&n.findOne(t=>t.type==='TEXT'&&t.characters.startsWith('ÚLTIMOS'));fade(n,s,0.3,ex,D);io(n,'SCALE_XY',VE,0.6,1,s,0.6,ex,D,BACK,isU?pulse(5.6,1.08):null);}
  else if(kind==='numeral'){io(n,'OPACITY',FL,0,n.opacity,s,0.18,ex,D);io(n,'SCALE_XY',VE,1.4,1,s,0.65,ex,D,BACK,urg==='numeral'?pulse(5.6,1.06):null);}
  else if(kind==='voucher'){ // llega desde el borde derecho, como si te lo dieran en mano
   const W=fr.width;const pa=n.children.find(c=>/^RECORTE · voucher/.test(c.name));if(pa)sheen(n,pa,3.0,D);
   fade(n,s,0.3,ex,D);io(n,'TRANSLATION_X',FL,W-n.x+40,0,s,1.0,ex,D,BACK);
   const g=n.children.find(c=>c.type==='TEXT'&&c.characters==='GRATIS');if(g){io(g,'OPACITY',FL,0,g.opacity,s+0.72,0.2,ex-0.01,D);io(g,'SCALE_XY',VE,1.45,1,s+0.72,0.6,ex-0.01,D,BACK,mainGratis?null:pulse(6.6,1.08));}
   for(const [t,dl] of [['VÁLIDO HASTA EL',0.88],['31/12',0.96]]){const c=n.children.find(x=>x.type==='TEXT'&&x.characters===t);if(c){io(c,'OPACITY',FL,0,c.opacity,s+dl,0.35,ex-0.01,D);io(c,'TRANSLATION_Y',FL,12,0,s+dl,0.5,ex-0.01,D);}}}
  else if(kind==='libreta'){ // cae desde arriba con rebote suave; la hoja se escribe; el 31 se estampa
   const pa=n.children.find(c=>/^RECORTE · libreta/.test(c.name));if(pa)sheen(n,pa,3.0,D);
   fade(n,s,0.25,ex,D);io(n,'TRANSLATION_Y',FL,-(n.y+n.height+60),0,s,1.05,ex,D,SOFT);
   n.children.filter(c=>c.type==='TEXT').forEach((c,i)=>{const st=s+0.7+i*0.1;
    if(c.characters==='31'){io(c,'OPACITY',FL,0,c.opacity,st,0.2,ex-0.01,D);io(c,'SCALE_XY',VE,1.45,1,st,0.6,ex-0.01,D,BACK,urg==='libreta'?pulse(5.6,1.1):null);}
    else{io(c,'OPACITY',FL,0,c.opacity,st,0.35,ex-0.01,D);io(c,'TRANSLATION_Y',FL,12,0,st,0.5,ex-0.01,D);}});}
  else if(kind==='edificio'){fade(n,s,0.6,ex+0.2,D);io(n,'TRANSLATION_Y',FL,170,0,s,1.15,ex+0.2,D,EXPO);}
  else if(kind==='portero'){fade(n,s,0.5,ex+0.1,D);io(n,'TRANSLATION_Y',FL,120,0,s,1.0,ex+0.1,D,EXPO);}
  else if(kind==='mockup'){fade(n,s,0.5,ex,D);io(n,'TRANSLATION_Y',FL,140,0,s,1.05,ex,D,EXPO);
   if(n.type==='FRAME'){const bars=n.findAll(c=>c.type==='FRAME'&&c.name==='res');bars.sort((a,b)=>(a.parent.y-b.parent.y)||(a.x-b.x));
    bars.forEach((b,i)=>{const st=s+0.25+i*0.05;io(b,'OPACITY',FL,0,b.opacity,st,0.3,ex-0.01,D);io(b,'TRANSLATION_X',FL,-28,0,st,0.55,ex-0.01,D,EXPO);});
    const res=n.findOne(c=>c.name==='resumen'&&c.type==='FRAME');if(res)res.children.forEach((r,i)=>{const st=s+0.25+i*0.07;io(r,'OPACITY',FL,0,r.opacity,st,0.3,ex-0.01,D);io(r,'TRANSLATION_Y',FL,10,0,st,0.5,ex-0.01,D);});}}
  else if(kind==='cta'){io(n,'OPACITY',FL,0,n.opacity,s,0.4,ex,D);io(n,'SCALE_XY',VE,0.86,1,s,0.6,ex,D,BACK,pulse(4.6,0.95));}
  else if(kind==='sello'){io(n,'OPACITY',FL,0,n.opacity,s,0.18,ex,D);io(n,'SCALE_XY',VE,1.6,1,s,0.6,ex,D,BACK,pulse(5.6,1.1));}
  else if(kind==='ticket'){
   const tk=n.children.find(c=>/^RECORTE · ticket/.test(c.name));if(tk)sheen(n,tk,3.0,D);
   slot(n);io(n,'TRANSLATION_Y',FL,-n.height-10,0,s,1.15,ex,D,PRINT);
   const z=n.children.find(c=>c.type==='TEXT'&&c.characters==='$0');if(z){io(z,'OPACITY',FL,0,z.opacity,s+1.0,0.2,ex-0.01,D);io(z,'SCALE_XY',VE,1.5,1,s+1.0,0.6,ex-0.01,D,BACK,pulse(6.6,1.1));}
   const b=n.children.find(c=>c.type==='TEXT'&&c.characters.startsWith('BONIFICADO'));if(b){io(b,'OPACITY',FL,0,b.opacity,s+1.12,0.3,ex-0.01,D);io(b,'TRANSLATION_Y',FL,12,0,s+1.12,0.5,ex-0.01,D);}}
  else if(kind==='calendario'){ // cada día (caja + número) cae de a uno; el 31 se estampa último y late como urgencia
   const boxes=n.children.filter(c=>c.type==='RECTANGLE').sort((a,b)=>a.x-b.x);
   boxes.forEach((r,i)=>{const last=i===boxes.length-1;const st=s+i*0.06+(last?0.12:0);
    const parts=[r,...n.children.filter(c=>c.type==='TEXT'&&c.x>=r.x-1&&c.x<=r.x+r.width)];
    for(const p of parts){if(last){io(p,'OPACITY',FL,0,p.opacity,st,0.18,ex-0.01,D);io(p,'SCALE_XY',VE,1.5,1,st,0.6,ex-0.01,D,BACK,urg==='calendario'?pulse(5.6,1.1):null);}
     else{io(p,'OPACITY',FL,0,p.opacity,st,0.3,ex-0.01,D);io(p,'TRANSLATION_Y',FL,-26,0,st,0.5,ex-0.01,D,EXPO);}}});}
  log.push(kind+' '+s);}catch(e){log.push('ERR '+n.name+' '+e.message);}}
 try{fr.setTimelineDuration(fr.id,D);}catch(e){try{fr.setTimelineDuration(D);}catch(e2){log.push('dur? '+e2.message);}}
 return log;}

// figma-motion-promo-etiqueta.js · motor de motion para placas PROMO con etiqueta colgante (Plugin API, use_figma).
// APROBADO el 24/11/2026 («me encantó el motion, muy bueno»): Black Friday Chile, 6 placas (Q4 sección 11829:1526).
// Clasifica capas por NOMBRE. Uso: return await animar('<id del frame>') (un frame por vez o en bucle).
// 10 s · todo leído antes de 2,3 s · vida de a un efecto · salida inversa → loop sin salto (SSIM ≥ 0,996).
// No se tocan: wash, logo, fondo, fotos de fondo. Los recortes sí entran (arman la escena).
// No correr dos veces sobre el mismo frame (los textos quedan dentro de «MÁSCARA ·»): el script lo saltea.
const EXPO={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.16,y1:1,x2:0.3,y2:1}};
const EIN={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.7,y1:0,x2:0.84,y2:0}};
const BACK={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.45,x2:0.64,y2:1}};
const SOFT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.25,x2:0.64,y2:1}};
const LIN={type:'LINEAR',easingFunctionCubicBezier:{x1:0,y1:0,x2:1,y2:1}};
const PR=n=>({type:'PROPERTY',name:n}),FL=v=>({type:'FLOAT',value:v}),VE=v=>({type:'VECTOR',value:{x:v,y:v}});
const r3=x=>Math.round(x*1000)/1000;
function track(node,prop,mk,keys,vis){const kf=[];let last=-1;for(const [t,v,e] of keys){const tt=r3(Math.max(t,last+0.001));kf.push({easing:e||LIN,value:mk(v),timelinePosition:tt});last=tt;}node.applyManualKeyframeTrack(PR(prop),{baseValue:mk(vis),keyframes:kf});}
// entra en s (dur), vida opcional, sale en ex (0,45 s) y queda oculto hasta D
function io(node,prop,mk,hid,vis,s,dur,ex,D,e,life){ex=Math.min(ex,D-0.5);const k=[[0,hid],[s,hid],[s+dur,vis,e||EXPO]];for(const l of (life||[]))k.push(l);k.push([ex,vis],[ex+0.45,hid,EIN],[D,hid]);track(node,prop,mk,k,vis);}
const fade=(n,s,d,ex,D)=>io(n,'OPACITY',FL,0,n.opacity,s,d,ex,D);
function mask(node){const par=node.parent;const idx=par.children.indexOf(node);const m=figma.createFrame();m.name='MÁSCARA · '+node.name.slice(0,36);m.fills=[];m.clipsContent=true;par.insertChild(idx,m);m.x=node.x-12;m.y=node.y-12;m.resize(Math.max(1,node.width+24),node.height+24);m.appendChild(node);node.x=12;node.y=12;return m;}
async function fuentes(fr){const fonts=new Map();for(const tx of fr.findAllWithCriteria({types:['TEXT']}))if(tx.characters.length)for(const f of tx.getRangeAllFontNames(0,tx.characters.length))fonts.set(f.family+'|'+f.style,f);for(const f of fonts.values())await figma.loadFontAsync(f);}
async function animar(id){
 const fr=await figma.getNodeByIdAsync(id);
 if(fr.children.some(c=>/^MÁSCARA/.test(c.name))) return [fr.name+' YA TIENE MOTION, salteado'];
 await fuentes(fr);
 const D=10,SAL=D-1.05,log=[fr.name];const k=Math.min(fr.width,fr.height)/1440*1.4;
 const by=re=>fr.children.find(n=>re.test(n.name));const plan=[];const add=(re,s,kind)=>{const n=by(re);if(n)plan.push([n,s,kind]);};
 // [capa por nombre, arranque, tipo] en orden de lectura
 add(/^recorte · mostrador/,0.18,'sube');add(/^pill/,0.10,'pop');add(/^gancho/,0.24,'texto');add(/^recorte · hoteler/,0.34,'persona');
 add(/^BLACK FRIDAY gigante/,0.38,'titular');add(/^recorte · etiqueta/,0.52,'cuelga');add(/^recorte · valija/,0.66,'sube');
 add(/^Pxsol: implementación/,0.80,'texto');add(/^recorte · sombrero/,0.92,'cae');add(/^GRATIS 2da/,1.02,'sello');add(/^urgencia/,1.26,'pop');
 add(/^notificación · 1er mes/,1.48,'push');add(/^notificación · nueva reserva/,1.74,'push');add(/^CTA/,1.96,'cta');add(/^Para nuevos clientes/,2.16,'legal');
 const ord=plan.slice().sort((a,b)=>b[1]-a[1]);const exOf=new Map();ord.forEach(([n],i)=>exOf.set(n.id,SAL+i*0.035));
 for(const [n,s,kind] of plan){const ex=exOf.get(n.id);try{
  if(kind==='texto'||kind==='titular'){mask(n);io(n,'TRANSLATION_Y',FL,n.height+30,0,s,kind==='titular'?1.0:0.85,ex,D);}
  else if(kind==='pop'){const life=/^urgencia/.test(n.name)?[[5.6,1],[5.75,1.07,EXPO],[6.15,1,SOFT]]:[];fade(n,s,0.3,ex,D);io(n,'SCALE_XY',VE,0.6,1,s,0.6,ex,D,BACK,life);}
  else if(kind==='sube'){fade(n,s,0.5,ex,D);io(n,'TRANSLATION_Y',FL,130*k,0,s,0.95,ex,D,EXPO);}
  else if(kind==='persona'){fade(n,s,0.55,ex,D);io(n,'TRANSLATION_Y',FL,220*k,0,s,1.05,ex,D,EXPO);}
  else if(kind==='cuelga'){ // baja colgada del hilo con rebote suave; a los 3 s, tirón del hilo; los textos se escriben al apoyar
   const hid=-(n.y+n.height+40);io(n,'TRANSLATION_Y',FL,hid,0,s,1.05,ex,D,SOFT,[[3.0,0],[3.16,18*k,EXPO],[3.62,0,SOFT]]);
   const ts=n.children.filter(c=>c.type==='TEXT').sort((a,b)=>a.y-b.y);ts.forEach((t,i)=>{const st=s+0.75+i*0.12;io(t,'OPACITY',FL,0,t.opacity,st,0.4,ex-0.01,D);io(t,'TRANSLATION_Y',FL,14*k,0,st,0.5,ex-0.01,D);});}
  else if(kind==='cae'){fade(n,s,0.3,ex,D);io(n,'TRANSLATION_Y',FL,-120*k,0,s,0.75,ex,D,BACK);const sh=by(/^piso · sombra/);if(sh){io(sh,'OPACITY',FL,0,sh.opacity,s+0.1,0.6,ex,D);io(sh,'SCALE_XY',VE,0.35,1,s+0.1,0.75,ex,D,EXPO);}}
  else if(kind==='sello'){io(n,'OPACITY',FL,0,n.opacity,s,0.22,ex,D);io(n,'SCALE_XY',VE,1.4,1,s,0.6,ex,D,BACK,[[6.6,1],[6.76,1.06,EXPO],[7.15,1,SOFT]]);}
  else if(kind==='push'){fade(n,s,0.35,ex,D);io(n,'TRANSLATION_Y',FL,-46*k,0,s,0.6,ex,D,BACK);}
  else if(kind==='cta'){io(n,'OPACITY',FL,0,n.opacity,s,0.4,ex,D);io(n,'SCALE_XY',VE,0.86,1,s,0.6,ex,D,BACK,[[4.6,1],[4.74,0.95,EXPO],[5.1,1,SOFT]]);}
  else if(kind==='legal'){fade(n,s,0.5,ex,D);}
  log.push(kind+' '+s);}catch(e){log.push('ERR '+n.name+' '+e.message);}}
 try{fr.setTimelineDuration(fr.id,D);}catch(e){fr.setTimelineDuration(D);}
 log.push(JSON.stringify(fr.timelines));return log;}

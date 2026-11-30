// figma-motion-pro-agencias.js · motor de motion para RRSS (stories y carruseles) · aprobado 30/11/2026 (diciembre Pxsol Agencias).
// Ver sistema/WORKFLOW-RRSS.md §4. Uso: reemplazar __JOBS__ por [[frameId,'story'|'portada'|'interna'|'placa'], ...] y correr con use_figma.
// 'placa' = placa sola: sólo limpia motion heredado y apaga guías (va en PNG, sin motion). Cambiar el ID de página (1610:167) por el de la marca.
// Nombres que reconoce: MÁSCARA — linea/bajada, resalte (con SHIMMER), EYEBROW pill, BOTON…, SEGUIR DESLIZANDO, TARJETA/MÓDULO/MOCKUP/PASO, RECORTE + LISTA, FOTO/PANEL/LOGO/HALO/GUÍA (quietos).
const JOBS = __JOBS__;
const page = await figma.getNodeByIdAsync('1610:167');
await figma.setCurrentPageAsync(page);
const EXPO={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.16,y1:1,x2:0.3,y2:1}};
const EIN={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.7,y1:0,x2:0.84,y2:0}};
const INOUT={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.65,y1:0,x2:0.35,y2:1}};
const BACK={type:'CUSTOM_CUBIC_BEZIER',easingFunctionCubicBezier:{x1:0.34,y1:1.45,x2:0.64,y2:1}};
const LIN={type:'LINEAR',easingFunctionCubicBezier:{x1:0,y1:0,x2:1,y2:1}};
const PR=n=>({type:'PROPERTY',name:n});const FL=v=>({type:'FLOAT',value:v});const VE=v=>({type:'VECTOR',value:{x:v,y:v}});const r3=x=>Math.round(x*1000)/1000;
function track(n,prop,mk,keys,vis){const kf=[];let last=-1;for(const [t,v,e] of keys){const tt=r3(Math.max(t,last+0.001));kf.push({easing:e||LIN,value:mk(v),timelinePosition:tt});last=tt;}n.applyManualKeyframeTrack(PR(prop),{baseValue:mk(vis),keyframes:kf});}
function io(n,prop,mk,hid,vis,s,dur,ex,D,e){ex=Math.min(ex,D-0.5);track(n,prop,mk,[[0,hid],[s,hid],[s+dur,vis,e||EXPO],[ex,vis],[ex+0.45,hid,EIN],[D,hid]],vis);}
const fade=(n,s,d,ex,D)=>io(n,'OPACITY',FL,0,n.opacity,s,d,ex,D);
const rise=(n,px,s,d,ex,D,e)=>io(n,'TRANSLATION_Y',FL,px,0,s,d,ex,D,e);
const pop=(n,s,ex,D)=>{fade(n,s,0.35,ex,D);io(n,'SCALE_XY',VE,0.6,1,s,0.6,ex,D,BACK);};
function limpiar(n){for(const k of Object.keys(n.manualKeyframeTracks||{})){try{n.removeManualKeyframeTrack(PR(k));}catch(e){}}if('children' in n&&n.type!=='INSTANCE')n.children.forEach(limpiar);}
const STATIC=/^(FOTO|PANEL|LOGO|GU[IÍ]A|HALO|sombra|zona|ELLIPSE)/i;
function shimmer(res,t,D){const sh=res.findOne(x=>/SHIMMER/.test(x.name));if(!sh)return;const x0=0,x1=res.width+400;track(sh,'TRANSLATION_X',FL,[[0,x0],[t,x0],[t+0.9,x1,INOUT],[D,x1]],x0);}
function interior(card,s0,ex,D){let t=s0;const kids=card.children.filter(c=>c.visible).sort((a,b)=>(a.y-b.y)||(a.x-b.x));
 for(const c of kids){if(c.type==='TEXT'){fade(c,t,0.4,ex,D);rise(c,14,t,0.5,ex,D);t+=0.07;}
  else if(c.type==='FRAME'&&c.width<520&&c.height<130){pop(c,t,ex,D);t+=0.1;}
  else if(/LOGO|botón|estado/i.test(c.name)||c.type==='ELLIPSE'||c.type==='VECTOR'){pop(c,t,ex,D);t+=0.08;}}
 return t;}
async function animar(id,rol){const fr=await figma.getNodeByIdAsync(id);limpiar(fr);
 const fonts=new Map();for(const tx of fr.findAllWithCriteria({types:['TEXT']}))if(tx.characters.length)for(const f of tx.getRangeAllFontNames(0,tx.characters.length))fonts.set(f.family+'|'+f.style,f);for(const f of fonts.values())await figma.loadFontAsync(f);
 const D=rol==='story'?10:8;const log=[fr.name.slice(0,40)+' · '+rol+' '+D+'s'];
 for(const g of fr.children)if(/^GU[IÍ]A/.test(g.name))g.visible=false; // nunca exportar guías
 if(rol==='placa'){log.push('placa: sin motion (PNG)');return log;}
 const kids=fr.children.filter(n=>n.visible);
 const flecha=kids.find(n=>/^SEGUIR/.test(n.name));const cta=kids.find(n=>/^BOTON/.test(n.name));
 if(flecha)track(flecha,'TRANSLATION_X',FL,[[0,0],[3.4,0],[3.65,18,EXPO],[4.0,0,BACK],[5.2,0],[5.45,18,EXPO],[5.8,0,BACK],[D,0]],0);
 const res=kids.filter(n=>n.name==='resalte');
 if(rol==='portada'){const pill=kids.find(n=>/EYEBROW/.test(n.name));if(pill)track(pill,'SCALE_XY',VE,[[0,1],[2.4,1],[2.6,1.06,EXPO],[2.95,1,BACK],[D,1]],1);
  res.forEach(r=>{const sh=r.findOne(x=>/SHIMMER/.test(x.name));if(sh){const x1=r.width+400;track(sh,'TRANSLATION_X',FL,[[0,0],[1.0,0],[1.9,x1,INOUT],[4.6,x1],[4.601,0],[4.8,0],[5.7,x1,INOUT],[D,x1]],0);}});
  const pasos=kids.filter(n=>/^PASO/.test(n.name));pasos.forEach((p,i)=>track(p,'SCALE_XY',VE,[[0,1],[1.2+i*0.25,1],[1.35+i*0.25,1.05,EXPO],[1.6+i*0.25,1,BACK],[D,1]],1));
  fr.setTimelineDuration(fr.id,D);log.push('portada completa: flecha, ping, shimmer');return log;}
 const entran=kids.filter(n=>n!==cta&&n!==flecha&&!STATIC.test(n.name)&&!/^LISTA/.test(n.name)).sort((a,b)=>(a.y-b.y)||(a.x-b.x));
 const N=entran.length,step=N>1?Math.min(0.2,1.4/(N-1)):0;const sal=D-1.05;let ultimo=0.15;
 const recIo={};
 entran.forEach((n,i)=>{const s=0.15+i*step,ex=sal+(N-1-i)*0.035;ultimo=Math.max(ultimo,s);
  if(/^MÁSCARA/.test(n.name)){const t=n.children[0];if(t){io(t,'TRANSLATION_Y',FL,n.height,0,s,0.85,ex,D);}log.push('linea '+r3(s));return;}
  if(n.name==='resalte'){fade(n,s,0.5,ex,D);rise(n,40,s,0.8,ex,D);shimmer(n,s+0.9,D);log.push('resalte+shimmer '+r3(s));return;}
  if(/EYEBROW/.test(n.name)){pop(n,s,ex,D);return;}
  if(n.type==='TEXT'){fade(n,s,0.5,ex,D);rise(n,20,s,0.7,ex,D);return;}
  if(/^RECORTE/.test(n.name)){fade(n,s,0.7,ex,D);rise(n,60,s,1.0,ex,D);recIo[n.id]=[s,ex];log.push('recorte '+r3(s));return;}
  fade(n,s,0.6,ex,D);rise(n,80,s,0.9,ex,D);
  if('children' in n&&/TARJETA|MÓDULO|MOCKUP/.test(n.name)&&!/MOCKUP/.test(n.name)){const fin=interior(n,s+0.35,ex-0.02,D);ultimo=Math.max(ultimo,Math.min(fin-0.4,2.2));}
  log.push('bloque «'+n.name.slice(0,22)+'» '+r3(s));});
 // listas pegadas a su recorte
 for(const l of kids.filter(n=>/^LISTA/.test(n.name))){const rec=kids.find(n=>/^RECORTE/.test(n.name)&&recIo[n.id]);if(rec){const [s,ex]=recIo[rec.id];fade(l,s+0.5,0.5,ex,D);rise(l,60,s,1.0,ex,D);log.push('lista con recorte');}}
 if(cta){const s=Math.min(ultimo+0.3,2.3);track(cta,'OPACITY',FL,[[0,0],[s,0],[s+0.45,1,EXPO],[sal,1],[sal+0.4,0,EIN],[D,0]],1);track(cta,'SCALE_XY',VE,[[0,0.88],[s,0.88],[s+0.6,1,BACK],[4.6,1],[4.75,0.95,EXPO],[5.1,1,BACK],[sal,1],[D,1]],1);log.push('CTA '+r3(s));}
 fr.setTimelineDuration(fr.id,D);return log;}
const out=[];for(const [id,rol] of JOBS){try{out.push(...(await animar(id,rol)));}catch(e){out.push('ERROR '+id+' '+e.message);}}
return out;

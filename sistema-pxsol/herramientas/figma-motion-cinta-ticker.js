// figma-motion-cinta-ticker.js · las franjas de urgencia (CINTA · urgencia) corren de costado sin parar.
// Pedido (27/11/2026, promo VR diciembre v6): «que el texto de las franjitas se mueva lateralmente, continuamente».
// Uso (use_figma): return await cintas(['<id frame>', ...]);
// Regla: el texto avanza EXACTAMENTE un período (una repetición de la frase) en D segundos, con easing LINEAL,
// así que el último cuadro empalma con el primero (loop sin salto). La franja de arriba va hacia la izquierda y
// la de abajo hacia la derecha: dos sentidos opuestos enmarcan la placa y no compiten con la entrada de la oferta.
// La franja (fondo) no se mueve; sólo su texto. Si la frase entra menos de 2 períodos + el ancho del frame, se repite más.
const D = 10;                         // misma duración que el motor promo (MOTION-PROMO.md)
const LIN = {type:'LINEAR', easingFunctionCubicBezier:{x1:0,y1:0,x2:1,y2:1}};
const PR = n => ({type:'PROPERTY', name:n}), FL = v => ({type:'FLOAT', value:v});

async function periodo(t, unidad){
  // mide una repetición con dos textos temporales (1 y 2 repeticiones): período = w2 − w1, exacto con espacios
  const mk = s => { const x = t.clone(); x.characters = s; x.textAutoResize = 'WIDTH_AND_HEIGHT'; return x; };
  const a = mk(unidad), b = mk(unidad + unidad);
  const p = b.width - a.width; a.remove(); b.remove(); return p;
}

async function cintas(ids){
  const log = [];
  for (const id of ids){
    const fr = await figma.getNodeByIdAsync(id);
    // sin esto la línea de tiempo queda en 2 s y el MP4 sale cortado
    try { fr.setTimelineDuration(fr.id, D); } catch (e) { try { fr.setTimelineDuration(D); } catch (e2) { log.push('dur? ' + e2.message); } }
    const bandas = fr.findAll(n => /^CINTA · (urgencia|promo)/.test(n.name)).sort((a,b) => a.y - b.y);
    for (let i = 0; i < bandas.length; i++){
      const band = bandas[i]; band.clipsContent = true;
      const t = band.findOne(n => n.type === 'TEXT'); if (!t) continue;
      await figma.loadFontAsync(t.fontName);
      // la frase base es lo que hay antes del primer «●» incluido (el texto se armó como (frase + '   ●   ') × n)
      const full = t.characters; const k = full.indexOf('●');
      const unidad = k > 0 ? full.slice(0, full.indexOf('●') + 1) + full.slice(k + 1).match(/^\s*/)[0] : full;
      const p = await periodo(t, unidad);
      const reps = Math.ceil((band.width + 2 * p) / p) + 1;
      t.characters = unidad.repeat(reps); t.textAutoResize = 'WIDTH_AND_HEIGHT';
      const izquierda = i === 0;      // arriba → izquierda · abajo → derecha
      t.x = izquierda ? 0 : -p;
      const dx = izquierda ? -p : p;
      t.applyManualKeyframeTrack(PR('TRANSLATION_X'), {
        baseValue: FL(0),
        keyframes: [{easing: LIN, value: FL(0), timelinePosition: 0}, {easing: LIN, value: FL(dx), timelinePosition: D}]
      });
      log.push(`${fr.name.slice(0,28)} · cinta ${i ? 'abajo →' : 'arriba ←'} · período ${Math.round(p)} px · ${Math.round(Math.abs(dx)/D)} px/s`);
    }
  }
  return log.join('\n');
}

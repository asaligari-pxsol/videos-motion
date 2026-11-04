// Anonimiza una pantalla (un frame) del PMS antes de capturarla: la interfaz queda igual, los datos de personas son inventados.
(() => {
window.__anonRun = () => {
  const NOMBRES = ['Lucía', 'Martín', 'Sofía', 'Tomás', 'Valentina', 'Joaquín', 'Camila', 'Mateo', 'Julieta', 'Benjamín', 'Agustina', 'Santiago', 'Florencia', 'Nicolás', 'Paula', 'Diego', 'Carla', 'Andrés', 'Renata', 'Ignacio'];
  const APELLIDOS = ['Ferraro', 'Bidegain', 'Ríos', 'Medina', 'Álvarez', 'Quiroga', 'Sosa', 'Herrera', 'Paz', 'Ledesma', 'Funes', 'Ibarra', 'Castro', 'Vega', 'Rojas', 'Molina', 'Acosta', 'Correa', 'Navarro', 'Peralta'];
  // nombres de pila comunes (sin tildes, en minúscula) para reconocer personas fuera de las tablas
  const PILA = new Set(('aaron abel adolfo adrian adriana agustin agustina aida alan alba alberto alejandra alejandro alexis alfredo alicia alma alvaro amalia ana analia andrea andres angel angela angeles angelica anibal antonella antonio ariel arturo aurora barbara beatriz belen benjamin bernardo bianca blanca brenda brisa bruno camila candela carina carla carlos carmen carolina catalina cecilia celeste cesar christian cintia cinthia claudia claudio constanza cristian cristina cristiano cynthia damian daniel daniela dario david debora delfina diana diego dolores dora edgardo eduardo elena elias eliana elisa eloisa elsa emilia emiliano emilio emily enrique ernesto esteban estefania estela eugenia eva evelyn ezequiel fabian fabiana facundo federico felipe fernanda fernando flavia florencia francisco franco gabriel gabriela gaston gerardo german gisela gladys gloria gonzalo graciela guadalupe guillermo gustavo hector hernan horacio hugo ignacio ines irene isabel ivan jaime javier jazmin jessica jimena joaquin jorge jose josefina juan juana julia julian juliana julieta karen karina karla laura leandro leila leonardo leticia liliana lisandro lorena lourdes lucas lucia luciana luciano luis luisa macarena magdalena manuel marcela marcelo marcos margarita maria mariana mariano maribel marina mario marisa marta martin martina matias maximiliano melina mercedes micaela miguel milagros mirta monica natalia nahuel nestor nicolas noelia norma octavio olga oscar fichaReserva pamela patricia patricio paula paulina pedro pilar rafael ramiro ramon raquel raul rebeca ricardo roberto rocio rodolfo rodrigo romina rosa rosana ruben ruth sabrina samuel sandra santiago sara sebastian sergio silvana silvia simon sofia sol soledad sonia susana tamara teresa tobias tomas ulises valeria valentin valentina vanesa vanina veronica victor victoria virginia walter ximena yamila yanina yesica yusuke takanori satoshi zoe john james mary michael david maria jose ana luis carlos juan pedro marisa leandro cynthia elias allan silvia emilse emilio francesca giulia lorenzo marco paolo hans peter anna thomas sophie emma olivia william robert jennifer linda richard').split(' '));
  const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const pick = (a, h) => a[h % a.length];
  const caso = (orig, r) => orig === orig.toUpperCase() && /[A-Z]/.test(orig) ? r.toUpperCase() : r;
  const fakeName = s => { const h = hash(s); const n = s.trim().split(/\s+/).length; return caso(s, n === 1 ? pick(NOMBRES, h) : pick(NOMBRES, h) + ' ' + pick(APELLIDOS, h >> 4)); };
  const fakeApellido = s => caso(s, pick(APELLIDOS, hash(s)));
  const scr = s => s.replace(/\d/g, (d, i) => String((parseInt(d) * 7 + i + hash(s)) % 10));
  const mail = s => fold(fakeName(s.split('@')[0])).replace(/\s+/g, '.') + '@mail.com';
  const HOTEL = [[/la Avenida Gastron[oó]mica[^.,]*/gi, 'la costanera del lago'], [/Hotel Internacional/gi, 'Hotel Los Álamos'], [/HotelInternacional/g, 'HotelLosAlamos'], [/hinternacional(\.com\.ar)?/gi, 'hotellosalamos.com'], [/\bInternacional\b/g, 'Los Álamos'], [/Mendoza/gi, 'Valle Escondido'], [/\bAldana\b/g, 'Ana'], [/Méndez/g, 'Ríos'], [/Pesos Argentinos/gi, 'Moneda local'], [/Efectivo Dolares/g, 'Efectivo Dólares'], [/\$\s?ARS/g, '$'], [/\bARS\b/g, '$'], [/Peso Argentino \(ARS\)/g, 'Moneda local ($)'], [/asaligari/gi, 'ana.rios'], [/Pxsol IA/g, 'Racimo IA'], [/https?:\/\/[\w.-]*pxsol[\w.\/-]*/gi, 'https://api.racimo.tech/hub'], [/[\w.-]*pxsol[\w.-]*/gi, 'racimo'], [/Channex|Chanex/g, 'Directa'], [/TripAdvisor|Tripadvisor/g, 'Google'], [/hotel[_ .-]?internacional[\w_]*/gi, 'hotel.losalamos'], [/internacional/gi, 'losalamos'], [/Bodega\s+Arist[ií]des/gi, 'Bodega del Valle'], [/\b(HOTEL|Hotel)\s+(?!Los\b|LOS\b|Ads\b|ADS\b|Directory\b|Geo\b|Mapping\b|Info\b|Media\b|Boutique\b|BOUTIQUE\b)([A-ZÁÉÍÓÚ][\wÁÉÍÓÚáéíóúñ]*)(\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+)?/g, (m, h, n) => h + ' ' + ['Las Moras','El Mirador','Puerto Azul','Bosque Alto','Río Claro','La Cumbre','Los Sauces','Vista Lago'][Math.abs([...n].reduce((a,c)=>a*31+c.charCodeAt(0),7))%8]], [/\b(URBANA CLASS|Urbana Class)\b/g, 'Hotel Costa Serena'], [/\b(?!Boutique\b|BOUTIQUE\b|Nuevo\b|Nueva\b|Mi\b|MI\b|Tu\b|Su\b|El\b|Del\b|Al\b|Racimo\b)([A-ZÁÉÍÓÚ][A-Za-zÁÉÍÓÚáéíóúñ]+)\s+(HOTEL|Hotel)\b/g, (m, n, h) => 'Posada ' + ['Alta','Serena','del Río','Norte','del Sol','Clara'][Math.abs([...n].reduce((a,c)=>a*31+c.charCodeAt(0),7))%6]], [/(la\s+)?Plaza\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+(\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+)*/g, 'la plaza principal'], [/(el\s+)?(majestuoso\s+)?Parque\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+(\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+)*/g, 'el bosque de álamos'], [/\b(Cerro|Barrio|Ciudad de)\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+(\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+)*/g, 'el valle'], [/\b(Av\.|Avda\.?|Avenida|Calle|Bv\.|Boulevard)\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+(\s+[A-ZÁÉÍÓÚ][\wáéíóúñ]+)*(\s+\d+)?/g, 'Av. del Lago 120'], [/PXSOL/g, 'RACIMO'], [/Pxsol/g, 'Racimo'], [/pxsol\.com/g, 'racimo.tech']];
  const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/g, PHONE = /\+?\d[\d\s-]{7,}\d/g, DOC = /\b(DNI|CUIT|CUIL|RUT|NIT|CI|Pasaporte)\s*:?\s*[\d.\-]+/gi;
  const SENS = /nombre|apellido|hu[eé]sped|titular|cliente|contacto|pasajero|responsable|creado por|usuario|agente|email|e-mail|correo|tel[eé]fono|celular|whatsapp|documento|dni|cuit|raz[oó]n social/i;
  let n = 0;
  const textos = root => { const r = []; const ir = rr => { const w = document.createTreeWalker(rr, NodeFilter.SHOW_TEXT); while (w.nextNode()) r.push(w.currentNode); rr.querySelectorAll('*').forEach(e => { if (e.shadowRoot) ir(e.shadowRoot); }); }; ir(root); return r; };
  const cambiar = (node, f) => { if (node.parentElement && node.parentElement.closest('[data-inventado]')) return; const o = node.nodeValue, t = f(o); if (t !== o) { node.nodeValue = t; n++; } };
  // 1 · tablas: las columnas de personas se reemplazan enteras
  const tabla = (heads, rows) => {
    const cols = heads.map(h => (h.innerText || '').trim()).map((t, i) => SENS.test(t) ? [i, /apellido/i.test(t) ? 'ap' : /mail|correo/i.test(t) ? 'mail' : /tel|cel|whats|doc|dni|cuit/i.test(t) ? 'num' : 'nom'] : null).filter(Boolean);
    if (!cols.length) return;
    rows.forEach(cells => cols.forEach(([i, tipo]) => { const c = cells[i]; if (!c) return; textos(c).forEach(tn => cambiar(tn, o => { const s = o.trim(); if (!s || s === '—' || s === '-' || s === 'N/A') return o; const r = tipo === 'ap' ? fakeApellido(s) : tipo === 'mail' ? s.replace(EMAIL, mail) : tipo === 'num' ? scr(s) : (EMAIL.test(s) ? s.replace(EMAIL, mail) : /\d{5,}/.test(s) ? scr(s) : fakeName(s)); return o.replace(s, r); })); }));
  };
  document.querySelectorAll('table').forEach(t => {
    const hr = t.querySelector('thead tr') || t.querySelector('tr'); if (!hr) return;
    const heads = [...hr.children];
    tabla(heads, [...t.querySelectorAll('tbody tr')].filter(r => r !== hr).map(r => [...r.children]));
  });
  document.querySelectorAll('[role=grid], [role=table]').forEach(g => {
    const heads = [...g.querySelectorAll('[role=columnheader]')];
    tabla(heads, [...g.querySelectorAll('[role=row]')].map(r => [...r.querySelectorAll('[role=gridcell], [role=cell]')]).filter(c => c.length));
  });
  // 2 · todo el resto: hotel, mails, teléfonos, documentos, y nombres de personas reconocidos por su nombre de pila
  textos(document.body).forEach(tn => cambiar(tn, o => {
    let t = o;
    for (const [re, rep] of HOTEL) t = t.replace(re, rep);
    t = t.replace(EMAIL, mail).replace(DOC, m => scr(m)).replace(PHONE, m => scr(m)).replace(/(\$\s?(ARS|USD)?|US\$|USD|ARS|CLP|COP|PEN|MXN)\s?\d[\d.,]*/g, m => scr(m));
    if (/^\s*[\d.,]{5,}\s*$/.test(t) && /\d{3}/.test(t)) t = scr(t);
    const s = t.trim(), w = s.split(/\s+/);
    if (w.length >= 1 && w.length <= 5 && !/\d/.test(s) && PILA.has(fold(w[0]).replace(/[^a-z]/g, '')) && /^[A-ZÁÉÍÓÚÑ]/.test(s)) t = t.replace(s, fakeName(s));
    return t;
  }));
  if (window.__ANON_ESTRICTO) {
    const UI = new Set(); document.querySelectorAll('th, thead *, nav *, aside *, button, label, legend, h1, h2, h3, h4, [role=tab], [role=tab] *, option').forEach(e => { [...e.childNodes].forEach(n => { if (n.nodeType === 3 && n.nodeValue.trim()) UI.add(n.nodeValue.trim()); }); });
    const OK = /^(GRP|SUPERIOR|CLASICA|CLÁSICA|SUITE|Hab\. libres|Categorías libres|Ver|Lun|Mar|Mié|Jue|Vie|Sáb|Dom|[0-9 /:.,+\-$%#→]+|In House|Libre|Ocupada|Limpia|Sucia|Arribos|Salidas|Nuevas|Sin responder|Respondido|Agentes|Spam|Papelera|Enviados|Borradores|Cerrados|Abiertos|Recibidos|Sin asignar|Habitaciones|Llaves activas|Cerraduras|Ajustes|Todas|Llegan hoy|Salen hoy|N\/A|Fuera de servicio|Hotel Los Álamos|Valle Escondido)$/i;
    const FRASES = ['Consulta por disponibilidad', 'Confirmación de reserva', 'Pedido de factura', 'Cambio de fechas', 'Consulta por traslado', 'Nueva reserva desde la web', 'Pregunta por estacionamiento', 'Solicitud de late check-out'];
    textos(document.body).forEach(tn => cambiar(tn, o => {
      const s = o.trim(); if (!s || s.length < 3 || UI.has(s) || OK.test(s) || tn.parentElement.closest('th, thead, nav, aside, h1, [role=tab]')) return o;
      if (/\d/.test(s)) return o;
      if (/@/.test(s)) return o.replace(s, mail(s));
      const L = "A-Za-zÁÉÍÓÚÜÑÂÊÎÔÛÃÕÇáéíóúüñâêîôûãõç'";
      const pal = s.replace(/(\.\.\.|…)$/, '').split(/\s+/);
      const nc = o.replace(/^(\s*)([A-ZÁÉÍÓÚÜÑ][A-Za-zÀ-ÿ']+(?:\s+[A-ZÁÉÍÓÚÜÑ][A-Za-zÀ-ÿ']+){1,3})\s*[-–]\s*([A-ZÁÉÍÓÚÜÑ][A-Za-zÀ-ÿ']+(?:\s+[A-ZÁÉÍÓÚÜÑ][A-Za-zÀ-ÿ']+){0,3})/, (m, sp, n) => sp + fakeName(n) + ' - Agencia de viajes');
      if (nc !== o) return nc;
      let o2 = o.replace(/(mensaje de|message from|from|de parte de|Hola|Estimad[oa]|Dear)\s+([A-ZÁÉÍÓÚÜÑÂÊÔÃÕÇ][A-Za-zÀ-ÿ']+(\s+[A-ZÁÉÍÓÚÜÑÂÊÔÃÕÇ][A-Za-zÀ-ÿ']+){0,3})/g, (m, a, n) => a + ' ' + fakeName(n)).replace(/^(\s*)([A-ZÁÉÍÓÚ][a-záéíóúñ]+),(\s)/, (m, a, n, b) => a + fakeName(n) + ',' + b);
      if (o2 !== o) return o2;
      const VERBO = /^(Ver|Nuev[oa]|Crear|Agregar|Iniciar|Guardar|Editar|Buscar|Cargar|Importar|Exportar|Reservar|Elegir|Configurar|Aplicar|Pasar|Cerrar|Enviar|Mir[aá]|Más|Probar|Conoc[eé]|Descargar|Volver|Seguir|Publicar|Activar|Desactivar|Llave|Panel|Plano|Caja|Todas|Tarifas)$/i;
      const esPersona = !VERBO.test(pal[0]) && pal.length >= 2 && pal.length <= 5 && pal.every(w => new RegExp('^[A-ZÁÉÍÓÚÜÑÂÊÎÔÛÃÕÇ][' + L + '.]*$').test(w)) && !/^(In House|Fuera De|Check In|Check Out)/i.test(s);
      if (esPersona) return o.replace(s, fakeName(s));
      return o;
    }));
  }
  document.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(e => ['placeholder','title','aria-label','alt'].forEach(k => { const v = e.getAttribute(k); if (v) { let t = v; for (const [re, rep] of HOTEL) t = t.replace(re, rep); if (t !== v) e.setAttribute(k, t); } }));
  document.querySelectorAll('input').forEach(i => { if (i.value && EMAIL.test(i.value)) i.value = mail(i.value); });
  document.querySelectorAll('img').forEach(i => { const u = (i.currentSrc || i.src || '') + ' ' + (i.alt || ''); if (/pxsol|hinternacional|internacional/i.test(u)) i.style.visibility = 'hidden'; });
  document.querySelectorAll('*').forEach(e => { const b = getComputedStyle(e).backgroundImage; if (b && /pxsol|hinternacional/i.test(b)) e.style.backgroundImage = 'none'; });
  document.querySelectorAll('img').forEach(i => { if (/avatar|profile|perfil|gravatar|googleusercontent/i.test(i.src + ' ' + i.className + ' ' + i.alt)) i.style.filter = 'blur(12px) saturate(0)'; });
  return n;
};
const n0 = window.__anonRun();
if (!window.__anonObs) {
  let t = null, corriendo = false;
  window.__anonObs = new MutationObserver(() => { if (corriendo) return; clearTimeout(t); t = setTimeout(() => { corriendo = true; try { window.__anonRun(); } finally { setTimeout(() => corriendo = false, 0); } }, 30); });
  window.__anonObs.observe(document.body, { subtree: true, childList: true, characterData: true });
}
return n0;
})();

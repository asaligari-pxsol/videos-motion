// Datos de ejemplo inventados que se cargan en pantallas reales que el hotel tiene vacías (sólo en el navegador, nunca en el sistema).
(() => {
  const F = "font-family:Inter,system-ui,sans-serif;";
  const card = 'background:#fff;border:1px solid #e6e6ea;border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.05);';
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  // ── POS · Room Service: pedidos del día ──
  if (location.host === 'apps.racimo.tech' && location.pathname.startsWith('/room-service')) {
    const vals = { 'NUEVOS SIN ACEPTAR': '2', 'EN COCINA': '3', 'EN CAMINO': '1', 'ENTREGADOS HOY': '14' };
    document.querySelectorAll('span').forEach(sp => {
      const k = (sp.innerText || '').trim().toUpperCase(); if (!(k in vals)) return;
      const box = sp.closest('div'); const n = [...box.querySelectorAll('*')].find(e => e.children.length === 0 && /^\s*0\s*$/.test(e.textContent));
      if (n) n.textContent = vals[k];
    });
    document.querySelectorAll('button, span').forEach(e => { if (e.children.length === 0 && /^\s*0\s*$/.test(e.textContent) && e.closest('.flex.flex-wrap.items-center.gap-2')) { const l = e.parentElement.innerText; e.textContent = /Activos/.test(l) ? '6' : /Nuevos/.test(l) ? '2' : /cocina/.test(l) ? '3' : /camino/.test(l) ? '1' : /Entregados/.test(l) ? '14' : /Todos/.test(l) ? '20' : '0'; } });
    const vacio = [...document.querySelectorAll('h3')].find(h => /Todavía no entró/.test(h.textContent));
    const cont = vacio && vacio.closest('div.flex-1');
    if (cont && !cont.dataset.inventado) {
      cont.dataset.inventado = '1';
      const P = [
        ['Nuevos', '#6c63ff', [['204', 'Lucía Ferraro', '1× Club sándwich · 1× Limonada con menta', '$ 18.400', 'hace 2 min', 'Aceptar'], ['118', 'Tomás Bidegain', '2× Desayuno continental · 2× Café con leche', '$ 24.900', 'hace 4 min', 'Aceptar']]],
        ['En cocina', '#f59e0b', [['302', 'Carla Ríos', '1× Risotto de hongos · 1× Copa de malbec', '$ 31.200', '12 min', 'Listo'], ['207', 'Martín Navarro', '2× Hamburguesa de la casa · 2× Agua sin gas', '$ 36.800', '8 min', 'Listo'], ['105', 'Sofía Medina', '1× Ensalada César · 1× Jugo de naranja', '$ 15.600', '5 min', 'Listo']]],
        ['En camino', '#00b34e', [['401', 'Joaquín Herrera', '1× Tabla de quesos · 2× Copa de espumante', '$ 42.300', 'saliendo de cocina', 'Entregado']]],
      ];
      cont.style.cssText += ';display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:start;justify-content:stretch;padding:18px;background:#f7f7f9';
      cont.innerHTML = P.map(([col, color, peds]) => `<div style="${F}display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#3a3a3a;text-transform:uppercase;letter-spacing:.05em"><i style="width:8px;height:8px;border-radius:50%;background:${color}"></i>${col}<span style="margin-left:auto;color:#8a8a94;font-weight:500">${peds.length}</span></div>
        ${peds.map(([hab, hues, items, total, t, btn]) => `<div style="${card}padding:14px 16px;display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;align-items:center;gap:8px"><b style="font-size:15px;color:#121212">Hab. ${hab}</b><span style="font-size:12.5px;color:#6e6e6e">${esc(hues)}</span><span style="margin-left:auto;font-size:12px;color:#8a8a94">${t}</span></div>
          <div style="font-size:13.5px;color:#3a3a3a">${esc(items)}</div>
          <div style="display:flex;align-items:center;gap:8px"><span style="font-size:12px;color:#6e6e6e">A la cuenta de la habitación</span><b style="margin-left:auto;font-size:14px;color:#121212">${total}</b></div>
          <div style="display:flex;gap:8px;margin-top:2px"><span style="flex:1;text-align:center;font-size:13px;font-weight:600;color:#fff;background:${color};border-radius:8px;padding:7px 0">${btn}</span><span style="text-align:center;font-size:13px;color:#3a3a3a;border:1px solid #e6e6ea;border-radius:8px;padding:7px 12px">Ver</span></div>
        </div>`).join('')}
      </div>`).join('');
    }
  }
  // ── CRM · Bandeja: una conversación abierta con la huésped ──
  if (location.host === 'chat.racimo.tech') {
    const vacio = [...document.querySelectorAll('div')].find(d => d.children.length < 3 && /^Selecciona un correo/.test((d.innerText || '').trim()));
    let panel = vacio; for (let i = 0; panel && i < 8; i++) { const r = panel.getBoundingClientRect(); if (r.width > 900 && r.height > 700) break; panel = panel.parentElement; }
    if (panel && !panel.dataset.inventado) {
      panel.dataset.inventado = '1';
      const yo = (t, h) => `<div style="align-self:flex-end;max-width:62%;background:#e9fbe9;border:1px solid #cdeccd;border-radius:14px 14px 4px 14px;padding:10px 14px;font-size:14.5px;color:#1f2a1f;line-height:1.45">${t}<div style="text-align:right;font-size:11.5px;color:#6b8a6b;margin-top:4px">${h} ✓✓</div></div>`;
      const ella = (t, h) => `<div style="align-self:flex-start;max-width:62%;background:#fff;border:1px solid #e6e6ea;border-radius:14px 14px 14px 4px;padding:10px 14px;font-size:14.5px;color:#222;line-height:1.45">${t}<div style="font-size:11.5px;color:#8a8a94;margin-top:4px">${h}</div></div>`;
      panel.innerHTML = `<div style="${F}display:flex;flex-direction:column;height:100%;background:#f7f7f9">
        <div style="display:flex;align-items:center;gap:12px;padding:16px 22px;background:#fff;border-bottom:1px solid #e6e6ea">
          <div style="width:40px;height:40px;border-radius:50%;background:#f0efff;color:#6c63ff;display:flex;align-items:center;justify-content:center;font-weight:600">VR</div>
          <div><div style="font-weight:600;font-size:16px;color:#121212">Valentina Ríos</div><div style="font-size:12.5px;color:#6e6e6e">+57 300 555 0142 · Huésped recurrente · 3 estadías</div></div>
          <span style="margin-left:14px;font-size:12px;font-weight:600;color:#0f7b3f;background:#e6fef1;border-radius:999px;padding:4px 10px">WhatsApp</span>
          <span style="margin-left:auto;font-size:12.5px;color:#3a3a3a;border:1px solid #e6e6ea;border-radius:8px;padding:6px 10px">Asignar</span>
          <span style="font-size:12.5px;color:#fff;background:#6c63ff;border-radius:8px;padding:6px 12px;font-weight:600">Crear reserva</span>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:12px;padding:22px 28px;overflow:hidden">
          <div style="align-self:center;font-size:12px;color:#8a8a94;background:#ececf1;border-radius:999px;padding:3px 10px">Hoy</div>
          ${ella('¡Hola! ¿Tienen disponibilidad del 14 al 16 de diciembre para 2 adultos? 🙂', '10:02')}
          ${yo('¡Hola, Valentina! Sí, para esas fechas tenemos la <b>Suite Lago</b> con vista y desayuno incluido. Reservando directo tienes un 10 % de descuento.', '10:03')}
          ${ella('Genial. ¿Tienen cochera? Viajamos en auto.', '10:05')}
          ${yo('Sí, cochera cubierta sin cargo. Te dejo el link para reservar en un par de clics: <span style="color:#5049cc;text-decoration:underline">hotellosalamos.com/reservar</span>', '10:05')}
          ${ella('Perfecto, la reservo ahora. ¡Gracias!', '10:08')}
          <div style="align-self:flex-start;display:flex;align-items:center;gap:8px;font-size:12.5px;color:#0f7b3f;background:#e6fef1;border:1px solid #bdf0d2;border-radius:10px;padding:8px 12px"><b>Reserva confirmada</b> · #48213 · Suite Lago · 14 → 16 dic · Motor de reservas</div>
        </div>
        <div style="margin:0 22px 12px;${card}padding:12px 14px;border-color:#d9d6ff;background:#fbfaff">
          <div style="font-size:12px;font-weight:600;color:#6c63ff;letter-spacing:.04em;margin-bottom:6px">✦ SUGERENCIA DE RACIMO IA</div>
          <div style="font-size:14px;color:#222">¡Gracias a vos, Valentina! Ya está todo listo. El día del check-in te mandamos la llave digital al teléfono. ¿Quieres sumar una cena de bienvenida?</div>
          <div style="display:flex;gap:8px;margin-top:10px"><span style="font-size:12.5px;color:#fff;background:#6c63ff;border-radius:8px;padding:6px 12px;font-weight:600">Enviar</span><span style="font-size:12.5px;color:#3a3a3a;border:1px solid #e6e6ea;border-radius:8px;padding:6px 12px">Editar</span></div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin:0 22px 18px;${card}padding:10px 14px"><span style="flex:1;font-size:14px;color:#9a9aa3">Escribe un mensaje…</span><span style="font-size:12.5px;color:#fff;background:#121212;border-radius:8px;padding:6px 12px">Enviar</span></div>
      </div>`;
    }
  }
})();

// ⚠️ INTERACCIONES RECREADAS DEL RMS (30/09/2026) — autorizadas («con la información
// que ya tenés podés recrear todo lo que falta con la misma estética»). Las pantallas son las
// reales del `11` (rmspuesta, rmsdiario, rmsgrilla, rmsreglas, rmspresu, rmsagente, rmscomp,
// rmsconfig, rmsplanes); en el `.dc` sus botones no abren nada, así que se recrean encima:
//   - Grilla de decisión: aceptar la sugerencia del 21/9 y corregir la del 22/9.
//   - Reglas: cajón «Nueva regla» y la regla creada en la lista.
//   - Configuración: editar el techo de una categoría.
//   - Agente IA: cajón «Configurar agente».
// Datos ficticios, coherentes con los de cada pantalla (tarifas, categorías, reglas). Los campos
// de los cajones son supuestos: confirmarlos con producto. Se declara al entregar.
import { ic } from "./iconos.mjs";
import { H, INK, GRIS, BORDE, LINEA, ROJO, VERDE, cajon, tarjeta, titulos, req, campo, grilla, toggle, opcion, aviso, botonRojo, botonGris, poner, toast, filaNueva } from "./kit-modulo.mjs";

export { limpiar } from "./kit-modulo.mjs";

// ── Grilla de decisión ──────────────────────────────────────────────────────────────────
const pillOk = (t) => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:600;color:${VERDE};background:#E4F4EC;border-radius:100px;padding:2px 10px;line-height:1.2;">${ic("Check", 13, VERDE, 2.6)}${t}</span>`;
const pillCorr = (t) => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:600;color:#7A6600;background:rgba(241,194,0,.22);border-radius:100px;padding:2px 10px;line-height:1.2;">${ic("Pencil", 12, "#7A6600", 2.4)}${t}</span>`;

const EDIT_SUG = `<span data-edit="1" style="display:inline-flex;align-items:center;gap:8px;border:2px solid #3C8DE0;border-radius:6px;padding:0 8px;line-height:1.3;font-size:17px;font-weight:700;color:${INK};background:#fff;">USD 52<span style="width:2px;height:18px;background:${INK};"></span></span><span data-btn="okEdit" style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:6px;background:${ROJO};">${ic("Check", 16, "#fff", 2.6)}</span>`;

/** fase: 'aceptada' (21/9 aplicada) · 'editando' (22/9 con el monto en edición) · 'corregida'. */
export const decision = (fase) => `(() => {
  ${H}
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const hotel = (f) => [...f.querySelectorAll('span')].find((e) => /pxs-red/.test(e.getAttribute('style') || '') && /USD/.test(e.innerText));
  const sug = (f) => [...f.querySelectorAll('span')].find((e) => /font-size: 17px/.test(e.getAttribute('style') || ''));
  const pct = (f) => sug(f).nextElementSibling;
  const aplicar = (f, monto, pill) => {
    if (f.dataset.aplicada) return; f.dataset.aplicada = '1';
    const h = hotel(f); h.querySelector('.sc-interp').textContent = monto; h.style.color = '${VERDE}';
    f.querySelector('[data-icon="thumbs-down"]').parentElement.innerHTML = pill;
    f.style.background = '#F3FBF6';
  };
  const f1 = fila('21/9 Lun'), f2 = fila('22/9 Mar');
  aplicar(f1, 'USD 51', ${JSON.stringify(pillOk("Aplicada"))});
  const fase = ${JSON.stringify(fase)};
  if (fase === 'aceptada') document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Tarifa aplicada · 21/9", "Se escribió en tu PMS y se sincroniza a tus canales."))});
  if (fase === 'editando') { const s = sug(f2); if (!s) return true; pct(f2).style.display = 'none'; s.outerHTML = ${JSON.stringify(EDIT_SUG)}; f2.style.background = '#F7FAFF'; }
  if (fase === 'corregida') {
    if (f2.querySelector('[data-edit]')) { f2.querySelector('[data-btn="okEdit"]').remove(); f2.querySelector('[data-edit]').outerHTML = '<span style="font-size: 17px; font-weight: 700; color: rgb(10, 10, 10);"><span class="sc-interp">USD 52</span></span>'; pct(f2).style.display = ''; }
    sug(f2).querySelector('.sc-interp').textContent = 'USD 52'; pct(f2).querySelector('.sc-interp').textContent = '+52.9%';
    aplicar(f2, 'USD 52', ${JSON.stringify(pillCorr("Corregida"))});
    document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Tarifa corregida · 22/9", "Aplicaste USD 52 y queda registrado para el agente."))});
  }
  return true;
})()`;

// ── Reglas ──────────────────────────────────────────────────────────────────────────────
const cuerpoRegla = (lleno) => `
  ${tarjeta(`
    ${titulos("Cuándo se aplica", "La condición que dispara el ajuste de tarifa", 1)}
    ${grilla([
      [`Nombre de la regla${req}`, campo(lleno ? "Congreso de Turismo" : "Ej: Fin de semana largo", { ph: !lleno, foco: lleno, dato: "nombre" })],
      [`Condición${req}`, campo(lleno ? "Evento en la ciudad" : "Elegí una condición", { sel: true, ph: !lleno })],
      [`Desde${req}`, campo(lleno ? "14/10/2026" : "dd/mm/aaaa", { cal: true, ph: !lleno })],
      [`Hasta${req}`, campo(lleno ? "16/10/2026" : "dd/mm/aaaa", { cal: true, ph: !lleno })],
    ])}`)}
  ${tarjeta(`
    ${titulos("Qué hace", "Cuánto mueve la tarifa sugerida y en qué categorías", 2)}
    ${grilla([
      [`Ajuste${req}`, campo(lleno ? "+18 %" : "0 %", { ph: !lleno })],
      [`Categorías${req}`, campo(lleno ? "Todas" : "Elegí categorías", { sel: true, ph: !lleno })],
      ["Activa", `<span style="display:flex;align-items:center;gap:14px;font-size:18px;color:${lleno ? VERDE : GRIS};">${toggle(lleno)}${lleno ? "Sí" : "No"}</span>`],
    ])}
    ${lleno ? aviso("Del <b>14 al 16 de octubre</b>, la tarifa sugerida sube <b>18 %</b> en todas las categorías, siempre dentro del piso y el techo que definiste.") : ""}`)}`;
export const reglaCajon = (lleno) => poner(cajon("rms-regla", 1120, "Nueva regla", cuerpoRegla(!!lleno), botonGris("Cancelar") + botonRojo("Crear regla")));
export const reglaCreada = () => `(() => {
  ${filaNueva("Vendimia", ["Congreso de Turismo", "Evento en la ciudad · 14 al 16/10", "+18 %", "Todas", "Oct 2026", "Programada"], { arriba: true })}
  ${H}
  const n = [...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && e.textContent.trim() === '6' && e.getBoundingClientRect().top < 160); if (n) n.textContent = '7';
  document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Regla creada", "Congreso de Turismo · del 14 al 16 de octubre"))});
  return true;
})()`;

// ── Configuración: techo de Suite Junior 118 → 125 ─────────────────────────────────────
export const configEditar = (fase) => `(() => {
  ${H}
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const f = fila('Suite Junior'); const t = textos(f);
  if (${JSON.stringify(fase)} === 'editando') {
    t[3].parentElement.outerHTML = ${JSON.stringify(`<span data-edit="1" style="justify-self:start;display:inline-flex;align-items:center;gap:8px;border:2px solid #3C8DE0;border-radius:6px;padding:6px 12px;font-size:16.5px;color:${INK};background:#fff;">USD 125<span style="width:2px;height:18px;background:${INK};"></span></span>`)};
    f.style.background = '#F7FAFF';
  } else {
    const ed = f.querySelector('[data-edit]');
    if (ed) ed.outerHTML = '<span style="justify-self: start; font-size: 16.5px; font-weight: 600; color: rgb(43, 43, 51);"><span class="sc-interp">USD 125</span></span>';
    else { t[3].textContent = 'USD 125'; t[3].parentElement.style.fontWeight = '600'; }
    document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(toast("Cambios guardados", "Suite Junior: el techo pasa a USD 125."))});
  }
  return true;
})()`;

// ── Agente IA ───────────────────────────────────────────────────────────────────────────
export const agenteCajon = () => poner(cajon("rms-agente", 1120, "Configurar agente", `
  ${tarjeta(`
    ${titulos("Cuánto puede hacer", "Vos elegís si el agente sugiere o aplica", 1)}
    <div style="display:flex;gap:16px;">
      ${opcion("Sugerido", "Te propone cada tarifa y vos la aceptás, la corregís o la rechazás.", true)}
      ${opcion("Autónomo", "Aplica solo los cambios dentro de tus límites y te avisa.", false)}
    </div>`)}
  ${tarjeta(`
    ${titulos("Cuándo y hasta dónde", "Los bordes dentro de los que se mueve", 2)}
    ${grilla([
      ["Decide con", campo("Tus reglas", { sel: true })],
      ["Días", campo("Lunes a domingo", { sel: true })],
      ["Horario", campo("De 7 a 23 h", { sel: true })],
      ["Cambio máximo por día", campo("15 %")],
      ["Avisarme por email", `<span style="display:flex;align-items:center;gap:14px;font-size:18px;color:${VERDE};">${toggle(true)}Sí</span>`],
    ])}`)}
`, botonGris("Cancelar") + botonRojo("Guardar")));

// ── Puesta en marcha: resalta el botón «Revisar reglas» (sin cambiar nada) ─────────────
export const nada = () => `true`;

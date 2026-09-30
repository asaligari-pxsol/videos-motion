// ⚠️ CRM · GRUPOS Y EVENTOS — RECREADO (30/09/2026, video del CRM, producto del mes).
//
// Transcrito del Jam d8025ac4 (30/09, cuenta «Hotel Internacional» del PMS real), segundos
// 0–44: pestañas Oportunidades · Cuentas · Calendario de salones · Catálogos · Proveedores ·
// Forecast · Configuración, el botón «Reportar», el cajón «Nuevo proveedor» y el modal «Nuevo extra».
// Textos, pestañas, columnas y orden: los del Jam. En el Jam todo está vacío o en $ 0,00, así que
// los DATOS son ficticios y coherentes entre pantallas (autorizado el 29/09 y el 30/09):
// las mismas 8 oportunidades alimentan el kanban, la lista, el calendario y el forecast.
// Recreado SIN fuente (el Jam sólo muestra el estado vacío): el kanban/lista con datos, el cajón
// «Nueva oportunidad», el calendario de salones con eventos, las tarjetas de salones, la lista de
// proveedores y el embudo/ranking del Forecast. Siguen el lenguaje visual de las pantallas reales.
// Afuera a propósito: «Auditor IA», «Exportar» (Próximamente), avatar real y badges «INT».
//
// Se inyecta dentro del cromo real del `11 Navegador PMS` (panel de contenido x112 · y88).

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", GRIS2 = "#8A8A93", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F4F4F5", ROJO = "var(--pxs-red)";
const VERDE = "#176A46", AMBAR = "#E0A100";

// ── Datos ficticios (fijos) ─────────────────────────────────────────────────
const DUENOS = { LM: ["Lucía Méndez", "#2C6ED8"], MR: ["Martín Ríos", "#1F8A5B"], CB: ["Carla Benítez", "#C03676"] };
const ETAPAS = [
  ["Nuevo contacto", 10], ["Relevamiento", 25], ["Presupuesto enviado", 50], ["Negociación", 75], ["Ganada", 100],
];
// [evento, cuenta, tipo, fecha, invitados, salón, etapa, valor (millones ARS), dueño, actividad]
const OPS = [
  ["Congreso Nacional de Enología", "Asoc. de Enólogos del Valle", "Congreso", "22–24 oct 2026", "320 pax", "Aconcagua + Los Andes", 3, 42.5, "MR", "hoy"],
  ["Boda Ferreyra · Paz", "Camila Ferreyra", "Boda", "14 nov 2026", "180 pax", "Salón Aconcagua", 2, 18.6, "LM", "ayer"],
  ["Bloqueo Viajes del Sol", "Viajes del Sol", "Bloqueo de grupo", "12–15 oct 2026", "40 hab.", "—", 4, 14.2, "MR", "hace 3 d"],
  ["Fiesta de 15 · Ovalle", "Renata Ovalle", "Social", "28 nov 2026", "150 pax", "Salón Aconcagua", 2, 11.4, "CB", "hace 2 d"],
  ["Convención anual Energías del Valle Azul", "Energías del Valle Azul S.A.", "Corporativo", "5 nov 2026", "120 pax", "Salón Los Andes", 1, 9.8, "CB", "hoy"],
  ["Bloqueo Congreso de Turismo", "Turismo del Plata", "Bloqueo de grupo", "6–9 nov 2026", "25 hab.", "—", 1, 8.75, "LM", "hace 4 d"],
  ["Cena de fin de año", "Bodega Cerro Violeta", "Corporativo", "11 dic 2026", "90 pax", "Terraza del Valle", 0, 6.3, "LM", "hoy"],
  ["Capacitación Financiera Cumbre Nevada", "Financiera Cumbre Nevada", "Corporativo", "29 sept 2026", "60 pax", "Sala Uco", 3, 3.9, "MR", "hace 9 d"],
];
const TIPO_COLOR = { Congreso: ["#E8F2FF", "#113D83"], Boda: ["#FCE7F3", "#9D174D"], "Bloqueo de grupo": ["#EEF0F3", "#3F3F46"], Social: ["#FFF4E0", "#8A4B00"], Corporativo: ["#E4F4EC", VERDE] };
const $m = (m) => "$ " + Math.round(m * 1e6).toLocaleString("es-AR");
const abiertas = OPS.filter((o) => o[6] < 4);
const PIPE = abiertas.reduce((a, o) => a + o[7], 0); // 101,25 M
const POND = abiertas.reduce((a, o) => a + (o[7] * ETAPAS[o[6]][1]) / 100, 0); // 55,07 M

// ── Piezas ───────────────────────────────────────────────────────────────
const pill = (t, [bg, fg], extra = "") => `<span style="display:inline-flex;align-items:center;gap:6px;background:${bg};color:${fg};font-size:14px;font-weight:500;padding:4px 11px;border-radius:100px;white-space:nowrap;${extra}">${t}</span>`;
const avatar = (k, s = 30) => `<span title="${DUENOS[k][0]}" style="width:${s}px;height:${s}px;border-radius:50%;background:${DUENOS[k][1]};color:#fff;font-size:${Math.round(s * 0.42)}px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;flex:none;">${k}</span>`;
const btnRojo = (t, icono = "Plus") => `<span style="display:inline-flex;align-items:center;gap:10px;height:45px;padding:0 20px;border-radius:6px;background:${ROJO};color:#fff;font-size:17px;font-weight:500;white-space:nowrap;">${icono ? ic(icono, 19, "#fff") : ""}${t}</span>`;
const btnBlanco = (t, icono) => `<span style="display:inline-flex;align-items:center;gap:10px;height:45px;padding:0 18px;border-radius:6px;background:#fff;border:1px solid ${BORDE};color:${INK};font-size:17px;white-space:nowrap;">${icono ? ic(icono, 18, INK) : ""}${t}</span>`;
const select = (t, w) => `<span style="display:inline-flex;align-items:center;justify-content:space-between;gap:14px;height:49px;${w ? `width:${w}px;` : ""}padding:0 16px;border:1px solid ${BORDE};border-radius:6px;background:#fff;font-size:17px;color:${INK};white-space:nowrap;box-sizing:border-box;">${t}${ic("ChevronDown", 18, GRIS)}</span>`;
const buscar = (ph, w) => `<span style="display:inline-flex;align-items:center;gap:12px;height:49px;${w ? `width:${w}px;` : "flex:1;"}padding:0 16px;border:1px solid ${BORDE};border-radius:6px;background:#fff;font-size:17px;color:${GRIS2};box-sizing:border-box;">${ic("Search", 19, GRIS)}${ph}</span>`;

const TABS = [["Oportunidades", "SquareKanban"], ["Cuentas", "Users"], ["Calendario de salones", "CalendarDays"], ["Catálogos", "Package"], ["Proveedores", "Truck"], ["Forecast", "ChartLine"], ["Configuración", "Settings"]];
const tabs = (activa) => `
  <div style="display:flex;align-items:center;height:110px;margin:0 20px 0 44px;border-bottom:1px solid ${LINEA};box-sizing:border-box;">
    <span style="width:1px;height:26px;background:${BORDE};margin-right:12px;"></span>
    ${TABS.map(([t, i], n) => `${n === 6 ? `<span style="width:1px;height:26px;background:${BORDE};margin:0 10px;"></span>` : ""}
      <span style="display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 18px;border-radius:100px;font-size:16px;${t === activa ? `background:${INK};color:#fff;font-weight:500;` : `color:${GRIS};`}">${ic(i, 16, t === activa ? "#fff" : GRIS)}${t}</span>`).join("")}
    <span style="margin-left:auto;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px;border-radius:100px;background:#FFF9DB;border:1px solid #EFD46A;font-size:16px;font-weight:500;color:${INK};margin-right:34px;">${ic("LifeBuoy", 18, INK)}Reportar</span>
  </div>`;
const cabeza = (t, sub, derecha = "") => `
  <div style="display:flex;align-items:flex-start;justify-content:space-between;padding:26px 44px 0 64px;">
    <div><div style="font-size:24px;font-weight:600;color:${INK};line-height:1.2;">${t}</div>${sub ? `<div style="font-size:17px;color:${GRIS};margin-top:8px;">${sub}</div>` : ""}</div>
    <div style="display:flex;align-items:center;gap:12px;margin-top:4px;">${derecha}</div>
  </div>`;
const pagina = (activa, cuerpo) => `
<div style="position:absolute;inset:0;overflow:hidden;background:#fff;font-family:var(--font-body);color:${INK};text-align:left;">
  ${tabs(activa)}${cuerpo}
</div>`;
const kpi = (icono, label, valor, sub) => `
  <div style="flex:1;display:flex;align-items:flex-start;gap:20px;border:1px solid ${LINEA};border-radius:8px;padding:20px 22px;">
    <span style="width:44px;height:44px;border-radius:10px;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;margin-top:4px;">${ic(icono, 22, GRIS)}</span>
    <div><div style="font-size:14px;font-weight:500;letter-spacing:.04em;color:${GRIS};">${label}</div>
    <div style="font-size:24px;font-weight:600;margin-top:6px;">${valor}</div>
    <div style="font-size:14px;color:${GRIS};margin-top:4px;">${sub}</div></div>
  </div>`;

// ── Oportunidades ────────────────────────────────────────────────────────────
const vista = (kanban) => `<span style="display:inline-flex;align-items:center;gap:4px;height:45px;padding:0 4px;border-radius:6px;background:${FONDO};">
  <span style="display:inline-flex;align-items:center;gap:8px;height:37px;padding:0 14px;border-radius:5px;font-size:17px;${kanban ? "background:#fff;box-shadow:0 1px 2px rgba(0,0,23,.12);font-weight:500;" : `color:${GRIS};`}">${ic("LayoutGrid", 17, kanban ? INK : GRIS)}Kanban</span>
  <span style="display:inline-flex;align-items:center;gap:8px;height:37px;padding:0 14px;border-radius:5px;font-size:17px;${!kanban ? "background:#fff;box-shadow:0 1px 2px rgba(0,0,23,.12);font-weight:500;" : `color:${GRIS};`}">${ic("Table2", 17, !kanban ? INK : GRIS)}Lista</span></span>`;
const opCabeza = (kanban) => `
  ${cabeza("Oportunidades", "Seguimiento de ventas de espacios para eventos: bodas, congresos, corporativo y bloqueos de grupo.", vista(kanban) + btnRojo("Nueva oportunidad"))}
  <div style="display:flex;gap:10px;padding:22px 44px 0 64px;">
    ${buscar("Buscar por evento o cuenta...", 570)}${select("Todos los dueños")}${select("Todos los tipos")}${select("Cualquier fecha")}
    <span style="display:inline-flex;align-items:center;height:49px;padding:0 18px;border:1px solid ${BORDE};border-radius:6px;font-size:17px;">Necesitan atención</span>
    <span style="display:inline-flex;align-items:center;gap:8px;height:49px;padding:0 10px;font-size:17px;margin-left:auto;">${ic("X", 17, INK)}Limpiar</span>
  </div>
  <div style="display:flex;gap:16px;padding:22px 44px 0 64px;">
    ${kpi("Layers", "PIPELINE TOTAL", $m(PIPE), `${abiertas.length} oportunidades`)}
    ${kpi("TrendingUp", "FORECAST PONDERADO", $m(POND), "Σ valor × probabilidad")}
    ${kpi("CalendarCheck", "A CONFIRMAR ESTE MES", "2", "cierres esperados")}
    ${kpi("CircleAlert", "VENCIDOS", "1", "oportunidades sin actividad")}
  </div>`;
const tarjetaOp = (o, i) => {
  const [ev, cta, tipo, fecha, pax, salon, , val, d, act] = o;
  const vencida = i === 7;
  return `<div data-op="${i}" style="background:#fff;border:1px solid ${BORDE};border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:9px;box-shadow:0 1px 2px rgba(0,0,23,.05);${vencida ? "border-left:3px solid #D20A11;" : ""}">
    <div style="font-size:16px;font-weight:600;line-height:1.25;">${ev}</div>
    <div style="font-size:14px;color:${GRIS};margin-top:-5px;">${cta}</div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">${pill(tipo, TIPO_COLOR[tipo], "font-size:13px;padding:3px 9px;")}<span style="font-size:13px;color:${GRIS};display:inline-flex;align-items:center;gap:5px;">${ic("Calendar", 13, GRIS)}${fecha}</span></div>
    <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid ${LINEA};padding-top:9px;">
      <span style="font-size:16px;font-weight:600;">${$m(val)}</span>
      <span style="display:inline-flex;align-items:center;gap:8px;font-size:13px;color:${vencida ? "#B3090F" : GRIS2};">${vencida ? ic("Clock", 13, "#B3090F") : ""}${act}${avatar(d, 26)}</span>
    </div>
  </div>`;
};
export const oportunidadesKanban = pagina("Oportunidades", `
  ${opCabeza(true)}
  <div style="display:flex;gap:14px;padding:22px 44px 0 64px;">
    ${ETAPAS.map(([e, p], k) => {
      const ops = OPS.map((o, i) => [o, i]).filter(([o]) => o[6] === k);
      const tot = ops.reduce((a, [o]) => a + o[7], 0);
      return `<div style="flex:1;min-width:0;background:${FONDO};border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:10px;height:520px;box-sizing:border-box;">
        <div style="display:flex;align-items:center;gap:8px;padding:2px 4px 4px;">
          <span style="width:9px;height:9px;border-radius:50%;background:${["#8A8A93", "#2C6ED8", "#E0A100", "#E26A00", "#1F8A5B"][k]};"></span>
          <span style="font-size:15px;font-weight:600;">${e}</span>
          <span style="font-size:13px;color:${GRIS};background:#fff;border-radius:100px;padding:1px 8px;">${ops.length}</span>
          <span style="margin-left:auto;font-size:13px;color:${GRIS};">${p} %</span>
        </div>
        <div style="font-size:13px;color:${GRIS};padding:0 4px;margin-top:-6px;">${$m(tot)}</div>
        ${ops.map(([o, i]) => tarjetaOp(o, i)).join("")}
      </div>`;
    }).join("")}
  </div>`);

const th = (t, extra = "") => `<th style="text-align:left;font-size:14px;font-weight:600;color:${GRIS};padding:14px 14px;border-bottom:1px solid ${BORDE};white-space:nowrap;${extra}">${t}</th>`;
const td = (t, extra = "") => `<td style="font-size:16px;padding:13px 14px;border-bottom:1px solid ${LINEA};white-space:nowrap;${extra}">${t}</td>`;
const ETAPA_PILL = [["#EEF0F3", "#3F3F46"], ["#E8F2FF", "#113D83"], ["rgba(241,194,0,.2)", "#7A6600"], ["#FFF0E0", "#A34100"], ["#E4F4EC", VERDE]];
export const oportunidadesLista = pagina("Oportunidades", `
  ${opCabeza(false)}
  <div style="padding:22px 44px 0 64px;">
    <table style="width:100%;border-collapse:collapse;border:1px solid ${BORDE};border-radius:8px;">
      <thead><tr style="background:#FAFAFB;">${th("Evento")}${th("Cuenta")}${th("Tipo")}${th("Fecha")}${th("Invitados")}${th("Salón")}${th("Etapa")}${th("Valor", "text-align:right;")}${th("Dueño")}</tr></thead>
      <tbody>${OPS.map((o) => `<tr>${td(o[0], "font-weight:600;")}${td(o[1], `color:${GRIS};`)}${td(pill(o[2], TIPO_COLOR[o[2]], "font-size:13px;"))}${td(o[3])}${td(o[4])}${td(o[5], `color:${GRIS};`)}${td(pill(ETAPAS[o[6]][0], ETAPA_PILL[o[6]], "font-size:13px;"))}${td($m(o[7]), "text-align:right;font-weight:600;")}${td(`<span style="display:inline-flex;align-items:center;gap:8px;">${avatar(o[8], 26)}${DUENOS[o[8]][0]}</span>`)}</tr>`).join("")}</tbody>
    </table>
  </div>`);

// ── Cajones y modales ───────────────────────────────────────────────────────
// Cajón del PMS real (Nuevo proveedor, Jam 0:10): cubre el panel de contenido, entra por la derecha.
const cajon = (id, titulo, cuerpo, pie) => `
<div id="${id}" class="det-capa" style="position:fixed;left:112px;top:88px;right:0;bottom:0;z-index:9000;display:flex;font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="flex:1;background:rgba(10,10,23,.40);"></div>
  <div style="width:1124px;background:#fff;display:flex;flex-direction:column;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    <div style="flex:none;display:flex;align-items:center;gap:22px;height:92px;padding:0 42px;">
      ${ic("X", 24, GRIS)}${ic("RefreshCw", 21, GRIS)}<span style="font-size:23px;font-weight:600;">${titulo}</span>
    </div>
    <div style="flex:1;min-height:0;overflow:hidden;padding:18px 42px 0;display:flex;flex-direction:column;gap:22px;">${cuerpo}</div>
    <div style="flex:none;display:flex;justify-content:flex-end;gap:12px;padding:20px 42px 26px;border-top:1px solid ${LINEA};">${pie}</div>
  </div>
</div>`;
const lbl = (t) => `<div style="font-size:18px;font-weight:500;margin-bottom:10px;">${t}</div>`;
const input = (v, { ph = false, sel = false, foco = false, w } = {}) => `<div style="display:flex;align-items:center;justify-content:space-between;height:50px;${w ? `width:${w}px;` : ""}padding:0 16px;border:${foco ? `2px solid #B3090F` : `1px solid #D4D4D8`};border-radius:6px;font-size:17px;color:${ph ? GRIS2 : INK};box-sizing:border-box;white-space:nowrap;overflow:hidden;">${v}${sel ? ic("ChevronDown", 18, GRIS) : ""}</div>`;
const campo = (l, v, o) => `<div style="flex:1;min-width:0;">${lbl(l)}${input(v, o)}</div>`;
const fila = (...c) => `<div style="display:flex;gap:22px;">${c.join("")}</div>`;
const pieBotones = (ok) => `<span style="display:inline-flex;align-items:center;height:48px;padding:0 22px;border:1px solid ${BORDE};border-radius:6px;font-size:17px;">Cancelar</span><span style="display:inline-flex;align-items:center;height:48px;padding:0 24px;border-radius:6px;background:#B3090F;color:#fff;font-size:17px;font-weight:500;">${ok}</span>`;
const poner = (html) => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)}); return true; })()`;
export const limpiar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

// Nueva oportunidad — SIN FUENTE llena (el Jam muestra «Todavía no hay ningún pipeline
// configurado»). Campos coherentes con las columnas de la lista y el pipeline «Eventos».
export const nuevaOportunidad = (lleno) => poner(cajon("go-nueva", "Nueva oportunidad", `
  ${fila(campo("Nombre del evento", lleno ? "Boda Ferreyra · Paz" : "Ej: Boda, congreso, cena de fin de año", { ph: !lleno, foco: !lleno }))}
  ${fila(campo("Cuenta", lleno ? "Camila Ferreyra" : "Buscá o creá una cuenta", { ph: !lleno, sel: true }), campo("Tipo de evento", lleno ? "Boda" : "Elegí un tipo", { ph: !lleno, sel: true }))}
  ${fila(campo("Fecha del evento", lleno ? "14/11/2026" : "dd/mm/aaaa", { ph: !lleno }), campo("Invitados", lleno ? "180" : "0", { ph: !lleno }), campo("Salón", lleno ? "Salón Aconcagua" : "Elegí un salón", { ph: !lleno, sel: true }))}
  <div style="height:1px;background:${LINEA};margin:4px 0;"></div>
  ${fila(campo("Pipeline", "Eventos", { sel: true }), campo("Etapa", lleno ? "Presupuesto enviado · 50 %" : "Nuevo contacto · 10 %", { sel: true }))}
  ${fila(campo("Valor estimado", lleno ? "$ 18.600.000" : "$ 0,00", { ph: !lleno }), campo("Dueño", lleno ? `<span style="display:inline-flex;align-items:center;gap:10px;">${avatar("LM", 28)}Lucía Méndez</span>` : "Sin asignar", { ph: !lleno, sel: true }))}
  <div>${lbl("Notas")}<div style="height:104px;padding:14px 16px;border:1px solid #D4D4D8;border-radius:6px;font-size:17px;color:${lleno ? INK : GRIS2};box-sizing:border-box;line-height:1.5;">${lleno ? "Ceremonia y fiesta en el hotel. Piden menú de 3 pasos, DJ y 20 habitaciones para invitados." : "Detalles del pedido, requisitos, comentarios…"}</div></div>
`, pieBotones("Crear oportunidad")));

// Nuevo proveedor — campos del Jam (0:10–0:13), datos ficticios.
export const nuevoProveedor = (lleno) => poner(cajon("go-prov", "Nuevo proveedor", `
  ${fila(campo("Nombre", lleno ? "Catering Los Olivos" : "Ej: Catering Del Sur", { ph: !lleno }))}
  ${fila(campo("Categoría", lleno ? "Catering" : "Elegí una categoría", { ph: false, sel: true }))}
  ${fila(campo("Contacto", lleno ? "Paula Giménez" : "Nombre de la persona de contacto", { ph: !lleno }), campo("Teléfono", lleno ? "+54 261 555-0142" : "", {}))}
  ${fila(campo("Email", lleno ? "eventos@losolivos.example.com" : "", {}), campo("CUIT (opcional)", lleno ? "30-71555012-4" : "", {}))}
  <div style="height:1px;background:${LINEA};"></div>
  <div><div style="font-size:18px;font-weight:500;">Servicios que ofrece</div><div style="font-size:15px;color:${GRIS};margin-top:6px;">Cada servicio se publica como Extra en el catálogo, bajo la categoría del proveedor.</div></div>
  ${(lleno ? [["Menú banquete de 3 pasos", "por persona", "$ 38.500"], ["Coffee break", "por persona", "$ 9.800"], ["Barra de tragos", "por evento", "$ 640.000"]] : [["Nombre del servicio", "por...", "Precio"]]).map(([n, u, p]) => `
    <div style="display:flex;gap:12px;align-items:center;">
      <div style="flex:1;">${input(n, { ph: !lleno })}</div>${input(u, { sel: true, w: 170 })}${input(p, { ph: !lleno, w: 170 })}${ic("Trash2", 20, GRIS2)}
    </div>`).join("")}
  <span style="align-self:flex-start;display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px;border:1px solid ${BORDE};border-radius:6px;font-size:17px;">${ic("Plus", 18, INK)}Agregar servicio</span>
  <div style="display:flex;align-items:center;gap:12px;font-size:17px;"><span style="width:22px;height:22px;border-radius:5px;background:#B3090F;display:flex;align-items:center;justify-content:center;">${ic("Check", 16, "#fff", 3)}</span>Proveedor activo</div>
`, pieBotones("Guardar")));

// Nuevo extra — modal del Jam (0:26), datos ficticios.
export const nuevoExtra = (lleno) => poner(`
<div id="go-extra" class="det-capa" style="position:fixed;left:112px;top:88px;right:0;bottom:0;z-index:9000;display:flex;align-items:center;justify-content:center;background:rgba(10,10,23,.55);font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="width:640px;background:#fff;border-radius:10px;padding:30px 32px 26px;display:flex;flex-direction:column;gap:20px;box-shadow:0 24px 60px rgba(0,0,23,.3);position:relative;margin-top:-60px;">
    <span style="position:absolute;right:26px;top:28px;">${ic("X", 22, GRIS)}</span>
    <div style="font-size:23px;font-weight:600;">Nuevo extra</div>
    ${fila(campo("Nombre", lleno ? "Servicio de DJ" : "Ej: Servicio de DJ", { ph: !lleno, foco: true }))}
    ${fila(campo("Categoría", lleno ? "Audio" : "Ej: audio, decoración, catering", { ph: !lleno }), campo("Unidad", lleno ? "por evento" : "Ej: por hora, por persona...", { ph: !lleno }))}
    ${fila(campo("Precio base", lleno ? "$ 850.000" : "0", {}))}
    ${fila(campo("Proveedor asociado", lleno ? "Sonido Cuyo" : "Sin proveedor", { sel: true }))}
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:17px;">Extra activo<span style="position:relative;width:54px;height:30px;border-radius:100px;background:#1F8A5B;"><span style="position:absolute;top:3px;right:3px;width:24px;height:24px;border-radius:50%;background:#fff;"></span></span></div>
    <div style="display:flex;justify-content:flex-end;gap:12px;">${pieBotones("Guardar")}</div>
  </div>
</div>`);

// ── Cuentas ──────────────────────────────────────────────────────────────────
const CUENTAS = [
  ["Asoc. de Enólogos del Valle", "Empresa", "Mendoza", "eventos@vitivinicola.example.com", "mail", 2, 1, 51.2],
  ["Camila Ferreyra", "Persona", "Godoy Cruz", "+54 9 261 555-0187", "wa", 1, 0, 18.6],
  ["Viajes del Sol", "Agencia", "Córdoba", "grupos@viajesdelsol.example.com", "mail", 3, 2, 31.4],
  ["Energías del Valle Azul S.A.", "Empresa", "Luján de Cuyo", "rrhh@valleazul.example.com", "mail", 2, 1, 16.1],
  ["Renata Ovalle", "Persona", "Mendoza", "+54 9 261 555-0143", "wa", 1, 0, 11.4],
  ["Turismo del Plata", "Agencia", "CABA", "operaciones@turismodelplata.example.com", "mail", 2, 1, 19.9],
  ["Bodega Cerro Violeta", "Empresa", "Maipú", "+54 9 261 555-0119", "wa", 2, 1, 12.0],
  ["Financiera Cumbre Nevada", "Empresa", "Mendoza", "capacitacion@cumbrenevada.example.com", "mail", 1, 0, 3.9],
  ["Tomás Bidegain", "Persona", "San Rafael", "+54 9 260 555-0171", "wa", 1, 1, 4.2],
  ["Ignacio Peralta", "Persona", "Rosario", "ignacio.peralta@example.com", "mail", 1, 0, 2.8],
  ["Congresos Andinos", "Agencia", "Mendoza", "+54 9 261 555-0133", "wa", 2, 1, 22.5],
  ["Lucas Aguirre", "Persona", "Tunuyán", "+54 9 262 555-0158", "wa", 0, 0, 0],
];
const TIPO_IC = { Persona: "User", Empresa: "Building2", Agencia: "Handshake" };
const tarjetaCuenta = ([n, t, ciudad, contacto, canal, opp, gan, cot]) => `
  <div style="border:1px solid ${LINEA};border-radius:8px;padding:18px 20px 16px;display:flex;flex-direction:column;gap:16px;background:#fff;">
    <div style="display:flex;align-items:flex-start;gap:14px;">
      <span style="width:48px;height:48px;border-radius:8px;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;">${ic(TIPO_IC[t], 22, INK)}</span>
      <div style="flex:1;min-width:0;"><div style="font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${n}</div><div style="font-size:15px;color:${GRIS};margin-top:3px;">${ciudad}</div></div>
      <span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;color:${INK};background:${FONDO};border-radius:100px;padding:4px 11px;">${ic(TIPO_IC[t], 14, INK)}${t}</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;color:${GRIS};">
      <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${contacto}</span>
      <span style="width:32px;height:32px;border-radius:50%;background:${canal === "wa" ? "#E4F7EA" : "#E8F2FF"};display:flex;align-items:center;justify-content:center;flex:none;">${ic(canal === "wa" ? "MessageCircle" : "Mail", 17, canal === "wa" ? "#1F9D55" : "#2C6ED8")}</span>
    </div>
    <div style="display:flex;align-items:flex-end;gap:34px;">
      <div><div style="font-size:13px;color:${GRIS};letter-spacing:.04em;">OPP</div><div style="font-size:18px;font-weight:600;margin-top:4px;">${opp}</div></div>
      <div><div style="font-size:13px;color:${GRIS};letter-spacing:.04em;">GANADAS</div><div style="font-size:18px;font-weight:600;margin-top:4px;">${gan}</div></div>
      <div style="margin-left:auto;text-align:right;"><div style="font-size:13px;color:${GRIS};letter-spacing:.04em;">COTIZADO</div><div style="font-size:18px;font-weight:600;margin-top:4px;">${cot ? $m(cot) : "$ 0,00"}</div></div>
    </div>
  </div>`;
const chip = (t, n, icono, activo) => `<span style="display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 16px;border-radius:100px;font-size:16px;${activo ? `background:${INK};color:#fff;font-weight:500;` : `background:${FONDO};color:${GRIS};`}">${ic(icono, 16, activo ? "#fff" : GRIS)}${t}<span style="font-size:13px;padding:1px 8px;border-radius:100px;${activo ? "background:rgba(255,255,255,.2);" : "background:#fff;"}">${n}</span></span>`;
export const cuentas = pagina("Cuentas", `
  ${cabeza("Cuentas", "Personas, empresas y agencias con las que negociás eventos.", btnRojo("Nueva cuenta"))}
  <div style="display:flex;align-items:center;gap:10px;padding:18px 44px 0 64px;">
    ${chip("Todas", 128, "Layers", true)}${chip("Personas", 104, "User")}${chip("Empresas", 16, "Building2")}${chip("Agencias", 8, "Handshake")}
    <span style="margin-left:auto;">${buscar("Buscar cuenta...", 320)}</span>
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:22px 44px 0 64px;">${CUENTAS.map(tarjetaCuenta).join("")}</div>`);

// ── Calendario de salones — SIN FUENTE con datos (el Jam muestra «Todavía no hay salones»).
// Semana del evento más grande (congreso 22–24 oct), con los mismos salones del catálogo.
const SALONES = [
  ["Salón Aconcagua", "Banquete 220 · Auditorio 320", "420 m²", "$ 2.400.000", "Mañana · Tarde · Noche"],
  ["Salón Los Andes", "Banquete 80 · Auditorio 120", "160 m²", "$ 980.000", "Mañana · Tarde · Noche"],
  ["Terraza del Valle", "Cóctel 150 · Banquete 90", "260 m²", "$ 1.350.000", "Tarde · Noche"],
  ["Sala Uco", "Aula 40 · Directorio 18", "70 m²", "$ 420.000", "Mañana · Tarde"],
];
const DIAS = ["Lun 19", "Mar 20", "Mié 21", "Jue 22", "Vie 23", "Sáb 24", "Dom 25"];
// [salón, día desde, días, texto, etapa(0 tentativo,1 confirmado), franja 0..1 (inicio, alto)]
const EVENTOS = [
  [0, 3, 3, "Congreso Nacional de Enología · 320 pax", 0, [0.1, 0.8]],
  [1, 3, 3, "Congreso de Enología · talleres", 0, [0.1, 0.45]],
  [1, 0, 1, "Directorio Energías del Valle Azul", 1, [0.1, 0.4]],
  [2, 5, 1, "Casamiento Sosa · Vidal · 140 pax", 1, [0.52, 0.4]],
  [2, 1, 1, "After office Bodega Cerro Violeta", 1, [0.52, 0.4]],
  [3, 0, 2, "Jornada Viajes del Sol · operadores", 1, [0.1, 0.4]],
  [3, 4, 1, "Visita técnica · Enología", 0, [0.52, 0.4]],
  [0, 0, 1, "Montaje escenario", 2, [0.52, 0.4]],
];
export const calendario = pagina("Calendario de salones", `
  ${cabeza("Calendario de salones", "", `<span style="display:inline-flex;align-items:center;gap:8px;">${btnBlanco("Hoy")}<span style="display:inline-flex;align-items:center;justify-content:center;width:45px;height:45px;border:1px solid ${BORDE};border-radius:6px;">${ic("ChevronLeft", 18, INK)}</span><span style="display:inline-flex;align-items:center;justify-content:center;width:45px;height:45px;border:1px solid ${BORDE};border-radius:6px;">${ic("ChevronRight", 18, INK)}</span></span>${btnBlanco("19 – 25 oct 2026", "CalendarDays")}`)}
  <div style="display:flex;align-items:center;gap:22px;padding:14px 44px 0 64px;font-size:15px;color:${GRIS};">
    <span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:14px;height:14px;border-radius:4px;background:#1F8A5B;"></span>Confirmado</span>
    <span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:14px;height:14px;border-radius:4px;background:repeating-linear-gradient(135deg,#F2C94C 0 4px,#FBE7A8 4px 8px);"></span>Tentativo · con presupuesto</span>
    <span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:14px;height:14px;border-radius:4px;background:#C4C4CC;"></span>Montaje / bloqueo</span>
  </div>
  <div style="margin:18px 44px 0 64px;border:1px solid ${BORDE};border-radius:8px;overflow:hidden;">
    <div style="display:grid;grid-template-columns:300px repeat(7,1fr);background:#FAFAFB;border-bottom:1px solid ${BORDE};">
      <div style="padding:14px 18px;font-size:14px;font-weight:600;color:${GRIS};">SALÓN</div>
      ${DIAS.map((d, i) => `<div style="padding:14px 12px;font-size:15px;font-weight:600;text-align:center;border-left:1px solid ${LINEA};${i >= 5 ? "background:#F6F6F9;" : ""}">${d}</div>`).join("")}
    </div>
    ${SALONES.map(([n, cap], si) => `
      <div style="position:relative;display:grid;grid-template-columns:300px repeat(7,1fr);height:150px;border-bottom:${si < 3 ? `1px solid ${BORDE}` : "none"};">
        <div style="padding:18px;display:flex;flex-direction:column;gap:6px;"><span style="font-size:17px;font-weight:600;">${n}</span><span style="font-size:14px;color:${GRIS};">${cap}</span></div>
        ${DIAS.map((d, i) => `<div style="border-left:1px solid ${LINEA};${i >= 5 ? "background:#FAFAFC;" : ""}"></div>`).join("")}
        ${EVENTOS.filter((e) => e[0] === si).map(([, d0, nd, t, et, [y0, h]]) => `
          <div style="position:absolute;left:calc(300px + (100% - 300px) * ${d0} / 7 + 6px);width:calc((100% - 300px) * ${nd} / 7 - 12px);top:${Math.round(150 * y0)}px;height:${Math.round(150 * h)}px;border-radius:6px;padding:8px 12px;box-sizing:border-box;font-size:14px;font-weight:600;line-height:1.3;overflow:hidden;${et === 1 ? "background:#1F8A5B;color:#fff;" : et === 0 ? "background:repeating-linear-gradient(135deg,#F2C94C 0 6px,#F8DC83 6px 12px);color:#4A3B00;" : `background:#DCDCE2;color:${GRIS};`}">${t}</div>`).join("")}
      </div>`).join("")}
  </div>`);

// ── Catálogos › Salones / Extras ─────────────────────────────────────────────
const segmento = (activo) => `<div style="margin:22px 44px 0 64px;display:flex;justify-content:center;gap:6px;background:${FONDO};border-radius:8px;padding:5px;">
  ${["Salones", "Extras"].map((t) => `<span style="padding:9px 20px;border-radius:6px;font-size:16px;${t === activo ? "background:#fff;font-weight:500;box-shadow:0 1px 2px rgba(0,0,23,.12);" : `color:${GRIS};`}">${t}</span>`).join("")}</div>`;
export const catalogoSalones = pagina("Catálogos", `
  ${cabeza("Catálogos", "Salones, extras, turnos y catálogos del PMS.")}
  ${segmento("Salones")}
  <div style="display:flex;justify-content:flex-end;padding:20px 44px 0 64px;">${btnRojo("Nuevo salón")}</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:18px 44px 0 64px;">
    ${SALONES.map(([n, cap, m2, precio, turnos], i) => `
      <div style="border:1px solid ${LINEA};border-radius:10px;background:#fff;padding:18px 20px 18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:flex-start;gap:14px;">
          <span style="width:48px;height:48px;border-radius:8px;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;">${ic(["Landmark", "Presentation", "Sun", "Users"][i], 22, INK)}</span>
          <div style="flex:1;"><div style="font-size:18px;font-weight:600;">${n}</div><div style="font-size:15px;color:${GRIS};margin-top:3px;">${m2}</div></div>
          ${pill("Activo", ["#E4F4EC", VERDE], "font-size:13px;")}
        </div>
        <div style="font-size:15px;color:${GRIS};display:flex;align-items:center;gap:8px;">${ic("Users", 16, GRIS)}${cap}</div>
        <div style="font-size:15px;color:${GRIS};display:flex;align-items:center;gap:8px;">${ic("Clock", 16, GRIS)}Turnos: ${turnos}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid ${LINEA};padding-top:12px;"><span style="font-size:14px;color:${GRIS};">Precio base por turno</span><span style="font-size:17px;font-weight:600;">${precio}</span></div>
      </div>`).join("")}
  </div>`);
const EXTRAS = [
  ["Menú banquete de 3 pasos", "Catering", "por persona", "$ 38.500", "Catering Los Olivos"],
  ["Coffee break", "Catering", "por persona", "$ 9.800", "Catering Los Olivos"],
  ["Barra de tragos", "Catering", "por evento", "$ 640.000", "Catering Los Olivos"],
  ["Sonido e iluminación", "Audio", "por evento", "$ 1.150.000", "Sonido Cuyo"],
  ["Proyector y pantalla", "Audio", "por día", "$ 180.000", "Sonido Cuyo"],
  ["Centros de mesa florales", "Decoración", "por mesa", "$ 42.000", "Flores del Valle"],
  ["Ambientación completa", "Decoración", "por evento", "$ 1.900.000", "Flores del Valle"],
];
export const catalogoExtras = pagina("Catálogos", `
  ${cabeza("Catálogos", "Salones, extras, turnos y catálogos del PMS.")}
  ${segmento("Extras")}
  <div style="display:flex;justify-content:flex-end;padding:20px 44px 0 64px;">${btnRojo("Nuevo extra")}</div>
  <div style="padding:18px 44px 0 64px;">
    <table style="width:100%;border-collapse:collapse;border:1px solid ${BORDE};">
      <thead><tr style="background:#FAFAFB;">${th("Extra")}${th("Categoría")}${th("Unidad")}${th("Precio base", "text-align:right;")}${th("Proveedor")}${th("Estado")}</tr></thead>
      <tbody>${EXTRAS.map(([n, c, u, p, pr]) => `<tr>${td(n, "font-weight:600;")}${td(pill(c, c === "Catering" ? ["#FFF4E0", "#8A4B00"] : c === "Audio" ? ["#E8F2FF", "#113D83"] : ["#FCE7F3", "#9D174D"], "font-size:13px;"))}${td(u, `color:${GRIS};`)}${td(p, "text-align:right;font-weight:600;")}${td(pr, `color:${GRIS};`)}${td(pill("Activo", ["#E4F4EC", VERDE], "font-size:13px;"))}</tr>`).join("")}</tbody>
    </table>
  </div>`);

// ── Proveedores ──────────────────────────────────────────────────────────────
const PROVS = [
  ["Catering Los Olivos", "Catering", "Paula Giménez", "+54 261 555-0142", 3],
  ["Sonido Cuyo", "Audio", "Diego Funes", "+54 261 555-0165", 2],
  ["Flores del Valle", "Decoración", "Marina Quiroga", "+54 261 555-0128", 2],
  ["Foto & Video Mendoza", "Fotografía", "Joaquín Sosa", "+54 261 555-0190", 1],
];
const tablaProv = (conNuevo) => `<table style="width:100%;border-collapse:collapse;border:1px solid ${BORDE};">
  <thead><tr style="background:#FAFAFB;">${th("Proveedor")}${th("Categoría")}${th("Contacto")}${th("Teléfono")}${th("Servicios en catálogo")}${th("Estado")}</tr></thead>
  <tbody>${(conNuevo ? PROVS : PROVS.slice(1)).map(([n, c, co, t, s]) => `<tr>${td(`<span style="display:inline-flex;align-items:center;gap:12px;"><span style="width:36px;height:36px;border-radius:8px;background:${FONDO};display:inline-flex;align-items:center;justify-content:center;">${ic("Truck", 17, INK)}</span>${n}</span>`, "font-weight:600;")}${td(c)}${td(co, `color:${GRIS};`)}${td(t, `color:${GRIS};`)}${td(`${s} extra${s > 1 ? "s" : ""}`)}${td(pill("Activo", ["#E4F4EC", VERDE], "font-size:13px;"))}</tr>`).join("")}</tbody>
</table>`;
const proveedores = (conNuevo) => pagina("Proveedores", `
  ${cabeza("Proveedores", "Contactos externos para catering, audio, decoración y más.", btnRojo("Nuevo proveedor"))}
  <div style="display:flex;align-items:center;gap:10px;padding:18px 44px 0 64px;">${chip("Todas", conNuevo ? 4 : 3, "Layers", true)}<span style="margin-left:auto;">${buscar("Buscar proveedor...", 320)}</span></div>
  <div style="margin:18px 44px 0 64px;display:flex;align-items:center;gap:10px;padding:10px 16px;border:1px solid #9CC3F5;background:#EAF3FF;border-radius:4px;font-size:15px;color:#113D83;">${ic("Info", 16, "#113D83")}Los servicios de cada proveedor activo se publican automáticamente en el catálogo de Extras y quedan disponibles para cotizar. Desactivá un proveedor para sacar sus servicios del catálogo.</div>
  <div style="padding:18px 44px 0 64px;">${tablaProv(conNuevo)}</div>`);
export const proveedoresAntes = proveedores(false);
export const proveedoresDespues = proveedores(true);

// ── Forecast & conversión ────────────────────────────────────────────────────
const alerta = (color, icono, t, sub, n, items) => `
  <div style="flex:1;border:1px solid ${LINEA};border-left:4px solid ${color};border-radius:8px;padding:16px 20px;display:flex;flex-direction:column;gap:12px;">
    <div style="display:flex;align-items:flex-start;gap:10px;">${ic(icono, 18, color)}<div style="flex:1;"><div style="font-size:17px;font-weight:500;">${t}</div><div style="font-size:14px;color:${GRIS};margin-top:3px;">${sub}</div></div><span style="font-size:22px;font-weight:600;color:${color};">${n}</span></div>
    ${items.length ? "" : `<div style="text-align:center;font-size:15px;color:${GRIS};padding:10px 0;">Sin resultados.</div>`}${items.map(([a, b]) => `<div style="display:flex;justify-content:space-between;align-items:center;background:#FAFAFB;border-radius:6px;padding:10px 12px;font-size:15px;"><span style="font-weight:500;">${a}</span><span style="color:${GRIS};">${b}</span></div>`).join("")}
  </div>`;
const barra = (label, v, max, color, extra) => `<div style="display:grid;grid-template-columns:200px 1fr 150px;align-items:center;gap:14px;">
  <span style="font-size:15px;">${label}</span>
  <span style="height:26px;background:${FONDO};border-radius:5px;overflow:hidden;"><span style="display:block;height:100%;width:${Math.max(4, (v / max) * 100)}%;background:${color};border-radius:5px;"></span></span>
  <span style="font-size:15px;font-weight:600;text-align:right;">${extra}</span></div>`;
export const forecast = (() => {
  const porEtapa = ETAPAS.slice(0, 4).map(([e], k) => [e, OPS.filter((o) => o[6] === k)]);
  const max = Math.max(...porEtapa.map(([, o]) => o.reduce((a, x) => a + x[7], 0)));
  const vend = Object.keys(DUENOS).map((k) => {
    const g = OPS.filter((o) => o[8] === k && o[6] === 4).reduce((a, o) => a + o[7], 0) + { LM: 9.6, MR: 12.4, CB: 2.4 }[k];
    const p = OPS.filter((o) => o[8] === k && o[6] < 4).reduce((a, o) => a + o[7], 0);
    return [k, g, p];
  }).sort((a, b) => b[1] - a[1]);
  const tipos = ["Congreso", "Boda", "Social", "Corporativo", "Bloqueo de grupo"].map((t) => [t, abiertas.filter((o) => o[2] === t).reduce((a, o) => a + o[7], 0)]).filter(([, v]) => v > 0);
  const vmax = Math.max(...vend.map((v) => v[1] + v[2]));
  return pagina("Forecast", `
  ${cabeza("Forecast & conversión · 3.er trimestre 2026", "", btnBlanco("Todas las fechas", "CalendarDays"))}
  <div style="display:flex;gap:16px;padding:22px 44px 0 64px;">
    ${[["Layers", "PIPELINE TOTAL", $m(PIPE), `${abiertas.length} oportunidades abiertas`], ["TrendingUp", "FORECAST PONDERADO", $m(POND), "Σ valor × probabilidad"], ["Trophy", "GANADO YTD", "$ 38.600.000", "6 eventos ganados"], ["Target", "META TRIMESTRAL", "$ 45.000.000", "86 % alcanzado"]].map(([i, l, v, s]) => `
      <div style="flex:1;border:1px solid ${LINEA};border-radius:8px;padding:16px 18px;"><div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500;letter-spacing:.04em;color:${GRIS};">${ic(i, 16, GRIS)}${l}</div><div style="font-size:24px;font-weight:600;margin-top:8px;">${v}</div><div style="font-size:14px;color:${GRIS};margin-top:4px;">${s}</div></div>`).join("")}
  </div>
  <div style="display:flex;gap:20px;padding:20px 44px 0 64px;">
    ${alerta(AMBAR, "UserPlus", "Oportunidades sin asignar", "0 requieren atención", 0, [])}
    ${alerta("#D20A11", "Clock", "Presupuestos vencidos", "Renegociar o cerrar como Perdido", 1, [["Capacitación Financiera Cumbre Nevada", "venció el 18/09"]])}
    ${alerta(AMBAR, "TriangleAlert", "Sin actividad > 7 d", "En riesgo de enfriarse", 1, [["Capacitación Financiera Cumbre Nevada", "hace 9 d"]])}
  </div>
  <div style="display:grid;grid-template-columns:1.55fr 1fr;gap:20px;padding:20px 44px 0 64px;">
    <div style="border:1px solid ${LINEA};border-radius:8px;padding:18px 22px 22px;">
      <div style="font-size:14px;font-weight:500;letter-spacing:.04em;color:${GRIS};">EMBUDO DE CONVERSIÓN</div><div style="font-size:17px;font-weight:600;margin:4px 0 18px;">Pipeline por etapa</div>
      <div style="display:flex;flex-direction:column;gap:14px;">${porEtapa.map(([e, o], k) => barra(`${e} <span style="color:${GRIS};">· ${o.length}</span>`, o.reduce((a, x) => a + x[7], 0), max, ["#8A8A93", "#2C6ED8", "#E0A100", "#E26A00"][k], $m(o.reduce((a, x) => a + x[7], 0)))).join("")}</div>
    </div>
    <div style="border:1px solid ${LINEA};border-radius:8px;padding:18px 22px 22px;">
      <div style="font-size:14px;font-weight:500;letter-spacing:.04em;color:${GRIS};">RANKING VENDEDORES</div><div style="font-size:17px;font-weight:600;margin:4px 0 18px;">Ganado vs pipeline</div>
      <div style="display:flex;flex-direction:column;gap:16px;">${vend.map(([k, g, p]) => `<div style="display:flex;align-items:center;gap:12px;">${avatar(k, 32)}<div style="flex:1;"><div style="display:flex;justify-content:space-between;font-size:15px;"><span style="font-weight:500;">${DUENOS[k][0]}</span><span style="color:${GRIS};">${$m(g)} ganado</span></div><div style="display:flex;height:10px;border-radius:5px;overflow:hidden;background:${FONDO};margin-top:7px;"><span style="width:${(g / vmax) * 100}%;background:#1F8A5B;"></span><span style="width:${(p / vmax) * 100}%;background:#9EC9B2;"></span></div></div></div>`).join("")}
      <div style="display:flex;gap:18px;font-size:13px;color:${GRIS};"><span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:3px;background:#1F8A5B;"></span>Ganado</span><span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:10px;height:10px;border-radius:3px;background:#9EC9B2;"></span>Pipeline</span></div></div>
    </div>
  </div>
  <div style="margin:20px 44px 0 64px;border:1px solid ${LINEA};border-radius:8px;padding:18px 22px 22px;">
    <div style="font-size:14px;font-weight:500;letter-spacing:.04em;color:${GRIS};">DISTRIBUCIÓN</div><div style="font-size:17px;font-weight:600;margin:4px 0 16px;">Pipeline por tipo de evento</div>
    <div style="display:flex;height:34px;border-radius:6px;overflow:hidden;">${tipos.map(([t, v]) => `<span style="width:${(v / PIPE) * 100}%;background:${TIPO_COLOR[t][1]};opacity:.85;"></span>`).join("")}</div>
    <div style="display:flex;gap:28px;margin-top:14px;font-size:15px;">${tipos.map(([t, v]) => `<span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:11px;height:11px;border-radius:3px;background:${TIPO_COLOR[t][1]};opacity:.85;"></span>${t}<b style="font-weight:600;">${$m(v)}</b></span>`).join("")}</div>
  </div>`);
})();

// ── Configuración › Pipelines y etapas (Jam 0:03, con el pipeline «Eventos» creado) ─
export const configuracion = pagina("Configuración", `
  ${cabeza("Pipelines y etapas", "Definí las etapas del embudo de ventas y su probabilidad de cierre.", btnRojo("Crear pipeline"))}
  <div style="margin:22px 44px 0 64px;border:1px solid ${LINEA};border-radius:10px;padding:20px 24px;">
    <div style="display:flex;align-items:center;gap:12px;"><span style="font-size:19px;font-weight:600;">Eventos</span>${pill("Predeterminado", ["#E8F2FF", "#113D83"], "font-size:13px;")}<span style="margin-left:auto;font-size:15px;color:${GRIS};">8 oportunidades</span></div>
    <div style="display:flex;gap:10px;margin-top:18px;">${[...ETAPAS, ["Perdida", 0]].map(([e, p], k) => `<div style="flex:1;border:1px solid ${BORDE};border-radius:8px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;"><span style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;"><span style="width:9px;height:9px;border-radius:50%;background:${["#8A8A93", "#2C6ED8", "#E0A100", "#E26A00", "#1F8A5B", "#D20A11"][k]};"></span>${e}</span><span style="font-size:14px;color:${GRIS};">Probabilidad</span><span style="font-size:20px;font-weight:600;">${p} %</span></div>`).join("")}</div>
  </div>`);

// ── Ítem «Grupos y Eventos · NUEVO» del flyout CRM (en el Jam, último ítem, con separador).
export const flyItem = () => `(() => {
  const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
  const t = [...document.querySelectorAll('span')].filter((e) => norm(e.innerText) === 'Contactos' && e.getBoundingClientRect().left > 112 && e.getBoundingClientRect().left < 440);
  if (!t.length) throw new Error('no está el flyout CRM');
  let row = t[t.length - 1]; while (row && row.getBoundingClientRect().width < 200) row = row.parentElement;
  const nuevo = row.cloneNode(true);
  nuevo.style.borderTop = '1px solid rgba(255, 255, 255, 0.16)'; nuevo.style.marginTop = '10px';
  const icn = nuevo.querySelector('[data-icon]'); icn.removeAttribute('data-icon'); icn.innerHTML = ${JSON.stringify(ic("Luggage", 21, "#fff"))};
  const txt = [...nuevo.querySelectorAll('span')].find((e) => norm(e.innerText) === 'Contactos'); txt.innerHTML = '<span class="sc-interp">Grupos y Eventos</span>';
  txt.insertAdjacentHTML('afterend', '<span style="margin-left: auto; font-size: 10.5px; font-weight: 700; letter-spacing: 0.04em; color: rgb(255, 255, 255); background: var(--pxs-red); border-radius: 5px; padding: 3px 7px;">NUEVO</span>');
  row.after(nuevo);
  return true;
})()`;
// Resalta un ítem del flyout (hover) para el cuadro del clic.
export const flyHover = (t) => `(() => {
  const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
  const e = [...document.querySelectorAll('span')].filter((x) => norm(x.innerText) === ${JSON.stringify(t)} && x.getBoundingClientRect().left > 112).pop();
  let row = e; while (row && row.getBoundingClientRect().width < 200) row = row.parentElement;
  row.style.background = 'rgba(255, 255, 255, 0.14)'; return true;
})()`;

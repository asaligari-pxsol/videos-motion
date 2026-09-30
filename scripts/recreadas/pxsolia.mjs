// ⚠️ PXSOL IA RECREADA — transcrita del Jam 077fa244 (30/09/2026) dentro del cromo real del `11`.
// En el `.dc` el rail «Pxsol IA» sólo trae Agentes (una pantalla armada con material de
// marketing) y Workflows. Se recrea la app real: el inicio con el chat, Agentes + «Crear agente»,
// la Oficina, Rutinas → Ejecuciones → detalle, y la Base de conocimiento (Base y Auditar).
// Textos, orden y estilos: los del Jam, escalados ×1.29. Datos: ficticios y coherentes con el
// resto del PMS (huéspedes y habitaciones del `11`). El saludo dice «Lucía», no el nombre de
// quien grabó. Los personajes son los chibis del sistema de diseño (assets/agentes).
// **Recreado sin fuente, diseñado con la misma estética** (autorizado el 30/09): la
// respuesta del agente en el chat, los pasos 2 y 3 de «Crear agente» (Misión y tono,
// Habilidades) y el contenido de la Base (en el Jam estaba cargando).

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", GRIS2 = "#8A8A93", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F4F4F5", ROJO = "#D20A11";
const OK_BG = "#E3F6EA", OK_FG = "#1F8A5B";
const A = (n) => `assets/agentes/${n}.png`;

const pill = (t, extra = "") => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:16px;color:#2B2B33;background:${FONDO};border-radius:100px;padding:6px 14px;${extra}">${t}</span>`;
const exitosa = (t = "Exitosa") => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:600;color:${OK_FG};background:${OK_BG};border-radius:100px;padding:6px 14px;">${t}</span>`;
const botonRojo = (t, icono = "Plus", attr = "") => `<span ${attr} style="display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 22px;border-radius:8px;background:${ROJO};color:#fff;font-size:18px;font-weight:600;">${icono ? ic(icono, 20, "#fff") : ""}${t}</span>`;
const botonBlanco = (t, icono, attr = "") => `<span ${attr} style="display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 20px;border-radius:8px;background:#fff;border:1px solid ${BORDE};color:${INK};font-size:18px;font-weight:500;">${icono ? ic(icono, 20, INK) : ""}${t}</span>`;
const iconoBoton = (icono, activo = false) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:8px;${activo ? `background:${FONDO};` : ""}">${ic(icono, 21, INK)}</span>`;

const pagina = (cuerpo, pad = "44px 66px 0 66px") => `<div style="position:absolute;inset:0;padding:${pad};box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;background:#fff;overflow:hidden;">${cuerpo}</div>`;
const titulo = (t, sub, derecha = "", flecha = false) => `
  <div style="display:flex;align-items:flex-start;gap:22px;">
    ${flecha ? `<span style="margin-top:8px;">${ic("ArrowLeft", 24, INK)}</span>` : ""}
    <div style="flex:1;"><div style="font-size:27px;font-weight:600;letter-spacing:-.01em;">${t}</div><div style="font-size:18px;color:${GRIS};margin-top:8px;">${sub}</div></div>
    <div style="display:flex;align-items:center;gap:12px;">${derecha}</div>
  </div>`;

// ── Flyout del rail: los ítems reales (Pxsol IA · Agentes · Bases de Conocimiento · Rutinas) ──
export const fly = () => `(() => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let ag, wf;
  while (w.nextNode()) { const t = w.currentNode.textContent.trim(); if (t === 'Agentes' && !ag) ag = w.currentNode; if (t === 'Workflows') wf = w.currentNode; }
  if (!ag || !wf) throw new Error('no encontré el flyout de Pxsol IA');
  const filaAg = ag.parentElement.closest('[data-dc-tpl="800"]'), filaWf = wf.parentElement.closest('[data-dc-tpl="800"]');
  const nueva = (base, texto, svg, nom) => { const c = base.cloneNode(true); c.querySelector('.sc-interp').textContent = texto; const i = c.querySelector('[data-icon]'); i.setAttribute('data-icon', nom); i.innerHTML = svg; c.setAttribute('data-item', texto); return c; };
  filaAg.parentElement.insertBefore(nueva(filaAg, 'Pxsol IA', ${JSON.stringify(ic("Sparkles", 21, "#fff"))}, 'sparkles'), filaAg);
  filaAg.setAttribute('data-item', 'Agentes');
  filaAg.parentElement.insertBefore(nueva(filaAg, 'Bases de Conocimiento', ${JSON.stringify(ic("BookOpen", 21, "#fff"))}, 'book-open'), filaWf);
  filaWf.querySelector('.sc-interp').textContent = 'Rutinas'; filaWf.querySelector('[data-icon]').setAttribute('data-icon', 'calendar-clock'); filaWf.querySelector('[data-icon]').innerHTML = ${JSON.stringify(ic("CalendarClock", 21, "#fff"))}; filaWf.setAttribute('data-item', 'Rutinas');
  return true;
})()`;

// ── Inicio: la barra lateral propia y el chat ────────────────────────────────
const lateral = (activo, recientes = []) => `
  <div style="position:absolute;left:0;top:0;bottom:0;width:365px;border-right:1px solid ${LINEA};padding:48px 16px 0 56px;box-sizing:border-box;">
    <div data-r="nuevoChat" style="display:flex;align-items:center;gap:12px;height:56px;border-radius:100px;background:${ROJO};color:#fff;font-size:19px;font-weight:500;padding:0 26px;">${ic("Plus", 21, "#fff")}Nuevo chat</div>
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:4px;">
      ${[["House", "Inicio"], ["Bot", "Agentes"], ["CalendarClock", "Rutinas"], ["NotebookText", "Mejoras"], ["BookOpen", "Base de conocimiento"]].map(([i, t]) => `
      <div data-r="lat-${t}" style="display:flex;align-items:center;gap:16px;height:56px;padding:0 16px;border-radius:10px;font-size:19px;${activo === t ? `background:${FONDO};` : ""}">${ic(i, 20, INK)}${t}</div>`).join("")}
    </div>
    <div style="margin-top:28px;padding-left:10px;font-size:14px;font-weight:600;letter-spacing:.06em;color:${GRIS};">RECIENTES</div>
    ${recientes.length ? recientes.map((r, i) => `<div style="margin-top:12px;display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;font-size:17px;${i === 0 ? `background:${FONDO};` : ""}">${ic("MessageSquare", 17, GRIS)}${r}</div>`).join("")
      : `<div style="margin-top:14px;padding-left:10px;font-size:17px;color:${GRIS};">Todavía no tenés conversaciones.</div>`}
  </div>`;

const PEDIDO = "Armá una rutina que revise todos los lunes los check-ins de la semana y me avise qué reservas tienen saldo pendiente.";

const selectorAgente = (nombre = "Pxsol IA", img = "pxsol-ia") => `<span data-r="selAgente" style="display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 14px 0 8px;border-radius:100px;background:${FONDO};font-size:17px;"><img src="${A(img)}" style="width:30px;height:30px;border-radius:50%;"/>${nombre}${ic("ChevronDown", 17, GRIS)}</span>`;
const caja = (texto, agente) => `
  <div style="width:950px;border:1px solid ${BORDE};border-radius:18px;box-shadow:0 2px 10px rgba(0,0,23,.06);padding:22px 20px 16px 22px;box-sizing:border-box;background:#fff;">
    <div data-r="input" style="min-height:48px;font-size:19px;line-height:1.45;color:${texto ? "#2B2B33" : GRIS2};">${texto || "Escribí tu mensaje…"}</div>
    <div style="display:flex;align-items:center;gap:22px;margin-top:14px;">
      ${agente || selectorAgente()}
      <span style="flex:1"></span>${ic("Paperclip", 23, INK)}${ic("AudioLines", 23, INK)}${ic("Mic", 23, INK)}
      <span style="font-size:15px;color:${GRIS};background:${FONDO};border-radius:6px;padding:5px 9px;">Ctrl + Alt + Shift</span>
      <span data-r="enviar" style="display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:${ROJO};">${ic("ArrowUp", 22, "#fff")}</span>
    </div>
  </div>`;
const sugerencias = `
  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;width:950px;margin-top:20px;">
    ${["Ver reservas existentes", "Gestionar tareas operativas", "Cotizar tarifas y disponibilidad", "Redactar contenido para redes"].map((t) => `<span style="display:inline-flex;align-items:center;height:54px;padding:0 24px;border:1px solid ${BORDE};border-radius:100px;font-size:18.5px;color:#2B2B33;">${t}</span>`).join("")}
  </div>
  <div style="margin-top:26px;font-size:15px;color:${GRIS};">Pxsol IA puede equivocarse. Verificá los datos importantes.</div>`;

const inicio = (texto, menuAgente = false) => pagina(`
  ${lateral("Inicio")}
  <div style="position:absolute;left:365px;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;padding-top:150px;">
    <div style="font-size:22px;color:${GRIS};">Hola, Lucía</div>
    <div style="font-size:45px;font-weight:500;letter-spacing:-.015em;margin:14px 0 40px;">¿Por dónde empezamos?</div>
    <div style="position:relative;">${caja(texto)}
      ${menuAgente ? `<div style="position:absolute;left:0;top:calc(100% + 6px);width:340px;background:#fff;border:1px solid ${BORDE};border-radius:12px;box-shadow:0 12px 32px rgba(0,0,23,.14);padding:8px;z-index:3;">
        <div style="font-size:14px;color:${GRIS};padding:8px 12px;">Hablar con</div>
        ${[["pxsol-ia", "Pxsol IA", true], ["recepcion", "Recepción"], ["operaciones", "Operaciones"], ["reservas", "Reservas"]].map(([img, n, sel]) => `<div data-r="menu-${n}" style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:8px;font-size:18px;${n === "Operaciones" ? `background:${FONDO};` : ""}"><img src="${A(img)}" style="width:34px;height:34px;border-radius:50%;"/>${n}<span style="flex:1"></span>${sel ? ic("Check", 18, INK) : ""}</div>`).join("")}
      </div>` : ""}
    </div>
    ${sugerencias}
  </div>`, "0");
export const inicioVacio = inicio("");
export const inicioTexto = inicio(PEDIDO);
export const inicioMenu = inicio(PEDIDO, true);
export const inicioEscrito = pagina(`
  ${lateral("Inicio")}
  <div style="position:absolute;left:365px;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;padding-top:150px;">
    <div style="font-size:22px;color:${GRIS};">Hola, Lucía</div>
    <div style="font-size:45px;font-weight:500;letter-spacing:-.015em;margin:14px 0 40px;">¿Por dónde empezamos?</div>
    ${caja(PEDIDO, selectorAgente("Operaciones", "operaciones"))}
    ${sugerencias}
  </div>`, "0");

// El chat resuelto: el pedido y la respuesta del agente Operaciones con la rutina creada.
export const chat = pagina(`
  ${lateral("", ["Rutina de check-ins semanales"])}
  <div style="position:absolute;left:365px;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;">
    <div style="width:950px;flex:1;padding-top:56px;display:flex;flex-direction:column;gap:30px;">
      <div style="align-self:flex-end;max-width:640px;background:${FONDO};border-radius:20px 20px 4px 20px;padding:18px 22px;font-size:19px;line-height:1.5;color:#2B2B33;">${PEDIDO}</div>
      <div style="display:flex;gap:16px;">
        <img src="${A("operaciones")}" style="width:48px;height:48px;border-radius:50%;flex:none;"/>
        <div style="flex:1;">
          <div style="font-size:17px;font-weight:600;margin:4px 0 10px;">Operaciones</div>
          <div style="font-size:19px;line-height:1.55;color:#2B2B33;">Listo, Lucía. Creé la rutina <b>Check-ins de la semana</b>: cada lunes a las 9 reviso los ingresos de los próximos siete días y te dejo la lista de reservas con saldo pendiente.</div>
          <div data-r="tarjetaRutina" style="margin-top:22px;border:1px solid ${BORDE};border-radius:16px;padding:22px 24px;display:flex;align-items:center;gap:20px;">
            <span style="display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:14px;background:${FONDO};">${ic("CalendarClock", 26, INK)}</span>
            <div style="flex:1;">
              <div style="font-size:20px;font-weight:600;">Check-ins de la semana</div>
              <div style="font-size:17px;color:${GRIS};margin-top:6px;display:flex;align-items:center;gap:8px;">${ic("CalendarCheck", 17, GRIS)}Por frecuencia · Todos los lunes a las 09:00</div>
            </div>
            ${exitosa("Activa")}
            <span data-r="verRutina" style="display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 18px;border:1px solid ${BORDE};border-radius:8px;font-size:17px;font-weight:500;">Ver rutina${ic("ArrowRight", 17, INK)}</span>
          </div>
          <div style="margin-top:18px;font-size:19px;line-height:1.55;color:#2B2B33;">La primera ejecución es el lunes 28 de septiembre. Si querés, también te la puedo mandar por email.</div>
        </div>
      </div>
    </div>
    <div style="padding-bottom:40px;">${caja("", selectorAgente("Operaciones", "operaciones"))}</div>
  </div>`, "0");

// ── Agentes ───────────────────────────────────────────────────────────────
const AGENTES = [
  ["recepcion", "Recepción", "Atender a cada huésped con calidez y resolver sus consultas. Respuestas breves y cordiales.", ["CRM", "Reservas", "Recepción"]],
  ["operaciones", "Operaciones", "Revisar las operaciones del día y avisar lo que quedó pendiente.", ["Operaciones", "Recepción"]],
  ["reservas", "Reservas", "Cotizar estadías y confirmar reservas directas con las tarifas del día.", ["Reservas", "Tarifas"]],
];
const tarjetaAgente = ([img, n, d, hab]) => `
  <div style="width:542px;box-sizing:border-box;border:1px solid ${BORDE};border-radius:16px;padding:28px;display:flex;gap:22px;box-shadow:0 1px 3px rgba(0,0,23,.04);">
    <div style="width:124px;height:250px;flex:none;border:1px solid ${BORDE};border-radius:14px;display:flex;align-items:center;justify-content:center;"><img src="${A(img)}" style="width:112px;height:112px;border-radius:50%;"/></div>
    <div style="flex:1;">
      <div style="display:flex;align-items:center;gap:14px;"><span style="flex:1;font-size:23px;font-weight:600;">${n}</span><span data-r="edit-${n}" style="display:inline-flex;">${ic("Pencil", 20, INK)}</span>${ic("Trash2", 20, INK)}</div>
      <div style="font-size:18px;line-height:1.55;color:${GRIS};margin-top:16px;">${d}</div>
      <div style="font-size:15px;font-weight:600;letter-spacing:.05em;color:${GRIS};margin-top:20px;">HABILIDADES</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">${hab.map((h) => pill(h)).join("")}</div>
    </div>
  </div>`;
export const agentes = pagina(`
  ${titulo("Agentes", "Un equipo de IA en cada puesto de tu hotel.", botonBlanco("Oficina", "Building2", 'data-r="btnOficina"') + botonRojo("Crear agente", "Plus", 'data-r="btnCrear"'))}
  <div style="font-size:15px;font-weight:600;letter-spacing:.08em;color:${GRIS};margin:12px 0 14px;">MIS AGENTES</div>
  <div style="display:flex;gap:24px;">${AGENTES.map(tarjetaAgente).join("")}</div>`);

// ── Crear agente (modal de 3 pasos) ─────────────────────────────────────────
const input = (v, ph = false, foco = false) => `<div style="height:54px;box-sizing:border-box;display:flex;align-items:center;padding:0 16px;border:${foco ? `2px solid ${INK}` : `1px solid ${BORDE}`};border-radius:8px;font-size:18px;color:${ph ? GRIS2 : INK};">${v}</div>`;
const etiqueta = (t) => `<div style="font-size:19px;font-weight:500;margin:22px 0 10px;">${t}</div>`;
const pasos = (n) => `
  <div style="display:flex;gap:12px;margin-top:22px;">
    ${["Nombre y aspecto", "Misión y tono", "Habilidades"].map((t, i) => `<div style="flex:1;"><div style="height:4px;border-radius:4px;background:${i <= n ? ROJO : LINEA};"></div><div style="font-size:15px;margin-top:10px;color:${i === n ? INK : GRIS2};font-weight:${i === n ? 500 : 400};">${t}</div></div>`).join("")}
  </div>`;
const modal = (n, cuerpo, boton, tit = "Crear agente") => `
<div id="ia-modal" class="det-capa" style="position:fixed;left:112px;top:88px;right:0;bottom:0;z-index:9000;background:rgba(10,10,23,.55);font-family:var(--font-body);color:${INK};">
  <div style="position:absolute;left:484px;top:26px;width:840px;height:940px;box-sizing:border-box;background:#fff;border-radius:14px;box-shadow:0 24px 64px rgba(0,0,23,.3);padding:30px 32px 26px;display:flex;flex-direction:column;">
    <div style="display:flex;align-items:flex-start;"><div style="flex:1;"><div style="font-size:24px;font-weight:600;">${tit}</div><div style="font-size:18px;color:${GRIS};margin-top:8px;">${["Cómo se llama y qué cara tiene.", "Para qué está y cómo habla.", "En qué partes del PMS puede trabajar."][n]}</div></div>${ic("X", 22, INK)}</div>
    ${pasos(n)}
    <div style="flex:1;min-height:0;overflow:hidden;">${cuerpo}</div>
    <div style="display:flex;justify-content:flex-end;gap:12px;padding-top:18px;border-top:1px solid ${LINEA};">
      <span style="display:inline-flex;align-items:center;height:50px;padding:0 22px;border:1px solid ${BORDE};border-radius:8px;font-size:18px;">${n ? "Atrás" : "Cancelar"}</span>
      <span data-r="btnSiguiente" style="display:inline-flex;align-items:center;height:50px;padding:0 24px;border-radius:8px;background:${ROJO};color:#fff;font-size:18px;font-weight:600;">${boton}</span>
    </div>
  </div>
</div>`;
const CHIBIS = ["recepcion", "operaciones", "reservas", "revenue", "marketing", "customer-experience", "pxsol-ia"];
const paso1 = (nombre, elegido) => `
  ${etiqueta("Nombre")}${input(nombre || "Ej: Sofía", !nombre, !!nombre)}
  ${etiqueta("Aspecto")}
  <div style="border:1px solid ${BORDE};border-radius:12px;padding:22px;display:flex;gap:28px;">
    <div style="width:160px;height:160px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;flex:none;"><img src="${A(CHIBIS[elegido])}" style="width:150px;height:150px;border-radius:50%;"/></div>
    <div style="flex:1;">
      <div style="font-size:16px;color:${GRIS};margin-bottom:10px;">Personaje</div>
      <div style="display:grid;grid-template-columns:repeat(4,92px);gap:12px;">
        ${CHIBIS.map((c, i) => `<div data-r="chibi-${c}" style="width:92px;height:92px;box-sizing:border-box;border-radius:12px;border:${i === elegido ? `2px solid ${ROJO}` : `1px solid ${BORDE}`};display:flex;align-items:center;justify-content:center;background:#FAFAFB;"><img src="${A(c)}" style="width:74px;height:74px;border-radius:50%;"/></div>`).join("")}
      </div>
      <div style="font-size:16px;color:${GRIS};margin:18px 0 10px;">Color de fondo</div>
      <div style="display:flex;gap:12px;">${["#1A1A1A", "#7A4A2A", "#E3C26B", "#E5484D", "#6366F1", "#22A45D"].map((c, i) => `<span style="width:36px;height:36px;border-radius:50%;background:${c};display:flex;align-items:center;justify-content:center;${i === 3 ? `box-shadow:0 0 0 3px #fff,0 0 0 5px ${INK};` : ""}">${i === 3 ? ic("Check", 16, "#fff") : ""}</span>`).join("")}</div>
    </div>
  </div>`;
const opcion = (t, sel) => `<span style="display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border-radius:100px;font-size:17px;border:${sel ? `2px solid ${INK}` : `1px solid ${BORDE}`};font-weight:${sel ? 600 : 400};">${sel ? ic("Check", 16, INK) : ""}${t}</span>`;
const paso2 = `
  ${etiqueta("Misión")}
  <div style="border:2px solid ${INK};border-radius:8px;padding:16px;font-size:18px;line-height:1.55;height:128px;box-sizing:border-box;">Responder los mensajes de huéspedes por WhatsApp y el widget web con la información del hotel, y derivar a recepción lo que no pueda resolver.</div>
  ${etiqueta("Tono")}<div style="display:flex;gap:10px;">${opcion("Cercano", true)}${opcion("Formal")}${opcion("Divertido")}</div>
  ${etiqueta("Largo de las respuestas")}<div style="display:flex;gap:10px;">${opcion("Breves", true)}${opcion("Detalladas")}</div>
  ${etiqueta("Idiomas")}<div style="display:flex;gap:10px;">${opcion("Español", true)}${opcion("English", true)}${opcion("Português", true)}</div>`;
const HABS = [["MessagesSquare", "CRM", "Conversaciones, consultas y contactos", true], ["CalendarDays", "Reservas", "Disponibilidad, tarifas y reservas", true], ["ConciergeBell", "Recepción", "Check-in, check-out y huéspedes", true], ["ClipboardList", "Operaciones", "Tareas, limpieza y mantenimiento", false], ["ChartLine", "Revenue", "Ocupación y sugerencias de tarifa", false], ["Megaphone", "Marketing", "Campañas y contenido", false]];
const paso3 = `
  <div style="font-size:18px;color:${GRIS};margin:24px 0 16px;">Elegí los módulos que el agente puede consultar para responder.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
    ${HABS.map(([i, t, d, on]) => `<div data-r="hab-${t}" style="display:flex;align-items:center;gap:16px;border:${on ? `2px solid ${INK}` : `1px solid ${BORDE}`};border-radius:12px;padding:18px;">
      <span style="display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:${FONDO};flex:none;">${ic(i, 22, INK)}</span>
      <div style="flex:1;"><div style="font-size:19px;font-weight:600;">${t}</div><div style="font-size:15.5px;color:${GRIS};margin-top:4px;">${d}</div></div>
      <span style="width:26px;height:26px;border-radius:6px;box-sizing:border-box;${on ? `background:${INK};` : `border:2px solid #C4C4CC;`}display:flex;align-items:center;justify-content:center;">${on ? ic("Check", 17, "#fff", 3) : ""}</span>
    </div>`).join("")}
  </div>`;
const capa = (html) => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)}); return true; })()`;
export const crear = (estado) => capa(
  estado === "vacio" ? modal(0, paso1("", 0), "Siguiente")
  : estado === "lleno" ? modal(0, paso1("Sofía", 5), "Siguiente")
  : estado === "mision" ? modal(1, paso2, "Siguiente")
  : modal(2, paso3, "Crear agente"));
export const cerrar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

// Agentes con Sofía ya creada (cuarta tarjeta, pasa a la fila de abajo).
export const agentesSofia = pagina(`
  ${titulo("Agentes", "Un equipo de IA en cada puesto de tu hotel.", botonBlanco("Oficina", "Building2", 'data-r="btnOficina"') + botonRojo("Crear agente"))}
  <div style="font-size:15px;font-weight:600;letter-spacing:.08em;color:${GRIS};margin:12px 0 14px;">MIS AGENTES</div>
  <div style="display:flex;flex-wrap:wrap;gap:24px;">${[...AGENTES, ["customer-experience", "Sofía", "Responder los mensajes de huéspedes por WhatsApp y el widget web, y derivar a recepción lo que no pueda resolver.", ["CRM", "Reservas", "Recepción"]]].map(tarjetaAgente).join("")}</div>`);

// ── Oficina ───────────────────────────────────────────────────────────────
const OFICINA = [
  ["recepcion", "Recepción", "Atendiendo consultas de huéspedes con información del hotel"],
  ["operaciones", "Operaciones", "Revisando los check-ins de la semana"],
  ["reservas", "Reservas", "Cotizando una estadía de 3 noches para una familia"],
  ["customer-experience", "Sofía", "Respondiendo mensajes del widget web"],
];
export const oficina = pagina(`
  ${titulo("Oficina", "Tus agentes en su escritorio: qué está haciendo cada uno y qué necesita de vos.")}
  <div style="display:flex;gap:60px;margin-top:40px;">
    ${OFICINA.map(([img, n, t]) => `<div style="position:relative;width:380px;height:330px;">
      <div style="position:absolute;left:0;top:70px;width:172px;display:flex;flex-direction:column;align-items:center;">
        <div style="width:172px;height:172px;border-radius:50%;background:#F9DCE0;display:flex;align-items:center;justify-content:center;"><img src="${A(img)}" style="width:150px;height:150px;border-radius:50%;"/></div>
        <div style="font-size:19px;margin-top:14px;">${n}</div>
        <span style="margin-top:10px;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border:1px solid ${BORDE};border-radius:100px;font-size:16px;">${ic("MessageCircle", 16, INK)}Hablar</span>
      </div>
      <div style="position:absolute;left:162px;top:0;width:220px;background:#EFEFF2;border-radius:16px;padding:16px 18px;font-size:16.5px;line-height:1.5;color:#2B2B33;">${t}<div style="letter-spacing:3px;color:${GRIS};margin-top:6px;font-weight:700;">•••</div></div>
    </div>`).join("")}
  </div>`);

// ── Rutinas ─────────────────────────────────────────────────────────────────
const RUTINAS = [
  ["operaciones", "Check-ins de la semana", "Operaciones · Próxima: 28 sept, 09:00", "CalendarCheck", "Por frecuencia · Todos los lunes a las 09:00", "Activa"],
  ["operaciones", "Control de pagos pendientes", "Operaciones · Próxima: 22 sept, 09:00", "CalendarCheck", "Por frecuencia · Todos los días a las 09:00", "Activa"],
  ["recepcion", "Responder los mensajes del widget web", "Recepción", "MessageCircle", "Autorespuesta · Todo el día · Widget web", "Activa"],
  ["customer-experience", "Responder mensajes de WhatsApp", "Sofía", "MessageCircle", "Autorespuesta · Todo el día · WhatsApp", "Pausada"],
];
export const rutinas = pagina(`
  ${titulo("Rutinas", "Tareas programadas que tus agentes ejecutan por vos.", iconoBoton("List", true) + iconoBoton("LayoutGrid") + botonRojo("Nueva rutina"))}
  <div style="margin-top:22px;border:1px solid ${BORDE};border-radius:12px;">
    ${RUTINAS.map(([img, n, s, i, f, e], k) => `<div data-r="rutina-${k}" style="display:flex;align-items:center;gap:22px;height:91px;padding:0 24px;${k ? `border-top:1px solid ${LINEA};` : ""}">
      <img src="${A(img)}" style="width:48px;height:48px;border-radius:50%;"/>
      <div style="width:620px;"><div style="font-size:20.5px;font-weight:500;">${n}</div><div style="font-size:18px;color:${GRIS};margin-top:4px;">${s}</div></div>
      <div style="flex:1;display:flex;align-items:center;gap:10px;font-size:18px;color:${GRIS};">${ic(i, 19, GRIS)}${f}</div>
      ${e === "Activa" ? exitosa("Activa") : pill("Pausada", "font-weight:600;")}
      <span style="margin-left:14px;display:flex;gap:30px;"><span data-r="hist-${k}" style="display:inline-flex;">${ic("History", 21, INK)}</span>${ic(e === "Activa" ? "Pause" : "Play", 21, INK)}<span data-r="edit-rut-${k}" style="display:inline-flex;">${ic("Pencil", 21, INK)}</span>${ic("Rocket", 21, k < 2 ? INK : "#C4C4CC")}</span>
    </div>`).join("")}
  </div>`);

const EJECUCIONES = [["21 sept · 09:00", "4m 12s"], ["20 sept · 09:00", "3m 48s"], ["19 sept · 09:00", "5m 02s"], ["18 sept · 09:00", "3m 31s"], ["17 sept · 09:00", "4m 40s"], ["16 sept · 09:00", "2m 57s"], ["15 sept · 09:00", "3m 15s"]];
export const ejecuciones = pagina(`
  ${titulo("Ejecuciones", "Cada corrida de «Control de pagos pendientes». Tocá una para ver qué hizo y su entrega.", "", true)}
  <div style="width:840px;margin:30px auto 0;display:flex;flex-direction:column;gap:14px;">
    ${EJECUCIONES.map(([f, d], i) => `<div data-r="ej-${i}" style="display:flex;align-items:center;height:82px;padding:0 26px 0 36px;border:1px solid ${BORDE};border-radius:12px;box-shadow:0 1px 3px rgba(0,0,23,.05);${i === 0 ? `background:#FAFAFB;` : ""}">
      <div style="flex:1;"><div style="font-size:19px;font-weight:500;">${i === 0 ? "Hoy · 09:00" : f} <span style="font-size:16px;color:${GRIS};font-weight:400;margin-left:6px;">${d}</span></div><div style="font-size:16px;color:${GRIS};margin-top:4px;">Tocá para ver qué hizo y su entrega</div></div>
      ${exitosa()}<span style="margin-left:20px;">${ic("ChevronRight", 20, INK)}</span>
    </div>`).join("")}
  </div>`);

const PENDIENTES = [
  ["Martina Sosa", "11952310", "22 al 24 sept · 2 noches · hab. 105", "$ 186.400", "22/09"],
  ["Tomás Bidegain", "11825036", "22 al 26 sept · 4 noches · hab. 106", "$ 312.800", "22/09"],
  ["Bruno Saavedra", "11822150", "22 al 27 sept · 5 noches · hab. 206", "$ 540.000", "22/09"],
  ["Ignacio Peralta", "11572897", "22 al 23 sept · 1 noche · hab. 203", "$ 78.200", "22/09"],
];
export const ejecucion = pagina(`
  ${titulo("Control de pagos pendientes", "Hoy · 09:00 · 4m 12s", `<span style="display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:600;color:${OK_FG};background:${OK_BG};border-radius:100px;padding:6px 14px;">${ic("CircleCheck", 16, OK_FG)}Exitosa</span>` + botonBlanco("", "RefreshCw") + botonBlanco("Continuar en el chat", "MessageSquareText", 'data-r="btnContinuar"'), true)}
  <div style="width:1120px;margin:18px auto 0;">
    <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;letter-spacing:.06em;color:${GRIS};margin-bottom:12px;">${ic("Package", 17, GRIS)}LA ENTREGA</div>
    <div data-r="entrega" style="border:1px solid ${BORDE};border-radius:14px;padding:24px 26px;font-size:18px;line-height:1.6;color:#2B2B33;">
      <div><b style="color:${INK};">Control de pagos pendientes — reservas con saldo e ingreso en los próximos 5 días</b></div>
      <div>(Revisión del lunes 21 de septiembre de 2026 · ventana: del 21/09 al 26/09 inclusive)</div>
      <div style="margin-top:12px;">Se revisaron todas las reservas con saldo pendiente y fecha de ingreso dentro de la ventana. Quedaron <b style="color:${INK};">4 reservas</b>:</div>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:17.5px;">
        <thead><tr style="background:${FONDO};text-align:left;">${["Titular", "Reserva", "Estadía", "Saldo", "Vence"].map((h) => `<th style="white-space:nowrap;padding:13px 14px;font-weight:600;color:${INK};">${h}</th>`).join("")}</tr></thead>
        <tbody>${PENDIENTES.map((r) => `<tr>${r.map((c) => `<td style="white-space:nowrap;padding:13px 14px;border-bottom:1px solid ${LINEA};">${c}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      <div style="margin-top:16px;"><b style="color:${INK};">Total pendiente de cobro: $ 1.117.400 ARS.</b> Las cuatro son reservas directas y vencen mañana, al ingresar.</div>
    </div>
  </div>`);

// ── Base de conocimiento ───────────────────────────────────────────────────
const tabsBase = (activa) => `
  <div style="display:flex;align-items:center;gap:16px;margin-top:22px;">
    <div style="display:inline-flex;gap:4px;background:${FONDO};border-radius:10px;padding:5px;">
      ${[["Base"], ["Auditar", "4"], ["Memorias de usuario"]].map(([t, n]) => `<span data-r="tab-${t}" style="display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px;border-radius:7px;font-size:18.5px;${activa === t ? "background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.1);" : `color:${GRIS};`}">${t}${n ? `<span style="font-size:13px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:2px 8px;">${n}</span>` : ""}</span>`).join("")}
    </div>
    ${activa === "Base" ? `<div style="width:320px;height:42px;box-sizing:border-box;border:1px solid ${BORDE};border-radius:8px;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:17px;color:${GRIS2};">${ic("Search", 17, GRIS)}Buscar en la base…</div>` : ""}
  </div>`;
const botonesBase = (conAgregar) => iconoBoton("List", true) + iconoBoton("LayoutGrid") + botonBlanco("", "RefreshCw") + botonBlanco("Probar la base", "FlaskConical") + (conAgregar ? botonBlanco("Importar", "Upload") + botonRojo("Agregar", "Plus", 'data-r="btnAgregar"') : "");
const vis = (ext) => ext
  ? `<span style="flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;font-size:15.5px;font-weight:600;color:${OK_FG};background:${OK_BG};border-radius:100px;padding:5px 12px;">${ic("Users", 15, OK_FG)}Externo · huéspedes</span>`
  : `<span style="flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;font-size:15.5px;font-weight:600;color:${INK};background:${FONDO};border-radius:100px;padding:5px 12px;">${ic("Lock", 15, INK)}Interno · hotel</span>`;
const CONOCIMIENTO = [
  ["¿A qué hora es el check-in y el check-out?", "El check-in es desde las 14 h y el check-out hasta las 10 h. Podés pedir late check-out según disponibilidad.", true],
  ["¿El hotel tiene estacionamiento?", "Sí, hay cochera cubierta a 50 metros del hotel, sin cargo para huéspedes.", true],
  ["¿El desayuno está incluido?", "Sí, el desayuno buffet está incluido y se sirve de 7 a 10 h en el restaurante.", true],
  ["¿Aceptan mascotas?", "Sí, mascotas pequeñas en habitaciones seleccionadas. Hay que avisar al reservar.", true],
  ["¿Cómo se autoriza un late check-out sin cargo?", "Lo autoriza recepción si la habitación no tiene ingreso ese día. Se registra en la reserva.", false],
];
export const baseConocimiento = pagina(`
  ${titulo("Base de conocimiento", "Todo lo que sabe tu hotel. Lo leen todos los agentes.", botonesBase(true))}
  ${tabsBase("Base")}
  <div style="margin-top:22px;border:1px solid ${BORDE};border-radius:12px;padding:20px 20px 22px;">
    <div style="font-size:19px;font-weight:600;">Visibilidad de cada conocimiento</div>
    <div style="font-size:16.5px;color:${GRIS};margin-top:6px;">Elegí quién puede usar cada conocimiento. Todo lo que ya existe queda como Externo por defecto.</div>
    <div style="display:flex;gap:12px;margin-top:16px;">
      <div style="flex:1;border:1px solid ${BORDE};border-radius:10px;padding:14px 16px;display:flex;gap:14px;align-items:flex-start;">${vis(true)}<span style="font-size:16.5px;color:${GRIS};line-height:1.5;">El agente puede consultarlo al responder a huéspedes desde el widget y WhatsApp.</span></div>
      <div style="flex:1;border:1px solid ${BORDE};border-radius:10px;padding:14px 16px;display:flex;gap:14px;align-items:flex-start;">${vis(false)}<span style="font-size:16.5px;color:${GRIS};line-height:1.5;">Solo puede usarlo el equipo del hotel dentro de Pxsol IA. Nunca se consulta para responder a huéspedes.</span></div>
    </div>
  </div>
  <div style="margin-top:18px;border:1px solid ${BORDE};border-radius:12px;">
    ${CONOCIMIENTO.map(([p, r, e], i) => `<div data-r="con-${i}" style="display:flex;align-items:center;gap:22px;padding:15px 22px;${i ? `border-top:1px solid ${LINEA};` : ""}">
      <span style="display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:10px;background:${FONDO};flex:none;">${ic("BookOpen", 19, INK)}</span>
      <div style="flex:1;min-width:0;"><div style="font-size:18.5px;font-weight:500;">${p}</div><div style="font-size:16.5px;color:${GRIS};margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r}</div></div>
      ${vis(e)}${ic("ChevronDown", 18, GRIS)}<span style="margin-left:8px;">${ic("EllipsisVertical", 20, INK)}</span>
    </div>`).join("")}
  </div>`);

const AUDITAR = [
  "¿Tienen cuna para bebés en las habitaciones?",
  "¿El hotel cobra un recargo por late check-out y cuál es su valor?",
  "¿Hay pava eléctrica en las habitaciones?",
  "¿Se puede hacer el check-in antes de las 14 h si llego temprano?",
];
export const auditar = (respondiendo) => {
  const html = pagina(`
  ${titulo("Base de conocimiento", "Preguntas que algún agente no supo contestar. Respondelas y aprende.", botonesBase(false))}
  ${tabsBase("Auditar")}
  <div style="margin-top:22px;border:1px solid ${BORDE};border-radius:12px;">
    ${AUDITAR.map((p, i) => `<div style="${i ? `border-top:1px solid ${LINEA};` : ""}">
      <div style="display:flex;align-items:center;gap:20px;padding:16px 22px;">
        <span style="width:22px;height:22px;border:2px solid #C4C4CC;border-radius:5px;box-sizing:border-box;flex:none;"></span>
        <img src="${A("recepcion")}" style="width:40px;height:40px;border-radius:50%;"/>
        <div style="flex:1;"><div style="font-size:19px;">${p}</div><div style="font-size:16px;color:${GRIS};margin-top:4px;display:flex;align-items:center;gap:6px;">${ic("MessageCircleQuestion", 15, GRIS)}Recepción · Preguntada ${i === 1 ? "3 veces" : i === 0 ? "2 veces" : "1 vez"}</div></div>
        <span data-r="responder-${i}" style="display:inline-flex;align-items:center;height:48px;padding:0 20px;border-radius:8px;background:${FONDO};font-size:18px;font-weight:500;">Responder</span>
        <span style="margin-left:14px;">${ic("X", 20, INK)}</span>
      </div>
      ${respondiendo && i === 0 ? `<div style="padding:0 22px 20px 124px;">
        <div style="border:2px solid ${INK};border-radius:8px;padding:14px 16px;font-size:18px;line-height:1.5;">Sí, tenemos cunas sin cargo. Pedila al hacer la reserva o escribinos y la dejamos armada en la habitación.</div>
        <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">${vis(true)}<span style="flex:1"></span><span style="display:inline-flex;align-items:center;height:46px;padding:0 18px;border:1px solid ${BORDE};border-radius:8px;font-size:17px;">Cancelar</span><span data-r="guardar" style="display:inline-flex;align-items:center;height:46px;padding:0 20px;border-radius:8px;background:${ROJO};color:#fff;font-size:17px;font-weight:600;">Guardar en la base</span></div>
      </div>` : ""}
    </div>`).join("")}
  </div>`);
  return html;
};
export const auditarLista = auditar(false);
export const auditarRespuesta = auditar(true);

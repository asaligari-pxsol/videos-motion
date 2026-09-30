// ⚠️ CRM · CONVERSACIONES, CORREO Y FIRMAS — RECREADAS (30/09/2026).
//
// Transcritas del Jam 5e85dbbb (Panel de Conversaciones, Cuentas corporativas de Correo + Nueva
// cuenta, Centro de Firmas + Crear firma) y de la grabación de pantalla 095227 (la app
// Conversaciones, chat.pxsol.io: filtros, etiquetas, agentes, canales, lista de chats). En el `.dc`
// esos ítems del menú CRM caen en un placeholder: acá se arman dentro del cromo real del `11`.
//
// **Recreado SIN fuente** (autorizado el 30/09, «con la información que ya tenés podés
// recrear todo lo que falta con la misma estética»): el **chat abierto** —hilo de mensajes, caja
// de respuesta, respuestas rápidas y el menú Asignar—. En la grabación nunca se abre una
// conversación; se diseñó con los mismos colores, tipografía, pills de agente e íconos de la app.
//
// Datos: todos ficticios. Huéspedes del `11`, equipo inventado (Lucía Méndez, Martín Ríos, Paula
// Giménez), dominio hoteldemo.com.ar. Nada de los nombres, teléfonos ni casillas de las grabaciones.
// «Uso de GPT» del panel real se muestra como «Uso de IA» (no se nombran proveedores).

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#6B6B73", LINEA = "#ECECF1", BORDE = "#E4E4E7", ROJO = "#D20A11";

// ════════════════════════════════════════════════════════════════════════════
// Panel de Conversaciones (dentro del panel de contenido del 11)
// ════════════════════════════════════════════════════════════════════════════
const kpi = (icono, rot, valor, nota) => `
  <div style="flex:1;border-left:4px solid ${INK};padding:2px 0 2px 22px;">
    <div style="display:flex;align-items:center;gap:10px;font-size:17px;color:#2B2B33;">${ic(icono, 20, "#2B2B33")}${rot}</div>
    <div style="font-size:40px;font-weight:600;color:${INK};letter-spacing:-.01em;margin:8px 0 6px;">${valor}</div>
    <div style="font-size:15px;color:${GRIS};line-height:1.45;max-width:420px;">${nota}</div>
  </div>`;
const total = (rot, n) => `
  <div style="flex:1;border:1px solid ${LINEA};border-radius:12px;padding:26px 28px 30px;background:#fff;">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:19px;color:${INK};">${rot}${ic("ExternalLink", 19, "#55555C")}</div>
    <div style="font-size:36px;font-weight:600;margin-top:22px;">${n}</div>
  </div>`;
const AGENTES_CHART = [["Lucía Méndez", 64], ["Martín Ríos", 48], ["Paula Giménez", 31], ["Asistente IA", 21]];
const grafico = () => {
  const max = 70, H = 300;
  return `
  <div style="display:flex;gap:18px;height:${H + 40}px;margin-top:26px;">
    <div style="display:flex;flex-direction:column;justify-content:space-between;height:${H}px;font-size:14px;color:#8A8A93;text-align:right;width:30px;">
      ${[70, 56, 42, 28, 14, 0].map((v) => `<span style="transform:translateY(-8px)">${v}</span>`).join("")}
    </div>
    <div style="flex:1;position:relative;">
      ${[0, 1, 2, 3, 4, 5].map((i) => `<div style="position:absolute;left:0;right:0;top:${(i * H) / 5}px;border-top:1px ${i === 5 ? "solid #D4D4D8" : "dashed #ECECF1"};"></div>`).join("")}
      <div style="position:absolute;inset:0 0 auto 0;height:${H}px;display:flex;justify-content:space-around;align-items:flex-end;">
        ${AGENTES_CHART.map(([n, v]) => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:120px;">
            <span style="font-size:16px;font-weight:600;color:#2B2B33;">${v}</span>
            <div style="width:96px;height:${(v / max) * H - 30}px;background:#EC6A8E;border-radius:8px 8px 0 0;"></div>
          </div>`).join("")}
      </div>
      <div style="position:absolute;top:${H + 12}px;left:0;right:0;display:flex;justify-content:space-around;font-size:15px;color:#55555C;">
        ${AGENTES_CHART.map(([n]) => `<span style="width:160px;text-align:center;">${n}</span>`).join("")}
      </div>
    </div>
  </div>`;
};

const panelHTML = (scroll = 0) => `
<div style="position:absolute;inset:0;overflow:hidden;background:#fff;font-family:var(--font-body);color:${INK};text-align:left;">
 <div style="padding:44px 58px 60px 51px;transform:translateY(${-scroll}px);">
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <span style="font-size:30px;color:${INK};">Panel de Conversaciones</span>
    <span style="display:flex;align-items:center;gap:12px;border:1px solid ${BORDE};border-radius:8px;padding:12px 18px;font-size:16px;color:${INK};">${ic("Calendar", 18, INK)}1 sept 2026 - 30 sept 2026${ic("ChevronDown", 18, "#55555C")}</span>
  </div>
  <div style="display:flex;gap:40px;margin:40px 0 0;">
    ${kpi("MessageSquare", "Mensajes enviados / recibidos", "1.284/1.536", "lunes 24 de agosto de 2026 al lunes 21 de septiembre de 2026")}
    ${kpi("Package", "Cupo de envío / incluido en plan", "1.284/2.000", "Se reinicia el miércoles 30 de septiembre de 2026")}
    ${kpi("Bot", "Uso de IA / usos incluidos", "642/2.000", "Se reinicia el miércoles 30 de septiembre de 2026")}
  </div>
  <div style="border:1px solid ${LINEA};border-radius:14px;padding:30px 28px 28px;margin-top:40px;box-shadow:0 1px 3px rgba(0,0,23,.04);">
    <div style="font-size:21px;">Total de Conversaciones del período seleccionado</div>
    <div style="display:flex;gap:18px;margin-top:26px;">${total("Abiertas", "18")}${total("Vencidas", "7")}${total("Cerradas", "164")}</div>
  </div>
  <div style="border:1px solid ${LINEA};border-radius:14px;padding:30px 28px 26px;margin-top:28px;box-shadow:0 1px 3px rgba(0,0,23,.04);">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;">
      <div><div style="font-size:21px;">Conversaciones</div><div style="font-size:15px;color:${GRIS};margin-top:8px;">por agente asignado</div></div>
      ${ic("ExternalLink", 19, "#55555C")}
    </div>
    ${grafico()}
  </div>
 </div>
</div>`;
export const panel = panelHTML(0);
export const panelGrafico = panelHTML(470);

// ════════════════════════════════════════════════════════════════════════════
// Piezas de cajón (mismo patrón que detalles.mjs: X con ESC, refresco con PX, título)
// ════════════════════════════════════════════════════════════════════════════
const circulo = (html, s = 44) => `<span style="position:relative;width:${s}px;height:${s}px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;">${html}</span>`;
const cabeceraCajon = (titulo) => `
  <div style="flex:none;display:flex;align-items:center;gap:10px;height:86px;padding:0 30px;border-bottom:1px solid ${LINEA};">
    ${circulo(ic("X", 24, "#55555C"))}
    ${circulo(`${ic("RefreshCcw", 21, "#55555C")}<span style="position:absolute;top:-2px;right:-6px;font-size:10px;font-weight:700;color:#fff;background:${ROJO};border-radius:100px;padding:1px 5px;">PX</span>`)}
    <span style="font-size:24px;font-weight:500;color:${INK};margin-left:6px;">${titulo}</span>
  </div>`;
const CAPA = (id, html) => `(() => {
  document.getElementById(${JSON.stringify(id)})?.remove();
  const d = document.createElement('div'); d.id = ${JSON.stringify(id)}; d.className = 'conv-capa';
  d.innerHTML = ${JSON.stringify(html)};
  document.body.appendChild(d.firstElementChild ? d : d);
  return true;
})()`;

// ════════════════════════════════════════════════════════════════════════════
// Cuentas corporativas de Correo (hoja ancha sobre el panel) + Nueva cuenta
// ════════════════════════════════════════════════════════════════════════════
const CUENTAS = [["reservas@hoteldemo.com.ar", "Hoteldemo"], ["novedades@hoteldemo.com.ar", "Google"]];
const conectado = `<span style="display:inline-flex;align-items:center;gap:6px;background:#1F9D55;color:#fff;font-size:14px;font-weight:600;padding:4px 12px;border-radius:100px;">${ic("Check", 14, "#fff", 3)}Conectado</span>`;
const hojaCuentas = (dim) => `
<div style="position:fixed;inset:0;z-index:9000;font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="position:absolute;left:112px;top:0;right:0;bottom:0;background:rgba(10,10,23,.40);"></div>
  <div style="position:absolute;left:192px;top:0;right:0;bottom:0;background:#fff;box-shadow:-18px 0 48px rgba(0,0,23,.18);">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:36px 40px 0 42px;">
      <span style="font-size:25px;font-weight:600;">Cuentas corporativas de Correo</span>
      <span style="display:flex;align-items:center;gap:10px;background:${ROJO};color:#fff;font-size:17px;font-weight:500;padding:13px 22px;border-radius:6px;">${ic("PlusCircle", 19, "#fff")}Conectar una cuenta</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:26px 19px 0 23px;">
      <span style="width:313px;height:42px;border:1px solid ${BORDE};border-radius:6px;display:flex;align-items:center;padding:0 14px;box-sizing:border-box;font-size:16px;color:#8A8A93;">Buscar</span>
      <span style="display:flex;align-items:center;gap:10px;border:1px solid ${BORDE};border-radius:6px;padding:10px 16px;font-size:16px;">${ic("SlidersHorizontal", 17, INK)}Columnas</span>
    </div>
    <div style="margin:24px 19px 0 23px;border:1px solid ${LINEA};border-radius:10px;overflow:hidden;">
      <div style="display:grid;grid-template-columns:705px 323px 437px 1fr;padding:0 16px;height:66px;align-items:center;font-size:16px;color:#55555C;border-bottom:1px solid ${LINEA};">
        <span style="display:flex;gap:8px;align-items:center;">Cuenta${ic("ChevronsUpDown", 15, "#8A8A93")}</span>
        <span style="display:flex;gap:8px;align-items:center;">Proveedor${ic("ChevronsUpDown", 15, "#8A8A93")}</span>
        <span style="display:flex;gap:8px;align-items:center;">Estado${ic("ChevronsUpDown", 15, "#8A8A93")}</span>
        <span>Acciones</span>
      </div>
      ${CUENTAS.map(([c, p], i) => `
      <div style="display:grid;grid-template-columns:705px 323px 437px 1fr;padding:0 16px;height:80px;align-items:center;font-size:17px;${i ? `border-top:1px solid ${LINEA};` : "background:#FAFAFB;"}">
        <span>${c}</span><span>${p}</span><span>${conectado}</span>
        <span style="display:flex;gap:26px;align-items:center;">${ic("Pencil", 20, INK)}${ic("Activity", 20, INK)}${ic("Trash2", 20, ROJO)}</span>
      </div>`).join("")}
    </div>
    <div style="display:flex;justify-content:flex-end;align-items:center;gap:18px;padding:26px 19px 0;font-size:16px;color:#2B2B33;">
      <span>filas por página</span>
      <span style="display:flex;align-items:center;gap:22px;border:1px solid ${BORDE};border-radius:6px;padding:8px 12px;">10 ${ic("ChevronDown", 15, "#55555C")}</span>
      <span style="margin:0 30px 0 34px;">página 1 de 1</span>
      ${["ChevronsLeft", "ChevronLeft", "ChevronRight", "ChevronsRight"].map((n) => `<span style="width:38px;height:38px;border:1px solid ${BORDE};border-radius:6px;display:flex;align-items:center;justify-content:center;">${ic(n, 16, "#A1A1AA")}</span>`).join("")}
    </div>
    ${dim ? `<div style="position:absolute;inset:0;background:rgba(10,10,23,.40);"></div>` : ""}
  </div>
</div>`;

// Logos del cajón «Nueva cuenta»: la G de Google (marca de terceros, como en el producto) y el
// wordmark de Reserva Directo aproximado con tipografía (no hay archivo del logo en el repo).
const G = `<svg width="54" height="54" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const RD = `<span style="display:flex;align-items:center;gap:4px;height:54px;"><span style="font-size:34px;font-weight:800;color:${ROJO};font-style:italic;letter-spacing:-.04em;">R</span><span style="font-size:22px;font-style:italic;color:${ROJO};font-weight:500;letter-spacing:-.02em;">reserva<b style="font-weight:800;">directo</b></span></span>`;
const tarjProv = (logo, t) => `<div style="width:236px;height:159px;border:1px solid ${BORDE};border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;box-shadow:0 1px 3px rgba(0,0,23,.06);">${logo}<span style="font-size:19px;font-weight:500;">${t}</span></div>`;
const paso = (n, on) => `<span style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;${on ? `background:${ROJO};color:#fff;` : `background:#F2F2F4;color:#55555C;`}">${n}</span>`;
const cajonNuevaCuenta = `
<div style="position:fixed;left:1058px;top:0;right:0;bottom:0;z-index:9100;background:#fff;box-shadow:-18px 0 48px rgba(0,0,23,.22);display:flex;flex-direction:column;font-family:var(--font-body);color:${INK};text-align:left;">
  ${cabeceraCajon("Nueva cuenta")}
  <div style="padding:0 50px 0 50px;">
    <div style="display:flex;align-items:center;gap:0;margin:56px 0 0;">${paso(1, true)}<span style="flex:1;height:2px;background:${LINEA};margin:0 26px;"></span>${paso(2)}<span style="flex:1;height:2px;background:${LINEA};margin:0 26px;"></span>${paso(3)}</div>
    <div style="font-size:24px;font-weight:600;margin-top:50px;">Conectar una cuenta</div>
    <div style="font-size:18px;color:${GRIS};margin-top:12px;">Seleccioná tu proveedor de correo electrónico para continuar.</div>
    <div style="display:flex;gap:21px;margin-top:34px;">${tarjProv(G, "Google")}${tarjProv(RD, "Reserva Directo")}</div>
    <div style="display:flex;align-items:center;gap:18px;margin-top:34px;color:#8A8A93;font-size:18px;"><span style="flex:1;height:1px;background:${LINEA};"></span>O<span style="flex:1;height:1px;background:${LINEA};"></span></div>
    <div style="margin-top:26px;height:48px;border:1px solid ${BORDE};border-radius:6px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:17px;font-weight:500;">${ic("Mail", 19, INK)}Configuración Manual</div>
    <div style="text-align:center;font-size:17px;color:${GRIS};margin-top:18px;">Usá esta opción para cualquier otro proveedor</div>
    <div style="height:1px;background:${LINEA};margin-top:30px;"></div>
    <div style="font-size:24px;font-weight:600;margin-top:30px;">Proveedores de cuentas ya configuradas</div>
    <div style="font-size:18px;color:${GRIS};margin-top:12px;">Estos son los proveedores de cuentas que ya configuraste para tu empresa.</div>
    <div style="position:relative;width:236px;height:150px;border:1px solid ${BORDE};border-radius:8px;margin-top:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">${ic("Settings", 44, INK, 1.6)}<span style="font-size:18px;font-weight:500;">Hoteldemo</span><span style="position:absolute;top:12px;right:14px;">${ic("Pencil", 17, "#55555C")}</span></div>
  </div>
</div>`;

export const cuentas = () => CAPA("conv-cuentas", hojaCuentas(false));
export const nuevaCuenta = () => CAPA("conv-cuentas", hojaCuentas(true) + cajonNuevaCuenta);
export const cerrarCapas = () => `document.querySelectorAll('.conv-capa').forEach((e) => e.remove()); true`;

// ════════════════════════════════════════════════════════════════════════════
// Centro de Firmas y Crear firma (panel de contenido)
// ════════════════════════════════════════════════════════════════════════════
export const firmas = `
<div style="position:absolute;inset:0;overflow:hidden;background:#fff;font-family:var(--font-body);color:${INK};text-align:left;padding:68px 58px 0 44px;box-sizing:border-box;">
  <div style="font-size:36px;font-weight:600;letter-spacing:-.01em;">Centro de Firmas</div>
  <div style="font-size:18px;color:#55555C;margin-top:14px;">Creá y administrá firmas profesionales para tus comunicaciones por email. Personalizá tu identidad corporativa con elementos visuales y información de contacto.</div>
  <div style="display:flex;gap:32px;margin-top:40px;height:400px;">
    <div style="position:relative;width:1116px;border:1px solid #BFE9E4;border-radius:18px;background:linear-gradient(120deg,#E3F7F5 0%,#F2FBFA 60%,#FAFEFE 100%);padding:52px 40px;box-sizing:border-box;overflow:hidden;">
      <div style="font-size:16px;color:#2B2B33;"><b>¡Hola, Lucía Méndez!</b> Buenos días</div>
      <div style="font-size:46px;font-weight:600;letter-spacing:-.015em;margin-top:22px;">Centro de Firmas</div>
      <div style="font-size:19px;color:#3F3F46;line-height:1.55;margin-top:22px;width:500px;">Creá y administrá firmas profesionales para tus comunicaciones por email. Personalizá tu identidad corporativa con elementos visuales y información de contacto.</div>
      <div style="position:absolute;left:711px;top:73px;width:420px;height:217px;background:#fff;border-radius:14px;box-shadow:0 14px 40px rgba(0,40,40,.12);">
        <div style="position:absolute;left:21px;top:56px;width:123px;height:113px;display:grid;grid-template-columns:1fr 1fr;border-radius:10px;overflow:hidden;">
          <span style="background:#46D6DF;"></span><span style="background:#8B3FE8;"></span><span style="background:#23B26D;"></span><span style="background:#F0A81D;"></span>
        </div>
        <span style="position:absolute;left:162px;top:44px;width:90px;height:16px;border-radius:4px;background:#E4E4E7;"></span>
        <span style="position:absolute;left:310px;top:44px;width:52px;height:16px;border-radius:4px;background:#E4E4E7;"></span>
        <span style="position:absolute;left:162px;top:76px;width:140px;height:12px;border-radius:4px;background:#ECECF1;"></span>
        <span style="position:absolute;left:162px;top:112px;width:200px;height:12px;border-radius:4px;background:#ECECF1;"></span>
        <span style="position:absolute;left:162px;top:136px;width:170px;height:12px;border-radius:4px;background:#ECECF1;"></span>
        ${[0, 1, 2].map((i) => `<span style="position:absolute;left:${162 + i * 24}px;top:168px;width:12px;height:12px;border-radius:50%;background:#E4E4E7;"></span>`).join("")}
      </div>
    </div>
    <div style="flex:1;position:relative;border:1px solid #F3B8E0;border-radius:18px;background:linear-gradient(135deg,#FBDDF4 0%,#FDEBF3 55%,#FFF6E6 100%);padding:44px 40px;box-sizing:border-box;">
      <span style="width:48px;height:48px;border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,23,.1);">${ic("SquarePen", 22, INK)}</span>
      <div style="font-size:26px;font-weight:500;margin-top:30px;">Editar Firma</div>
      <div style="font-size:18px;color:#55555C;margin-top:18px;">Personalizá tu firma de correo electrónico</div>
      <span style="position:absolute;left:40px;bottom:44px;display:flex;align-items:center;gap:12px;background:#fff;border:1px solid ${BORDE};border-radius:6px;padding:11px 18px;font-size:17px;font-weight:500;">${ic("SquarePen", 18, INK)}Editar Firma</span>
    </div>
  </div>
  <div style="font-size:30px;font-weight:500;margin-top:48px;">Mi Firma</div>
  <div style="font-size:17px;color:#55555C;margin-top:10px;">Tu firma personalizada para correos electrónicos</div>
</div>`;

const toggle = (on) => `<span style="position:relative;display:inline-block;width:48px;height:27px;border-radius:100px;background:${on ? "#C2101A" : "#D4D4D8"};flex:none;"><span style="position:absolute;top:3px;${on ? "right" : "left"}:3px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,23,.25);"></span></span>`;
const inp = (v, ph, foco) => `<div style="height:48px;border:${foco ? `2px solid ${ROJO}` : `1px solid ${BORDE}`};border-radius:6px;display:flex;align-items:center;padding:0 16px;box-sizing:border-box;font-size:17px;color:${v ? INK : "#8A8A93"};">${v || ph}</div>`;
const campoFirma = (rot, on, v, ph) => `
  <div style="margin-top:18px;">
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:500;color:#2B2B33;margin-bottom:12px;">${rot}${toggle(on)}</div>
    ${inp(v, ph)}
  </div>`;
const pasoFirma = (n, t, s, on) => `
  <div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:300px;">
    <span style="width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:600;${on ? `background:#B80D16;color:#fff;box-shadow:0 0 0 5px #FCE2E3;` : `background:#F2F2F4;color:#55555C;`}">${n}</span>
    <span style="font-size:17px;font-weight:${on ? 600 : 400};color:${on ? ROJO : "#55555C"};margin-top:6px;">${t}</span>
    <span style="font-size:14px;color:#8A8A93;">${s}</span>
  </div>`;
const FIRMA = { nombre: "Firma Reservas", persona: "Lucía Méndez", cargo: "Jefa de Reservas", email: "reservas@hoteldemo.com.ar", movil: "+54 9 261 555 0142" };
const crearFirmaHTML = (lleno) => {
  const f = lleno ? FIRMA : {};
  return `
<div style="position:absolute;inset:0;overflow:hidden;background:#fff;font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="position:absolute;left:39px;top:36px;font-size:24px;font-weight:600;">Crear firma</div>
  <span style="position:absolute;right:52px;top:38px;">${ic("X", 22, "#55555C")}</span>
  <div style="position:absolute;left:39px;top:95px;width:884px;">
    <div style="font-size:17px;font-weight:500;color:#2B2B33;margin-bottom:12px;">Nombre de la firma</div>
    ${inp(f.nombre, "Ej. Firma principal", !lleno)}
    <div style="display:flex;justify-content:space-between;margin:40px -30px 0;">
      ${pasoFirma(1, "Datos", "Completá tu información.", true)}${pasoFirma(2, "Plantillas", "Elegí el diseño.")}${pasoFirma(3, "Estilos", "Personalizá colores y fuentes.")}
    </div>
    <div style="border:1px solid ${LINEA};border-radius:12px;padding:26px 30px 30px;margin-top:34px;">
      <div style="font-size:19px;font-weight:500;">Datos personales</div>
      <div style="font-size:21px;font-weight:600;margin-top:28px;">Contenido a mostrar</div>
      ${campoFirma("Nombre completo", true, f.persona, "Juan Pérez")}
      ${campoFirma("Cargo", true, f.cargo, "Ej. Gerente de Ventas")}
      ${campoFirma("Email", true, f.email, "usuario@empresa.com")}
      ${campoFirma("Teléfono móvil", !!lleno, f.movil, "+54 9 11 1234 5676")}
      ${campoFirma("WhatsApp", false, "", "+54 9 11 1234 5678")}
    </div>
  </div>
  <div style="position:absolute;left:1004px;top:95px;width:750px;border:1px solid ${LINEA};border-radius:12px;padding:32px 32px 30px;box-sizing:border-box;">
    <div style="display:flex;align-items:center;gap:12px;font-size:22px;font-weight:500;">${ic("Eye", 22, INK)}Vista previa</div>
    <div style="font-size:16px;color:#8A8A93;margin-top:12px;">Así se verá tu firma.</div>
    <div style="border:1px solid ${LINEA};border-radius:10px;margin-top:28px;padding:36px 40px 34px;display:flex;flex-direction:column;align-items:center;">
      ${lleno
        ? `<div style="display:flex;align-items:center;gap:10px;font-size:15px;font-weight:700;letter-spacing:.14em;color:#2B2B33;">${ic("Hotel", 22, ROJO)}HOTEL INTERNACIONAL</div>
           <span style="width:96px;height:96px;border-radius:50%;background:#1F315F0F;border:1px solid ${LINEA};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:600;color:#2B2B33;margin-top:28px;background:#F2F2F4;">LM</span>`
        : `<span style="width:106px;height:86px;border-radius:6px;background:#EDEDF0;display:flex;align-items:center;justify-content:center;">${ic("Image", 46, "#C4C4CC", 1.5)}</span>
           <span style="width:96px;height:96px;border-radius:50%;background:#EDEDF0;display:flex;align-items:center;justify-content:center;margin-top:22px;">${ic("User", 50, "#C4C4CC", 1.5)}</span>`}
      <div style="font-size:23px;font-weight:600;margin-top:22px;">${f.persona || "Juan Pérez"}</div>
      <div style="width:100%;height:1px;background:${LINEA};margin:16px 0;"></div>
      <div style="font-size:17px;color:#55555C;">${f.cargo || "Ej. Gerente de Ventas"}</div>
      <div style="font-size:17px;color:#55555C;margin-top:8px;">${f.email || "usuario@empresa.com"}</div>
      ${lleno ? `<div style="font-size:17px;color:#55555C;margin-top:8px;">${f.movil}</div>` : ""}
    </div>
    <div style="text-align:center;font-size:14px;color:#8A8A93;margin-top:22px;">Plantilla: Vertical | Fuente: Arial</div>
  </div>
</div>`;
};
export const crearFirma = crearFirmaHTML(false);
export const crearFirmaLlena = crearFirmaHTML(true);

// ════════════════════════════════════════════════════════════════════════════
// App Conversaciones (chat.pxsol.io) — pantalla completa, oscura
// ════════════════════════════════════════════════════════════════════════════
const D = { fondo: "#000", col: "#121212", sel: "#2E2E2E", borde: "#262626", txt: "#F4F4F5", gris: "#9A9AA2", rojo: "#DC2F45", pill: "#262626" };
const AG = {
  lucia: { n: "LUCÍA MÉNDEZ", ini: "L", c: "#E8C33A" },
  martin: { n: "MARTÍN RÍOS", ini: "M", c: "#E8C33A" },
  paula: { n: "PAULA GIMÉNEZ", ini: "P", c: "#E8C33A" },
  hotel: { n: "HOTEL INTERNACIONAL", ini: "H", c: "#3CCB7F" },
};
const pillAg = (a) => `<span style="display:inline-flex;align-items:center;gap:7px;background:${D.pill};border:1px solid #3F3F46;border-radius:100px;padding:3px 12px 3px 4px;font-size:14px;font-weight:800;color:${D.txt};letter-spacing:.01em;white-space:nowrap;"><span style="width:20px;height:20px;border-radius:50%;background:${a.c};color:#1A1A1A;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;">${a.ini}</span>${a.n}</span>`;
const wa = `<span style="position:absolute;right:-5px;bottom:-4px;width:20px;height:20px;border-radius:50%;background:#25D366;border:2px solid #0D0D0D;display:flex;align-items:center;justify-content:center;">${ic("MessageCircle", 11, "#fff", 3)}</span>`;
const avatar = (ini, c, s = 50) => `<span style="position:relative;width:${s}px;height:${s}px;border-radius:50%;background:${c};color:#fff;font-size:${Math.round(s * 0.3)}px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none;">${ini}${wa}</span>`;

// [ini, color, nombre, último mensaje, hora, no leído, agente]
const CAMILA = ["CF", "#2DD4BF", "Camila Ferreyra", "¿Y qué medios de pago aceptan?", "hoy 09:41", true];
const ABIERTOS = [
  ["TB", "#C026D3", "Tomás Bidegain", "Perfecto, muchas gracias!", "hoy 09:38", false, AG.lucia],
  ["RO", "#F472B6", "Renata Ovalle", "¿Me pasan la factura A de la estadía?", "hoy 09:16", true, AG.martin],
  [...CAMILA, null],
  ["MS", "#34D399", "Martina Sosa", "Listo, ya completé el check-in online", "hoy 08:50", true, AG.hotel],
  ["BS", "#6366F1", "Bruno Saavedra", "Les escribo por la reserva del grupo…", "hoy 08:15", false, AG.martin],
  ["LA", "#F59E0B", "Lucía Acosta", "Gracias por la info, nos vemos el viernes", "ayer 21:10", false, AG.paula],
  ["JA", "#EF4444", "Julieta Arce", "¿El hotel tiene cochera?", "ayer 19:02", false, AG.lucia],
];
const SIN_ASIGNAR = [
  [...CAMILA, null],
  ["IP", "#0EA5E9", "Ignacio Peralta", "Llegamos a las 23:40, ¿tienen traslado?", "hoy 09:12", true, null],
  ["SG", "#A855F7", "Sofía Gutiérrez", "Hola, ¿aceptan mascotas?", "hoy 08:31", false, null],
];
const fila = ([ini, c, n, msg, hora, unread, ag], sel) => `
  <div style="position:relative;height:128px;display:flex;align-items:center;gap:0;padding:0 12px 0 13px;background:${sel ? "#1E1E1E" : "#0D0D0D"};border-bottom:2px solid #000;">
    ${sel ? `<span style="position:absolute;left:0;top:0;bottom:0;width:4px;background:${D.rojo};"></span>` : ""}
    ${avatar(ini, c)}
    <div style="flex:1;min-width:0;margin-left:22px;display:flex;flex-direction:column;gap:6px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:19px;color:${D.txt};">Hotel Internacional</span>
        <span style="display:flex;align-items:center;gap:12px;font-size:14px;color:${unread ? "#FF3B4E" : D.gris};">${hora}${unread ? `<span style="width:10px;height:10px;border-radius:50%;background:#E3122B;"></span>` : ""}${ic("Star", 22, "#D4D4D8", 1.6)}</span>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <span style="font-size:21px;color:${D.txt};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${n}</span>
        ${ag ? pillAg(ag) : ""}
      </div>
      <span style="font-size:20px;color:${unread ? "#fff" : "#B4B4BB"};font-weight:${unread ? 700 : 400};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${msg}</span>
    </div>
  </div>`;

const FILTROS = [["Star", "Importante"], ["Bot", "Asignado a IA"], ["BookText", "Todos"], ["Inbox", "Abiertos", "18"], ["UserX", "Sin asignar"], ["SquareUser", "Asignado a mí"], ["AtSign", "Menciones"], ["Clock", "Vencidos", "7"], ["Lock", "Cerrados"], ["Archive", "Archivados"]];
const seccion = (t, abierta) => `<div style="display:flex;align-items:center;justify-content:space-between;margin:0 12px 0 15px;height:46px;font-size:19px;color:${D.txt};border-bottom:1px solid #3A3A3A;">${t}<span style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;${abierta ? "border-bottom:7px solid #D4D4D8" : "border-top:7px solid #D4D4D8"};"></span></div>`;
const columnaFiltros = (activo) => `
  <div style="position:absolute;left:100px;top:148px;width:220px;bottom:0;background:${D.col};padding-top:8px;">
    ${seccion("Conversaciones", true)}
    <div style="margin-top:8px;">
      ${FILTROS.map(([i, t, b]) => `
        <div style="display:flex;align-items:center;gap:10px;height:44px;margin:0 12px 6px 10px;padding:0 10px;border-radius:8px;${t === activo ? `background:${D.sel};` : ""}font-size:19px;color:${D.txt};">
          ${ic(i, 20, D.txt, 2)}<span style="flex:1;">${t}</span>${b ? `<span style="background:#E3122B;color:#fff;font-size:13px;font-weight:700;padding:2px 8px;border-radius:100px;">${b}</span>` : ""}
        </div>`).join("")}
    </div>
    <div style="margin-top:6px;">${seccion("Etiquetas")}${seccion("Agentes")}${seccion("Canales")}</div>
  </div>`;
const railConv = `
  <div style="position:absolute;left:0;top:70px;width:100px;bottom:0;background:#000;display:flex;flex-direction:column;align-items:center;padding-top:10px;">
    ${[["Inbox", "Clientes", "18", true], ["Hotel", "Hotel"], ["Mail", "Email", "7"]].map(([i, t, b, on]) => `
      <div style="position:relative;width:80px;height:78px;margin-bottom:12px;border-radius:10px;${on ? "background:#3A3A3A;" : ""}display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:${D.txt};font-size:18px;">
        ${ic(i, 28, "#fff", 2)}${t}
        ${b ? `<span style="position:absolute;top:6px;right:10px;background:#E3122B;color:#fff;font-size:12px;font-weight:700;padding:1px 6px;border-radius:100px;">${b}</span>` : ""}
      </div>`).join("")}
    <div style="margin-top:auto;display:flex;flex-direction:column;align-items:center;gap:6px;color:${D.txt};font-size:18px;">${ic("Settings", 26, "#fff")}Ajustes</div>
    <div style="font-size:14px;color:#6B6B73;margin:14px 0 14px;">v2.68.0</div>
  </div>`;
const headerConv = `
  <div style="position:absolute;left:0;top:0;right:0;height:70px;background:#000;display:flex;align-items:center;border-bottom:1px solid #1A1A1A;">
    <span style="width:100px;display:flex;justify-content:center;font-size:40px;font-weight:800;color:#fff;letter-spacing:-.06em;font-family:var(--font-display, var(--font-body));">P<span style="margin-left:-2px;">X</span></span>
    <span style="width:638px;height:48px;border-radius:6px;background:#1C1C1C;display:flex;align-items:center;gap:12px;padding:0 14px;box-sizing:border-box;font-size:19px;color:#8A8A93;">${ic("Search", 20, "#D4D4D8", 2.4)}Buscar</span>
    <span style="margin-left:auto;margin-right:24px;display:flex;align-items:center;gap:30px;">${ic("Moon", 24, "#fff")}<span style="position:relative;width:40px;height:40px;border-radius:50%;background:#4338CA;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;">LM<span style="position:absolute;right:-2px;bottom:-2px;width:12px;height:12px;border-radius:50%;background:#22C55E;border:2px solid #000;"></span></span></span>
  </div>`;
const cabeceraLista = `
  <div style="position:absolute;left:100px;top:70px;width:628px;height:78px;background:${D.col};border-bottom:1px solid #2A2A2A;display:flex;align-items:center;">
    <div style="width:204px;padding-left:19px;display:flex;align-items:center;justify-content:space-between;">
      <div style="line-height:1.35;"><div style="font-size:17px;color:${D.gris};">Equipo</div><div style="font-size:18px;color:${D.txt};">Reservas</div></div>
      <span style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid #D4D4D8;margin-right:6px;"></span>
    </div>
    <span style="margin-left:auto;display:flex;align-items:center;gap:22px;">${ic("ArrowDownWideNarrow", 22, "#fff")}${ic("UserPlus", 22, "#fff")}
      <span style="display:flex;align-items:center;gap:10px;background:${D.rojo};color:#fff;font-size:18px;font-weight:600;padding:10px 20px;border-radius:5px;margin-right:6px;">${ic("Pencil", 17, "#fff")}Nuevo</span></span>
  </div>`;
const vacio = `
  <div style="position:absolute;left:728px;top:70px;right:0;bottom:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;">
    <div style="width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,#2A2A2A 0%,#141414 55%,#000 72%);display:flex;align-items:center;justify-content:center;">${ic("MessagesSquare", 150, "#6B6B73", 1.2)}</div>
    <div style="font-size:24px;font-weight:700;color:#D4D4D8;margin-top:30px;">Seleccioná una conversación para comenzar a chatear</div>
    <div style="font-size:19px;color:#6B6B73;margin-top:10px;">Enviá y recibí mensajes desde un solo lugar para darle escala y automatización a la gestión de tu hotel.</div>
  </div>`;

// ── Chat abierto (RECREADO SIN FUENTE) ──
const TEXTO_PLANTILLA = "¡Hola Camila! Gracias por escribirnos. Para esas fechas tenemos disponible una habitación Doble Superior con desayuno. Aceptamos tarjetas de crédito y débito, transferencia bancaria y Mercado Pago. Para confirmar la reserva pedimos una seña del 30 %.";
const burbujaIn = (t, h) => `<div style="align-self:flex-start;max-width:640px;background:#1F1F1F;color:${D.txt};font-size:20px;line-height:1.45;padding:14px 18px 10px;border-radius:4px 16px 16px 16px;">${t}<div style="text-align:right;font-size:13px;color:${D.gris};margin-top:4px;">${h}</div></div>`;
const burbujaOut = (t, h, pl) => `<div style="align-self:flex-end;max-width:700px;background:#7A1220;color:#fff;font-size:20px;line-height:1.45;padding:12px 18px 10px;border-radius:16px 4px 16px 16px;">
  ${pl ? `<div style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;letter-spacing:.04em;color:#FFC9CF;margin-bottom:6px;">${ic("Zap", 13, "#FFC9CF", 2.4)}${pl}</div>` : ""}${t}
  <div style="display:flex;justify-content:flex-end;align-items:center;gap:6px;font-size:13px;color:#FFC9CF;margin-top:4px;">${h}${ic("CheckCheck", 16, "#7DD3FC", 2.4)}</div></div>`;
const sistema = (t) => `<div style="align-self:center;display:flex;align-items:center;gap:8px;font-size:15px;color:${D.gris};background:#141414;border:1px solid #232323;border-radius:100px;padding:6px 16px;">${ic("UserPlus", 15, D.gris)}${t}</div>`;
const btnOscuro = (i, t, as) => `<span data-as="${as || ""}" style="display:flex;align-items:center;gap:9px;border:1px solid #3A3A3A;background:#141414;border-radius:8px;padding:9px 16px;font-size:17px;color:${D.txt};">${ic(i, 18, D.txt)}${t}</span>`;

const chat = (e) => {
  const asignada = ["asignado", "plantilla", "respuesta", "enviado"].includes(e);
  const enviado = e === "enviado";
  const compTexto = e === "plantilla" ? `<span style="color:${D.txt};">/</span><span style="display:inline-block;width:2px;height:24px;background:#fff;margin-left:2px;vertical-align:middle;"></span>` : e === "respuesta" ? "" : `<span style="color:#71717A;">Escribí un mensaje… usá / para respuestas rápidas</span>`;
  return `
  <div style="position:absolute;left:728px;top:70px;right:0;bottom:0;background:#050505;">
    <div style="height:78px;background:${D.col};border-bottom:1px solid #2A2A2A;display:flex;align-items:center;gap:16px;padding:0 24px;">
      ${avatar("CF", "#2DD4BF", 48)}
      <div style="line-height:1.35;"><div style="font-size:21px;font-weight:700;color:${D.txt};">Camila Ferreyra</div><div style="display:flex;align-items:center;gap:6px;font-size:15px;color:${D.gris};">${ic("MessageCircle", 14, "#25D366", 2.4)}WhatsApp · Hotel Internacional</div></div>
      <span style="margin-left:auto;display:flex;align-items:center;gap:14px;">
        ${asignada ? pillAg(AG.lucia) : `<span style="font-size:15px;color:${D.gris};border:1px dashed #3F3F46;border-radius:100px;padding:5px 14px;">Sin asignar</span>`}
        ${btnOscuro("UserPlus", "Asignar", "btnAsignar")}${btnOscuro("Check", "Cerrar", "btnCerrar")}
        ${ic("Star", 22, "#D4D4D8", 1.6)}${ic("EllipsisVertical", 22, "#D4D4D8")}
      </span>
    </div>
    <div style="position:absolute;left:0;right:0;top:78px;bottom:${e === "respuesta" ? 214 : 118}px;padding:28px 48px;display:flex;flex-direction:column;justify-content:flex-end;gap:18px;overflow:hidden;">
      <div style="align-self:center;font-size:14px;color:${D.gris};background:#161616;border-radius:100px;padding:5px 16px;margin-bottom:6px;">Hoy</div>
      ${burbujaIn("¡Hola! Queremos ir del 9 al 11 de octubre, somos dos adultos.", "09:40")}
      ${burbujaIn("¿Tienen disponibilidad? ¿Y qué medios de pago aceptan?", "09:41")}
      ${asignada ? sistema("Lucía Méndez se asignó la conversación · 09:43") : ""}
      ${enviado ? burbujaOut(TEXTO_PLANTILLA, "09:44", "MEDIOS DE PAGO") : ""}
    </div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:${e === "respuesta" ? 214 : 118}px;background:#0B0B0B;border-top:1px solid #222;padding:20px 24px;box-sizing:border-box;display:flex;align-items:flex-end;gap:16px;">
      <div style="flex:1;min-height:70px;background:#1A1A1A;border:1px solid ${e === "plantilla" || e === "respuesta" ? "#52525B" : "#2A2A2A"};border-radius:12px;padding:12px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;">
        ${e === "respuesta" ? `<span style="align-self:flex-start;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;letter-spacing:.04em;color:#FFC9CF;background:#3A0E15;border-radius:100px;padding:4px 10px;">${ic("Zap", 13, "#FFC9CF", 2.4)}MEDIOS DE PAGO</span>
          <span style="font-size:19px;line-height:1.45;color:${D.txt};">${TEXTO_PLANTILLA}</span>` : ""}
        <div style="display:flex;align-items:center;gap:18px;">
          <span data-as="btnRapidas">${ic("Zap", 22, e === "plantilla" ? "#FF5A6E" : "#A1A1AA")}</span>${ic("Paperclip", 22, "#A1A1AA")}${ic("Smile", 22, "#A1A1AA")}
          <span style="font-size:19px;">${compTexto}</span>
        </div>
      </div>
      <span data-as="btnEnviar" style="width:62px;height:62px;border-radius:50%;background:${e === "respuesta" ? D.rojo : "#2A2A2A"};display:flex;align-items:center;justify-content:center;flex:none;margin-bottom:4px;">${ic("SendHorizontal", 26, "#fff")}</span>
    </div>
    ${e === "plantilla" ? menuRapidas : ""}
    ${e === "asignar" ? menuAsignar : ""}
  </div>`;
};
const RAPIDAS = [["MEDIOS DE PAGO", "Aceptamos tarjetas de crédito y débito, transferencia…"], ["RESERVA DATOS", "Para avanzar con tu reserva necesitamos nombre…"], ["WEB CHECK IN", "Ahorrá tiempo en la llegada: completá tu check-in…"], ["FACTURA", "Te enviamos la factura de tu estadía…"], ["COMPROBANTE", "Recibimos tu comprobante de pago, ¡gracias!"]];
const menuRapidas = `
  <div style="position:absolute;left:24px;bottom:128px;width:620px;background:#161616;border:1px solid #333;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:10px 0;">
    <div style="display:flex;align-items:center;gap:8px;padding:8px 18px 12px;font-size:15px;font-weight:700;letter-spacing:.06em;color:${D.gris};">${ic("Zap", 15, D.gris, 2.4)}RESPUESTAS RÁPIDAS</div>
    ${RAPIDAS.map(([t, d], i) => `<div data-as="${i === 0 ? "rapidaPago" : ""}" style="padding:12px 18px;margin:0 8px;border-radius:8px;${i === 0 ? "background:#2E2E2E;" : ""}"><div style="font-size:17px;font-weight:700;color:${D.txt};">${t}</div><div style="font-size:15px;color:${D.gris};margin-top:3px;">${d}</div></div>`).join("")}
  </div>`;
const EQUIPO = [["LM", "#E8C33A", "Lucía Méndez", "Reservas", "agLucia"], ["MR", "#E8C33A", "Martín Ríos", "Recepción"], ["PG", "#E8C33A", "Paula Giménez", "Reservas"]];
const menuAsignar = `
  <div style="position:absolute;right:190px;top:84px;width:400px;background:#161616;border:1px solid #333;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:14px 0 10px;">
    <div style="margin:0 14px 12px;height:44px;border-radius:8px;background:#0D0D0D;border:1px solid #2A2A2A;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:16px;color:#71717A;">${ic("Search", 17, "#A1A1AA")}Buscar agente</div>
    <div style="padding:4px 18px 8px;font-size:13px;font-weight:700;letter-spacing:.06em;color:${D.gris};">EQUIPO RESERVAS</div>
    ${EQUIPO.map(([ini, c, n, r, as], i) => `<div data-as="${as || ""}" style="display:flex;align-items:center;gap:14px;padding:10px 12px;margin:0 8px;border-radius:8px;${i === 0 ? "background:#2E2E2E;" : ""}">
      <span style="width:36px;height:36px;border-radius:50%;background:${c};color:#1A1A1A;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;">${ini}</span>
      <div><div style="font-size:18px;color:${D.txt};">${n}</div><div style="font-size:14px;color:${D.gris};">${r}</div></div>
      ${i === 0 ? `<span style="margin-left:auto;font-size:13px;color:${D.gris};">Vos</span>` : ""}</div>`).join("")}
    <div style="height:1px;background:#2A2A2A;margin:8px 0;"></div>
    <div style="display:flex;align-items:center;gap:14px;padding:10px 12px;margin:0 8px;">
      <span style="width:36px;height:36px;border-radius:50%;background:#1F2937;display:flex;align-items:center;justify-content:center;">${ic("Bot", 20, "#C3D100")}</span>
      <div><div style="font-size:18px;color:${D.txt};">Asignar a IA</div><div style="font-size:14px;color:${D.gris};">Pxsol IA responde por el hotel</div></div></div>
  </div>`;

const appHTML = (estado) => {
  const lista = estado === "abiertos" ? ABIERTOS : SIN_ASIGNAR;
  const filtro = estado === "abiertos" ? "Abiertos" : "Sin asignar";
  const conChat = !["abiertos", "sinAsignar"].includes(estado);
  const filas = lista.map((r, i) => {
    // Al abrir el chat la conversación queda leída; al asignarla aparece la pill de Lucía.
    const asig = ["asignado", "plantilla", "respuesta", "enviado"].includes(estado);
    const row = conChat && i === 0 ? [...r.slice(0, 3), estado === "enviado" ? "¡Hola Camila! Gracias por escribirnos…" : r[3], estado === "enviado" ? "hoy 09:44" : r[4], false, asig ? AG.lucia : null] : r;
    return fila(row, conChat && i === 0);
  }).join("");
  return `
<div id="conv-app" class="conv-capa" style="position:fixed;inset:0;z-index:9500;background:#000;font-family:var(--font-body);text-align:left;overflow:hidden;">
  ${headerConv}${railConv}${columnaFiltros(filtro)}${cabeceraLista}
  <div style="position:absolute;left:320px;top:148px;width:408px;bottom:0;background:#000;overflow:hidden;">${filas}</div>
  ${conChat ? chat(estado) : vacio}
</div>`;
};
// app(estado): abiertos · sinAsignar · chat · asignar · asignado · plantilla · respuesta · enviado
export const app = (estado) => CAPA("conv-app", appHTML(estado));

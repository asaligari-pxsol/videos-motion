// ⚠️ RECREADAS a partir de capturas y videos del PMS real que pasó por Jam (23/09/2026),
// para el recorrido pedido (PMS): Plano → Cargar reserva → Tarjeta de la reserva →
// Web Check-in. Ninguna de estas pantallas existe en el `.dc`.
//   - tarjeta: panel lateral que abre una reserva desde el plano («Reserva #…», Ir a la reserva,
//     Titular, Reserva, Total/Pagado/Impago, Notas).
//   - ficha: la reserva completa (cabecera con acciones y estado, chips, Datos de la reserva,
//     Notas, Pago y Facturación, pestañas Historial… y el evento «Web Check In» del historial).
//   - wci: la pantalla Webcheckin (Web Check-In de Hoy: Pendientes / Completos).
// Los datos son los de la reserva que el video carga en el plano: Sosa Martina, hab. 105,
// 22 → 24 sept 2026, 2 huéspedes, ARS 156.400 (la tarifa del drawer real: 78.200 por noche).

import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#6B6B75", LINEA = "#ECECF1", ROJO = "#D20A11", FONDO = "#F4F4F5";

const capa = (estilo, html, dim = true) => `
<div id="modal-recreado" style="position:fixed;inset:0;z-index:9999;font-family:var(--font-body);color:${INK};${dim ? "background:rgba(0,0,23,.42);" : ""}">
  <div style="position:absolute;background:#fff;${estilo}">${html}</div>
</div>`;

const fila = (k, v, fg = INK) => `<div style="display:flex;justify-content:space-between;padding:12px 0;font-size:18px;"><span style="color:#55555C;">${k}</span><span style="color:${fg};font-weight:500;">${v}</span></div>`;
const bandera = `<span style="display:inline-block;width:26px;height:17px;border-radius:2px;background:linear-gradient(#74ACDF 33%,#fff 33% 66%,#74ACDF 66%);vertical-align:middle;margin-right:10px;"></span>`;

// ── Tarjeta de la reserva (panel lateral del plano) ─────────────────────────
export const tarjeta = capa("top:0;right:0;width:560px;height:1080px;box-shadow:-20px 0 60px rgba(0,0,23,.18);display:flex;flex-direction:column;", `
  <div style="display:flex;align-items:center;gap:20px;padding:20px 22px;">
    <span style="width:50px;height:50px;border:1px solid #E4E4E7;border-radius:6px;display:flex;align-items:center;justify-content:center;">${ic("X", 22, INK)}</span>
    <span style="font-size:24px;">Reserva #11952310</span>
  </div>
  <div style="padding:0 20px 18px;border-bottom:1px solid ${LINEA};">
    <div style="display:flex;align-items:center;justify-content:center;gap:12px;background:${ROJO};color:#fff;font-size:19px;font-weight:600;border-radius:8px;padding:13px;">${ic("ExternalLink", 20, "#fff")}Ir a la reserva</div>
    <div style="display:flex;align-items:center;gap:10px;font-size:16px;color:#55555C;margin-top:12px;">${ic("Lightbulb", 17, "#E0A800")}Atajo: doble click sobre la reserva en el plano para abrirla.</div>
  </div>
  <div style="padding:22px 22px 0;flex:1;">
    <div style="font-size:19px;font-weight:600;margin-bottom:6px;">Titular</div>
    ${fila("Nombre y apellido", "Martina Sosa")}
    ${fila("Nacionalidad", `${bandera}Argentina`)}
    <div style="height:1px;background:${LINEA};margin:14px 0 18px;"></div>
    <div style="font-size:19px;font-weight:600;margin-bottom:6px;">Reserva</div>
    ${fila("Habitación", "105 · Clásica")}
    ${fila("Ingreso", "22/9/2026")}
    ${fila("Salida", "24/9/2026")}
    ${fila("Noches", "2")}
    ${fila("Huéspedes", "2")}
    ${fila("Total", "ARS $ 156.400")}
    ${fila("Pagado", "ARS $ 0")}
    ${fila("Impago", "ARS $ 156.400", ROJO)}
  </div>`);

// ── Ficha completa de la reserva ────────────────────────────────────────────
const accion = (i) => `<span style="width:46px;height:46px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;">${ic(i, 20, INK)}</span>`;
const chip = (t, extra = "") => `<span style="display:flex;align-items:center;gap:8px;background:${FONDO};border-radius:6px;padding:7px 12px;font-size:16px;${extra}">${t}</span>`;
const dato = (k, v) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;font-size:17px;border-bottom:1px solid #F4F4F6;"><span style="color:#55555C;">${k}</span><span style="font-weight:600;display:flex;align-items:center;gap:8px;">${v}</span></div>`;

const ficha = (conCheckin) => capa("top:0;left:200px;right:0;height:1080px;box-shadow:-20px 0 60px rgba(0,0,23,.18);overflow:hidden;", `
  <div style="display:flex;align-items:center;gap:16px;padding:14px 26px;border-bottom:1px solid ${LINEA};">
    <span style="width:48px;height:48px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;">${ic("X", 20, INK)}</span>
    <span style="font-size:24px;">Reserva</span><span style="flex:1"></span>
    ${["Pencil", "Mail", "Calculator", "FilePlus", "ThumbsUp", "MessageCircle", "Ellipsis"].map(accion).join("")}
    <span style="display:flex;align-items:center;gap:12px;background:${FONDO};border-radius:10px;padding:11px 16px;font-size:17px;font-weight:600;margin-left:12px;">${ic(conCheckin ? "LogIn" : "CalendarCheck", 19, ROJO)}${conCheckin ? "Arribos (Check-In)" : "Confirmada"}${ic("ChevronDown", 17, INK)}</span>
  </div>
  <div style="display:flex;gap:10px;padding:14px 26px;">
    ${chip(`${ic("CalendarDays", 16, INK)}Confirmadas`)}${chip(`${ic("Hash", 16, INK)}11952310`)}${chip("Mostrador / Teléfono")}
    ${conCheckin ? chip(`${ic("Check", 16, "#176A46")}Web Check-in completo`, "background:#DDF5E6;color:#176A46;") : chip(`${ic("Clock", 16, "#7A6600")}Web Check-in pendiente`, "background:rgba(241,194,0,.18);color:#7A6600;")}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:26px;padding:8px 26px;">
    <div>
      <div style="font-size:30px;font-weight:600;">Martina Sosa ${bandera}</div>
      <div style="font-size:20px;color:#55555C;margin:6px 0 20px;">Reserva <b style="color:${INK};">#11952310</b></div>
      <div style="font-size:21px;font-weight:600;margin-bottom:8px;">Datos de la reserva</div>
      ${dato("Establecimiento", `${ic("Building2", 16, INK)}Hotel Internacional`)}
      ${dato("Fecha de ingreso", `${ic("LogIn", 16, INK)}22 de septiembre de 2026`)}
      ${dato("Fecha de egreso", `${ic("LogOut", 16, INK)}24 de septiembre de 2026`)}
      ${dato("Duración", `${ic("Moon", 16, INK)}2 Noches`)}
      ${dato("Habitaciones", `${ic("BedDouble", 16, INK)}1 · 105 Clásica`)}
      ${dato("Huéspedes", `${ic("Users", 16, INK)}2`)}
      ${dato("Política", "Flexible")}
    </div>
    <div>
      <div style="font-size:21px;font-weight:600;margin:4px 0 10px;">Notas</div>
      <div style="background:#FAFAFB;border-radius:8px;padding:16px;font-size:17px;line-height:1.5;color:#2B2B33;min-height:120px;">Cuna para bebé en la habitación. Llegada estimada 15 h.</div>
      <div style="display:flex;align-items:center;gap:16px;margin:26px 0 12px;"><span style="font-size:21px;font-weight:600;">Pago y Facturación</span><span style="background:${ROJO};color:#fff;font-size:16px;padding:8px 14px;border-radius:6px;">Recalcular reserva</span></div>
      ${dato("Total reserva", "ARS $ 156.400")}
      ${dato("Pagado", "ARS $ 0,00")}
      <div style="display:flex;justify-content:space-between;padding:10px 0;font-size:17px;color:${ROJO};"><span>Pendiente de pagar</span><b>ARS $ 156.400</b></div>
      <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:10px;"><span style="border:1px solid #D4D4D8;border-radius:6px;padding:10px 16px;font-size:16px;">Solicitar cobro</span><span style="background:${ROJO};color:#fff;border-radius:6px;padding:10px 16px;font-size:16px;font-weight:600;">Cobrar reserva</span></div>
    </div>
  </div>
  <div style="display:flex;gap:30px;padding:26px 26px 0;border-bottom:1px solid ${LINEA};font-size:18px;color:#2B2B33;">
    ${["Historial", "Presupuestos", "Habitaciones y Huéspedes", "Archivos", "Pagos", "Facturación", "Tareas", "Programados", "Registro"].map((t, i) => `<span style="padding-bottom:14px;${i === 0 ? `border-bottom:3px solid ${ROJO};color:${INK};` : ""}">${t}</span>`).join("")}
  </div>
  <div style="padding:18px 26px;">
    ${conCheckin ? `
    <div style="border:1px solid ${LINEA};border-radius:10px;overflow:hidden;">
      <div style="display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid ${LINEA};">
        <span style="width:36px;height:36px;border-radius:50%;background:#2ECC71;display:flex;align-items:center;justify-content:center;">${ic("Smartphone", 18, "#fff")}</span>
        <div><div style="font-size:18px;">Web Check In</div><div style="font-size:15px;color:${GRIS};">lunes, 21 de septiembre de 2026 18:42 · <b>hace 1 día</b></div></div>
      </div>
      <div style="padding:14px 18px;font-size:17px;"><b>Web Check-In:</b> El web-checkin fue realizado con éxito.</div>
      <div style="display:flex;gap:18px;padding:0 18px 18px;">
        ${[["Huésped 1", "Martina Sosa", "35.123.456", "14/03/1991"], ["Huésped 2", "Tomás Acuña", "33.987.210", "02/08/1989"]].map(([h, n, d, f]) => `
        <div style="width:380px;border:1px solid #E4E4E7;border-radius:8px;padding:14px 16px;font-size:15.5px;line-height:1.9;">
          <div style="display:flex;justify-content:space-between;font-size:17px;font-weight:600;border-bottom:1px solid ${LINEA};padding-bottom:6px;margin-bottom:6px;"><span>${h}</span><span>Adulto</span></div>
          <div style="display:flex;justify-content:space-between;"><b>Nombre y Apellido:</b><span>${n}</span></div>
          <div style="display:flex;justify-content:space-between;"><b>País:</b><span>Argentina</span></div>
          <div style="display:flex;justify-content:space-between;"><b>Tipo de Documento:</b><span>DNI</span></div>
          <div style="display:flex;justify-content:space-between;"><b>Número de Documento:</b><span>${d}</span></div>
          <div style="display:flex;justify-content:space-between;"><b>Fecha de Nacimiento:</b><span>${f}</span></div>
        </div>`).join("")}
      </div>
    </div>` : `
    <div style="border:1px solid ${LINEA};border-radius:10px;padding:14px 16px;display:flex;align-items:center;gap:14px;">
      <span style="width:36px;height:36px;border-radius:50%;background:#2C6ED8;display:flex;align-items:center;justify-content:center;">${ic("Mail", 18, "#fff")}</span>
      <div><div style="font-size:18px;">Link de Web Check-in enviado</div><div style="font-size:15px;color:${GRIS};">lunes, 21 de septiembre de 2026 10:05 · a martina.sosa@correo.com</div></div>
    </div>`}
  </div>`, true);

export const fichaAntes = ficha(false);
export const fichaCheckin = ficha(true);

// ── Webcheckin (pantalla del PMS) ──────────────────────────────────────────
const persona = ([n, f]) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid ${LINEA};">
  <div><div style="font-size:17px;font-weight:600;display:flex;align-items:center;gap:10px;"><span style="width:9px;height:9px;border-radius:50%;background:#3A1F1F;"></span>${n}</div><div style="font-size:16px;color:#2B2B33;margin-top:3px;">${f}</div></div>${ic("ChevronRight", 18, "#555")}</div>`;
const caja = (estado, color, bg, lista) => `
  <div style="flex:1;border:1px solid #D4D4D8;border-radius:8px;padding:26px 26px 20px;">
    <div style="display:flex;align-items:center;gap:10px;font-size:20px;font-weight:600;">Web Check-In de Hoy <span style="background:${bg};color:${color};font-size:13px;font-weight:700;padding:4px 8px;border-radius:4px;">${estado}</span></div>
    <div style="margin-top:12px;">${lista.map(persona).join("")}</div>
    <div style="display:flex;justify-content:flex-end;gap:8px;color:${ROJO};font-weight:700;font-size:17px;margin-top:16px;">VER TODO ${ic("ArrowRight", 18, ROJO)}</div>
  </div>`;
export const wci = capa("top:0;left:200px;right:0;height:1080px;background:#F4F4F5;box-shadow:-20px 0 60px rgba(0,0,23,.18);", `
  <div style="display:flex;align-items:center;gap:16px;padding:14px 26px;background:#fff;">
    <span style="width:48px;height:48px;border-radius:50%;background:${FONDO};display:flex;align-items:center;justify-content:center;">${ic("X", 20, INK)}</span>
    <span style="font-size:26px;">Webcheckin</span>
  </div>
  <div style="margin:22px 26px;background:#fff;border-radius:8px;padding:24px;display:flex;gap:24px;">
    ${caja("PENDIENTES", "#0B7DB8", "#E1F3FB", [["Luna Hernán", "22/09/26 → 25/09/26"], ["Castro Valeria", "22/09/26 → 25/09/26"], ["Ovalle Renata", "22/09/26 → 24/09/26"]])}
    ${caja("✓ COMPLETOS", "#1F8A5B", "#E4F4EC", [["Martina Sosa", "22/09/26 → 24/09/26"], ["Ferreyra Camila", "22/09/26 → 25/09/26"], ["Bidegain Tomás", "22/09/26 → 25/09/26"]])}
  </div>
  <div style="margin:0 26px;font-size:19px;font-weight:600;">Configuración Avanzada</div>
  <div style="margin:14px 26px;background:#fff;border-radius:8px;padding:24px;display:flex;align-items:center;gap:20px;font-size:24px;">${ic("Settings", 26, INK)}Configuración<span style="flex:1"></span>${ic("ChevronRight", 24, INK)}</div>`, true);

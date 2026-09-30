// ⚠️ MOTOR DE RESERVAS RECREADO (30/09/2026).
//   - Promociones, Vouchers y Anuncios + «¿Qué quieres crear?»: transcritos de la grabación del
//     PMS real que se pasó (jams/grab-094706, seg. 37–47). El formulario de Código promocional
//     NO está en la grabación: se armó con los campos que la propia lista muestra (Tipo, Activa,
//     Venta, Estadía) y el estilo de los cajones reales.
//   - El sitio del hotel con el motor: Diseño (30/09) «el motor de reservas te abre el motor en el
//     sitio web del hotel». La grabación no llega a mostrarlo (queda «Cargando…»): se sigue la
//     estructura de `02.C` del sistema de diseño (logo espaciado, fila de fotos, «¡Reservá ahora!»,
//     buscador Llegada · Salida · Huéspedes · Código promocional · Ver tarifas, vouchers) y se
//     completan resultados, datos del huésped y confirmación con la misma estética. Autorizado por
//     «con la información que ya tenés podés recrear todo lo que falta».
// Datos ficticios y coherentes con el `11`: Doble Superior a 220 + 234 USD el 23 y 24/09, código
// ESCAPADA15 (−15 %), huésped Julieta Arce. Fotos: recortes sin personas de public/fotos.

import { ic } from "./iconos.mjs";
import { IMG, INK, GRIS, GRIS2, LINEA, BORDE, FONDO, ROJO, ROJO_OSC, pill, boton, campo, check, toggle, cajon, cabeceraCajon, poner, panel, toast } from "./channel.mjs";

// ─────────────────────────────────────────────────────────────────────────────
// PROMOCIONES, VOUCHERS Y ANUNCIOS (PMS real)
// ─────────────────────────────────────────────────────────────────────────────
const PROMOS = [
  ["Reserva anticipada −10 %", "50044", "Automática", "Siempre", "Siempre", "−10 %"],
  ["Estadía larga 5x4 · Invierno", "50043", "Automática", "01/06/2026 → 31/08/2026", "01/07/2026 → 30/09/2026", "1 noche gratis"],
];
const filaPromo = ([n, id, tipo, venta, estadia, benef], nueva = false) => `
  <div ${nueva ? 'data-fila="nueva"' : ""} style="display:grid;grid-template-columns:40px 2.3fr .6fr 1.1fr .8fr 1fr 1.7fr 1.7fr 1fr 1fr;align-items:center;height:78px;padding:0 20px;border-bottom:1px solid ${LINEA};font-size:17px;${nueva ? "background:#FFFBEA;" : ""}">
    ${ic("GripVertical", 18, GRIS2)}
    <span style="display:flex;flex-direction:column;gap:3px;"><span style="font-weight:600;display:flex;align-items:center;gap:8px;">${n} ${ic("Info", 16, GRIS2)}</span><span style="font-size:14px;color:${GRIS2};display:flex;align-items:center;gap:5px;">#${id} ${ic("Copy", 13, GRIS2)}</span></span>
    ${ic("Copy", 19, GRIS)}
    <span>${tipo === "Código" ? pill(`${ic("TicketPercent", 14, "#6B35C9")}Código`, "#F1EBFD", "#6B35C9", "font-size:14px;border-radius:6px;") : pill(`${ic("Tag", 14, "#C2185B")}Automática`, "#FDE8EF", "#C2185B", "font-size:14px;border-radius:6px;")}</span>
    ${toggle(true)}
    <span>${pill(`${ic("CircleCheck", 14, "#176A46")}Vigente`, "#E4F4EC", "#176A46", "font-size:14px;")}</span>
    <span>${venta}</span><span style="display:flex;align-items:center;gap:8px;">${estadia} ${ic("Info", 15, GRIS2)}</span>
    <span style="font-weight:600;">${benef}</span>
    <span style="display:flex;align-items:center;gap:6px;justify-content:flex-end;">Acciones ${ic("ChevronDown", 16, INK)}</span>
  </div>`;
export const promos = (conNueva = false) => panel(`
<div style="position:absolute;inset:0;padding:44px 64px 0 64px;box-sizing:border-box;font-family:var(--font-body);color:${INK};text-align:left;background:#fff;">
  <div style="display:flex;align-items:flex-start;">
    <div><div style="font-size:30px;">Promociones, Vouchers y Anuncios</div><div style="font-size:18px;color:${GRIS};margin-top:8px;">Configura descuentos, paquetes y anuncios de tu motor de reservas.</div></div>
    <span style="margin-left:auto;">${boton("Historial de creación", "History", { rojo: false })}</span>
  </div>
  <div style="display:flex;align-items:center;gap:12px;margin-top:28px;background:#EEF5FF;border:1px solid #CFE0FA;border-radius:8px;padding:14px 18px;font-size:17px;color:#1D5FC4;">${ic("Info", 19, "#1D5FC4")}Las promociones se evalúan de arriba hacia abajo: se aplica la primera que cumpla las condiciones.</div>
  <div style="display:flex;align-items:center;gap:10px;margin-top:22px;">
    <span style="width:330px;">${campo(`<span style="display:flex;align-items:center;gap:12px;">${ic("Search", 19, GRIS2)}Búsqueda rápida...</span>`, { ph: true })}</span>
    <span style="display:flex;align-items:center;gap:10px;background:${INK};color:#fff;border-radius:100px;padding:12px 18px;font-size:17px;">${ic("Tag", 17, "#fff")}Promos <span style="background:#fff;color:${INK};border-radius:100px;padding:1px 9px;font-size:14px;">${conNueva ? 3 : 2}</span></span>
    ${[["Ticket", "Vouchers", 0], ["Megaphone", "Anuncios", 3], ["Package", "Paquetes", 1]].map(([i, t, n]) => `<span style="display:flex;align-items:center;gap:10px;padding:12px 16px;font-size:17px;color:${INK};">${ic(i, 17, INK)}${t} <span style="background:${FONDO};border-radius:100px;padding:1px 9px;font-size:14px;color:${GRIS};">${n}</span></span>`).join("")}
    <span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:17px;">${ic("MessageSquare", 18, INK)}Enviar feedback</span>
    <span style="display:flex;align-items:center;gap:10px;background:#F6EAF6;border:1px solid #EBCFEA;border-radius:100px;padding:10px 18px;font-size:17px;">${ic("Sparkles", 18, "#8E3A9D")}Asistente y probador</span>
    <span data-btn="crear">${boton("Crear", "Plus", { oscuro: true })}</span>
  </div>
  <div style="margin-top:18px;border:1px solid ${BORDE};border-radius:10px;overflow:hidden;">
    <div style="display:grid;grid-template-columns:40px 2.3fr .6fr 1.1fr .8fr 1fr 1.7fr 1.7fr 1fr 1fr;align-items:center;height:60px;padding:0 20px;background:#FAFAFB;border-bottom:1px solid ${LINEA};font-size:16px;color:${GRIS};">
      <span></span><span>Nombre</span><span>Link</span><span>Tipo</span><span>Activa</span><span>Estado</span><span>Venta</span><span>Estadía</span><span>Beneficio</span><span style="text-align:right;">Acciones</span>
    </div>
    ${(conNueva ? [filaPromo(["Escapada de primavera", "50045", "Código", "21/09/2026 → 31/10/2026", "23/09/2026 → 30/11/2026", "−15 %"], true)] : []).join("")}
    ${PROMOS.map((p) => filaPromo(p)).join("")}
  </div>
</div>`);

// «¿Qué quieres crear?» — cajón real: Generar con IA, Desde cero, Plantillas.
const tarjetaTipo = (icono, bg, fg, t, d) => `<div style="flex:1;border:1px solid ${BORDE};border-radius:10px;padding:22px;display:flex;flex-direction:column;gap:10px;"><span style="width:50px;height:50px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:center;">${ic(icono, 24, fg)}</span><span style="font-size:19px;font-weight:600;margin-top:10px;">${t}</span><span style="font-size:16px;color:${GRIS};line-height:1.45;min-height:70px;">${d}</span><span style="font-size:17px;font-weight:600;color:${ROJO_OSC};display:flex;align-items:center;gap:6px;">Crear ${ic("ArrowRight", 17, ROJO_OSC)}</span></div>`;
const PLANTILLAS = [
  ["ShieldCheck", "Mejor tarifa garantizada", "Promueve las reservas directas ofreciendo beneficios exclusivos y reduce la dependencia de canales de venta externos."],
  ["Clock", "Reserva Anticipada", "Fomenta las reservas anticipadas, mejora la planificación de la ocupación y asegura ingresos con mayor previsibilidad."],
  ["Hourglass", "Último Minuto", "Ayuda a aumentar la ocupación en fechas próximas, atrayendo a huéspedes que deciden reservar a último momento."],
  ["Moon", "Noche gratis (3x2)", "Incentiva estadías más largas mediante noches bonificadas."],
  ["TicketPercent", "Código Promocional", "Permite aplicar beneficios exclusivos a campañas o segmentos específicos."],
  ["MapPin", "Promoción para Residentes", "Ofrece condiciones especiales a huéspedes de un mercado determinado."],
  ["UserCheck", "Beneficio para Usuario Registrado", "Ofrece beneficios exclusivos a usuarios registrados y compite con los descuentos de las OTAs."],
  ["CalendarRange", "Estadía larga", "Motiva a los huéspedes a permanecer más noches ofreciendo beneficios por estadías largas."],
];
const plantilla = ([i, t, d], sel) => `<div ${t === "Código Promocional" ? 'data-plantilla="codigo"' : ""} style="display:flex;align-items:center;gap:18px;border:1px solid ${sel ? "#F3B7B9" : BORDE};border-radius:10px;padding:18px 20px;${sel ? "background:#FFF7F7;" : ""}"><span style="width:42px;height:42px;border-radius:9px;background:#FDE8EF;display:flex;align-items:center;justify-content:center;flex:none;">${ic(i, 21, "#C2185B")}</span><span style="flex:1;display:flex;flex-direction:column;gap:5px;"><span style="font-size:18px;font-weight:600;">${t}</span><span style="font-size:15px;color:${GRIS};line-height:1.4;">${d}</span></span>${ic("ArrowRight", 19, GRIS)}</div>`;

/** vista 'arriba' (IA + desde cero) o 'plantillas' (scrolleado a las plantillas de promos). */
export const queCrear = (vista) => poner(cajon("mo-quecrear", 490, cabeceraCajon("¿Qué quieres crear?", "", `<span style="display:flex;align-items:center;gap:10px;font-size:18px;">${ic("MessageCircle", 19, INK)}Enviar feedback</span>`), `
  <div style="padding:${vista === "arriba" ? "26px" : "22px"} 34px 0 34px;display:flex;flex-direction:column;gap:${vista === "arriba" ? 30 : 16}px;">
  ${vista === "arriba" ? `
    <div style="border:1px solid ${BORDE};border-radius:12px;padding:22px 24px;background:linear-gradient(180deg,#fff,#FCFAFF);">
      <div style="display:flex;align-items:center;gap:12px;font-size:16px;font-weight:700;letter-spacing:.05em;">${`<span style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#8E3A9D,#5B3BD8);display:flex;align-items:center;justify-content:center;">${ic("Sparkles", 16, "#fff")}</span>`}GENERAR CON IA</div>
      <div style="font-size:17px;color:${GRIS};margin-top:10px;">Describila en una frase y la IA arma el borrador. Luego podrás revisar y ajustar lo que necesites antes de guardar.</div>
      <div style="display:flex;gap:10px;margin-top:16px;font-size:17px;">${[["Tag", "Promoción", 1], ["Ticket", "Voucher"], ["Megaphone", "Anuncio"], ["Package", "Paquete"]].map(([i, t, on]) => `<span style="display:flex;align-items:center;gap:9px;padding:9px 16px;border-radius:100px;${on ? `background:${INK};color:#fff;` : ""}">${ic(i, 17, on ? "#fff" : INK)}${t}</span>`).join("")}</div>
      <div style="display:flex;align-items:center;margin-top:16px;border:1px solid ${BORDE};border-radius:9px;padding:16px 18px;font-size:17px;color:${GRIS2};">Ej: 15% de descuento en estadías de 3 noches o más<span style="margin-left:auto;display:flex;align-items:center;gap:14px;">0/1000 ${ic("ArrowUp", 18, GRIS2)}</span></div>
    </div>
    <div><div style="font-size:15px;font-weight:700;letter-spacing:.05em;color:${GRIS};">DESDE CERO</div><div style="font-size:17px;color:${GRIS};margin-top:6px;">Empieza con todo vacío y configúralo a tu medida.</div>
      <div style="display:flex;gap:16px;margin-top:16px;">
        ${tarjetaTipo("Tag", "#FDE8EF", "#C2185B", "Promoción", "Aplica descuentos, recargos o beneficios para incentivar las reservas.")}
        ${tarjetaTipo("Ticket", "#ECEBFD", "#4F46E5", "Voucher", "Ofrece servicios o experiencias para comprar y canjear posteriormente.")}
        ${tarjetaTipo("Megaphone", "#FEF3E2", "#D97706", "Anuncio", "Comunica novedades, eventos o información relevante para tus huéspedes.")}
        ${tarjetaTipo("Package", "#E6F6EC", "#15803D", "Paquete", "Combina estadía y servicios en una sola oferta.")}
      </div></div>
    <div><div style="font-size:15px;font-weight:700;letter-spacing:.05em;color:${GRIS};">PLANTILLAS LISTAS PARA USAR</div><div style="font-size:17px;color:${GRIS};margin-top:6px;">Empieza con una base preconfigurada y ajústala según tus preferencias.</div><div style="margin-top:16px;"><div style="display:flex;gap:10px;font-size:17px;">${[["Tag", "Promos", 10, 1], ["Ticket", "Vouchers", 4], ["Megaphone", "Anuncios", 2]].map(([i, t, n, on]) => `<span style="display:flex;align-items:center;gap:9px;padding:10px 16px;border-radius:100px;${on ? `background:${INK};color:#fff;` : `background:${FONDO};`}">${ic(i, 17, on ? "#fff" : INK)}${t} <span style="font-size:14px;opacity:.75;">${n}</span></span>`).join("")}</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px;">${PLANTILLAS.slice(0, 4).map((p) => plantilla(p, false)).join("")}</div></div>` : `
    <div><div style="font-size:15px;font-weight:700;letter-spacing:.05em;color:${GRIS};">PLANTILLAS LISTAS PARA USAR</div><div style="font-size:17px;color:${GRIS};margin-top:6px;">Empieza con una base preconfigurada y ajústala según tus preferencias.</div></div>
    <div style="display:flex;gap:10px;font-size:17px;">${[["Tag", "Promos", 10, 1], ["Ticket", "Vouchers", 4], ["Megaphone", "Anuncios", 2]].map(([i, t, n, on]) => `<span style="display:flex;align-items:center;gap:9px;padding:10px 16px;border-radius:100px;${on ? `background:${INK};color:#fff;` : `background:${FONDO};`}">${ic(i, 17, on ? "#fff" : INK)}${t} <span style="font-size:14px;opacity:.75;">${n}</span></span>`).join("")}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">${PLANTILLAS.map((p) => plantilla(p, false)).join("")}</div>`}
  </div>`));

// Formulario de Código promocional (recreado: la grabación no lo abre).
const bloque = (t, html) => `<div style="border:1px solid ${BORDE};border-radius:12px;padding:24px 26px;display:flex;flex-direction:column;gap:18px;"><span style="font-size:20px;font-weight:600;">${t}</span>${html}</div>`;
const par = (l, html) => `<div style="display:flex;flex-direction:column;gap:8px;flex:1;"><span style="font-size:16px;color:${GRIS};">${l}</span>${html}</div>`;
export const formCodigo = () => poner(cajon("mo-codigo", 490, cabeceraCajon("Nueva promoción", "Plantilla · Código Promocional"), `
  <div style="padding:26px 34px 0 34px;display:flex;flex-direction:column;gap:20px;">
    ${bloque("Datos de la promoción", `
      <div style="display:flex;gap:18px;">${par("Nombre", campo("Escapada de primavera"))}${par("Código", campo(`<b style="letter-spacing:.08em;">ESCAPADA15</b>`, { foco: true }))}</div>
      <div style="display:flex;gap:18px;">${par("Beneficio", campo("Descuento porcentual", { sel: true }))}${par("Valor", campo("15 %"))}</div>`)}
    ${bloque("Vigencia", `
      <div style="display:flex;gap:18px;">${par("Venta (cuándo se puede reservar)", campo("21/09/2026 → 31/10/2026", { cal: true }))}${par("Estadía (fechas de alojamiento)", campo("23/09/2026 → 30/11/2026", { cal: true }))}</div>`)}
    ${bloque("Dónde aplica", `
      <div style="display:flex;flex-wrap:wrap;gap:12px;">${["Doble Superior", "Suite", "Clásica"].map((t) => `<span style="display:flex;align-items:center;gap:12px;border:1px solid #F3B7B9;background:#FFF7F7;border-radius:6px;padding:14px 18px;font-size:17px;">${check(true)}${t}</span>`).join("")}</div>
      <div style="display:flex;align-items:center;gap:14px;font-size:17px;">${toggle(true)}<span>Activa en el motor de reservas</span></div>`)}
  </div>`, `<span style="font-size:18px;">Cancelar</span><span data-btn="guardar">${boton("Guardar promoción", "Check", { oscuro: true })}</span>`));
export const toastPromo = () => toast("Promoción «Escapada de primavera» creada y activa en tu motor");

// ─────────────────────────────────────────────────────────────────────────────
// SITIO DEL HOTEL CON EL MOTOR (pestaña nueva del navegador)
// ─────────────────────────────────────────────────────────────────────────────
const DORADO = "#A8906A", DORADO_OSC = "#8C7552", CREMA = "#F7F4EE";
const navegador = (url, cuerpo) => `
<div class="det-capa" style="position:fixed;inset:0;z-index:9800;background:#DEE1E6;font-family:var(--font-body);color:${INK};display:flex;flex-direction:column;">
  <div style="flex:none;height:44px;display:flex;align-items:flex-end;padding:0 12px;gap:4px;">
    <span style="display:flex;align-items:center;gap:10px;height:36px;padding:0 14px;border-radius:10px 10px 0 0;font-size:14px;color:${GRIS};"><span style="width:16px;height:16px;border-radius:4px;background:#0A0A0A;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">P</span>PMS · Pxsol</span>
    <span style="display:flex;align-items:center;gap:10px;height:36px;width:300px;padding:0 14px;border-radius:10px 10px 0 0;background:#fff;font-size:14px;"><span style="width:16px;height:16px;border-radius:50%;background:${DORADO};"></span>Hotel Internacional · Reservá</span>
  </div>
  <div style="flex:none;height:50px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 18px;border-bottom:1px solid ${LINEA};">
    ${ic("ArrowLeft", 18, GRIS)}${ic("ArrowRight", 18, "#C4C4CC")}${ic("RotateCw", 17, GRIS)}
    <span style="flex:1;display:flex;align-items:center;gap:10px;height:34px;border-radius:100px;background:#F1F3F4;padding:0 16px;font-size:15px;color:${GRIS};">${ic("Lock", 14, GRIS)}<span style="color:${INK};">${url}</span></span>
  </div>
  <div style="flex:1;min-height:0;overflow:hidden;background:#fff;position:relative;">${cuerpo}</div>
</div>`;
const cabeceraSitio = `
  <div style="display:flex;align-items:center;height:110px;padding:0 60px;border-bottom:1px solid #EFEAE0;background:#fff;">
    <span style="font-size:15px;color:${GRIS};display:flex;gap:34px;">${["Habitaciones", "Servicios", "Promociones", "Galería", "Contacto"].map((t) => `<span>${t}</span>`).join("")}</span>
    <span style="position:absolute;left:50%;transform:translateX(-50%);text-align:center;"><div style="font-family:Georgia,'Times New Roman',serif;font-size:32px;letter-spacing:.32em;color:${DORADO_OSC};">HOTEL INTERNACIONAL</div><div style="font-size:12px;letter-spacing:.5em;color:${DORADO};margin-top:4px;">★ ★ ★ ★</div></span>
    <span style="margin-left:auto;display:flex;align-items:center;gap:26px;font-size:15px;color:${GRIS};"><span>USD $ ▾</span><span style="display:flex;align-items:center;gap:8px;">${ic("User", 16, GRIS)}Iniciar sesión</span></span>
  </div>`;
const campoMotor = (l, v, icono, foco = false, extra = "") => `<div style="flex:1;display:flex;align-items:center;justify-content:space-between;padding:0 22px;height:78px;border-right:1px solid #EFEAE0;${foco ? `box-shadow:inset 0 -3px 0 ${DORADO};` : ""}${extra}"><span style="display:flex;flex-direction:column;gap:6px;"><span style="font-size:13px;color:${GRIS2};letter-spacing:.03em;">${l}</span><span style="font-size:19px;color:${v === "—" ? GRIS2 : INK};font-weight:${v === "—" ? 400 : 600};">${v}</span></span>${ic(icono, 20, GRIS2)}</div>`;
const buscador = (lleno) => `
  <div data-zona="buscador" style="display:flex;align-items:center;background:#fff;border-radius:12px;box-shadow:0 8px 32px rgba(60,40,10,.14);overflow:hidden;width:1320px;">
    ${campoMotor("Llegada", lleno ? "mié. 23/09/2026" : "lun. 21/09/2026", "CalendarDays")}
    ${campoMotor("Salida", lleno ? "vie. 25/09/2026" : "mar. 22/09/2026", "CalendarDays")}
    ${campoMotor("Huéspedes", lleno ? "2 adultos · 1 habitación" : "2 adultos · 1 habitación", "Users")}
    ${campoMotor("Código promocional", lleno ? "ESCAPADA15" : "—", "TicketPercent", lleno)}
    <span data-btn="tarifas" style="flex:none;display:flex;align-items:center;gap:10px;margin:0 14px;height:56px;padding:0 28px;border-radius:8px;background:${DORADO};color:#fff;font-size:18px;font-weight:600;">Ver tarifas ${ic("Search", 18, "#fff")}</span>
  </div>`;
const VOUCHERS = [["Desayuno de autor", "hab-suite", "USD 18"], ["Late check-out hasta las 14 h", "hab-superior", "USD 25"], ["Cena para dos en el restaurante", "lobby", "USD 60"]];

export const sitio = (lleno = false) => poner(navegador("www.hoteldemo.com.ar/reservar", `
  ${cabeceraSitio}
  <div style="display:grid;grid-template-columns:1.25fr 1fr 1fr .75fr;height:340px;gap:4px;">
    ${["hab-superior", "hab-suite", "hab-clasica", "lobby"].map((k) => `<div style="background:url('${IMG[k]}') center/cover;"></div>`).join("")}
  </div>
  <div style="background:${CREMA};display:flex;flex-direction:column;align-items:center;padding:40px 0 38px;">
    <div style="font-family:Georgia,'Times New Roman',serif;font-size:44px;color:#3B3226;">¡Reservá ahora!</div>
    <div style="font-size:18px;color:${GRIS};margin:10px 0 28px;">El mejor precio, sólo en nuestro sitio oficial, garantizado.</div>
    ${buscador(lleno)}
  </div>
  <div style="padding:36px 300px 0;">
    <div style="text-align:center;font-size:20px;font-weight:600;color:#3B3226;">Vouchers seleccionados especialmente para vos</div>
    <div style="display:flex;gap:26px;margin-top:22px;">${VOUCHERS.map(([t, k, p]) => `<div style="flex:1;border-radius:10px;overflow:hidden;border:1px solid #EFEAE0;"><div style="height:120px;background:url('${IMG[k]}') center/cover;"></div><div style="display:flex;align-items:center;padding:16px 18px;font-size:16px;"><b style="font-weight:600;">${t}</b><span style="margin-left:auto;color:${DORADO_OSC};font-weight:600;">${p}</span></div></div>`).join("")}</div>
  </div>`));

const pasos = (n) => `<div style="display:flex;align-items:center;justify-content:center;gap:18px;font-size:16px;color:${GRIS};padding:26px 0 8px;">${["Habitaciones", "Tus datos", "Confirmación"].map((t, i) => `<span style="display:flex;align-items:center;gap:10px;${i + 1 === n ? `color:${INK};font-weight:600;` : ""}"><span style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;${i + 1 <= n ? `background:${DORADO};color:#fff;` : "border:1px solid #D8D0C2;"}">${i + 1 < n ? ic("Check", 15, "#fff", 3) : i + 1}</span>${t}</span>${i < 2 ? `<span style="width:80px;height:1px;background:#D8D0C2;"></span>` : ""}`).join("")}</div>`;
const resumenBusqueda = `<div style="display:flex;align-items:center;gap:26px;margin:14px auto 0;width:1320px;background:${CREMA};border-radius:10px;padding:16px 24px;font-size:17px;color:#3B3226;">${ic("CalendarDays", 18, DORADO_OSC)}mié. 23/09 → vie. 25/09 · 2 noches<span style="color:#D8D0C2;">|</span>${ic("Users", 18, DORADO_OSC)}2 adultos<span style="margin-left:auto;">${pill(`${ic("TicketPercent", 15, "#176A46")}ESCAPADA15 aplicado · −15 %`, "#E4F4EC", "#176A46", "font-size:15px;")}</span></div>`;
const HABS = [
  ["hab-superior", "Doble Superior", "Cama queen, vista a la ciudad · 28 m²", ["Wifi", "Coffee", "Tv", "Snowflake"], [["Flexible · Desayuno incluido", "Cancelación gratis hasta 48 h antes", "454,00", "385,90"], ["No reembolsable", "Pago total al reservar", "408,60", "347,31"]]],
  ["hab-suite", "Suite", "Living independiente y bañera · 42 m²", ["Wifi", "Coffee", "Bath", "Tv"], [["Flexible · Desayuno incluido", "Cancelación gratis hasta 48 h antes", "650,00", "552,50"]]],
];
const tarifaFila = ([t, d, antes, ahora], i, habI) => `<div style="display:flex;align-items:center;gap:22px;padding:18px 0;border-top:1px solid #EFEAE0;"><div style="flex:1;"><div style="font-size:18px;font-weight:600;">${t}</div><div style="font-size:15px;color:${i === 0 ? "#176A46" : GRIS};margin-top:4px;">${d}</div></div><div style="text-align:right;"><div style="font-size:15px;color:${GRIS2};text-decoration:line-through;">USD ${antes}</div><div style="font-size:24px;font-weight:700;color:#3B3226;">USD ${ahora}</div><div style="font-size:13px;color:${GRIS2};">total 2 noches · impuestos incluidos</div></div><span ${habI === 0 && i === 0 ? 'data-btn="reservar"' : ""} style="display:flex;align-items:center;height:52px;padding:0 26px;border-radius:8px;background:${habI === 0 && i === 0 ? DORADO : "#fff"};color:${habI === 0 && i === 0 ? "#fff" : DORADO_OSC};border:1px solid ${DORADO};font-size:17px;font-weight:600;">Reservar</span></div>`;
export const resultados = () => poner(navegador("www.hoteldemo.com.ar/reservar?llegada=23-09-2026&salida=25-09-2026&codigo=ESCAPADA15", `
  ${cabeceraSitio}${pasos(1)}${resumenBusqueda}
  <div style="width:1320px;margin:22px auto 0;display:flex;flex-direction:column;gap:22px;">
    ${HABS.map(([k, n, d, ams, tarifas], hi) => `
    <div ${hi === 0 ? 'data-hab="superior"' : ""} style="display:flex;border:1px solid #EFEAE0;border-radius:14px;overflow:hidden;background:#fff;">
      <div style="width:400px;flex:none;background:url('${IMG[k]}') center/cover;"></div>
      <div style="flex:1;padding:22px 30px 6px;">
        <div style="display:flex;align-items:center;"><span style="font-family:Georgia,serif;font-size:28px;color:#3B3226;">${n}</span><span style="margin-left:auto;">${hi === 0 ? pill("¡Quedan 2!", "#FDE8E8", ROJO, "font-size:14px;") : ""}</span></div>
        <div style="display:flex;align-items:center;gap:18px;font-size:16px;color:${GRIS};margin:8px 0 12px;">${d}<span style="display:flex;gap:12px;">${ams.map((a) => ic(a, 18, DORADO_OSC)).join("")}</span></div>
        ${tarifas.map((t, i) => tarifaFila(t, i, hi)).join("")}
      </div>
    </div>`).join("")}
  </div>`));

export const checkout = () => poner(navegador("www.hoteldemo.com.ar/reservar/datos", `
  ${cabeceraSitio}${pasos(2)}
  <div style="width:1320px;margin:22px auto 0;display:flex;gap:26px;align-items:flex-start;">
    <div style="flex:1;display:flex;flex-direction:column;gap:20px;">
      <div style="border:1px solid #EFEAE0;border-radius:14px;padding:26px 30px;display:flex;flex-direction:column;gap:18px;">
        <span style="font-family:Georgia,serif;font-size:24px;color:#3B3226;">Tus datos</span>
        <div style="display:flex;gap:16px;">${par("Nombre", campo("Julieta"))}${par("Apellido", campo("Arce"))}</div>
        <div style="display:flex;gap:16px;">${par("Email", campo("julieta.arce@example.com"))}${par("Teléfono", campo("+54 9 11 5555-0142"))}</div>
      </div>
      <div style="border:1px solid #EFEAE0;border-radius:14px;padding:26px 30px;display:flex;flex-direction:column;gap:18px;">
        <span style="font-family:Georgia,serif;font-size:24px;color:#3B3226;">Pago</span>
        <div style="display:flex;gap:16px;">${par("Número de tarjeta", campo(`<span style="display:flex;align-items:center;gap:12px;">${ic("CreditCard", 19, GRIS)}4242 4242 4242 4242</span>`))}${par("Vencimiento", campo("08/29"))}${par("CVV", campo("•••"))}</div>
        <div style="display:flex;align-items:center;gap:10px;font-size:15px;color:${GRIS};">${ic("Lock", 15, "#176A46")}Pago seguro · tus datos viajan cifrados</div>
      </div>
    </div>
    <div data-zona="resumen" style="width:470px;flex:none;border:1px solid #EFEAE0;border-radius:14px;overflow:hidden;">
      <div style="height:150px;background:url('${IMG["hab-superior"]}') center/cover;"></div>
      <div style="padding:22px 26px;display:flex;flex-direction:column;gap:12px;font-size:17px;">
        <span style="font-family:Georgia,serif;font-size:24px;color:#3B3226;">Doble Superior</span>
        <span style="color:${GRIS};">Flexible · Desayuno incluido</span>
        <span style="color:${GRIS};">mié. 23/09 → vie. 25/09 · 2 noches · 2 adultos</span>
        <div style="height:1px;background:#EFEAE0;margin:6px 0;"></div>
        <div style="display:flex;"><span>Subtotal</span><span style="margin-left:auto;">USD 454,00</span></div>
        <div style="display:flex;color:#176A46;"><span>Código ESCAPADA15</span><span style="margin-left:auto;">− USD 68,10</span></div>
        <div style="display:flex;font-size:22px;font-weight:700;margin-top:6px;"><span>Total</span><span style="margin-left:auto;">USD 385,90</span></div>
        <span data-btn="confirmar" style="display:flex;align-items:center;justify-content:center;gap:10px;height:58px;border-radius:8px;background:${DORADO};color:#fff;font-size:18px;font-weight:600;margin-top:8px;">${ic("Lock", 17, "#fff")}Confirmar y pagar</span>
      </div>
    </div>
  </div>`));

export const confirmada = () => poner(navegador("www.hoteldemo.com.ar/reservar/confirmacion", `
  ${cabeceraSitio}${pasos(3)}
  <div style="width:900px;margin:40px auto 0;border:1px solid #EFEAE0;border-radius:16px;padding:48px 60px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;">
    <span style="width:84px;height:84px;border-radius:50%;background:#E4F4EC;display:flex;align-items:center;justify-content:center;">${ic("Check", 44, "#176A46", 2.6)}</span>
    <span style="font-family:Georgia,serif;font-size:40px;color:#3B3226;margin-top:8px;">¡Tu reserva está confirmada!</span>
    <span style="font-size:19px;color:${GRIS};">Reserva <b style="color:${INK};">N.º 11952410</b> · te enviamos el detalle a julieta.arce@example.com</span>
    <div style="display:flex;gap:40px;margin-top:22px;font-size:17px;color:${GRIS};">
      <span><div style="font-size:14px;">Llegada</div><b style="color:${INK};font-size:19px;">mié. 23/09/2026</b></span>
      <span><div style="font-size:14px;">Salida</div><b style="color:${INK};font-size:19px;">vie. 25/09/2026</b></span>
      <span><div style="font-size:14px;">Habitación</div><b style="color:${INK};font-size:19px;">Doble Superior</b></span>
      <span><div style="font-size:14px;">Total pagado</div><b style="color:${INK};font-size:19px;">USD 385,90</b></span>
    </div>
  </div>`));

/** En la lista real de Reservas del 11: suma arriba la reserva que entró por el motor. */
export const reservaNueva = () => `(() => {
  document.querySelectorAll('.det-capa').forEach((e) => e.remove());
  const celda = [...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && e.textContent.trim() === '11912509');
  if (!celda) throw new Error('no encontré la primera reserva');
  let fila = celda; while (fila.parentElement && fila.getBoundingClientRect().width < 1500) fila = fila.parentElement;
  const nueva = fila.cloneNode(true);
  const mapa = { '11912509': '11952410', 'Camila': 'Julieta', 'Ferreyra': 'Arce', '15/09/2026': '23/09/2026', '17/09/2026': '25/09/2026', 'Desconocido': 'Motor web' };
  const w = document.createTreeWalker(nueva, NodeFilter.SHOW_TEXT); const ts = []; while (w.nextNode()) ts.push(w.currentNode);
  for (const t of ts) { const s = t.textContent.trim(); if (mapa[s]) t.textContent = t.textContent.replace(s, mapa[s]); }
  nueva.style.background = '#FFFBEA';
  nueva.setAttribute('data-fila', 'nueva');
  fila.parentElement.insertBefore(nueva, fila);
  return true;
})()`;
export const toastReserva = () => toast("Nueva reserva desde tu motor · Julieta Arce · USD 385,90");

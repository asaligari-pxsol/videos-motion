// ⚠️ WEBSITE EDITOR RECREADO — transcrito del Jam 8ee0e5a2 (30/09/2026). El editor abre en su
// propia ventana, así que se recrea a pantalla completa (1920×1080) encima de todo: barra de
// herramientas, barra de página, lista de bloques, lienzo con la vista previa del sitio y sus
// paneles (Administrador de diseño, Agregar sección, Configuraciones de la página, Asistente IA).
// Estructura, textos de la interfaz y estilos: los del Jam, escalados ×1.29.
// ⚠️ El sitio del Jam es el de un hotel real (fotos, textos, dominio y reseñas): NO se usa nada.
// El sitio de la vista previa es el del hotel demo (Hotel Internacional · hoteldemo.com.ar),
// con textos propios y las fotos de hotel que ya usa este repo (public/fotos, generadas para la
// serie). Las reseñas son ficticias.
// También limpia los textos del `11` que quedaron del hotel real en MyLinks y Redes (op «limpiar»).

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ic } from "./iconos.mjs";

const INK = "#0A0A0A", GRIS = "#55555C", GRIS2 = "#8A8A93", LINEA = "#ECECF1", BORDE = "#E4E4E7", FONDO = "#F4F4F5", ROJO = "#C8102E";
const AZUL = "#2563EB", NARANJA = "#F59E0B", VIOLETA = "#A855F7";
const foto = (n) => `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", "fotos", `${n}.jpg`)).toString("base64")}`;
const F = { hero: foto("llegada"), hab: foto("desayuno"), esp: foto("housekeeping"), rec: foto("recepcionista") };

// ── El sitio del hotel (vista previa del lienzo, al 72 %) ────────────────────
const NAV = ["Inicio", "Habitaciones", "Servicios", "Promociones", "Experiencias", "Restaurante", "Espacios", "Contacto"];
const logo = (c = INK, s = 1) => `<div style="display:flex;flex-direction:column;align-items:center;line-height:1;color:${c};"><span style="font-size:${8 * s}px;letter-spacing:.2em;">HOTEL</span><span style="font-size:${15 * s}px;letter-spacing:.06em;font-weight:500;">INTERNACIONAL</span><span style="font-size:${7 * s}px;letter-spacing:.3em;margin-top:2px;">— BOUTIQUE —</span></div>`;
const RESENAS = [
  ["98", "Camila", "Argentina · Córdoba", "«La atención del equipo fue impecable desde la reserva hasta el check-out.»"],
  ["95", "Tomás", "Argentina · Rosario", "«Habitación cómoda, desayuno riquísimo y todo a pocas cuadras.»"],
  ["92", "Renata", "Chile · Santiago", "«Volvería sin dudar. Nos ayudaron con cada consulta que tuvimos.»"],
];
const sitioContenido = (titulo2, texto2, resaltar) => `
  <div style="height:40px;background:#8C8A84;display:flex;align-items:center;justify-content:flex-end;padding:0 20px;"><span style="font-size:12px;color:#fff;border:1px solid rgba(255,255,255,.5);border-radius:100px;padding:4px 12px;display:flex;align-items:center;gap:6px;">${ic("User", 12, "#fff")}Iniciar sesión</span></div>
  <div style="height:64px;background:#fff;display:flex;align-items:center;padding:0 38px;gap:40px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
    ${logo()}<div style="flex:1;display:flex;justify-content:center;gap:34px;font-size:14px;color:#2B2B33;">${NAV.map((n) => `<span>${n}</span>`).join("")}</div>
  </div>
  <div style="position:relative;height:534px;background:url(${F.hero}) center/cover;">
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.45));"></div>
    <div style="position:absolute;left:18px;right:0;top:92px;height:54px;background:#fff;border-radius:100px 0 0 100px;display:flex;align-items:center;padding-left:24px;font-size:12px;color:#2B2B33;">
      ${[["Check-in", "22 sept"], ["Check-out", "24 sept"], ["Viajeros", "2 adultos"]].map(([k, v]) => `<div style="flex:1;"><div style="font-size:10px;color:${GRIS2};">${k}</div><div style="margin-top:3px;">${v}</div></div>`).join("")}
      <div style="width:220px;height:30px;border:1px solid ${LINEA};border-radius:100px;display:flex;align-items:center;padding:0 12px;color:${GRIS2};margin-right:10px;">Código promocional</div>
      <div style="width:196px;height:54px;background:#4A4640;color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:600;border-radius:100px 0 0 100px;">${ic("Search", 14, "#fff")}Buscar</div>
    </div>
    <div style="position:absolute;left:0;right:0;top:236px;text-align:center;color:#fff;">
      <div style="font-size:12px;letter-spacing:.3em;">BOUTIQUE HOTEL</div>
      <div style="font-size:52px;font-weight:600;letter-spacing:-.02em;margin-top:14px;">En el corazón de la ciudad</div>
      <div style="font-size:17px;line-height:1.6;margin:16px auto 0;width:560px;opacity:.95;">Un hotel boutique pensado para descansar y recorrer la ciudad a pie.</div>
    </div>
  </div>
  <div style="background:#fff;padding:36px 58px 60px;display:flex;gap:58px;">
    ${[[F.hab, titulo2, texto2, "Ver habitaciones", true], [F.esp, "Espacios", "Ambientes cálidos para que disfrutes tu estadía al máximo: lobby, terraza y un salón para tus reuniones.", "Ver espacios", false]].map(([img, t, d, b, sel]) => `
    <div style="flex:1;${sel && resaltar ? `outline:2px solid ${AZUL};outline-offset:10px;border-radius:2px;` : ""}">
      <div style="height:200px;background:url(${img}) center/cover;border-radius:4px;"></div>
      <div style="font-size:27px;font-weight:600;margin-top:24px;color:#2B2B33;">${t}</div>
      <div style="font-size:13.5px;line-height:1.7;color:${GRIS};margin-top:14px;min-height:92px;">${d}</div>
      <span style="display:inline-block;margin-top:14px;font-size:12px;border:1px solid #BDBDBD;border-radius:100px;padding:9px 24px;color:#2B2B33;">${b}</span>
    </div>`).join("")}
  </div>
  <div style="position:relative;height:0;"><span style="position:absolute;left:50%;top:-18px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:8px;background:${AZUL};color:#fff;font-size:16px;font-weight:600;border-radius:100px;padding:8px 20px;white-space:nowrap;">${ic("Plus", 17, "#fff")}Agregar sección en Página</span></div>
  <div style="background:#E9E8E4;padding:60px 36px 50px;text-align:center;">
    <div style="font-size:27px;font-weight:600;color:#2B2B33;">Qué opinan de nosotros</div>
    <div style="font-size:14px;color:${GRIS};margin-top:12px;">Lo que cuentan nuestros huéspedes sobre su estadía</div>
    <div style="display:flex;gap:22px;margin-top:34px;text-align:left;">
      ${RESENAS.map(([p, n, l, t]) => `<div style="flex:1;background:#fff;border-radius:8px;padding:22px;height:150px;box-sizing:border-box;"><div style="display:flex;align-items:center;gap:12px;"><span style="width:40px;height:40px;border-radius:50%;background:#55524C;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;">${p}</span><div><div style="font-size:14px;font-weight:600;">${n}</div><div style="font-size:11px;color:${GRIS2};">${l}</div></div></div><div style="font-size:13px;font-style:italic;line-height:1.55;color:#2B2B33;margin-top:14px;">${t}</div></div>`).join("")}
    </div>
  </div>`;

const TEXTO = "Con más de sesenta habitaciones en pleno centro, el Hotel Internacional combina calidez, confort y una ubicación ideal para recorrer la ciudad a pie, a pasos de la plaza principal.";
const TEXTO_NUEVO = "Un hotel boutique en pleno centro, con habitaciones cómodas, desayuno casero y un equipo que te recibe como en casa. Todo lo que querés visitar, a pocas cuadras.";

// ── Cromo del editor ─────────────────────────────────────────────────────────
const btn = (t, icono, activo = false, attr = "") => `<span ${attr} style="display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px;border-radius:8px;border:${activo ? `2px solid ${VIOLETA}` : `1px solid ${BORDE}`};font-size:18px;color:${INK};background:#fff;">${t}${icono ? ic(icono, 18, INK) : ""}</span>`;
const barra = (asistente) => `
  <div style="height:60px;display:flex;align-items:center;gap:12px;padding:0 18px;border-bottom:1px solid ${LINEA};background:#fff;">
    <span style="font-size:26px;font-weight:800;letter-spacing:-.04em;margin-right:12px;">P<span style="color:${INK};">X</span></span>
    ${btn("Sitio", "ChevronLeft")}${btn("Agregar", "Plus", false, 'data-r="btnAgregar"')}${btn("Ajustes", "Settings", false, 'data-r="btnAjustes"')}${btn("Popups", "MessageSquare")}${btn("Estilos", "Paintbrush")}${btn("Crear Template", "Palette")}${btn("Asistente IA", "Sparkles", asistente, 'data-r="btnAsistente"')}
    <span style="flex:1"></span>
    <span style="width:40px;height:40px;border-radius:50%;background:#1F2A44;color:#fff;font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;">LM</span>
    <span style="display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:8px;background:${FONDO};font-size:18.5px;margin-left:14px;">Ver demo</span>
    <span data-r="btnPublicar" style="display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:8px;background:${ROJO};color:#fff;font-size:18.5px;font-weight:600;">Publicar</span>
  </div>
  <div style="height:60px;display:flex;align-items:center;gap:14px;padding:0 20px;border-bottom:1px solid ${LINEA};background:#fff;">
    <span style="display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:8px;background:${FONDO};font-size:17.5px;color:${GRIS};">Página : <b style="color:${INK};font-weight:500;">Inicio</b>${ic("ChevronDown", 16, INK)}</span>
    <span style="display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:8px;background:${FONDO};font-size:17.5px;color:${GRIS};">Idioma : <b style="color:${INK};font-weight:500;">ES</b>${ic("ChevronDown", 16, INK)}</span>
    <span style="display:flex;gap:18px;margin-left:12px;">${ic("Monitor", 20, INK)}${ic("Tablet", 20, INK)}${ic("Smartphone", 20, INK)}</span>
    <span style="flex:1;display:flex;align-items:center;gap:10px;height:40px;border-radius:100px;background:${FONDO};padding:0 16px;font-size:17px;color:#2B2B33;margin-left:10px;">${ic("Globe", 17, GRIS)}https://hoteldemo.com.ar</span>
    <span style="display:flex;gap:18px;margin:0 14px;">${ic("Undo2", 19, "#C4C4CC")}${ic("Redo2", 19, "#C4C4CC")}</span>
    ${ic("Minus", 20, INK)}<span style="font-size:17.5px;">72%</span>${ic("Plus", 20, INK)}
  </div>`;
const BLOQUES = [["Auth Top Bar", NARANJA], ["Header General", NARANJA], ["Booking Search", NARANJA], null, ["Custom Component", AZUL], ["Custom Component", AZUL], ["Reviews Slider", AZUL], null, ["Footer", NARANJA]];
const listaBloques = `
  <div style="width:324px;border-right:1px solid ${LINEA};background:#fff;padding:22px 14px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;">
    ${BLOQUES.map((b) => b ? `<div style="display:flex;align-items:center;gap:14px;height:48px;border-radius:8px;background:${FONDO};border-left:4px solid ${b[1]};padding:0 14px;font-size:18px;color:#2B2B33;">${ic("GripVertical", 16, GRIS2)}${ic("LayoutGrid", 18, GRIS)}${b[0]}</div>` : `<div style="height:14px;"></div>`).join("")}
  </div>`;
const herramientas = (top, x0) => `<div style="position:absolute;left:${1697 - x0}px;top:${top}px;width:52px;border:1px solid #BFD3FB;border-radius:12px;background:#fff;display:flex;flex-direction:column;align-items:center;gap:26px;padding:18px 0;box-shadow:0 2px 8px rgba(0,0,23,.06);">${ic("ArrowUp", 20, INK)}${ic("ArrowDown", 20, INK)}${ic("Pencil", 20, AZUL)}${ic("EllipsisVertical", 20, INK)}</div>`;
const lienzo = ({ scroll = 0, titulo2 = "Hotel Internacional", texto2 = TEXTO, resaltar = false, izq = 553, ancho = 1125, tools = true, x0 = 324 } = {}) => `
  <div style="position:relative;flex:1;background:#F3F3F4;overflow:hidden;">
    <div data-r="sitio" style="position:absolute;left:${izq - x0}px;top:${Math.max(0, 52 - scroll)}px;width:${ancho}px;height:1400px;overflow:hidden;box-shadow:0 0 0 1px ${LINEA};">
      <div style="position:relative;top:${-Math.max(0, scroll - 52)}px;">${sitioContenido(titulo2, texto2, resaltar)}</div>
    </div>
    ${tools ? herramientas(scroll ? 30 : 590, x0) : ""}
  </div>`;
const editor = (izq, centro, derecha = "", capa = "", asistente = false) => `
<div id="web-editor" class="det-capa" style="position:fixed;inset:0;z-index:9500;background:#fff;font-family:var(--font-body);color:${INK};text-align:left;">
  ${barra(asistente)}
  <div style="position:absolute;left:0;right:0;top:120px;bottom:0;display:flex;">${izq}${centro}${derecha}</div>
  ${capa}
</div>`;
const capa = (html) => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); document.body.insertAdjacentHTML('beforeend', ${JSON.stringify(html)}); return true; })()`;

// ── Mis sitios (la primera pantalla del editor) ─────────────────────────────
export const misSitios = () => capa(`
<div class="det-capa" style="position:fixed;inset:0;z-index:9500;background:#FAFAFA;font-family:var(--font-body);color:${INK};text-align:left;">
  <div style="height:64px;background:#fff;border-bottom:1px solid ${LINEA};display:flex;align-items:center;gap:10px;padding:0 30px;font-size:18.5px;">
    <span style="padding:10px 14px;border-radius:8px;background:${FONDO};font-weight:600;">Mis sitios</span><span style="padding:10px 14px;color:#2B2B33;">Plantillas</span>
    <span style="flex:1"></span><span style="display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px;border:1px solid ${BORDE};border-radius:8px;">${ic("GraduationCap", 18, INK)}Soy nuevo</span>
  </div>
  <div style="position:absolute;left:262px;right:262px;top:96px;">
    <div style="display:flex;align-items:flex-start;"><div style="flex:1;"><div style="font-size:36px;font-weight:700;letter-spacing:-.02em;">Mis sitios</div><div style="font-size:18.5px;color:${GRIS};margin-top:6px;">1 sitio en tu cuenta.</div></div>
      <span style="display:inline-flex;align-items:center;gap:10px;height:52px;padding:0 20px;border-radius:8px;background:${ROJO};color:#fff;font-size:18.5px;font-weight:500;margin-top:24px;">${ic("Plus", 19, "#fff")}Crear sitio</span></div>
    <div data-r="tarjetaSitio" style="margin-top:32px;width:446px;border:1px solid ${BORDE};border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(0,0,23,.05);">
      <div style="height:266px;position:relative;overflow:hidden;"><div style="position:absolute;left:0;top:0;width:1125px;transform:scale(.3965);transform-origin:0 0;">${sitioContenido("Hotel Internacional", TEXTO, false)}</div></div>
      <div style="padding:20px 20px 22px;"><div style="display:flex;align-items:center;"><span style="flex:1;font-size:22px;font-weight:600;">Hotel Internacional</span>${ic("Ellipsis", 20, GRIS)}</div><div style="font-size:16px;color:${GRIS};margin-top:6px;">hoteldemo.com.ar</div><div style="font-size:16px;color:${GRIS};margin-top:12px;display:flex;align-items:center;gap:8px;"><span style="width:9px;height:9px;border-radius:50%;background:#22C55E;"></span>Publicado · 6 páginas · ES</div></div>
    </div>
  </div>
</div>`);

// ── Estados del editor ───────────────────────────────────────────────────────
export const editorInicio = () => capa(editor(listaBloques, lienzo()));
export const editorSeccion = () => capa(editor(listaBloques, lienzo({ scroll: 640 })));
const campo = (t, v, foco = false, alto = 50) => `<div style="font-size:18px;font-weight:600;margin:20px 0 10px;">${t}</div><div style="min-height:${alto}px;box-sizing:border-box;border:${foco ? `2px solid ${INK}` : `1px solid ${BORDE}`};border-radius:8px;padding:12px 14px;font-size:18px;line-height:1.55;color:#2B2B33;">${v}</div>`;
const disenio = (titulo2, texto2) => `
  <div style="width:414px;border-right:1px solid ${LINEA};background:#fff;padding:8px 10px;box-sizing:border-box;overflow:hidden;">
    <div style="display:flex;align-items:center;gap:14px;background:${ROJO};color:#fff;border-radius:8px;padding:14px 16px;">
      <span style="width:46px;height:46px;border-radius:8px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;">${ic("CodeXml", 22, "#fff")}</span>
      <div><div style="font-size:18.5px;font-weight:600;">Administrador de diseño</div><div style="font-size:15px;opacity:.9;margin-top:2px;">Editá el HTML, estilos y variables del componente</div></div>
    </div>
    <div style="padding:0 6px;">
      ${campo("Título", titulo2, false)}
      <div style="font-size:18px;font-weight:600;margin:20px 0 10px;">Texto</div>
      <div style="border:2px solid ${INK};border-radius:8px;">
        <div style="display:flex;flex-wrap:wrap;gap:20px;padding:14px;border-bottom:1px solid ${LINEA};">${["Undo2", "Redo2", "Bold", "Italic", "Underline", "Strikethrough", "Code", "List", "Baseline", "Pilcrow"].map((i) => ic(i, 19, GRIS)).join("")}</div>
        <div data-r="editorTexto" style="padding:14px 16px;font-size:18.5px;line-height:1.6;color:#2B2B33;">${texto2}</div>
      </div>
    </div>
  </div>`;
export const editando = (nuevo) => capa(editor(disenio("Hotel Internacional", nuevo ? TEXTO_NUEVO : TEXTO), lienzo({ scroll: 640, texto2: nuevo ? TEXTO_NUEVO : TEXTO, resaltar: true, izq: 553, x0: 414 })));

const TARJETAS = [
  ["Mini Hero | Generic", "hero"], ["Parallax Hero | Generic", "parallax"], ["Cta Image | Generic", "cta"],
  ["Preguntas frecuentes | Generic", "faq"], ["Galería | Generic", "galeria"], ["Booking Link | Generic", "booking"],
];
const miniatura = (k) => ({
  hero: `<div style="height:100%;background:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(${F.rec}) center/cover;display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;font-weight:600;">Diseñamos experiencias memorables</div>`,
  parallax: `<div style="height:100%;background:url(${F.esp}) center/cover;"></div>`,
  cta: `<div style="height:100%;background:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url(${F.hab}) center/cover;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:16px;font-weight:600;">Presentá tu mejor propuesta<span style="font-size:11px;background:#F5C518;color:${INK};border-radius:100px;padding:4px 12px;">Reservar ahora</span></div>`,
  faq: `<div style="height:100%;background:#fff;padding:18px 22px;box-sizing:border-box;display:flex;flex-direction:column;gap:9px;"><div style="font-size:14px;font-weight:600;">Preguntas frecuentes</div>${["¿A qué hora es el check-in?", "¿Tienen estacionamiento?", "¿Aceptan mascotas?"].map((q) => `<div style="display:flex;justify-content:space-between;font-size:11px;color:${GRIS};border-bottom:1px solid ${LINEA};padding-bottom:6px;">${q}<span>+</span></div>`).join("")}</div>`,
  galeria: `<div style="height:100%;display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;padding:4px;box-sizing:border-box;background:#fff;">${[F.hero, F.hab, F.esp, F.rec, F.hab, F.hero].map((f) => `<div style="background:url(${f}) center/cover;"></div>`).join("")}</div>`,
  booking: `<div style="height:100%;background:#fff;display:flex;align-items:center;justify-content:center;"><span style="display:flex;align-items:center;gap:8px;font-size:13px;border:1px solid ${BORDE};border-radius:100px;padding:8px 16px;">${ic("CalendarDays", 14, INK)}Reservá tu estadía</span></div>`,
}[k]);
export const agregarSeccion = () => capa(editor(listaBloques, lienzo(), "", `
  <div style="position:absolute;inset:0;background:rgba(10,10,23,.55);"></div>
  <div style="position:absolute;left:386px;top:70px;width:1148px;height:920px;background:#fff;border-radius:14px;box-shadow:0 24px 64px rgba(0,0,23,.3);overflow:hidden;">
    <div style="padding:26px 26px 18px;border-bottom:1px solid ${LINEA};"><div style="display:flex;align-items:center;gap:12px;font-size:27px;font-weight:600;">${ic("Plus", 26, INK)}Agregar sección<span style="flex:1"></span>${ic("X", 20, INK)}</div><div style="font-size:18.5px;color:${GRIS};margin-top:8px;">Elegí un bloque para insertarlo en la página · Inicio</div></div>
    <div style="padding:14px 16px;">
      <div style="height:54px;border:2px solid ${ROJO};border-radius:10px;display:flex;align-items:center;gap:12px;padding:0 16px;font-size:18px;color:${GRIS2};">${ic("Search", 18, GRIS)}Buscar componentes…</div>
      <div style="display:flex;gap:10px;margin-top:12px;">${[["Todos", "79", true], ["Layout", "14"], ["Contenido", "8"], ["Código", "69"], ["Lógica", "1"]].map(([t, n, a]) => `<span style="display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 18px;border-radius:100px;font-size:17.5px;${a ? `background:${ROJO};color:#fff;font-weight:600;` : `border:1px solid ${BORDE};`}">${t}<span style="font-size:14px;opacity:.75;">${n}</span></span>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:18px;">
        ${TARJETAS.map(([t, k]) => `<div data-r="bloque-${k}" style="border-radius:8px;overflow:hidden;background:${FONDO};${k === "faq" ? `outline:2px solid ${ROJO};` : ""}"><div style="height:196px;">${miniatura(k)}</div><div style="padding:16px 14px;font-size:18px;font-weight:500;">${t}</div></div>`).join("")}
      </div>
    </div>
  </div>`));

export const configPagina = () => capa(editor(listaBloques, lienzo(), "", `
  <div style="position:absolute;left:312px;top:64px;width:552px;background:#fff;border:1px solid ${BORDE};border-radius:12px;box-shadow:0 18px 48px rgba(0,0,23,.18);overflow:hidden;">
    <div style="display:flex;align-items:center;padding:22px 26px;background:#FAFAFA;border-bottom:1px solid ${LINEA};font-size:23px;font-weight:600;">Configuraciones de la página<span style="flex:1"></span>${ic("X", 20, INK)}</div>
    <div style="padding:6px 26px 22px;">
      ${campo("Título *", "Inicio")}
      ${campo("Descripción *", "Hotel boutique en pleno centro. Reservá tu estadía directo en nuestra web.", true, 100)}
      ${campo("URL (opcional)", `<span style="color:${GRIS2};">/mi-pagina</span>`)}
      ${campo("Estado", "Activo")}
      <div data-r="guardarConfig" style="margin-top:20px;height:54px;border-radius:8px;background:${AZUL};color:#fff;font-size:18.5px;font-weight:600;display:flex;align-items:center;justify-content:center;">Guardar Cambios</div>
    </div>
  </div>`));

const PEDIDO_IA = "Agregá una sección de preguntas frecuentes con estacionamiento, desayuno y mascotas.";
const asistentePanel = (texto) => `
  <div style="width:418px;border-left:1px solid ${LINEA};background:#fff;display:flex;flex-direction:column;box-sizing:border-box;">
    <div style="display:flex;align-items:center;gap:12px;padding:18px 18px;font-size:19px;font-weight:600;"><span style="width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#7C3AED,#EC4899);display:flex;align-items:center;justify-content:center;">${ic("Sparkles", 18, "#fff")}</span>Asistente IA<span style="flex:1"></span>${ic("Plus", 20, INK)}<span style="margin-left:14px;">${ic("X", 20, INK)}</span></div>
    <div style="margin:0 14px;display:flex;align-items:center;gap:10px;height:54px;border-radius:10px;background:${FONDO};padding:0 16px;font-size:17.5px;font-weight:500;">${ic("History", 18, INK)}Nueva conversación<span style="flex:1"></span>${ic("ChevronDown", 17, INK)}</div>
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;padding:52px 20px 0;text-align:center;">
      <span style="width:56px;height:56px;border-radius:14px;background:linear-gradient(135deg,#7C3AED,#EC4899);display:flex;align-items:center;justify-content:center;">${ic("Sparkles", 28, "#fff")}</span>
      <div style="font-size:23px;font-weight:700;margin-top:18px;">¿Qué querés cambiar en tu sitio?</div>
      <div style="font-size:16.5px;color:${GRIS};line-height:1.5;margin-top:12px;">Escribí el pedido con tus palabras. También podés citar un bloque con el lápiz de la vista previa, o pegar una imagen para mostrar cómo querés que quede.</div>
      <div style="width:100%;display:flex;flex-direction:column;gap:10px;margin-top:22px;text-align:left;">${["Mejorá los textos de esta página", "Cambiá los colores del bloque citado", "Agregá una sección de preguntas frecuentes"].map((t) => `<div style="border:1px solid ${BORDE};border-radius:8px;padding:13px 16px;font-size:17px;">${t}</div>`).join("")}</div>
    </div>
    <div style="margin:0 12px 10px;border:2px solid ${VIOLETA};border-radius:12px;display:flex;align-items:flex-end;gap:12px;padding:14px;">
      ${ic("ImagePlus", 20, GRIS)}<div data-r="inputIA" style="flex:1;font-size:17px;line-height:1.45;color:${texto ? "#2B2B33" : GRIS2};">${texto || "Pedile un cambio al sitio…"}</div>
      <span data-r="enviarIA" style="width:52px;height:52px;flex:none;border-radius:10px;background:${ROJO};display:flex;align-items:center;justify-content:center;">${ic("ArrowUp", 20, "#fff")}</span>
    </div>
    <div style="font-size:13px;color:${GRIS2};text-align:right;padding:0 14px 10px;">Pxsol — prompts sin límite mensual</div>
  </div>`;
export const asistente = (escrito) => capa(editor(listaBloques, lienzo({ izq: 340, tools: false }), asistentePanel(escrito ? PEDIDO_IA : ""), "", true));

export const publicado = () => capa(editor(listaBloques, lienzo(), "", `
  <div style="position:absolute;right:26px;top:136px;width:430px;background:#fff;border:1px solid ${BORDE};border-radius:12px;box-shadow:0 12px 32px rgba(0,0,23,.16);padding:18px 20px;display:flex;gap:14px;align-items:flex-start;">
    <span style="width:36px;height:36px;border-radius:50%;background:#E3F6EA;display:flex;align-items:center;justify-content:center;flex:none;">${ic("Check", 19, "#1F8A5B", 3)}</span>
    <div><div style="font-size:18.5px;font-weight:600;">Cambios publicados</div><div style="font-size:16px;color:${GRIS};margin-top:4px;">Tu sitio ya se ve actualizado en hoteldemo.com.ar</div></div>
  </div>`));

export const cerrar = () => `(() => { document.querySelectorAll('.det-capa').forEach((e) => e.remove()); return true; })()`;

// ── Limpieza de textos del `11` que quedaron del hotel real ─────────────────
const REEMPLAZOS = [
  ["Hospedate en Hotel Internacional Mendoza, sobre Av. Sarmiento y a pasos de Plaza Independencia.", "Hospedate en Hotel Internacional, en pleno centro y a pasos de la plaza principal."],
  ["Av. Sarmiento 1240, Mendoza", "Av. Belgrano 1240"],
  ["hinternacional.com.ar", "hoteldemo.com.ar"],
  ["Plaza Independencia", "La plaza principal"],
];
export const limpiar = () => `(() => {
  const R = ${JSON.stringify(REEMPLAZOS)};
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { let t = w.currentNode.textContent; for (const [a, b] of R) t = t.split(a).join(b); if (t !== w.currentNode.textContent) w.currentNode.textContent = t; }
  return true;
})()`;

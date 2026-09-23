# Claude Design — brief y prompt

Documento para compartir con Edición. Tiene tres partes:

1. **Contexto** — qué estamos haciendo y por qué el archivo se organiza así
2. **El prompt** — bloque listo para pegar en Claude Design
3. **Anexos por página** — el contenido concreto de cada pantalla

---

## 1 · Contexto

Estamos armando el video vertical del televisor derecho del stand de Hotelga. Referencia: el video de ClickUp 4.0 (59 s). Tomamos el 100% del estilo de animación y **nada** de la paleta.

El flujo completo:

```
ayuda.pxsol.com (capturas reales)
        │
        ▼
CLAUDE DESIGN  ──►  componentes React con capas separadas
        │
        ▼
REMOTION (Claude Code)  ──►  clips MP4 · 1080×1920 · 30 fps
        │
        ▼
CAPCUT  ──►  master en loop
```

**Claude Design es la fase de recreación, no de animación.** Lo que sale de acá tiene que ser una pantalla estática pero *construida para ser animada después*. Ese es el requisito difícil y el que define toda la estructura del archivo.

### Por qué "separado en capas" es el punto crítico

En el video de ClickUp los elementos de UI se mueven por separado: el sidebar colapsa, una fila se expande, un número cuenta hacia arriba, un gráfico se dibuja. Si la pantalla sale como un bloque único, Remotion solo puede hacer paneos y escalas, y ahí se cae el nivel.

Cada elemento que se vaya a mover tiene que existir como componente propio, con nombre estable, y los datos tienen que estar en arrays separados del markup. Eso es lo que permite después escalonar la entrada de las filas o animar un contador.

### Por qué hacen falta dos entregables por producto

Del análisis del video de referencia: **el producto aparece solo ~20 de los 59 segundos, y casi nunca como captura completa.** Lo que se ve la mayor parte del tiempo son *tarjetas-módulo* de vidrio esmerilado con el header y 5 o 6 filas. La pantalla completa aparece solo en dos planos de perspectiva 3D.

Así que cada página necesita la pantalla completa **y** la tarjeta-módulo. Las dos salen de la misma captura.

---

## 2 · El prompt

> Copiar y pegar tal cual en Claude Design.

```
CONTEXTO DEL PROYECTO

Estoy recreando pantallas de la plataforma Pxsol para un video vertical
que se proyecta en un televisor del stand de Pxsol en Hotelga.
Formato final: 1080×1920, 30 fps, ~55 segundos en loop.

El video se anima después en Remotion (React). Por eso lo que necesito de
Claude Design NO es una animación: es una recreación estática de cada
pantalla, construida de forma que después se pueda animar por partes.

Ya tenés cargado el design system DS Shadcn v1 - Pxsol. Usalo como única
fuente de tokens: colores, tipografías, radios, sombras, y los tokens de
sidebar (sidebar, sidebar-border, sidebar-accent, sidebar-foreground,
sidebar-primary). No inventes valores nuevos.

REGLA NÚMERO UNO: NO INVENTAR INTERFAZ

Cada pantalla se transcribe desde una captura real de Pxsol que te voy a
dar. No imagines módulos, no agregues features que no están, no cambies la
estructura del menú lateral, no reinterpretes el layout.
Si algo de la captura no se lee bien, preguntame antes de asumir.
Si te falta una captura para una pantalla, decime y no la hagas.

ESTRUCTURA DEL ARCHIVO

El archivo se llama VIDEO TELEVISOR TV HOTELGA.
Una página por producto, más una página de sistema al principio.

  00 · Sistema
  01 · PMS
  02 · Motor de Reservas
  03 · Channel Manager
  04 · Página Web
  05 · Pxsol ADS
  06 · CRM Hotelero
  07 · Informes con IA
  08 · Agentes de IA

Arrancamos SOLO por la 00 y la 01. Las reviso, ajustamos, y recién después
seguimos con el resto. No adelantes páginas.

PÁGINA 00 · SISTEMA

Antes de cualquier pantalla, construí el sistema base. Todas las páginas de
producto se arman después con estos componentes, sin variantes sueltas:

  - Tokens: volcado de la paleta, tipografías, radios y sombras del DS
  - AppSidebar: menú lateral, en variante expandido y colapsado
  - AppTopbar: barra superior con el omnibox (buscador del sistema)
  - Card: contenedor base de contenido
  - DataTable: tabla con header y filas
  - Badge, Button, Avatar, Metric
  - GlassCard: la tarjeta de vidrio esmerilado del video (spec más abajo)

DOS ENTREGABLES POR PRODUCTO

Cada página de producto tiene dos frames:

  A · Pantalla completa
      Reproducción fiel de la captura: sidebar + topbar + contenido.
      Para los planos donde se ve la app entera.

  B · Tarjeta módulo
      El widget más distintivo del producto, aislado, dentro de un
      GlassCard. Header con icono de color + nombre del producto, y 5 o 6
      filas de contenido. Nada más. Es lo que más aparece en el video.

SPEC DEL GLASSCARD

Derivado del análisis del video de referencia. Ajustalo si choca con el DS:

  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(24px);
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow:
    0 1px 2px rgba(0,0,0,.04),
    0 8px 24px rgba(0,0,0,.08),
    0 32px 64px rgba(0,0,0,.10);

Cada producto lleva un color de acento propio en el header de su tarjeta,
consistente en todo el video. Los iconos existen en pxsol.com:
pms1.svg, motor1.svg, channel1.svg, ads1.svg, crm1.svg, web1.svg.

SEPARACIÓN EN CAPAS — REQUISITO TÉCNICO

Esto es lo que hace que el archivo sirva para animar. Por cada pantalla:

  1. Un componente por región. Sidebar, topbar, y cada bloque de contenido
     como componente propio y exportado, con nombre estable.
     Ej: PmsSidebar, PmsTopbar, PmsUsabilityMeter, PmsShortcuts, PmsTaskList

  2. Datos fuera del markup. Todo lo que sea repetitivo (filas de tabla,
     items de lista, celdas de calendario, canales) va en un array de
     constantes al principio del archivo, y el componente lo mapea.
     Así Remotion puede escalonar la entrada de cada fila.
     NO hardcodees las filas una por una en el JSX.

  3. Números aislados. Cada métrica o cifra en su propio elemento, con
     data-anim="counter" y el valor como prop numérica, no como string.
     Necesito poder animar un contador de 0 al valor final.

  4. Gráficos en SVG, nunca imagen. Los path tienen que ser reales para
     poder animarlos con stroke-dasharray. Si la captura tiene un gráfico,
     recreálo en SVG.

  5. Estados como props. Todo lo que tenga hover, seleccionado, activo o
     colapsado va como prop booleana, no como estilo fijo.
     Ej: <AppSidebar collapsed={false} />

  6. data-anim en todo lo animable. Cada elemento que se vaya a mover lleva
     un atributo data-anim con un nombre descriptivo. Es el gancho que usa
     Remotion.

  7. Sin imágenes para el chrome de la UI. Todo lo que sea interfaz se
     construye en HTML/CSS. Solo usá <img> para fotos reales (habitaciones,
     avatares, imágenes de hotel).

DATOS — IMPORTANTE

El video se proyecta en público, en un stand.
Cero nombres reales de huéspedes, cero mails, cero teléfonos, cero datos de
clientes. Usá un hotel demo con datos ficticios pero verosímiles: nombres
inventados, tarifas realistas, ocupación creíble.
Pantallas llenas, nunca vacías ni con skeletons cargando.

FORMATO

El destino es vertical 1080×1920, pero las pantallas del PMS son
apaisadas. No deformes nada para que entre. Construí cada pantalla en su
proporción natural; en Remotion se resuelve con perspectiva 3D, recorte o
scroll vertical. Lo único que sí tiene que estar pensado en vertical es la
tarjeta módulo (frame B), que va en proporción retrato.

NOMENCLATURA

  Páginas:     NN · Nombre del producto
  Frames:      NN.A Pantalla completa  /  NN.B Tarjeta módulo
  Componentes: PascalCase con prefijo de producto (PmsSidebar, MotorRateGrid)
  data-anim:   kebab-case descriptivo (task-row, usability-meter, channel-status)

QUÉ NECESITO DE VUELTA

Por cada frame, el código React con los componentes separados como se
describe arriba, y una lista de los data-anim que definiste, para que
Remotion sepa qué ganchos tiene disponibles.

Arrancá por la página 00 · Sistema. Cuando la tengas, pará y mostrámela
antes de seguir con el PMS.
```

---

## 3 · Anexos por página

### 00 · Sistema

Sin captura. Se construye desde el DS que Claude Design ya tiene cargado.

Pendiente de confirmar: **el manual de marca de Pxsol.** La librería `BrandBook / Roomfares` de Figma es de RoomFares, el producto B2B lado agencias — no es el manual de Pxsol. Si aparece un manual propio, los tokens de marca salen de ahí.

Color de marca detectado por ahora: **#c41414** (del `theme-color` de pxsol.com). Capa secundaria azul/violeta que la web usa para todo lo de IA.

### 01 · PMS — Panel de Bienvenida

Captura: `ayuda.pxsol.com/operaciones/nuevo_panel_de_bienvenida.md`

Es la pantalla del piloto. Composición ya documentada:

| Región | Contenido | Componente | data-anim |
|---|---|---|---|
| Topbar | Omnibox (buscador del sistema) | `PmsTopbar` | `omnibox` |
| Nivel de usabilidad | Indicador de aprovechamiento + botón "Aumenta tu nivel" | `PmsUsabilityMeter` | `usability-meter` |
| Accesos directos | Hasta 4 favoritos, se marcan con estrella desde el omnibox | `PmsShortcuts` | `shortcut-card` |
| Tareas pendientes | Lista + "Ver tareas pendientes" + botón "Agregar" | `PmsTaskList` | `task-row` |
| Novedades | Cards con botón "Leer más" | `PmsNewsFeed` | `news-card` |
| Avisos de sistema | Mantenimiento, seguridad, alertas | `PmsSystemNotices` | — |

Frame B — tarjeta módulo: el **Plano de Ocupación**, que es el widget hero del PMS (primer bullet de la web).
Capturas: `pms/plano_de_ocupacion.md` y `pms/que_visualizar_dentro_del_plano_de_ocupacion.md`

### 02 · Motor de Reservas

**Definir antes de arrancar: ¿v8 o v10?**
Existen las dos interfaces en paralelo, y hay una guía llamada "¿Cómo activar la nueva interfaz del motor de reservas?", o sea que v10 es opt-in. Si capturamos v8 el video sale desactualizado el día uno.

Capturas v10: `motordereservasv10/como_personalizar_el_motor.md`
Frame B: selector de fechas + tarifas.

### 03 · Channel Manager

Captura: `channel/nuevo_panel_de_canales_de_venta.md`
Frame B: grilla de canales sincronizados. Los logos de partners ya son públicos en pxsol.com (Booking, Expedia, Airbnb, Despegar), así que están validados como assets de marketing.

### 04 · Página Web

Es un site builder completo (Editor Web / FW4) con módulos nombrados: Hero Generic, Booking Search Widget, Rooms Pxsol, Reviews Pxsol, Gallery Pxsol, Availability Form, Pugs, Distances, Newsletter, Header, Footer. Templates con nombre: VALDA, NEAN, DESLAND, KION, ASTRA, KAI.

Captura: `web/como_acceder_al_editor_web_desde_el_pms_de_pxsol.md`
Frame B: el editor con módulos ensamblándose — es una animación natural, aprovechémosla.

### 05 · Pxsol ADS

Captura: `analítica/pxsol_ads.md`
Frame B: métricas de campaña.

### 06 · CRM Hotelero

Captura: `crm/como_visualizar_la_aplicacion_email_marketing_automation.md`
Frame B: bandeja de consultas o el flujo de automation.

### 07 · Informes con IA

Captura: `informes/nueva_version_de_informes_con_asistente_de_ia.md`
Es la pieza clave del acto de IA del video. Frame B: el panel con el asistente.

### 08 · Agentes de IA

Sin documentación en el centro de ayuda todavía (está marcado NUEVO en la web). Referencia de contenido: `pxsol.com/ai-agentes-personalizados-para-tu-alojamiento` y `conversaciones/como_responder_un_mensaje_de_conversaciones_con_ia.md`.

La web lista ~30 features de IA con iconos ya hechos: Tarifas Sugeridas por IA, Agente de Reservas, Agente de Revenue, Respuestas Sugeridas, Lectura de Facturas, Resumen de Reseñas, Alertas de Ocupación, Creador de Sitios con IA.

### Sobre RMS

**Lo saqué de la lista de páginas por ahora.** En las ~400 páginas del centro de ayuda, RMS aparece únicamente como integración con terceros (PriceLabs, Perform iP, RM Tool de BENS). No hay guía de un RMS nativo de Pxsol.

Puede ser que exista y no esté documentado, o que RMS *sea* la capa de integración. Si tiene UI propia, se agrega como página 09. Si no, no se puede mostrar como pantalla de producto y el mosaico se diseña con 8.

---

## Pendientes que bloquean

| Qué | Quién |
|---|---|
| Versión del Motor de Reservas a mostrar (v8 / v10) | definir |
| ¿RMS tiene pantalla propia? | definir |
| Manual de marca de Pxsol (no el de RoomFares) | Edición |
| Export del arcade en SVG a `assets/figma/` | Edición |
| Descarga de capturas del centro de ayuda a `assets/capturas/` | Edición |

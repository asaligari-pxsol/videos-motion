# Pxsol IA · sistema de piezas de la vertical

**Leer ANTES de cualquier pedido de Pxsol IA / Agentes IA** (lo valida el líder de la vertical en Producto).
Sale de las devoluciones de Producto y de los ajustes a mano de Diseño del 05/11/2026, sobre el kit Q4 (Figma PRODUCTOS `XGcwb70BjZXH0TyrlYgYOI`, sección `2726:177` «LANZAMIENTO PXSOL IA · Q4»).
Landing publicada: **https://www.pxsol.com/pxsol-ia** (verificada 17/11). Producto aprobó el kit el 06/11 («Me encanta cómo quedaron las piezas»).
Para todo lo que no está acá, rige el resto del sistema (`tokens.md`, `MIRADA-SIMBOLICA.md`, `EXPORT-ADS-Y-COLOR.md`; en web, `WEB-PXSOL.md`).

---

## 1. Titulares: énfasis en BOLD, nunca en itálica

El criterio: «la itálica en las sans serif de los títulos es medio feíta… usaría bold».

- La primera parte del titular va en **Work Sans Light** y la frase de énfasis, en **Work Sans SemiBold**, sin itálica.
  Ejemplo: «Las tareas corren solas. **Y ves todo lo que hizo.**»
- Esto rige en placas, stories, plantillas, hojas para ventas y brochures nuevos de la vertical.
- **Mail HTML:** el énfasis va en `<strong style="font-weight:700">`, y los subtítulos en 600. Nada con `font-style:italic`.
- **Web y landing:** el énfasis va en el color del producto (violeta #492598, ver `WEB-PXSOL.md`), sin itálica.
- Ojo: en esta vertical, esto pisa la regla general «énfasis en Light Italic» de `tokens.md` y de los brochures.

## 2. Tamaños mínimos (placa 4:5 de 1440×1800)

Los criterios: «un poquito más grande la tipo de las bajadas / CTAs, se puede ver chica» y «mínimo 41 px los bodies».

| Elemento | Tamaño |
|---|---|
| Titular | 100 (Light + SemiBold) |
| Bajada principal | **51 a 58** Light (plantillas: 58; Muy pronto: 51; si el texto es largo, 42 como mínimo y en dos líneas) |
| Título de paso o de tarjeta | 46 a 48 |
| **Bodies** (texto de paso, tarjeta o línea suelta) | **41 como mínimo** (se usa 42) |
| CTA | **texto de unos 37 px en un botón de unos 115 px de alto** (ajuste de Diseño en las plantillas); nunca menos de 30/92 |
| Pill de arriba | 26 Medium |

- **Story de 1080×1920:** los mismos valores. Los pasos van en dos líneas (título 46 y body 42).
- **Hojas para ventas de 1920×1080** (se leen en pantalla): títulos de tarjeta de 29 o más y bodies de 24 o más.
- Con textos grandes, los placeholders tienen que ser **cortos**, y el layout se reacomoda: menos pasos por fila, tarjetas más altas o captura más chica. Nunca se achica la letra.

## 3. CTA y zona segura

- En 4:5, el CTA termina **en y = 1539 o más arriba** (deja libre el 14,5 % de abajo). En story, en 1635 o más arriba.
- **Adopción** (clientes actuales): «PEDILE TU PRIMERA RUTINA», rojo #D20A11. **Muy pronto:** píldora grafito «LLEGA MUY PRONTO».
- Si no entra, se recorta la captura (por ejemplo, la entrega se muestra desde el encabezado de la tabla, porque el aviso ya dice qué rutina es) o se achica. El CTA nunca baja.

## 4. Fondo oscuro

- Grafito en degradé (#1E1E24 → #121216) con halos violeta #6B3FD4 (≤30 %) y rojo #D20A11 (≤25 %).
- **Todo el texto en blanco puro**: titular, bajada y bodies (el gris claro #C9C9D3 no tenía contraste).
- Logo con las letras blancas y la X roja. Pill traslúcida con borde blanco al 22 %.
- El disco grafito de Pxsol IA lleva **aro gris #7F7F7F**, porque si no se pierde en el fondo.

## 5. Chibis: los 7 se pueden cambiar

El aro va **siempre detrás** del chibi, y la sombra de contacto, en la base. Pxsol IA va en **gris** (disco grafito, aro #7F7F7F), nunca en el color de otro agente.

| Agente | Color del aro | imageHash (Figma PRODUCTOS) |
|---|---|---|
| Pxsol IA | gris #7F7F7F / disco grafito | `410e0e909109829aef47146864e11c19a1a4e450` |
| Recepción | #22A06B | `8991d94959aca19b1d19124610025fb3b248db51` |
| Reservas | #E0443E | `b98d474d9f2727d477035ac6b93370b3db6f6ba3` |
| Revenue | #8B3FD9 | `0fc00e892c297a4de7bb4c340c1230cfffa60518` |
| Operaciones | #F07A1A | `da1c3f23d6dc002af280af4808e6290524a44951` |
| Concierge | #2F7BE0 | `cd0d389560aa7e4380b469ff5384df0ab4a0fbb7` |
| Marketing | #E8B10A | `39dda22b41b624e5fd6fb39ed5b2b950ecb53e00` |

Para hacer uno nuevo, se clona el grupo «Agente …» (sombra → aro → chibi recortado con máscara), se cambia el `imageHash` y el color del aro, y se reescala.

## 6. Que las piezas NO se parezcan entre sí

El criterio: «si no, todo lo que saquen de la plantilla va a ser completamente igual». Cada tipo de pieza tiene **su** composición:

| Pieza | Composición |
|---|---|
| Novedad (placa y story) `2735:2` `2740:2` | trío en órbita (Pxsol IA + 2 agentes) + fibra de luz con 3 medallones + aviso + captura real |
| Plantilla base, 3 pasos `2744:2` | la misma que la novedad, con placeholders |
| Variante A, un paso `2807:2` | **oscura**, un agente grande + tarjeta blanca «Lo nuevo» + captura a sangre a la derecha |
| Variante B, antes y ahora `2807:316` | bandeja gris «Antes» → medallón → tarjeta con borde rojo «Ahora, con Pxsol IA» con un agente que asoma |
| Variante C, cuatro pasos `2807:630` | línea de tiempo **vertical** a la izquierda + captura alta a sangre a la derecha con un agente que asoma |
| Variante D, resumen `2807:944` | **centrada**, 3 columnas con chibis grandes que rompen el borde de la tarjeta, **sin línea** entre ellos (el criterio: «no me gusta esta línea») |
| Ventas · «Lo que te van a preguntar» `2728:2` | oscura, Pxsol IA solo y grande asomando sobre 6 tarjetas |
| Ventas · «Antes de mostrarlo, preguntá» `2728:52` | clara, grilla de los 6 agentes con nombre («El equipo que lo usa») |
| Muy pronto `2745:2` | trío + pasos + mockup del celular sin pantallas inventadas |

**«No todo tiene 3 pasos».** La plantilla tiene variantes de 1, 2 (antes y ahora), 3 y 4 pasos, y un resumen de varias novedades.

## 7. Plantilla editable en HTML (pedido de Producto)

- Es un HTML autocontenido que se abre con doble clic, sin deploy. Lo escrito queda en el navegador de cada persona.
- Lleva un selector de diseño con las 5 composiciones, los **7 chibis elegibles** en cada lugar, la captura real que sube el usuario y descarga del PNG en 4:5 y en 9:16.
- **El layout fluye:** si un texto ocupa dos líneas, lo de abajo baja solo. Si falta lugar, se achica la captura y el CTA sigue en la zona segura.
- Si se elige la variante oscura, el texto pasa a blanco.

## 8. Copy y contenido

- **Público:** 100 % clientes actuales, porque es adopción. Pxsol IA es un addon de los planes Professional y Enterprise.
- **Frase eje de la vertical:** «No hace falta aprender más sistemas, sólo saber preguntar y decidir.» Funciona mejor **como bajada**. El titular va al «compañero» («hacer foco en que es un compañero para todas sus tareas»).
  Landing: «Tu compañero **en cada tarea del hotel.**»
- **Otras frases de la vertical:** «Los humanos, para los humanos. Lo tedioso, para la IA.» · «Lo irreversible siempre lo aprueba una persona.» · «Pregunta antes de tocar algo y revisa después.»
- **App mobile = «muy pronto»:** sin pantallas inventadas.
- **Capturas siempre reales** del PMS, con datos de ejemplo y nunca de clientes reales.
- **Sin guiones** y **voseo** (AR).

## 9. Checklist antes de mostrar una pieza de Pxsol IA

1. ¿El énfasis del titular va en bold y no hay ninguna itálica?
2. ¿Los bodies son de 41 px o más, la bajada de 51 o más y el CTA de unos 37 px en un botón de unos 115?
3. ¿El CTA está dentro de la zona segura?
4. ¿El fondo es oscuro? Entonces todo el texto va en blanco.
5. ¿La composición es distinta de las otras piezas del lote?
6. ¿Los aros van detrás de los chibis y Pxsol IA va en gris?
7. ¿Ningún texto pisa a un chibi, la fibra o el margen de 120? ¿No hay viudas?
8. ¿Las respuestas de ejemplo de los agentes resuelven algo, sin devolverle el trabajo al huésped? (§10)

## 10 · Más reglas que salieron del kit Q4 (02 al 06/11/2026)

Qué se entregó y dónde vive: `KITS-Q4.md` §5.

- **Toda pieza de lanzamiento lleva gráfica de marca** (02/11, el criterio: «no hay NADA gráfico… super desabridos»): halos, el equipo, la fibra de luz y los medallones. Nunca capturas solas sobre gris.
  - Fondo claro de las piezas sociales: `#F9F9F9` con halos en degradé radial, celeste `#9FD0FF` arriba a la derecha y rosa `#FFAEAE` abajo a la izquierda. En brochures, sin halos (`BROCHURES.md` §5).
- **La bajada va en UNA línea y con aire antes del grupo de chibis** (05/11). Nada «amontonado a la izquierda» si sobra ancho.
- **Las respuestas de ejemplo de un agente tienen que RESOLVER** (06/11): hacer algo, nunca devolverle el trabajo al huésped («escribinos», «consultá»). Ejemplo aprobado: «Sí, tenemos cunas sin cargo. La sumamos a tu reserva y te la dejamos armada en la habitación.»
- **Varios agentes girando = una sola órbita con reparto parejo** (6 agentes a 60°). Dos órbitas a distinta velocidad se cruzan y hacen glitch. Chibis recortados que asoman por encima de un aro de trazo del color del agente.
- **Celular «Muy pronto»:** el chat real de Pxsol IA pasado a celular con una conversación **general** (el criterio: «que sea general… nada inventado»). Pantalla `2747:2` (390×844, PNG 1170×2532). No lleva la etiqueta PROVISORIA: «queda como imagen». Mockup: iPhone Air sobre roca (`2739:177`), fondo sacado con flood-fill, nunca rembg.
- **Pxsol IA no es Pxi:** Pxi es la IA de Pxsol Agencias (`AGENCIAS.md`).
- **Video:** lenguaje inmersivo y reglas para capturas en `VIDEO-INMERSIVO.md` (ningún borde de toma corta texto; nunca dos pantallas encimadas).
- **Brochure `1308:2`:** las hojas del 02/11 tienen el énfasis en Light Italic (son anteriores a la regla del bold del 05/11). Si se reabre, pasar a SemiBold.
- **Técnico:** el logo clonado de `1437:3541` dentro de un auto-layout no se renderiza: usar el SVG oficial con `createNodeFromSvg`. `get_screenshot` a veces devuelve una imagen vieja justo después de editar: pedirla de nuevo antes de rehacer algo.
- **Datos de producto que corrige el playbook de motion** (`PLAYBOOKS-PXSOL-2026-compilado.md`, addendum §10, leído en el design system y las capturas reales):
  - Modo supervisado = **Nivel de autonomía** (Consultivo · Supervisado · Autónomo), nunca «Modo Shadow».
  - Agente de experiencia del huésped = **Concierge** («Experiencia del huésped»), no «Reputación» ni «Experiencias».
  - **6 puestos + Pxsol IA** que orquesta (se decía 6 o 7 según la pieza).
- **Abierto:** la ficha de Nexus todavía dice «Modo Shadow (nivel 2)»; la hoja de ventas pasó el 06/11 a «nivel de autonomía Supervisado», igual que el playbook. Confirmarlo con la vertical antes de cerrar.

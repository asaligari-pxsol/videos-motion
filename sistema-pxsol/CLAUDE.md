# CLAUDE.md — Diseño, Motion Design y Pantallas PXSOL

## Qué es este repo

**La fuente de verdad de diseño, motion y pantallas de Pxsol.** No es un proyecto: es el sistema
del que se sirven los proyectos.

Se usa cuando llega un pedido del tipo *"hacé un video con pantallas"*, *"animá esto"*, *"armá una
placa"*. **Todo lo que hace falta para empezar ya está acá** — pantallas reales, logo, íconos,
tipografías, tokens y criterios de motion. No hay que pedir nada de eso.

⚠️ **Acá no va nada específico de un video puntual.** Guiones, timings, entregables y decisiones
de una pieza viven en el repo de esa pieza.

---

## La mirada: pensar en símbolos, no en fotos literales

**Antes de diseñar cualquier pieza —landing, gráfica, video, lo que sea— leer
`/sistema/MIRADA-SIMBOLICA.md`.** Es cómo quiere Diseño que pensemos todo (15/10/2026):

> *Lo simbólico apela a lo emocional, al recuerdo, a lo directo, sin tener que mostrar una foto
> literal.*

En una línea: **color, objetos y movimiento son símbolos que cuentan la misma historia.** Fondo
celeste y arena = playa; sombrero, anteojos y estrella de mar = vacaciones; las reservas **caen**
porque con Pxsol caen muchas reservas. El motion también es símbolo: se busca **el verbo del
beneficio** y se lo convierte en física. El caso de referencia aprobado es la landing de
temporada, documentada en ese archivo.

La mirada decide **qué** contar; los tokens siguen decidiendo **cómo** se ve y se mueve.

---

## Regla dura: si existe la pantalla real, se usa la pantalla real

**No se inventan mockups de producto.** Ni pantallas, ni íconos, ni datos, ni logos.

- **Antes de recrear cualquier pantalla, leer `/pantallas/INVENTARIO.md`.** Está catalogada una
  por una: qué módulo muestra, qué se ve, canvas nativo y qué datos son localizables.
- Si la pantalla que hace falta **no está**, el camino es transcribirla **en Claude Design** y
  exportar un `.dc` nuevo. No se maqueta a mano en el proyecto que la consume.
- Si falta un **ícono**, no se dibuja un reemplazo: se pide. Sin el archivo, **mejor no poner
  ícono** que poner un cuadrado gris. Un placeholder en una pieza que se vende como *"así se ve el
  sistema"* es peor que una omisión.
- Si hay que dibujar un ícono igual, se respeta **Lucide** (24×24, trazo 1,5-1,8, extremos
  redondeados) y **se declara al entregar que son equivalentes**, no los originales.

⚠️ **«No hay transpilada» ≠ «no hay fuente».** Antes de afirmar que una pantalla no existe, abrir
el `.dc` y buscar su `data-screen-label`. Este error se cometió seis veces en un proyecto
hermano.

---

## Dónde está cada cosa

| Carpeta | Qué hay | Leer primero |
|---|---|---|
| `/pantallas/` | Los 12 `.dc.html` del producto + `_ds/` + `assets/` | **`INVENTARIO.md`** |
| `/marca/` | Logos, íconos, tipografías y **logos de terceros** (OTAs, pagos, metabuscadores, fiscales) | **`INVENTARIO.md`** — dice también qué **falta** |
| `/sistema/` | El playbook compilado, los tokens derivados el **`MD-MADRE-PXSOL.md`** (criterios de todos los proyectos y submarcas), el **`FIGMAS.md`** (mapa de los Figma donde viven los assets) y las recetas: **`logos-terceros.md`**, **`render-4k.md`**, **`APRENDIZAJES-KIT-VERTICALES.md`** (lo aprobado en el kit de cada vertical: brochures, landings, guiones, motion y entrega), **`EXPORT-ADS-Y-COLOR.md`** (que el color no se lave en Meta, carpetas y nombres para subir, qué formato lleva video, control de calidad, motion por script) y **`PORTADAS-DESTACADAS.md`** (foto + ícono elevado) | **`tokens.md`** |
| `/herramientas/` | `prep-logos.py` (prepara logos de terceros), `render-4k-por-tramos.sh`, `figma-mp4-a-709.sh`, `png-rgb-srgb.py`, `verificar-lote.sh` y `figma-copiar-motion.js` | la receta correspondiente en `/sistema/` |
| `/referencias/` | Videos y links de referencia, con notas | `INVENTARIO.md` |

**`PROYECTOS.md`** — cómo se monta un proyecto sobre este sistema, y cómo se integran skills
externas de técnica.

**Los originales no se editan.** `PLAYBOOKS-PXSOL-2026-compilado.md` y los `.dc.html` entran tal
cual llegaron. Lo derivado —`tokens.md`, los inventarios— sí se mantiene.

**Para abrir un `.dc`:** son apps de React que cargan dependencias desde `unpkg`. Con `file://`
quedan en blanco. Hay que servir `/pantallas/` por HTTP (`python -m http.server`) o interceptar
los pedidos al CDN.

---

## Submarcas y proyectos: el MD madre

**`/sistema/MD-MADRE-PXSOL.md`** junta el contexto y los criterios de todos los proyectos de
Diseño en Claude (compilado el 08/10/2026): Diseño 2026, Videos, Webinars, **Racimo**, Brochures,
Hotelga TV y **Pxsol Vacation Rentals (PXVR)**. Es un original: **no se edita**.

- **Antes de una pieza de una submarca, leer su sección.** Racimo (§5: Pxsol nunca visible,
  violeta `#6C63FF` en lugar del rojo, Outfit + Inter), PXVR (§8: paleta jade, X con degradé,
  Medium 500 admitido, fotos sin caras), Pxsol Agencias (X azul, no se usa para hoteles).
- **Las reglas no son intercambiables entre proyectos.** Su §9 lista los choques (rojo, registro
  de copy, «hotel» vs «alojamiento», pills, glass, degradés). Se aplica la regla del proyecto
  activo; si no está claro, **preguntar**.
- **Para Pxsol hoteles, este repo sigue mandando** (`tokens.md`, inventarios). Donde el MD madre
  diga otra cosa —por ejemplo, el registro de la copy o el glass en brochures—, se avisa el choque
  y se pregunta; no se elige por cuenta propia.

---

## Los tokens rigen sobre cualquier decisión estética propia

**`/sistema/tokens.md`.** Colores con su hex y su fuente, tipografía, escalas, radios, sombras,
motion y una sección de **PROHIBICIONES**.

Si un valor de ahí choca con lo que parece mejor a ojo, **gana el token**. El repo entero está
construido sobre decisiones medidas: un ajuste sin evidencia contamina esa cadena.

Los cuatro que más se violan por descuido:

1. **El rojo `#D20A11` es acento únicamente** — nunca fondo ni color dominante.
2. **Glassmorphism prohibido.** Tarjetas sólidas, sombra tintada con ink `#000017`, y **hairline
   O sombra, nunca las dos**.
3. **El amarillo `#F1C200` no es color de marca** — es el color del CRM y el warning semántico.
4. **Nada de decoración inventada**: líneas divisorias, subrayados, barras, puntos ornamentales.
   Si un plano se siente vacío → tipografía más grande o mejor movimiento, nunca más decoración.

⚠️ **`tokens.md` §6 lista conflictos SIN resolver.** Si el trabajo toca uno —el más probable es el
**peso del titular**— **preguntar, no elegir**.

---

## Elevar la técnica sin salirse de la estética

> **La skill externa aporta la TÉCNICA. El sistema de Pxsol decide la ESTÉTICA.**

Se pueden instalar skills de repos públicos para elevar la ejecución —timelines, scroll triggers,
performance, componentes—. **Lo que no se toma de ellas** es qué animar, cuánto, con qué easing,
con qué color ni con qué peso tipográfico.

⚠️ **Van a contradecirse de frente.** Casi toda skill de motion web trae como buena práctica lo
que este sistema prohíbe: flotación en bucle, glassmorphism, blobs animados, glow generalizado,
paletas azul/violeta. **Ante la duda gana `sistema/tokens.md`**, y si la técnica no se puede hacer
sin romper una prohibición, **se avisa** en vez de resolverlo por cuenta propia.

Detalle y cómo montar un proyecto: **`PROYECTOS.md`**.

## Motion, en una línea

**El movimiento sostenido es lumínico, no posicional.** Los elementos entran, se quedan
absolutamente quietos, y se van: lo que cambia es la luz. La flotación constante se lee como
amateur.

En **modo interfaz** —cualquier pieza que muestre software— los efectos son **consecuencia de
eventos**, no de reloj: el barrido del botón ocurre porque el cursor entró en hover.

El detalle está en `/sistema/tokens.md` §4 y en el playbook completo.

⚠️ **Para web —landing o pieza interactiva— va `/sistema/tokens.md` §4b**, que es una extensión y
no una cita: el playbook está escrito para loops de duración fija y una landing tiene scroll,
hover y estados. Su **§4b.3 lista lo que todavía no está cubierto**; si el trabajo toca algo de
ahí, preguntar.

---

## Cómo agregar una pantalla nueva

1. Poner el `.html` en `/pantallas/`, **sin editarlo**, con sus dependencias
   (`assets/`, `_ds/`, `support.js`).
2. **Abrirlo y mirarlo.** No inferir por el nombre del archivo.
3. Agregar su fila y su bloque de detalle a `/pantallas/INVENTARIO.md`: módulo, **2-3 elementos
   concretos que se ven**, canvas nativo, y **datos localizables** (moneda, idioma, país, nombres
   de hotel).
4. Si no se puede interpretar, entra como **«sin catalogar»**. No se adivina.
5. Si el export trae assets nuevos, sumarlos a `/marca/` y actualizar su inventario.

---

## Cómo trabajar acá

- **Leer el estado actual antes de tocar cualquier cosa.** Vale para un archivo, un token y una
  pantalla.
- **Marcar, no inventar.** Si falta un dato, un archivo o una decisión, se anota como falta. No se
  rellena con algo plausible.
- **Si una medición no reproduce un defecto reportado, se dice con los números y se espera.** No
  se cambia la imagen para tapar un síntoma que no aparece.
- **Un aviso por vez, y temprano.**

## Al día con el repo de diseño (16/11/2026)

Esta carpeta tiene ahora todo el contenido de `pxsol-design-system`: pantallas, marca, logos de terceros, referencias, herramientas y documentos del sistema. Lo nuevo que hay que leer según la pieza:

| Si la pieza es… | Leer primero |
|---|---|
| Cualquier pieza, antes de entregar | `sistema/NO-MUY-IA.md`: lista de lo que Marketing rechaza por «se ve muy IA» y control obligatorio |
| Landing o página de Pxsol hoteles | `sistema/WEB-PXSOL.md` (sistema medido en pxsol.com) y `sistema/LANDINGS.md`; arrancar desde `web/esqueleto-landing.html` |
| Pxsol IA / Agentes IA | `sistema/PXSOL-IA.md` |
| Tarjetas o impresos chicos | `sistema/TARJETAS-IMPRESAS.md` |
| Motion de orgánicos VR en Figma | `herramientas/figma-motion-senior-vr.js` |
| Pantallas de Conversa / CRM | `pantallas/` (14 capturas nuevas de bandeja, chat, automatizaciones y gastos) |
| Web de pxsol.com como referencia | `referencias/web-pxsol-2026-11-12/` (capturas de las 19 páginas y medidas) |

Reglas de redes que se suman (todas las marcas): el CTA va sólo en la última placa del carrusel; nunca repetir una foto ni un mockup ya publicado; comillas “ ”, nunca « »; nada se programa sin el OK de Marketing en Figma.

---
name: pxsol-diseno
description: Sistema de diseño, motion y pantallas de Pxsol. Usar SIEMPRE que el pedido involucre un video, una animación, motion graphics, un diseño, una landing, una placa, una pieza gráfica, o mostrar pantallas de producto de Pxsol. Contiene las pantallas reales, los tokens de marca, el logo y los criterios de motion.
---

# Diseño, motion y pantallas de Pxsol

**No improvises la marca. Todo está en un repo, y hay que leerlo antes de empezar.**

## Reglas de oro (al 26/11/2026): leer `sistema-pxsol/sistema/REGLAS-DE-ORO.md`

Antes de cualquier pieza, landing, webinar, mail o página. Lo más nuevo:
- **Web en Nexus:** Guardar + link de Vista previa (`?borrador=1`) para Marketing. **NUNCA Publicar** sin su aprobación (`sistema-pxsol/sistema/PAGINAS-EN-NEXUS.md` §0).
- **Botones, formularios, carruseles y desplegables funcionan SIEMPRE.** CTA = `<a href>` a conversión, y clic real en todas las versiones.
- **Webinars:** el proceso, el set completo, la PPT en Slides con motion nativo y los recortes ya usados (que no se repiten) están en `sistema-pxsol/sistema/WEBINARS.md`. La skill `ppt-figma-a-google-slides` tiene el pipeline.
- **Gráficas:**
  - Light y como máximo Regular;
  - fondos del manual con wash de 25 % como máximo;
  - más foto y panel partido, nada de tarjetas flotantes;
  - sin llaves ni formas geométricas detrás de los recortes;
  - personas a la misma escala;
  - pantallas reales rearmadas en Figma.
- **Colombia:** «alojamiento», nunca «hotel», y tuteo.

## Primero, la mirada: símbolos, no fotos literales

Pedido para **todo** lo que hagamos (landing, gráfica, video, mail, lo que sea):

> *Lo simbólico apela a lo emocional, al recuerdo, a lo directo, sin tener que mostrar una foto
> literal.*

Antes de abrir Figma o escribir código:

1. **El beneficio en una frase con un verbo** → ese verbo es el movimiento («caen reservas»).
2. **El mundo simbólico del contexto** → sus **colores** (celeste = mar, beige = arena) y sus
   **objetos** reconocibles (sombrero de paja, anteojos, estrella de mar).
3. **Una tabla símbolo → significado.** Lo que no tiene significado, sobra.
4. **Color, objetos y movimiento cuentan la misma historia.** Pocos elementos, mucho aire,
   un mensaje grande y legible.

Método completo, anti-patrones y el caso aprobado (landing de temporada, oct 2026):
**`sistema/MIRADA-SIMBOLICA.md`**. La mirada decide *qué* contar; los tokens, *cómo*.

## Dónde está

En este mismo repo, carpeta **`sistema-pxsol/`** (copia del repo de diseño,
`pxsol-design-system`). Todas las rutas de abajo son relativas a esa carpeta.

Para un **video de producto con pantallas del PMS**, además, cargar la skill
**`pxsol-video-pantallas`**: tiene la receta aprobada y el proyecto de ejemplo.

## Leer antes de diseñar o animar nada, en este orden

0. **`sistema/MIRADA-SIMBOLICA.md`** — cómo pensar la pieza (ver arriba).
1. **`CLAUDE.md`** — qué es el repo, sus reglas duras y cómo se agrega una pantalla.
2. **`sistema/tokens.md`** — colores, tipografía, escalas, motion y **PROHIBICIONES**. Su §6
   marca qué conflictos siguen abiertos: si el trabajo toca uno, **preguntar, no elegir**.
3. **`pantallas/INVENTARIO.md`** — el catálogo de pantallas reales de producto.

También, según haga falta: `marca/INVENTARIO.md` (qué hay y **qué falta**) y
`referencias/INVENTARIO.md`.

**Si la pieza es de una submarca o de otro proyecto** (Racimo, Vacation Rentals, Agencias,
brochures, webinars): `sistema/MD-MADRE-PXSOL.md` — criterios por proyecto y, en su §9, los
choques entre ellos. Las reglas no se cruzan entre marcas: ante la duda, preguntar.
**Para buscar un asset** (logo, pantalla vector, mockup, foto, componente): `sistema/FIGMAS.md`,
el mapa de los Figma; y en cada pieza se anota de dónde salió cada asset.

**Si la pieza lleva logos de terceros** (OTAs, pasarelas de pago, metabuscadores, fiscales):
`sistema/logos-terceros.md` — cuándo puede ir un logo, cómo se prepara y cómo se iguala por tinta.
Los archivos listos están en `marca/logos-terceros/`. **Si hay que rendir un video largo en 4K:**
`sistema/render-4k.md`.

**Antes de entregar ads, placas o videos para subir** (Meta, Google, Nexus, YouTube):
`sistema/EXPORT-ADS-Y-COLOR.md`. El MP4 de Figma sale en BT.601 sin etiqueta y **el color se lava
en Meta**: siempre se pasa por `herramientas/figma-mp4-a-709.sh`. El PNG sale RGBA sin perfil:
siempre se pasa por `herramientas/png-rgb-srgb.py` (RGB + sRGB). Cada archivo lleva el nombre
exacto del frame, en `PAÍS/GRUPO/FORMATO · tamaño/`, y el lote se controla entero con
`herramientas/verificar-lote.sh`. **Portadas de destacadas:** `sistema/PORTADAS-DESTACADAS.md`
(foto cuyas líneas llevan al centro + ícono elevado; el aro de vidrio es sólo de PXVR).

## Las reglas

- **Si la pantalla existe en el inventario, se usa la real.** No se maquetan pantallas de producto
  nuevas. Si falta una, el camino es transcribirla en Claude Design y exportar un `.dc`.
- **Nunca dibujar ni generar el logo de Pxsol, ni íconos de reemplazo.** Si no está el archivo, se
  pide. Sin el ícono real, **mejor no poner ícono** que poner un placeholder.
- **Los tokens rigen sobre cualquier decisión estética propia.** Si un valor del repo choca con lo
  que parece mejor a ojo, gana el token.

## Gráficas para RRSS (calendario → Figma → motion → Nexus)

Seguir **`sistema/WORKFLOW-RRSS.md`**: todo el mes en UN frame, esperar correcciones, motion sólo en stories y carruseles (**placa sola = PNG**), export 1080 BT.709 / sRGB y programar. **Las stories de IG con CTA, encuesta o cualquier sticker se dejan ABIERTAS con todo listo y SIN programar: se le avisa a la persona para que las acomode y les dé «Revisar y programar».**

## Si el proyecto usa skills externas de técnica

> **La skill externa aporta la TÉCNICA. El sistema de Pxsol decide la ESTÉTICA.**

De una skill de animación o frontend se toma **cómo** ejecutar —timelines, scroll triggers,
performance, componentes—. **No** se toma qué animar, cuánto, con qué easing, con qué color ni con
qué peso tipográfico: eso sale de `sistema/tokens.md`.

⚠️ Van a contradecirse: casi toda skill de motion web trae como buena práctica lo que este sistema
prohíbe —flotación en bucle, glassmorphism, blobs animados, glow generalizado—. **Gana
`tokens.md`**, y si la técnica no se puede hacer sin romper una prohibición, **avisar**.

Para piezas web hay una sección propia, `sistema/tokens.md` **§4b**, y su **§4b.3** lista lo que
todavía no está cubierto. Cómo montar un proyecto: `PROYECTOS.md` del repo.

## Si la carpeta no está

**No sigas de memoria ni improvises la marca.** Falta hacer `git pull` de la rama
`kit-videos-producto`, o estás en otra rama. Avisalo antes de seguir.

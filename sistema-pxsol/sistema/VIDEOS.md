# Videos de Pxsol: criterios, lenguajes, lectura, sonido, entrega y kits

Todo lo aprendido haciendo videos de producto y de marca desde septiembre de 2026, reunido el 02/12/2026.
**Lo que dice «aprobado» lo aprobó Diseño o Marketing; lo que dice «corregido» no se repite.** Cada regla lleva su
fecha.

Leer junto con:
- `VIDEO-INMERSIVO.md`: el lenguaje por defecto de un video de producto (desde el 27/11).
- `render-4k.md`: cómo sale un render largo sin perder horas.
- `EXPORT-ADS-Y-COLOR.md`: color BT.709, formatos por plataforma, control de lote.
- `MOTION-PROMO.md`: motion de placas y stories en Figma (no es esto).
- `APRENDIZAJES.md` del proyecto de videos (`pms-comercial-y-pxsol-ia`): la receta técnica de Remotion (cámara,
  subtítulos, placas, Jams, recreadas, Studio). Acá va el criterio; allá, el código.

---

## 1 · Video de producto: criterios que no cambian

### Material
- **Nada se inventa.** Las pantallas son las reales. Si una tiene que cambiar, se cambia en Claude Design y se
  re-exporta, no en el proyecto de video. Si no hay acceso al ícono real, mejor sin ícono que un cuadrado gris; si
  se dibujan, Lucide (`lucide-react` con versión fija, nunca el CDN `@latest`) y se declara al entregar.
- **Dónde buscar antes de pedir** («antes de pedir material, buscarlo»):
  1. `pms-real-2026-11-27/`: el PMS en producción, 4K, anonimizado. **Manda sobre lo anterior.**
  2. `public/cap/` del proyecto de videos: las capturas más nuevas de cada módulo.
  3. `sistema-pxsol/pantallas/11 Navegador PMS.dc.html`: navega 48 pantallas (`builtScreens`).
  4. Recién después, pedir Jams o grabaciones. Catálogo completo: `sistema-pxsol/pantallas/INVENTARIO.md`.
- **Lo que no está en el PMS real no existe** (30/09): Conciliaciones y GDS + B2B no se muestran ni se nombran.
  Tampoco lo «Próximamente».
- **Recrear dentro del cromo real** sólo con autorización, transcribiendo Jams, y **declararlo al entregar**
  (`docs/ENTREGA-PRODUCTOS.md`). No vale para pantallas que existen. **No inventar de más** (30/09): una
  vez revisado, el video no se amplía por iniciativa propia.
- **El logo nunca se tipea como texto** («PXSOL»): la X es una forma propia. SVG de `sistema-pxsol/marca/logos/`.
- **Cero datos reales.** Los Jams muestran clientes, CUIT y mails: nunca pasan al video. Hotel demo ficticio,
  empresas con nombre claramente inventado, mails `@example.com`.
- **Brief que permite simplificar la interfaz** (suite de marketing, 22/09): se simplifica conservando las
  funciones reales, pero **no se presenta una interfaz conceptual como captura exacta**.

### Mensaje
- **La locución no promete lo que la pantalla no muestra** (sin comisión, sin sobreventa, «incluso con IA»…). Si
  producto no lo confirmó, no se dice.
- **Contrastar con la ficha de Nexus** antes de mostrar una pantalla: `adsdist` y `adsfact` muestran comisión y Ads
  hoy es fee fijo, 0 % comisión (06/10). La ficha define también el cierre: función en todos los planes →
  adopción («Activá…»); plan superior → «Hablá con tu asesor comercial» (20/10).
- **Chequear qué incluye cada plan antes de agrupar productos bajo un nombre** (07/10): **Studio = SÓLO Ads.**
  Redes Sociales y MyLinks nunca van bajo «Studio».
- **Suite de marketing** (22/09), lo que no se dice: que reemplaza a un community manager, aumento de
  reservas garantizado, cifras de ahorro, que todo se sincroniza solo entre herramientas. MyLinks reúne enlaces en
  una página, tipo Linktree, nada más. Fotos de hotel sólo dentro de las interfaces.
- **«Con IA»** sólo con respaldo en la ficha (07/10).
- **No atacar a las OTAs**: son partners; la venta directa es complemento.

### Personas, objetos y dinero
- **Personas: mejor no** si no las piden: «puede quedar muy stock de IA» (23/09). Si van, receta aprobada
  en `APRENDIZAJES.md` §4 (se generan con IA y se recortan en Photoroom; una por paso, en tarjeta).
- **Sin dinero** (27/11): los billetes generados se notan falsos. Objetos sin billetes.
- Fotos de la serie (IA, sin personas) **dentro** del sitio del hotel: aprobadas (30/09, «me encantó»).

### Gráfica
- **Sin renglones rojos arriba de los titulares** (05/10, «muy IA»).
- **Placa de cierre** (corregido dos veces, 23/09): logo grande arriba, frase y llamado debajo, **los tres
  agrupados y centrados**.
- La regla de superficie del color de producto (playbook): un acento de producto sólo aparece en el beat de ese
  producto, y es información sólo si el elemento nombra el módulo.

### Formatos
- **Productos: sólo 16:9 en 4K** (30/09). Los 5 del PMS comercial (23/09) fueron 16:9 + 1:1 con
  composición propia, no recorte.
- Se cuentan videos, no archivos: «**5 videos, cada uno en 16:9 y 1:1**» (no «10»).
- Reels 9:16: zona segura siempre (ver §2, reel RMS).

### Proceso de revisión
- **Mostrar un video terminado temprano** y corregir sobre ése; **toda corrección va a todos los de la serie**.
- Revisar stills de cada paso y la placa de cierre antes del render.
- Antes de citar lo que dijo un líder, leer el Jam (20/10: el líder NO había nombrado los canales de reemplazo).

---

## 2 · Lenguajes: que no parezcan la misma plantilla

**13/11/2026:** «no te acostumbres a hacer videos con dos columnas nada más, con mockup y texto a la
izquierda». Hay que variar, por ejemplo tipo Notion. **En cada kit, al menos un video no es de dos columnas y la
cámara es la protagonista.** Elegir el lenguaje de cámara antes del guion. Que sean «un poquito más gráficos»: lo
que más gustó del Agente IA fue el **contador de consultas sin responder** (un dato que se mueve y cuenta la
historia).

| Lenguaje | Cuándo | Dónde vive |
|---|---|---|
| **Inmersivo «tipo ClickUp»** (03/11, por defecto desde 27/11) | Video de producto o adopción | `VIDEO-INMERSIVO.md` |
| **Camera path tipo Notion** (13/11) | Variar: la cámara recorre un lienzo grande, salta y hace zoom a un módulo, recorre en horizontal o vertical; elementos que entran grandes y se achican a su lugar; resaltar lo clave y apagar el resto | idea pedida, sin receta cerrada todavía |
| **Screencast dirigido «Cloudbeds»** (23/09) | Video con voz en off que recorre el PMS | `APRENDIZAJES.md` §2 |
| **Modo guía sin voz** (Studio, 06/10, «tiene flow») | Video que se entiende solo | `APRENDIZAJES.md` §9 · `src/studio/Studio.tsx` |
| **Ventana a un costado + titular grande** (Motor, 05/10) | «Que no sean iguales a los del PMS»: pantalla completa, módulos con `foco` (se oscurece el resto, el módulo se levanta y vuelve antes del clic), pasos en compases enteros a 120 bpm | `src/productos/motorserie.ts` |

⚠️ **La referencia Cloudbeds es un screencast dirigido, no motion graphics.** Cuando un brief pide «100 % motion
graphics» y la referencia es Cloudbeds, cerrar cuál rige antes de producir: son dos técnicas y dos costos (22/09).
Corregido el 23/09: en Cloudbeds **sí hay cámara virtual continua** que sigue a la acción (reencuadres de ~1 a
1,5 s, holds largos donde sólo se mueve el cursor).

### Una firma de motion por video (videos de Claude Design, 19 y 20/10)
Cada video tiene UNA firma y el prompt **prohíbe explícitamente las firmas de los otros**. Lo común (tokens,
easing, legibilidad, retícula) es sistema, no plantilla.
- Channel: texto que se escribe + órbitas · Motor: cámara que viaja · Pay: plano continuo que sigue el dinero.
- **RMS:** luz (noche → mañana) + números que giran como odómetro + el precio como hilo.
- **Huésped+:** noche entera; la luz sale sólo de la puerta y del celular; transiciones por umbrales.
- **POS:** pantalla partida salón | habitación + la comanda en papel que cruza.
- Si el marco de celular se repite, diferenciar por la puesta (piso con luz, recortado por su luz, de frente en
  cada mitad).

### «Elevar» un video (20/10)
Tres caminos; al proponer, recomendar uno («si fuera uno, el 1») y dejar el prompt listo para los tres:
1. **Luz y profundidad:** luz de ventana proyectada en vez de fondo que cambia de color; tres planos (pared con
   luz · celular apoyado con sombra de contacto · objeto simbólico a sangre y desenfocado adelante); cambio de
   foco en los momentos clave.
2. **Continuidad:** un objeto es el hilo (el precio) y cada escena hereda y transforma un elemento de la anterior.
3. **Héroe tipográfico + eyebrow de hora:** el número clave enorme (~700 px, Light) y una hora chica que une
   noche y mañana.

### Prompt de video para Claude Design (aprobado 20/10: «me re gustó»)
- «VIDEO ANIMADO con línea de tiempo, no storyboard», sin audio, dos páginas (16:9 3840×2160 y 9:16 2160×3840,
  misma línea de tiempo, el vertical **recompuesto**). Arrancar por el 16:9 y pasar el vertical aparte cuando se
  aprueba.
- **Pantallas y mockups en versión celular**, también en el horizontal. Marco simple, sin mano, a 0°, el mismo en
  todo el video. Lo que sólo existe en escritorio se transcribe a celular como pieza «PROVISORIA ·».
- Retícula explícita (16:9: márgenes 240, 12 columnas, texto 1 a 6 y celular 7 a 12, titulares siempre sobre el
  mismo borde). Zona segura Reels + Shorts en 4K: 480 arriba, 900 abajo, 120 izquierda, 280 derecha. Guías
  «ZONA SEGURA» y «RETÍCULA» como capas apagables.
- Legibilidad: Work Sans según `MANUAL-VIDEO.md` R5 (predeterminado SemiBold 600; Light con itálica solo para detalles, en casos puntuales; Sofi, 02/12/2026), titulares 150 a 190 px (16:9) y 170 a 210 px (9:16), interfaz ≥ 64 px
  en 4K (si no, acercar la cámara), un movimiento por vez, cortes en múltiplos de 0,5 s. El tiempo de cada frase:
  §3.
- Cerrar cada prompt con «reproducilo completo y revisá cuadro por cuadro…».
- **Datos coherentes:** mirar las capturas y elegir UNA fila o caso que coincida entre pantallas (RMS: Sáb 26 ·
  42 → 55). El gancho puede salir textual de los «casos de uso» de la ficha de Nexus.
- **CTA sin ruta confirmada:** no inventar subrutas; usar lo que se ve en las capturas («entrá a Huésped+ en tu
  PMS») y cerrarlo así, sin PENDIENTE.
- **Assets:** Claude Design no ve las carpetas locales; se le suben en el chat, nombrados con el número del brief
  («01 celular · …»), con carpeta por video y zip en la carpeta del proyecto. Pantallas de celular planas desde
  Figma: clonar el frame, `rescale(3)`, `get_screenshot` (1179×2556), bajar y **borrar el clon**. Verificar la
  transparencia de los recortes (ffprobe `rgba`). Pantallas reales que reemplazan provisorias: pedir que las
  **reconstruya en HTML** idénticas y reescribir las escenas a lo que muestran de verdad.
- Los guiones pasan por el **viralizador** de Nexus (ver `APRENDIZAJES-KIT-VERTICALES.md` y `KITS-Q4.md` §0).

### Videos por código con el formato de Claude Design (kit CRM, 12/11)

- Kit común `crm-kit.jsx` sobre `rms-helpers` y `animations-v3`; cada video una `Piece({V})` y dos `.dc.html`
  (horizontal y vertical) con la misma línea de tiempo; se compone a 1920×1080 o 1080×1920 y se escala ×2 a 4K.
- Render con `render.py` (Playwright con Chrome, seek sincrónico, pipe a ffmpeg BT.709): ~7 min por video de 30 s
  en 4K. Antes, cuadros de prueba con `TEST=…` y una hoja de contacto. Detalle en `render-4k.md`.
- **Versión con ventana (Pxsol IA, 02/11):** ventana real a la derecha desbordando el borde, titulares palabra por
  palabra a la izquierda; el hilo rojo pasa sólo por la calle entre titular y ventana (nunca cruza la interfaz); lo
  que se toca queda dentro del 90 % visible de la ventana.
- **Referencia de motion del kit PMS:** «¿Qué es Notion?» (YouTube `3HLMH9t1Q-g`), con chibis o íconos Pxsol en
  lugar de los personajes (30/11).

### Reel 9:16 de producto (RMS · Reglas con asistente, 25/11)
Se rehízo un reel anterior que fallaba en todo lo que no se hace: sin pantallas reales, renglones rojos
sobre el título, sin elementos gráficos, letras mal animadas, cortado. El rehecho: pantallas reales rearmadas,
recorte (la taza), motion senior y zona segura.
- Código: `src/reels/RmsReglas.tsx` del proyecto de videos, composiciones `RMS-Reglas-9x16` y
  `RMS-Reglas-9x16-GUIA` (zona segura prendida). Render `scripts/render-rms-reglas.sh` (4K 2160×3840).
- **Zona segura medida en 1080×1920:** x 60 → 940 (eje 500), y 240 → 1470; titular a y 372.
- Montos en CLP = Chile = **tuteo** en el copy; los globos del chat quedan en voseo porque son la UI.
- Lo transcripto de otro video (el chat del asistente) y los avisos rearmados se declaran.

### Glitch del titular tipeado (Racimo, 09/10)
El texto saltaba ~20 px al tipear: el caret `inline-block` corta el kerning, la línea al límite del ancho desborda
un instante a 3 renglones y el bloque centrado sube. Arreglo: holgura a la derecha mientras se tipea
(`marginRight: v ? 0 : -40`). Descartados: caret `inline` (se desubica) y palabras `nowrap`.

---

## 3 · Tiempo de lectura humana: REGLA DE ORO (30/11/2026)

«Están muy lindos, pero no te da tiempo a terminar de leer el texto… Tené siempre para los videos como regla de
oro que respete los tiempos de lectura humana.»

- **Cada texto queda ENTERO en pantalla 1 s + 0,32 s por palabra (≈190 ppm), mínimo 2,5 s**, contado desde que se
  puede empezar a leer hasta que empieza a salir. Vale para titulares, citas y la placa final (titular + bajada +
  botón).
- Si el guion no da ese tiempo, **no se acelera nada**: la escena se queda quieta con el texto ya entrado (hold)
  hasta cumplirlo. El video se alarga lo que haga falta.
- En código: `src/reels/pms/lectura.ts` del proyecto de videos (`palabras`, `leer`, `holds`, `remap`,
  `extra`). Cada video: `f = remap(useCurrentFrame(), HOLDS)` y duración = total + `extra(HOLDS)`. **Usarlo en todo
  video nuevo.**
- Video sin voz con guías (Studio): cada guía 4 s (2 compases a 120 bpm).
- Antes de entregar, mirar el video completo a velocidad real **leyendo cada texto en voz baja**.

---

## 4 · Música y sonido

### Quién pone la música
- **Por defecto los videos se entregan MUDOS** (27/11: la música se suma al final, en edición). No se
  compone música salvo pedido explícito.
- Con voz en off, la música es una **cama** que acompaña la voz: sin lead.
- **Licencias:** sólo temas de uso libre o con licencia, y sin tocarlos (ni tempo ni tono ni marca de agua). Usados:
  «It Will Be OK» de LiQWYD (CC BY 3.0, crédito en la descripción), «Touch ID» de Mokka (VR, con créditos), temas
  de oroclick de «libre uso» (Racimo), «Acoustic Inspiring Travel» de Infraction (kit PMS, 01/12). Rechazados: un
  tema de AudioJungle (licencia paga, Content ID) y un preview con marca de agua de MokkaMusic. Si un tema pide
  licencia, avisar: la decisión es de Marketing.
- **Reel con música:** antes de elegir el tema, buscar las referencias sonoras de la marca y decirlas
  («¿viste alguna referencia?»). Si suena «depre», pedir otro (03/11, Despegar: cálido y aspiracional).

### Criterio sonoro (desde el 05/10)
- **Rechazado:** «parece un ringtone monofónico». Leads con diente de sierra, melodía protagonista, efectos «pedorros».
- **Lo que sí:** sin leads; ambiental pero con onda; sonidos **redondos** (senos, triángulos, Rhodes y Wurli suaves,
  arpa, pads cálidos); estéreo amplio; **menos es más**: «quiero sentirme atraída, no que me repela».
- Referencia: **Matthew Halsall (Gondwana Records)**, spiritual jazz: armonía modal, arpa en arpegios, contrabajo en
  ostinato, escobillas y ride suaves, mucho aire.
- **Arpa por debajo de ~Do5**: en Do6 a Do7 con sonido redondo satura los parlantes de una PC común (06/10).
- **Bajo cálido y blusero, siempre muy simple:** fundamental con slide de medio tono, quinta en el 3, nota de paso
  cromática a la próxima fundamental.
- **Melodic house tipo Ben Böhmer** (Suite, 07/10): ahí la percusión SÍ vale. Percusión **afinada a la tonalidad**,
  hat-shaker blando en vez de hi-hat, snap corto en vez de clap (con reverb), rim ocasional, toms 808 redondos,
  swing compartido (~56 %) y **arpegio por frases** (a veces ausente). «Ojo con los picos de arpegios y leads.»
  Receta: `scripts/musica_suite_house.py`.
- «Tono depre» se corrigió a mayor (I, vi, IV, V).
- **La imagen va con la música:** cortes en tiempos fuertes, clics en el tiempo, pasos en compases enteros.

### Efectos de sonido
- Sólo si son parte de la composición (en tono, en tiempo, mismo espacio), nunca encima de la música. Síntesis de
  nivel «marca cara». Van sincronizados (clic, carga, aparición).
- **01/12, kit PMS:** «FX de sonido que no tengan estética IA, bien diseño de sonido» → foley sintetizado (clic de
  mouse, aire, papel, apoyo, tick, un acento de fieltro al cierre; sin campanas), nunca dos iguales.
  `scripts/sonido_pms_kit.py`.
- Tecleo (Racimo, 09/10): tiempos sacados de las fórmulas de tipeo del `.jsx`, tecla con clic + cuerpo + rebote,
  paneo por fila del teclado, música −3 dB mientras tipea. ⚠️ Medir teclas como **pico del transitorio contra RMS
  de la música en 2 a 8 kHz** (+13 a +25 dB quedó bien); RMS contra RMS las da por enterradas.

### Niveles
| Caso | Mezcla |
|---|---|
| Cama bajo locución o kit PMS | −23 LUFS |
| Inmersivo Pxsol IA (03/11) | ≈ −21 LUFS, efectos ~10 dB abajo |
| Racimo (temas a −9/−11) | −18 LUFS, pico ≤ −2 dBFS |
| Suite, VR | −16 LUFS, pico ≤ −1,5 dBFS |
| Música compuesta (house) | ~−14 LUFS, limitador −1 dBFS, graves en mono < 150 Hz |

Fade in 0,5 s y out 1,5 a 1,8 s. Medir correlación L/R (< 0,9), energía por bandas y pico. **Cambiar sólo el audio
no exige re-render**: se remuxea con `-c:v copy`.

---

## 5 · Calidad y entrega

**Regla (24/09): los videos salen siempre en la calidad más óptima para su plataforma y siempre
nítidos.** No es un extra: es el punto de partida. Por qué: los 5 del PMS salieron en 1080p con cuadros JPEG y color
sin etiquetar; se vieron borrosos y corridos en una Mac y hubo que rehacer todo en 4K.

- **4K por defecto** si el material lo permite (3840×2160 en 16:9, 2160×2160 en 1:1, 2160×3840 en 9:16). YouTube
  comprime mejor los 4K aunque se vean en 1080p.
- **Remotion:** cuadros `--image-format=png` (nunca JPEG con letra chica), tramos `--crf=10`, unión x264 `-crf 14
  -preset slow -tune stillimage` **re-encodeada** (con `-c copy` quedan huecos de ~50 ms).
- **Color BT.709 etiquetado** en rango TV: primarios, transferencia y matriz. QuickTime muestra mal lo que no está
  etiquetado. Con `image2pipe` hay que forzarlo: `-bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1`
  (el render de VR y Racimo salía con primarios `unknown`). Figma exporta BT.601: `EXPORT-ADS-Y-COLOR.md`.
- **Nivel H.264 5.1 y bitrate acotado en todo 4K** (08/10): con CRF 12 x264 eligió nivel 6.0 y los decodificadores
  por hardware de Windows rompían bloques en los mismos cuadros. Fijo: `-level 5.1`, CRF 14, `maxrate 50M`,
  `bufsize 100M`.
- **Antes de entregar:** ffprobe (resolución, `nb_frames` contra la composición, etiquetas), un cuadro contra un
  still PNG, saltos con `scripts/medir.py` (los picos en cortes tras un clic son esperados: se miran y se aceptan).
- **Si alguien lo ve borroso:** revisar el archivo primero. El visor de Drive comprime: pedir que lo descarguen.
- **Nombres:** `PXSOL <Producto> <Video>-16x9-4K.mp4` + `.srt`; locución en `docs/LOCUCION.md`.
- **Quien termina el video (Edición) exporta** con la misma resolución y bitrate alto.
- **Guion para Edición:** página generada desde `docs/LOCUCION.md` con tiempos, chip «Nuevo» en las líneas
  cambiadas y botón para copiar cada video (artifact privado de la serie PMS).

---

## 6 · Kits de video por rol (Edición y Paid Media)

Desde el 23/09, lo aprendido y las skills se dejan en un repo compartido para que otros equipos hagan videos. Hay un
kit para Edición y otro para Paid Media, cada uno en su propio repo.

- Cada kit tiene `sistema-pxsol/` (copia del repo de diseño), el proyecto de videos con su receta, `.claude/skills/`
  con **copias reales** (no symlinks), `KIT-VIDEOS.md` y `.gitattributes` con `*.sh eol=lf` (con CRLF, bash falla en
  Windows).
- **No se sincronizan entre sí**: cada uno se adapta a su rol.
- **Cómo ponerlos al día:** clonar el kit (los clones de trabajo no se guardan), copiar el repo de diseño con
  `git archive` a `sistema-pxsol/`, **respetar sus `CLAUDE.md`, `PROYECTOS.md` y `referencias/INVENTARIO.md`
  adaptados** (se les suma, no se pisan), sumar la tabla «Al día con el repo de diseño (fecha)», verificar 0
  archivos faltantes y pushear.
- **No va a los kits:** `web/px-modulos/` (tiene hoteles reales y reseñas), datos reales, renders (pesan: se
  renderizan o se piden). Las fotos de las piezas viven en Figma; si las piden, se exportan a `fotos/`.

### Kits de video por vertical (Q4 2026)
Lo aprobado de cada kit (brochures, landings, guiones, motion) está en `APRENDIZAJES-KIT-VERTICALES.md`. Para los
videos: una firma de motion por producto (§2), pantallas en celular en los videos de Claude Design, cierre según la
ficha (adopción o asesor) y el kit PMS Q4 en lenguaje inmersivo (`VIDEO-INMERSIVO.md`).

---

## 7 · Registro de videos entregados

Rutas relativas al proyecto de videos (`pms-comercial-y-pxsol-ia`, salvo FITPAR).

| Video | Fecha | Dónde vive | Notas |
|---|---|---|---|
| FITPAR horizontal 4K (2:45) | 28 y 29/09 | proyecto `fitpar` (`out/4K/PXSOL FITPAR horizontal-4K.mp4`, 4950 frames, BT.709) | Mundo con cámara; logos de OTAs (grilla 5×2), pagos Locales/Internacionales, metabuscadores y fiscales en tableros (`src/world/nodes/logoBoards.tsx`), sin filetes entre grupos. Lección: **la caja legal de una pieza apaisada es 896 × 501** (`maxWidthForLegibility(16)`); antes de proponer una, comparar su ancho mínimo contra 896. **El gate es el wrapping, no el tamaño** (angostar puede ser gratis: medirlo) |
| 5 videos PMS comercial | 23 y 24/09 | raíz del proyecto | Aprobados en 4K, en uso. Versión «situaciones y personas» aparte |
| CRM + 7 cortos de producto | 30/09 | `src/productos/` | 8 videos en un día, 16:9 4K. Receta `APRENDIZAJES.md` §8 |
| Motor de Reservas · 3 horizontales | 05/10 | `motorserie.ts` | Sin verticales (se decidió no hacerlas) |
| Studio (sólo Ads) sin voz | 06/10 | `src/studio/` | Hotel «Bahía Serena». Aprobado: «tiene flow» |
| Suite de marketing · Verano | 07/10 | `src/suite/` | Campaña paraguas de verano: ADS → REDES → MYLINKS → WEB. Versión elegida por Edición con música de 2BStudio (licencia a confirmar por Marketing) |
| 7 videos VR en 4K con música | 08/10 | carpeta del proyecto (de Claude Design) | Render 4K de `.dc` por CDP |
| 11 videos Racimo en 4K | 09/10 | carpeta del proyecto (de Claude Design) | 3840×1572, tecleo con sonido |
| Pxsol IA adopción inmersivo | 03/11 | `src/adopcion/` | Origen de `VIDEO-INMERSIVO.md` |
| RMS · Reglas con asistente (reel) | 25/11 | `src/reels/RmsReglas.tsx` | §2 |
| Kit PMS Q4 (8 videos 16:9 y 9:16) | 27/11 a 01/12 | `src/reels/pms/` | Inmersivo, tiempo de lectura, sonido del 01/12 |

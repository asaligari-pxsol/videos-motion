# Tarjetas personales e impresos chicos · receta

Aprobada por Diseño el 03/11/2026 (tarjetas del equipo de Chile, Figma Q4 · página CHILE,
frame `11441:498` de las 3 opciones). Vale para tarjetas y para cualquier impreso chico
que pase por guillotina.

---

## 1 · El archivo

- **Medida:** la pide el proveedor. La de Chile fue **9×5,5 cm en ilustración de 300 g**.
- **Frame en pt (1 px = 1 pt):** así el PDF que exporta Figma sale a tamaño real en Illustrator.
  - Corte de 90×55 mm = 255,12×155,91 pt.
  - **Sangrado de 3 mm** por lado, así que el frame mide 96×61 mm.
- **Capa «GUÍA · corte + zona segura · APAGAR AL EXPORTAR»**, bloqueada:
  - magenta = línea de corte;
  - celeste = zona segura de 4 mm adentro del corte.
  Se apaga antes de exportar. Es el mismo criterio que la guía de zona segura de ads.
- **Pasaje a Illustrator:** mesa de trabajo del tamaño de corte con 3 mm de sangrado. Los grises se convierten a **K en una sola
  tinta**: el gris de la X #E4E4E7 ≈ K 12 y el texto #2B2B33 ≈ K 85.

## 2 · Guillotina (lo que más se nota y más se olvida)

La guillotina se corre 1–2 mm. Por eso:

1. **Ninguna recta paralela al corte a menos de ~6 mm.** Un borde recto a 4 mm delata
   el corrimiento: el margen se ve desparejo o torcido.
2. **Ninguna punta, borde ni línea a 0–3 mm del corte, de ninguno de los dos lados.** O queda dentro de
   la zona segura, o pasa claramente a sangre, ≥ 2–3 mm más allá del corte. Si no, sale
   un «piquito» o una línea cortada a medias.
3. **En las tramas y los patrones se miden todas las rectas contra los dos cortes**, y el patrón
   se corre hasta que ninguna caiga en la franja de riesgo.
4. **Los textos y el QR van siempre dentro de la zona segura.**

Se mide en mm con un script (posición de cada vector respecto del corte), no a ojo.

## 3 · Impresión en ilustración de 300 g

- **Líneas ≥ 0,45 pt**, mejor 0,5–0,6 pt.
- **Texto ≥ 5,5 pt.** Lo secundario va en #2B2B33, no en #555: en papel #555 se lava.
- **Grises:** en bloques macizos, sí. **En línea fina, no**, porque sale tramado y granulado.
- **Canto pintado:** necesita 600 g o duplex. En 300 g no rinde.

## 4 · El QR: que guarde el contacto

- Va un **vCard 3.0** con N, FN, ORG, TEL y EMAIL. Se saca la URL para bajar de versión.
- Se genera con `segno` y se dibuja como **path vectorial relleno**, por corridas por fila, no como
  trazos. Antes de entregar se verifica decodificándolo.
- **Tamaño:** 14–20 mm. Módulo mínimo de ~0,3 mm.
- **Nombres con tilde:** el QR se rehace cuando el nombre cambia. Va en UTF-8.

## 5 · Datos de las personas

- **El cargo y el nombre exacto salen de Nexus**, con `nexus_list_metadata type=owners`, que trae el
  `jobTitle` de Talento. **No se inventan cargos.**
- **Formato del cargo:** como figura en Nexus, sin la sigla del país si la tarjeta ya dice «Pxsol Chile»
  con su bandera. Ejemplos: «Líder Comercial», «BDR · Ejecutiva Comercial».
- **Idioma por país:** Chile en **tú** («Escanea y guarda mi contacto»). El voseo es sólo para
  Argentina.

## 6 · La X de Pxsol en impresos

Recursos tomados de la página de Colombia del Q4: remeras de la Expohost, «marco X».

- **Sí:**
  - Una sola X protagonista.
  - **Cerrada**, con sus esquinas redondeadas, cuando vive dentro de la tarjeta. Abierta «no cierra en los costados».
  - **A sangre** cuando la idea es monumental.
  - Línea de tinta + **sombra dura gris desplazada en horizontal**, con relleno blanco en la línea
    principal para que no se crucen («líneas superpuestas»).
  - Maciza en **gris Pxsol #E4E4E7** cuando es grande.
- **Continuidad frente/dorso:** la X ocupa el mismo lugar físico en las dos caras. Si en el
  frente se va por la derecha, en el dorso entra por la izquierda, como si atravesara el papel.
- **No:**
  - muchas líneas (6 filetes por pieza);
  - una **trama de X**: con 4 piezas se vuelve textura y le compite al logo;
  - el negro macizo, «violento» sobre blanco;
  - el fondo negro;
  - más rojo que el de la X del logo (Chile es «sobrio»).
- **El frente siempre lleva PXSOL + «Software hotelero *all-in-one*».** Una cara sin logo, no.

## 7 · Entregar para que otra persona elija

Un único frame grande con título, formato y nombres, y **un panel por opción**: un título, una línea
que explica la idea, el frente y los dorsos. Las tarjetas se **mueven** al panel, no se copian, así
el archivo de imprenta es uno solo y lo elegido sale directo a Illustrator.

## 8 · De Figma a Illustrator a la imprenta (aprendido el 04/11/2026, tarjetas de Chile)

**Antes de exportar desde Figma**
- Apagá la capa de guías y exportá cada cara en **PDF**: frame de 96×61 mm en pt, vectorial.
- **Aplaná (Ctrl + E) todo lo que tenga marcos que recortan anidados**, por ejemplo una bandera en círculo armada con marco › marco › arte. Figma exporta cada recorte como máscara. Cuando en Illustrator se suelta la máscara de la tarjeta, las anidadas se rompen y ese elemento **desaparece**.
- El marco de la tarjeta siempre llega como máscara de recorte. Soltarla y borrar ese rectángulo es normal.
- Los **contornos de Figma llegan como rellenos**, no como trazos.

**En Illustrator**
1. *Archivo › Modo de color del documento › CMYK*.
2. Mesa de trabajo (Shift + O): punto de referencia en el **centro** y **90×55 mm**, el corte. Se revisa en *Opciones de mesa de trabajo*: el ancho y el alto tienen que quedar en 90×55.
3. *Archivo › Configurar documento › Sangrado*: **3 mm** con el **candado cerrado**, así se aplica a los cuatro lados.
4. Colores:
   - **Rojo Pxsol: C0 M100 Y100 K10**, a mano (el automático da C9 M100 Y100 K2).
   - **Grises y negros** con *Edición › Editar colores › Convertir a escala de grises*, tono por tono, usando *Selección › Igual › Color de **relleno***.
   - Si el texto fino queda en **negro rico** (por ejemplo C78 M69 Y53 K64), se convierte también: con el registro corrido sale borroso.
5. *Texto › Crear contornos*.
6. Las líneas negras de 0 a 3 mm del borde de la mesa son su contorno: con Ctrl + Shift + H se confirma que no se imprimen.

**Exportar:** *Guardar como › Adobe PDF*.
- Ajuste preestablecido **[PDF/X-1a:2001]**.
- Sólo **Marcas de recorte** (en algunas versiones, «de límite»): Roman, 0,25 pt, desplazamiento 3 mm.
- ✔ Usar la configuración de sangrado del documento.
- Salida: *Convertir en destino (conservar números)*, con destino **Coated FOGRA39**.

**Chequeo antes de mandar** (script con pymupdf):
- TrimBox 90×55 y BleedBox 96×61, OutputIntent FOGRA39;
- 0 fuentes y 0 operadores RGB;
- **lista de colores CMYK usados**: lo que no sea K solo, el rojo de marca o un color permitido (bandera) se pinta de verde en una copia para ver qué elemento es;
- el QR decodificado.

**No hacer:** reescribir con pymupdf (overlay, garbage o deflate) un PDF que va a Illustrator, porque Illustrator mostró **sólo lo agregado**. Si hay que agregar algo, va al final del **mismo** content stream con guardado **incremental**, conservando el original.

**A la imprenta:** el frente (uno para todos) y un dorso por persona, más el papel (ilustración 300 g), el tamaño (9×5,5), 4/4 y el laminado (mate o sin).

## 9 · Sin Illustrator (regla desde el 10/11/2026)

La regla: «nunca más pasar las cosas por Illustrator». El PDF de imprenta se arma por script.

- **Variante de una pieza aprobada** (otro nombre, teléfono, mail o QR): se parte del **X-1a final aprobado** y, con pymupdf, se sacan sólo los objetos que cambian, usando una redacción con `PDF_REDACT_LINE_ART_REMOVE_IF_COVERED`, que borra únicamente lo que queda tapado por completo, así el fondo no se toca.
  - Los textos nuevos van en **contornos** generados con HarfBuzz + fontTools en la misma Work Sans (el nombre lleva tracking −1 %). Se ubican por la caja de tinta que da Figma, con un offset de 27 pt para el sangrado.
  - Los colores van en K: nombre y QR en K 100, contactos en K 75.
- **Chequeo antes de entregar:**
  - 0 píxeles distintos contra el original fuera de las zonas cambiadas;
  - TrimBox, BleedBox y OutputIntent;
  - 0 fuentes y 0 RGB;
  - el QR decodificado.
- Sale directo a la imprenta, sin pasar por Illustrator. Así se hicieron dos dorsos nuevos del equipo de Chile (10/11).

## 10 · Qué PDF/X pedir (10/11/2026)

Manda la ficha técnica de la imprenta. Si no dice nada:

| Formato | Qué permite | Para qué piezas |
|---|---|---|
| **PDF/X-1a** | Sólo CMYK, sin transparencias (se acoplan). | Tarjetas, folletos, offset. |
| **PDF/X-4** | Transparencias vivas y RGB con perfil. | Banners, roll ups y lonas, sobre todo con sombras, desenfoques o degradés de Figma, para que no aparezcan cortes ni bandas al acoplar. |

En gran formato, el sangrado tiene que estar en el frame de Figma (el corte más el sangrado de la imprenta) y las fotos tienen que llegar a 100–150 dpi al tamaño real.

- **Gran formato (banners, roll ups):** se deja listo el PDF a tamaño real, con TrimBox y BleedBox, marcas de corte, CMYK FOGRA39, texto en contornos, fotos a 100–150 dpi y vista previa. Pedir siempre la **ficha técnica** de la imprenta (zona segura, bolsillo del roll up, PDF/X que piden). Si pasan medidas y sangrado, se arma el frame con guías.
- X-3 casi no se pide. «X-8» no existe (cuando aparece, casi siempre se quiso decir X-4).
- Sublimación (mouse pads) suele preferir RGB: confirmarlo con la ficha antes de mandar el X-1a.

## 11 · Pieza nueva de Figma a PDF/X-1a, sin Illustrator (receta del 30/11/2026)

`figma-pdf-a-x1a.py` (con `fogra39.icc` al lado). Primer uso: mouse pads C, D y E de Colombia.
- **El PDF sale de Figma sin export manual:** `download_assets` del MCP con `defaultFormat: pdf` devuelve una URL que se baja con curl (sin el límite de 48 KB de las otras vías). Apagar la GUÍA antes y prenderla después. Si se exporta a mano con la GUÍA prendida, el script la saca igual.
- **Qué hace el script:** saca la GUÍA (rellenos magenta 1,0,1 y celeste 0,.75,1); saca la capa de texto invisible de Figma (Type3 «FigmaGlyphs»: el texto real ya viene en vectores); quita la SMask del frame y los /Group de transparencia; pasa todo a DeviceCMYK (FOGRA39 relativo + BPC; grises neutros sólo K; rojo Pxsol 0/100/100/10; negro de fondo 60/40/40/100; blancos sin tinta); arma Media con 12 mm de margen, BleedBox, TrimBox, marcas de corte de registro 0,25 pt a 5,5 mm, OutputIntent, Info y XMP X-1a:2003, PDF 1.4. `--nobleed` para piezas sin sangrado.
- **Verificación:** `--rgb` genera la misma geometría en RGB para comparar píxeles contra el original (0 diferencias fuera de la guía).
- Ojo: los azules saturados (`#2340C8`) se apagan en FOGRA39 (fuera de gama). Avisar.
- `figma.flatten` por script sobre una bandera en círculo **pierde el recorte circular**: no aplanar por script; si hace falta, Ctrl + E a mano en Figma (§8).
- Los QR van como path relleno (§4): **los SVG de QR con trazo (stroke) se rompen en Figma.**

## 12 · Stickers troquelados (30/11/2026)

- **El corte va JUSTO al borde del diseño, sin borde blanco** (el criterio: «no me gusta que tenga esos 2 mm, para nada»). CutContour 0,3 mm hacia adentro del dibujo: `stickers-cutcontour.py --border=-0.3`.
- **Se diseñan desde el inicio como UNA sola forma:** nada de piezas sueltas (etiquetas, vapor, platitos) ni píxeles que se toquen sólo por la esquina. Una sigla de dos piezas (la P y la X del PX) se une por lado o va en dos stickers.
- **Stickers redondos no**: hay que hacerles base redonda para imprimir y quedan raros.
- Cómo sale: se exporta como SVG un frame temporal con las bases de cada sticker (relleno negro); Shapely toma la silueta, une piezas cercanas, suaviza entrantes y corta sólo agujeros grandes. El corte va como trazo de 0,25 pt en tinta plana /Separation /CutContour (alternativa magenta), con sobreimpresión. El arte sale de `figma-pdf-a-x1a.py --nobleed`. Filtrar los paths del fondo de sección que trae el SVG.
- **Material:** nunca papel ni propalcote (los de Hotelga se despegaron y desgranaron). Recomendado: vinilo blanco + laminado, troquel al contorno; o UV DTF transparente con blanco de respaldo.
- **Mouse pad:** poliéster con base de caucho de 3 o 4 mm, sublimado, bordes cosidos, negro enriquecido. Frame 610×310 mm para 600×300 (5 mm de sangrado) y zona segura de 15 mm por la costura.

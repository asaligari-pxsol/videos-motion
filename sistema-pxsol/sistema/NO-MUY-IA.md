# NO «MUY IA»: lista negra y control antes de entregar

Este archivo reúne todo lo que se rechaza porque «se ve muy IA» y lo que no tiene que volver a pasar nunca (10/11/2026). Hay que leerlo antes de entregar cualquier pieza: placas, ads, orgánicos, stories, brochures, decks, landings o mails.

## Prohibido

| Qué | En lugar de eso |
|---|---|
| Hueco o corte seco entre la foto y el diseño: la foto termina y abajo sigue el color plano del fondo | Foto a sangre completa, o que termine debajo de una tarjeta o bloque sólido que la pise |
| Cuadrículas decorativas: retícula de líneas verticales, piso de líneas en perspectiva, grillas de fondo | Fondo liso del manual o foto real; la perspectiva sale de la foto (arquitectura). **Excepción:** los videos UGC que se aprobaron con cuadrícula (VR REIMPACTO 1 y 2, 12/11) no se marcan |
| Renglones o hairlines entre ítems, filetes junto al texto | Tarjetas blancas con sombra en capas, proximidad, aire, íconos con significado |
| Numeración decorativa (01 / 02 / 03, «01 / 05») | Íconos, orden visual, flechas diseñadas para los pasos |
| Guiones (—, –, « - ») para separar, para incisos, en rangos («USD 50–150») o como signo menos («−70 %») (02/11, «nunca nunca») | Puntos medios (·), coma, punto y seguido, dos puntos, otra frase |
| Comillas angulares « » en el texto de una pieza (13/11) | Comillas “ ”. Si la pieza es una cita o un testimonio, una “ gigante en Work Sans (~1300 px en 1080×1350) del verde de la marca (jade en VR) detrás del texto, **con opacidad baja**: acompaña, no compite. Si ahí había un halo, se apaga |
| Glass, blur, difuminados y halos borrosos (brochures, VR) | Tarjetas blancas sólidas, fotos a sangre sin fundidos. **Única excepción aprobada (13/11):** **una** tarjeta glass grande teñida del color de la marca sobre una foto de arquitectura con formas marcadas (story VR del 18/12, Figma `3704:18252`). Glass chico, decorativo o repetido sigue prohibido; ante la duda, preguntar |
| Todo alineado a la izquierda (landings) | Cabezas centradas |
| Texto alineado a la izquierda sin un borde o una columna que lo justifique (por ejemplo, titular a la izquierda sobre un celular centrado en 9:16) | Centrado sobre el eje del visual; a la izquierda sólo si comparte el borde con una columna, tarjeta o lista |
| Formas geométricas de acento, subrayados decorativos, SemiBold/Bold en titulares | Light/Regular con énfasis tipográfico |
| Stock posado, conceptos genéricos, recortes vacíos | Fotos reales, objetos simbólicos con contenido |
| Cara linda en primer plano, peinada y posando; ejecutivo de saco con los brazos cruzados como «hotelero» («pinta de garca»); chica con mochila como anfitriona (30/11, 1/12) | **Detalles** (manos con mate y llaves), escenas con varias personas en movimiento y luz natural. El hotelero parece dueño real de un alojamiento chico, sin objetos de viaje. En el prompt: «unedited snapshot taken with a phone, ordinary people, imperfect framing, documentary-style, not a model, not stock» |
| **Pantalla de celular vacía o negra** en una foto (30/11, story de Agencias) | Un mockup compuesto por nosotros con la pantalla real, o el celular **de dorso** («phone seen from the back, screen facing away from camera») y el contenido en tarjetas legibles sacadas de pantallas reales. Revisar con zoom cada foto con celular, laptop o monitor |
| Objetos sin sus marcas: calculadora sin números, ticket o planilla en blanco, registradora sin cifras, formulario sin campos (30/11: «no me gusta que no tenga números por dios… es MUY IA») | Todo el texto que el objeto lleva en la vida real, impreso, legible y **coherente**: el ticket suma el total del visor y ese total coincide con la pantalla de al lado. Pedirlo en el prompt y revisar con zoom; si la IA erra, corregir copiando glifos del mismo objeto |
| Recorte de una mano o un brazo con el corte visible dentro del cuadro (30/11) | Recorte más grande que **sale a sangre desde abajo**: los bordes cortados del PNG quedan fuera del cuadro. Entra subiendo, sin sombra de piso, y la pantalla del celular queda entera, legible y en zona segura |
| Elementos rotados: uno solo inclinado, o pares compensados (−5° y +4°) (16/10, «no rotes nada!») | Todo a 0°. La profundidad sale de escala, sombra, superposición y desenfoque (`tokens.md` §3) |
| Relojes anticuados (30/11) | Relojes modernos y estéticos |
| Tarjeta blanca redondeada con sombra flotando sobre una foto (20/11) | **Panel partido:** banda sólida `#F7F8F8` de borde a borde con logo y texto, y la foto a sangre con canto recto |
| Objetos vacíos o «plantilla»: etiqueta kraft en blanco, calendario o cuaderno con hojas vacías (18/11, 20/11) | Objetos con uso y vida: calculadora con números, celular con una pantalla real |
| Renglones o subrayados **dentro de objetos generados** (carteles, etiquetas) (18/11) | En el prompt: «no lines, no underline, no rules, no ornaments», y revisar con zoom |
| Llaves físicas, campana o timbre: «súper antiguo» (18/11, 24/11) | Objetos contemporáneos: celular con notificación, botón de ascensor moderno, valija, toalla |
| Arcos, círculos o bandas de color sólido detrás de los recortes para darles contraste (24/11, «JAMÁS») | Recortes reales, un mockup de celular con la promo o una foto a sangre. Superponer solo si da profundidad |
| Fondos crema, beige o arena, halos de colores inventados, grano anti-bandas (24/11) | `#F9F9F9` + wash rosa `#FFAEAE` y celeste `#CCE7FF` de 25 % como máximo; la anti-banda se resuelve al exportar |
| Letra manuscrita tipo Caveat («infantil, muy dibujito») | Work Sans; solo el tilde a mano |
| Sombra DROP_SHADOW sobre el rectángulo de un recorte (sale un cuadro gris) | Sombra de piso con una elipse con degradé |
| Recortes en exceso sobre fondo liso | Mayoría de fotos, varios mockups y pocos recortes |
| «Deslizá →» con flechita en la portada del carrusel (02/12, carrusel Nuevo PMS) | Que la continuidad invite a deslizar: un elemento que se corta en el borde y sigue en la placa siguiente |
| Carrusel de placas sueltas, cada una con su tarjeta y su texto, sin hilo gráfico (02/12) | **Carrusel continuo:** se diseña como un panorama sobre una cuadrícula, con recortes, pantallas y gráficas que cruzan los bordes entre placas y un símbolo que cuenta la idea |
| Objetos literales o lúdicos: casco de obra sobre una toalla (20/10), antifaz, yo-yo (16/10) | Símbolos de la nueva hotelería con sentido: piedras apiladas «módulo a módulo», celular, valija |
| Objeto que necesita una frase para entenderse: el farol de «la luz que llega», la lámpara de «Preguntale» (10/11, «no entiendo esta lámpara») | UI que muestre el beneficio, u objetos que se entienden solos (balanza = margen, lupa = «no a ojo», candado con llave = usuario propio) |
| Pills o barras vacías como «UI» (26/10: «no sé si tiene mucho sentido esas pills vacías») | Datos reales: un recorte ampliado de la pantalla real (huéspedes y noches, cobros, liquidación, bandeja) |
| Todas las hojas o placas con el recorte «chantado a la derecha», como hechas con plantilla (18/11, 26/11) | Variar: colgado del borde, a sangre, saliendo por un borde, integrado a la tipografía, o sin recorte |
| Mockup «004/White» (el Nothing transparente) (02/11) | Celular vectorial limpio con bisel grafito y la pantalla real, o el 005/Midnight |
| Línea vertical separando dos logos en un co-branding (Mercado Pago × PxsolPay, 02/12; el precedente de B2B.reservas todavía la tiene: no copiarlo) | Los logos separados solo por aire |
| Elementos «random» repetidos (notificaciones, tarjetas flotantes, íconos sueltos) en número par o pisándose (02/12) | **Siempre impares (3 o 5)**, en escalera alternando x, con aire entre sí y sin tocar el CTA |

## Control antes de decir «listo»

Hay que revisar cada pieza a tamaño completo, con captura:

1. **Foto sin huecos:** si la foto va a sangre, el rectángulo mide igual que el frame. Si termina antes, termina debajo de un elemento sólido. **Al pasar de 4:5 a 9:16, agrandar la foto al nuevo alto.** Este fue el error de la story de VR Colombia (10/11).
2. **Sin líneas finas repetidas:** ni retícula ni perspectiva ni renglones.
3. **Sin números decorativos, guiones ni glass.** Buscar `[—–−]| - ` y `«|»` en todos los textos de la sección.
4. **Fotos generadas, con zoom:** ninguna pantalla vacía, ningún objeto en blanco, ningún renglón dentro de un objeto, ningún logo dibujado por la IA.
5. **Las guías y las zonas seguras van apagadas.**
6. **Recortes de renders (Mokker):** el bbox se mide con alpha > 0. La sombra suave llega lejos, y si el frame la corta se ve un borde recto.
7. **Fotos de personas a la misma escala:** mismo alto de cabeza, ojos a la misma línea, ninguna estirada.

Todas las reglas de oro juntas: `REGLAS-DE-ORO.md`.

Si aparece un rechazo nuevo por «muy IA», se suma a esta tabla.

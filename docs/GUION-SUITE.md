# Guion · Suite de marketing de PXSOL — sin voz en off

Corrección del video Studio (07/10/2026) con la devolución: **es para la campaña paraguas,
no para Studio** (Studio es sólo Ads; no incluye Redes Sociales ni MyLinks). **16:9, 4K, 2:24, sin
locución.** Código `src/suite/Suite.tsx` (composición `SuiteMarketing-16x9`); el de Studio queda
intacto en `src/studio/Studio.tsx` como base para una pieza sólo de Ads.

## Lo que se pidió y cómo se resolvió

| Pedido | Resolución |
|---|---|
| Que desde el principio se entienda que son herramientas que trabajan juntas | Portada «PXSOL Suite de marketing» con el **mapa** de las cuatro herramientas unidas por una línea y «Cuatro herramientas que trabajan *juntas*» |
| Recorrido ADS → REDES → MYLINKS → WEB o motor | Escena nueva **Web y motor** con el sitio del hotel (`suite-sitio`, `-resultados`, `-checkout`) |
| Transiciones que expliquen qué aporta cada una y cómo se conecta | Tres **puentes** con el mapa: se enciende la herramienta siguiente y dos renglones dicen qué aportó la anterior y qué hace la próxima. Al final, **repaso** con el mapa completo |
| 0:22, Meta con logo y Google escrito | Los dos con **logo oficial con nombre** (`terceros/meta-lockup.png`, `terceros/google.svg`) |
| Música «medio depre» | Música nueva, `scripts/musica_suite.py`: Do mayor, más movimiento y brillo, sin batería |
| Link a la landing de pretemporada | **Falta la URL.** Si va escrita en el cierre, se re-renderiza sólo el último tramo |

## Campaña paraguas de verano (07/10)

El video vende **Ads y el Gestor de Redes** dentro de la campaña de temporada. Frases de la campaña
que usa: «El verano no avisa» (gancho y cierre) · «Preparate para la temporada de verano»
(portada) · «Impulsá las reservas de tu hotel con IA» (cierre). **«Con IA» sólo donde la ficha de
Nexus lo respalda:** Ads, «audiencias y creatividades con IA», y Redes, generación de piezas con IA
(⚠️ en la ficha figura en el plan Enterprise / Web Custom). La promo de ejemplo pasa de
«Escapada de primavera» a «Escapada de verano».

## Escenas (120 bpm, 1 compás = 60 frames)

| # | Frames | Tiempo | Qué se ve | Texto |
|---|---|---|---|---|
| 1 | 0–240 | 0:00–0:08 | Gancho (igual que Studio) | «El verano *no avisa.*» → «Tu huésped ya te busca en Google…» → «…y termina reservando *por la OTA.*» |
| 2 | 240–480 | 0:08–0:16 | Portada con el mapa | «PXSOL Suite de marketing» · «Preparate para *la temporada de verano.*» · Ads — Redes Sociales — MyLinks — Web y motor · «Cuatro herramientas que trabajan *juntas.*» |
| 3 | 480–840 | 0:16–0:28 | Etapas del huésped, Meta y Google con logo | «Meta genera la demanda. *Google la captura.*» |
| 4 | 840–1500 | 0:28–0:50 | Ads en modo guía (5 guías) | igual que Studio |
| 5 | 1500–1740 | 0:50–0:58 | Beneficio de Ads | «0% de comisión por reserva» · «Fee fijo mensual» · «Especialistas sólo en hotelería» · «Audiencias y creatividades *con IA.*» |
| 6 | 1740–1920 | 0:58–1:04 | Puente 1 | «Ads te pone *frente al huésped.*» → «Tus redes hacen *que no te olvide.*» |
| 7 | 1920–2520 | 1:04–1:24 | Redes en modo guía (4 guías; sale «Calendario, analítica y tu marca») | «Tus publicaciones, *creadas con IA.*» |
| 8 | 2520–2700 | 1:24–1:30 | Puente 2 | «Cada publicación *invita a conocerte.*» → «MyLinks lo junta todo *en un solo link.*» |
| 9 | 2700–3300 | 1:30–1:50 | MyLinks en modo guía (4 guías) | «Todos tus links, *en uno.*» |
| 10 | 3300–3480 | 1:50–1:56 | Puente 3 | «Y desde ese link, *un clic…*» → «…y está en tu web, *listo para reservar.*» |
| 11 | 3480–3900 | 1:56–2:10 | Web y motor en modo guía | «Tu web, *donde se reserva.*» · 1 «Tu huésped busca *en tu web.*» · 2 «Ve habitaciones *y precios.*» · 3 «Y reserva directo, *sin intermediarios.*» |
| 12 | 3900–4080 | 2:10–2:16 | Repaso | «Cuatro herramientas, *un solo recorrido.*» · mapa completo · «Del primer clic *a la reserva directa.*» |
| 13 | 4080–4320 | 2:16–2:24 | Cierre | logo · «El verano no avisa. Preparate para la temporada. *Impulsá las reservas de tu hotel con IA.*» · «Hablá con tu asesor comercial.» |

**Qué no se dice:** que las herramientas se sincronizan solas entre sí, que reemplazan a un
community manager, resultados garantizados ni cifras. El mapa muestra el **recorrido del
huésped**, no una integración técnica.

## Si piden más corto

Lo que más rinde sacar: el beneficio de Ads (−8 s) y una guía por producto (−4 s cada una).

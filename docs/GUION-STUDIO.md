# Guion · Pxsol Studio (Ads + Redes Sociales) — sin voz en off

Pedido del 06/10/2026. **16:9, 4K, 80 s, sin locución**: todo se entiende con texto en
pantalla, guías y recuadros sobre las pantallas reales. Música propia (abajo).

**Fuentes:** ficha de producto Hotel Ads de Nexus (03/10) · Figma «propuesta comercial studio»
(Q3-2026) · capturas reales del `11` (`web-adsinv`, `web-analytics`, `web-rrss`).
**No se usan** `adsdist` ni `adsfact`: muestran «comisión facturada» y la oferta actual es fee
fijo con 0 % de comisión por reserva.

## Lenguaje visual

Toma de la referencia (*Top 3 Claude Code Skills*) **el ritmo**: tipografía cinética palabra por
palabra, mezcla de tamaños e itálicas, objetos que entran y se quedan quietos. **No** toma la grilla
de fondo ni su paleta.

- Fondo `#F9F9F9` liso, sin grilla ni patrón. Titulares Work Sans Light, énfasis en itálica.
- Las pantallas van en tarjeta (radio 16, sombra ink), rectas, siempre completas.
- **Modo guía**: el resto de la pantalla se oscurece, la zona se ilumina con un recuadro de trazo
  rojo y al costado aparece una tarjeta con número y una frase corta («1 de 3»). Como el tour de
  una app, pero es gráfica del video: no se inventa interfaz.
- Ads usa su color de producto `#3CAEE7` sólo en su cápsula. Redes Sociales no tiene color de
  producto: va en grafito.
- Cortes en tiempos fuertes: 120 bpm, 1 compás = 2 s.

## Escenas

| # | Compases | Tiempo | Qué se ve | Texto en pantalla |
|---|---|---|---|---|
| 1 | 0–4 | 0:00–0:08 | Tipografía cinética. Una barra de búsqueda escribe una consulta; arriba aparecen las OTAs | «Tu huésped ya te eligió.» → «Te busca en Google…» → *hotel internacional precio* → «…y reserva *por la OTA*.» |
| 2 | 4–6 | 0:08–0:12 | Portada | Kicker «Pxsol Studio» · «Atraé huéspedes. *Publicá con orden.*» · cápsulas **Ads** y **Redes Sociales** |
| 3 | 6–12 | 0:12–0:24 | Las 4 etapas del huésped, una por una, con su búsqueda. Después, Meta y Google se ubican sobre las etapas | Inspiración *glamping en Bariloche* · Comparación *hotel boutique en Mendoza* · Verificación *hotel internacional precio* · Post-reserva *check in hotel internacional* → «Meta *genera* la demanda. Google la *captura*.» |
| 4 | 12–22 | 0:24–0:44 | Panel de Ads en modo guía: Inversión y después Analytics | 1 «Cuánto invertiste en Google y Meta» · 2 «Cuántas reservas volvieron» · 3 «Qué campaña rinde más» · 4 «Cada paso del recorrido, medido» · 5 «De dónde llega tu tráfico» |
| 5 | 22–26 | 0:44–0:52 | Beneficio, tipográfico | numeral **0 %** «de comisión por reserva.» → «Fee fijo mensual.» → «Especialistas *sólo* en hotelería.» |
| 6 | 26–36 | 0:52–1:12 | Gestor de Redes Sociales en modo guía | Kicker «Y para tus redes» · «Todo tu contenido, *en un solo lugar*.» · 1 «Conectá Instagram y Facebook» · 2 «Creá y programá» · 3 «Mirá qué sale y cuándo» · 4 «Calendario, analítica y tu marca» · 5 «Qué funcionó» |
| 7 | 36–40 | 1:12–1:20 | Cierre aprobado de la serie | «Atraé huéspedes. Publicá con orden. *Potenciá tu venta directa.*» · logo grande · «Hablá con tu asesor comercial.» |

**Qué no se dice:** que Ads gestiona tus redes o crea contenido (la propuesta lo excluye: el gestor
lo usa el hotel), resultados garantizados ni cifras de ahorro.

## Música

Original, sintetizada en `scripts/musica.py` (versión Studio). **Upbeat sin batería**: el pulso
lo llevan los instrumentos punteados, sin percusión.

- **La menor (dórico)**, 120 bpm. Progresión de cuatro compases, cálida y sin tensión.
- **Cuatro capas, cada una con su lugar** en frecuencia y en el estéreo, para que no se pisen:
  - **Bajo** redondo (seno + un poco de triángulo), ostinato sincopado · centro · graves.
  - **Rhodes suave**, acordes a contratiempo · 30 % izquierda · medios graves.
  - **Arpa / kalimba** en arpegios de corcheas · 40 % derecha · medios agudos.
  - **Pad cálido** muy bajo, abierto · estéreo amplio · sólo sostiene.
- Sin leads ni melodía al frente. Nada agudo ni filoso: todo con filtro pasa-bajos suave.
- Los eventos del video suenan **dentro** de la música, en tono y en tiempo: cada guía que aparece
  es una nota de arpa del acorde; la portada y el cierre, un acorde de Rhodes.
- Forma: entra pad + arpa (escena 1), se suma el bajo con la portada, Rhodes desde la escena 3,
  se vacía en el beneficio (escena 5) y vuelve completa para Redes; el cierre queda en el acorde.

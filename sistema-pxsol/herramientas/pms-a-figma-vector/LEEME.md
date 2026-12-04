# PMS real → Figma en vector

Lleva una pantalla del PMS a Figma en **capas vectoriales, con texto vivo**: queda idéntica a la real y se ve nítida a cualquier tamaño. Así se recrea una pantalla «exactamente igual» sin maquetar a mano. Primer uso: Tarifas y Disponibilidad, 04/12/2026 (`piezas/pantallas-pms/tarifas-y-dispo-2026-12-04/`).

## Pasos

1. La persona abre el PMS en su Chrome con su propia sesión. El agente nunca escribe contraseñas.
2. Se usa la **cuenta demo** y **solo se mira**. En los formularios se pueden marcar opciones para que aparezca una tabla, pero nunca se guarda: se cierra con «Cerrar sin guardar».
3. Se pega `pms-a-figma.js` en la página, con `javascript_tool`. El script lee el DOM y no lo modifica.
4. Se pide `html_to_figma` (Figma MCP) con el `nodeId` de la página destino y se hace `fetch(submitUrl, {method:'POST', headers:{'Content-Type':'text/html'}, body: __doc('nombre')})` **desde la página**.
5. Se revisa en Figma con captura: que el texto no esté cortado, los íconos, los triangulitos y el anonimizado.

## Lo que aprendimos (04/12)

- **La extensión de Chrome no deja leer el HTML de vuelta**: bloquea las cadenas que parecen cookies o base64. Por eso el POST a Figma sale directo desde la página.
- **`font-family` con comillas dobles rompe el `style=""`**: se pierden el tamaño y el peso, y todo sale a 16 px. Va con comillas simples.
- La fuente del PMS es **Public Sans** y Figma la tiene.
- Los íconos son **MDI**, una fuente de íconos en `::before`. Se pasan a PNG 4x con canvas.
- Los **triangulitos de restricción** se dibujan con bordes CSS. Si no se tratan, salen cuadrados: se convierten a SVG.
- Los avisos fijos (`ol` con `position:fixed`, como «Hay una nueva versión») se saltean.
- **Una URL de `html_to_figma` por pantalla.** Con varias juntas y `cssSelector`, la llamada pasa los 45 s de la consola y entran de a pedazos. Los POST se mandan sin `await`.
- **Para escalar en una pieza:** se clona el frame vector, `rescale(k)` y se recorta dentro del marco con `clipsContent`. El PNG 2x sale con el truco de clonar, `rescale(2)` y `get_screenshot`.

## Anonimizado (`__anon`)

Cambia el hotel por «Hotel Los Álamos», el usuario por «Laura Gómez», el avatar por un círculo liso y los precios y cupos por +9 %. Antes de correrlo, cargar los nombres reales de la sesión en `window.__ANON_PARES = [['hotel real','Hotel Los Álamos'],['usuario real','Laura Gómez']]`. **Antes de usar el resultado, buscar** el nombre real del hotel, del usuario y de la ciudad: tiene que dar 0. Si la pantalla trae huéspedes o mails, anonimizarlos también (nombres, mails y teléfonos ficticios).

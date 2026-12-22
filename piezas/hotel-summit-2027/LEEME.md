# Hotel Summit 2027 · «Vuelve en 2027» con mapa que se enciende

Anuncio de que vuelve el Hotel Summit de Pxsol a Patagonia, Cuyo, Chile y Colombia, sin fechas ni sedes. Aprobado el 22/12/2026 para redes y correo. Es la pieza de referencia del recurso **mapa que se enciende** (`pxsol-design-system/sistema/MOTION-PROMO.md`).

| Archivo | Qué es |
|---|---|
| `summit-2027-post-1x1.mp4` / `.png` | Post del feed: mapa de Sudamérica con las cuatro zonas. Nunca se vacía. |
| `summit-2027-storie-9x16.mp4` / `.png` | Historia: el mapa vive en la pantalla de un celular en mano. |
| `summit-2027-banner-mail.png` | Banner fijo para el correo. |
| `mapa-sudamerica-sedes-summit-2027.svg` | Mapa vectorial, un trazado con nombre por país y por zona. |

## Técnico

- **Medidas:** post 1080 × 1080, historia 1080 × 1920, banner 2400 × 1200 (1200 × 600 a 2x).
- **Video:** MP4 H.264 High, 30 fps, 10 s, BT.709 etiquetado, sin pista de audio.
- **Imagen:** PNG RGB con perfil sRGB.
- **Tipografía:** Work Sans en títulos, zonas y pantalla; Inter en la bajada.
- **Color:** rojo `#D20A11`, países `#D4D4D6`, fondo gris claro con las líneas del techito del logo.
- **Motion del post:** arranca con todo en rojo; desde 1,1 s se enciende una zona por vez cada 1,35 s, con salto del pin; a los 6,75 s vuelven todas. Título, logos, pines y nombres están en todos los cuadros, así cualquier portada automática muestra la placa completa.
- **Motion de la historia:** títulos en máscara desde 0,15 s; el celular sube desde 0,5 s; Colombia 1,75, Chile 2,3, Cuyo 2,85 y Patagonia 3,4 s, cada una con su pin que cae; saltos en cadena a 4,9 y 7 s; salida desde 9 s.
- **Curvas:** entradas 0.16,1,0.3,1; rebotes 0.34,1.45,0.64,1; salidas 0.7,0,0.84,0; cambios de color 0.65,0,0.35,1.
- **De dónde sale:** Figma «Q1 2027 · ENE/FEB/MAR», página KIT SUMMIT 2027, sección «KIT GENERAL CON MOTION». Se regenera con `export_video` a 2x, escalado a 1080 y conversión a BT.709.

## No se puede

- Sacar las Malvinas o Tierra del Fuego del mapa, ni deformar los contornos.
- Vaciar el post en algún cuadro.
- Poner ciudades, sedes o fechas sin confirmar: el pin marca la región.
- Usar el techito del pin como logo suelto.
- Sumar halos, desenfoques o decoración.

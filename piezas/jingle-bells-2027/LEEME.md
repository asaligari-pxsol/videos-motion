# Jingle bells 2027 · stories del 25/12 con «luz y sombra sobre la foto»

Saludo de fiestas genérico para Pxsol hoteles y Pxsol Vacation Rentals. Aprobado el 03/12/2026 y programado para el 25/12/2026 en Instagram y Facebook. Es la pieza de referencia del recurso **luz y sombra sobre la foto** (`sistema-pxsol/sistema/MOTION-PROMO.md`).

| Archivo | Qué es |
|---|---|
| `story-hoteles-la-casa-se-llena-1080x1920.mp4` / `.png` | Pxsol hoteles: fachada de noche. Las ventanas se prenden primero dibujando «2027» y después se llena toda la casa. |
| `story-vr-la-puerta-se-enciende-1080x1920.mp4` / `.png` | Pxsol Vacation Rentals: la puerta arranca a oscuras y la guirnalda se enciende en cadena alrededor, como una bienvenida. |

## Técnico

- **Formato:** 1080 × 1920 (9:16). Zona segura de 270 a 1650 px en alto.
- **Video:** MP4 H.264 High, 30 fps, 10 s, BT.709 etiquetado, audio mudo.
- **Imagen:** PNG RGB con perfil sRGB (el cuadro estático muestra todas las luces encendidas).
- **Tipografía:** Work Sans.
  - Hoteles: titular en dos líneas; «¡Felices *fiestas!*» abajo, con «fiestas!» en itálica dorada; logo blanco abajo a la derecha.
  - VR: logo Pxsol VR arriba a la izquierda; «¡Felices / *fiestas!*» a 104 px; bajada en Regular 32 px, en blanco.
- **Motion:**
  - Textos por máscara, línea por línea (expo 0.16,1,0.3,1).
  - Las luces se encienden con parpadeo 0 → 0,7 → 0,25 → 1.
  - Hoteles: el 2027 dígito por dígito desde 1,15 s; el resto al azar desde 3,9 s.
  - VR: 42 tramos de guirnalda en cadena desde 1,3 s, a 0,055 s uno de otro: suben por la izquierda, cruzan por arriba y bajan por la derecha.
  - Vida suave entre 5 y 7,6 s.
  - Apagado en orden inverso desde 8,2 s y salida de textos en orden inverso (easing de entrada 0.7,0,0.84,0). El loop cierra a oscuras.
- **Fotos:** generadas con IA, 1792 × 2400.
  - Hoteles: la fachada se rehízo con `luz-ventanas-grilla.py`, porque las ventanas originales no seguían una grilla.
  - VR: la guirnalda se apagó con `luz-foto-apagar.py`. La foto va a escala 0,8 corrida −320 px, y lleva una sombra radial detrás del texto para el contraste.
- **De dónde sale:** Figma «Q4 2026 · OCT-NOV-DIC», página POSTALES, sección «STORIES 25/12 · MOTION». Se regenera con `export_video` → `figma-mp4-a-709.sh` y la captura del frame → `png-rgb-srgb.py`.

## No se puede

- Mover, escalar ni hacer «latir» la foto: sólo se enciende su luz.
- Recortar las stories a 4:5 sin revisar el contraste del texto.
- Cambiar el color de las luces (son cálidas, de la foto).
- Usar los tramos con `FILL`.
- Poner URL en la gráfica.

# Render 4K largo en una máquina de diseño con poca RAM

Cómo sale un video largo en 4K sin perder horas. Medido el 28 sep 2026 con el video de FITPAR:
4950 frames, 3840×2160. Script: `sistema-pxsol/herramientas/render-4k-por-tramos.sh`.

La calidad de entrega (PNG, crf, BT.709) es la regla de siempre: 4K por defecto, cuadros PNG,
color BT.709 en rango TV **etiquetado**. Así se ve bien también en Mac.

---

## La máquina (medido 17/09 y 30/11/2026)

- **15,4 GB de RAM.** Figma (~2,5 GB) y Chrome (~2,5 GB) muchas veces **no se pueden cerrar**, porque se siguen
  usando mientras algo rinde (17/09). Quedan ~3 GB libres. Si se pueden cerrar, el render vuelve a entrar entero.
- **Antes de arrancar, mirar cuánta RAM hay libre y avisar el costo en tiempo.**
- A concurrencia por defecto (12 Chrome, ~3,9 GB) un render de 4500 frames murió en el 2530 a los 45 min; a
  concurrencia 4, en el 329. Remotion escribe el MP4 al final: **no quedó nada**. Cada muerte deja huérfanos
  (`chrome-headless-shell` y `node`) reteniendo memoria: matarlos antes de reintentar.

## Los números

- **Si la máquina anda justa de RAM**, usar `render-pms-lento.sh` (repo de motion): es el mismo `render-pms.sh` con `--concurrency=1`. Tarda más, pero no se cae.
- **~2,5 s por frame a 4K con `--concurrency=2`**, o sea ~20 min cada tramo de 500 frames. El
  video de 2:45 tardó **~3 h 30 min** en total.
- **Medir antes de prometer:** rendir 100 frames de prueba con la configuración final y
  multiplicar. La primera estimación a ojo es siempre optimista.
- Con Chrome y Figma abiertos, la velocidad casi no cambió (19-22 min por tramo).

## Las cuatro reglas

1. **Por tramos de 500, con checkpoint.** El script salta los tramos que ya existen y pesan, así
   que un corte no pierde lo hecho. Remotion escribe el MP4 al final: un render de una sola
   corrida que muere no deja nada.
2. **Lanzarlo como proceso aparte de Windows, no como tarea de fondo de Claude Code.** La sesión
   corta sus tareas de fondo cuando la RAM baja de ~1 GB y la sesión está quieta. Pasó a los 40
   minutos. Con `Start-Process` (bash oculto) terminó entero:

   ```powershell
   Start-Process "$env:ProgramFiles\Git\bin\bash.exe" -ArgumentList '-lc','"cd /ruta/al/proyecto && bash herramientas/render-4k-por-tramos.sh > out/render.log 2>&1"' -WindowStyle Hidden -PassThru
   ```

   Y vigilarlo desde la sesión: cada tramo terminado, `FALLÓ`, y si el PID sigue vivo.
3. **Parar un render es matar el bucle padre primero.** `TaskStop` mata el envoltorio: el `bash`
   del script sigue vivo y **salta al tramo siguiente**. Matar por PID el proceso cuya línea de
   comando contiene el nombre del script, después los `remotion render` y los
   `chrome-headless-shell.exe`, y **contar que quedan 0**. El Chrome de quien usa la máquina
   es `chrome.exe`: no se toca.
4. **Si se cambian assets a mitad de render**, el bundle ya armado no los ve. Dejar terminar el
   tramo en curso si no los usa, parar, relanzar: el script rearma el bundle y salta lo hecho.

## Los tramos fallan en silencio (30/11/2026, kit PMS)

Con 1,5 a 3 GB libres, los tramos se caían sin aviso (Chrome muerto, «x264 malloc failed») y la unión igual decía
«LISTO» con tramos faltantes: Caja 9x16 salió con 300 cuadros y la 16x9 con 1050.

- `rellenar-pms.sh <CompId> <total> "<nombre>"` (repo de motion): rinde **sólo los tramos que
  faltan** (de 150, concurrencia 1, hasta 3 reintentos), **une sólo si están TODOS** y verifica con ffprobe
  `nb_frames == total` antes de decir «LISTO … (N cuadros)».
- **Nunca entregar un render sin comparar los cuadros contra la duración de la composición.**
- Lanzar con `Start-Process` + Monitor del log. **Un render a la vez.**
- Alternativa que funcionó en las series de producto (septiembre): **primer plano** con `timeout 590`, de a 2 a 4
  archivos por llamada.
- Si cambia sólo la portada, borrar el primer tramo (`00000.mp4`) y volver a correr; si cambia contenido, borrar los
  tramos afectados (el checkpoint reusa lo viejo).

## Render 4K de un `.dc.html` de Claude Design (VR 08/10, Racimo 09/10)

Para pasar a 4K videos que Claude Design entrega en 1080p:
- `render4k.mjs` (Chrome headless por CDP): busca el stage con `[data-om-exportable-video-with-duration-secs]`, lo
  adelanta cuadro a cuadro con el evento `data-om-seek-to-time-frame` `{time, sync:true}` y manda PNG por cuadro a
  ffmpeg x264. Escala con el device scale factor (DSF 2 → 3840×2160; Racimo 2560×1048 con DSF 1,5 → 3840×1572).
  El script no quedó guardado en el repo: se rearma con esta receta.
- ⚠️ **No aislar el stage con `visibility`**: muestra Shots ocultos.
- ⚠️ **De a 2 en paralelo** (4 se quedó sin RAM); matar sólo los Chrome con el prefijo del script en la línea de
  comando.
- ⚠️ Con `image2pipe` las etiquetas de color no quedan: forzar
  `-bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1`.
- En el 4K cargan las fotos que en los MP4 originales salían como recuadros grises.
- **Variante con Playwright (kits Q4, nov 2026):** copiar el archivo y poner `motionEditor:false, provisionalTags:false`
  en `TWEAK_DEFAULTS`; servir la carpeta; Playwright con `channel='chrome'` y viewport 4K; CSS que deja visible sólo
  el svg exportable; el mismo evento de seek; PNG por pipe a ffmpeg en tramos de 180 cuadros. ~6 min por video;
  ffmpeg usa ~3,6 GB. Los flags `-color_primaries` de ffmpeg con libx264 NO quedan en el stream: después del render,
  `-c copy` con el `h264_metadata` de arriba y verificar con ffprobe.
- Este ffmpeg no tiene `drawtext`: las hojas de tiempos se arman aparte.

## Nivel H.264: 5.1 siempre (08/10/2026)

Con CRF 12, x264 eligió **nivel 6.0** y los decodificadores por hardware de Windows rompían bloques siempre en los
mismos cuadros (con ffmpeg por software se veían perfectos). En toda entrega 4K: **`-level 5.1`, CRF 14,
`maxrate 50M`, `bufsize 100M`**.

## Antes de entregar

- `ffprobe`: 3840×2160, `nb_frames` exacto, `color_range=tv`, `bt709` en los tres campos, nivel 5.1.
- Extraer del MP4 un cuadro de cada plano nuevo y **mirarlo**, y compararlo contra un still de
  referencia (diferencia media esperable < 3 sobre 255, por el pasaje a BT.709).
- Un MP4 de 2:45 pesa ~720 MB. Mandarlo por Drive o WeTransfer y pedir que **lo descarguen**:
  el visor de Drive lo comprime.

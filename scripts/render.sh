#!/usr/bin/env bash
# Render por tramos con checkpoint: resumible, y no pierde todo si el sistema mata el proceso.
# Uso: bash scripts/render.sh [compId ...]   (sin args: las 10)
set -u
# Nombre de entrega (decisión, 23/09/2026): «PXSOL PMS <Video>-<formato>.mp4».
cd "$(dirname "$0")/.."
TRAMO=600
# ESCALA=2 → 4K (3840×2160 y 2160×2160): las capturas del PMS ya están a 2x, así que es detalle
# real, no reescalado. Pedido (24/09) para YouTube. Sale en out/4K/ con sufijo -4K.
ESCALA=${ESCALA:-1}
SUF=""; TR="out/tramos"; [ "$ESCALA" = "2" ] && { SUF="-4K"; TR="out/tramos-4k"; }
# Versión «situaciones y personas» (ids terminados en -P): carpeta y prefijo propios.
salida() {
  case "$1" in
    *-P) mkdir -p "out/situaciones-y-personas"; echo "out/situaciones-y-personas/PXSOL PMS + situaciones y personas ${1%-P}.mp4" ;;
    # Los 5 del PMS llevan «PXSOL PMS»; los de producto (CRM y los cortos, 30/09) sólo «PXSOL».
    General-*|Plano-*|Caja-*|Inventario-*|Facturacion-*) if [ -n "$SUF" ]; then mkdir -p out/4K; echo "out/4K/PXSOL PMS $1$SUF.mp4"; else echo "out/PXSOL PMS $1.mp4"; fi ;;
    *) if [ -n "$SUF" ]; then mkdir -p out/4K; echo "out/4K/PXSOL $1$SUF.mp4"; else echo "out/PXSOL $1.mp4"; fi ;;
  esac
}
IDS=${@:-"Plano-16x9 Plano-1x1 General-16x9 General-1x1 Caja-16x9 Caja-1x1 Inventario-16x9 Inventario-1x1 Facturacion-16x9 Facturacion-1x1"}
npx remotion bundle src/index.ts --out-dir=.stills/bundle --log=error >/dev/null 2>&1 || { echo "bundle falló"; exit 1; }
npx remotion compositions .stills/bundle 2>&1 | grep -E "^[A-Za-z]+-(16x9|1x1)(-P)? " > .stills/comps.txt
for id in $IDS; do
  total=$(awk -v id="$id" '$1==id{print $4}' .stills/comps.txt)
  [ -n "$total" ] || { echo "sin duración para $id"; continue; }
  mkdir -p "$TR/$id"; : > "$TR/$id/lista.txt"
  for ((i=0; i<total; i+=TRAMO)); do
    fin=$(( i+TRAMO-1 < total-1 ? i+TRAMO-1 : total-1 ))
    f="$TR/$id/$(printf %05d $i).mp4"
    echo "file '$(basename "$f")'" >> "$TR/$id/lista.txt"
    if [ -s "$f" ]; then continue; fi
    npx remotion render .stills/bundle "$id" "$f.tmp.mp4" --frames=$i-$fin --scale=$ESCALA --image-format=png --crf=10 --concurrency=2 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" || echo "FALLÓ $id $i"
    # Chrome headless que quedó colgado (NO toca el Chrome del usuario, que es chrome.exe).
    if command -v taskkill >/dev/null; then taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1; else pkill -f chrome-headless-shell 2>/dev/null; fi
  done
  # Color (24/09): los tramos salen sin etiqueta (o en rango completo) con matriz BT.601, y QuickTime los muestra
  # corridos. La unión pasa a rango TV y BT.709, con las etiquetas explícitas.
  # Se re-codifica la unión con tiempos continuos: con -c copy quedan huecos de ~50 ms en cada
  # empalme (el audio mudo de cada tramo es más largo que el video) y se ven como micro-pausas.
  "${FFMPEG:-ffmpeg}" -y -loglevel error -f concat -safe 0 -i "$TR/$id/lista.txt" -an -vf "setpts=N/30/TB,scale=in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709" -r 30 -c:v libx264 -crf 14 -preset slow -tune stillimage -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "$(salida "$id")" && echo "✓ $id ($total frames)"
  # Música (assets del Motor, 05/10/2026): si existe public/musica/<id>.wav, va como pista AAC.
  m="public/musica/${id%-*}.wav"; o="$(salida "$id")"
  if [ -f "$m" ] && [ -f "$o" ]; then
    "${FFMPEG:-ffmpeg}" -y -loglevel error -i "$o" -i "$m" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart "$o.tmp.mp4" && mv "$o.tmp.mp4" "$o" && echo "  ♪ con música"
  fi
done
echo FIN

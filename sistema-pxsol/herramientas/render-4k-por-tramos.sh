#!/usr/bin/env bash
# Render 4K por tramos con checkpoint (resumible). Pipeline aprobado el 24/09/2026:
# cuadros PNG, tramos crf 10, unión x264 crf 14 slow stillimage, BT.601 → BT.709 rango TV etiquetado.
set -u
# Uso, desde la raíz del proyecto Remotion:
#   COMP=World OUT="out/4K/Mi video-4K.mp4" bash ruta/render-4k-por-tramos.sh
# Ver sistema/render-4k.md: lanzarlo como proceso aparte de Windows, no como tarea de fondo.
COMP=${COMP:-World}; OUT=${OUT:-"out/4K/$COMP-4K.mp4"}; ENTRY=${ENTRY:-src/index.ts}
TRAMO=500; TR="out/tramos-4k/$COMP"
mkdir -p "$TR" "$(dirname "$OUT")"
npx remotion bundle "$ENTRY" --out-dir=.stills/bundle --log=error >/dev/null 2>&1 || { echo "bundle falló"; exit 1; }
total=$(npx remotion compositions .stills/bundle 2>&1 | awk -v c="$COMP" '$1==c{print $4}')
[ -n "$total" ] || { echo "sin duración para $COMP"; exit 1; }
echo "$COMP: $total frames"
: > "$TR/lista.txt"
for ((i=0; i<total; i+=TRAMO)); do
  fin=$(( i+TRAMO-1 < total-1 ? i+TRAMO-1 : total-1 ))
  f="$TR/$(printf %05d $i).mp4"
  echo "file '$(basename "$f")'" >> "$TR/lista.txt"
  if [ -s "$f" ]; then echo "salta $i"; continue; fi
  t0=$(date +%s)
  npx remotion render .stills/bundle "$COMP" "$f.tmp.mp4" --frames=$i-$fin --scale=2 --image-format=png --crf=10 --concurrency=2 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" && echo "✓ tramo $i-$fin en $(( $(date +%s)-t0 )) s" || echo "FALLÓ tramo $i"
  taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1
done
FF=${FFMPEG:-ffmpeg}; command -v "$FF" >/dev/null || FF="npx remotion ffmpeg"
$FF -y -loglevel error -f concat -safe 0 -i "$TR/lista.txt" -an -vf "setpts=N/30/TB,scale=in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709" -r 30 -c:v libx264 -crf 14 -preset slow -tune stillimage -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "$OUT" && echo "✓ LISTO $OUT"
echo FIN

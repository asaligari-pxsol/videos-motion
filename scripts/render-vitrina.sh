#!/usr/bin/env bash
# Vitrina del PWA de FITPAR (05/10/2026): los 5 loops, por tramos con checkpoint.
# Uso: bash scripts/render-vitrina.sh [seccion ...]   (sin args: las 5)
# Salida: out/vitrina/<seccion>.mp4 (2560×1440, H.264, sin audio, BT.709) + <seccion>.jpg (póster).
# Cuadros en 4K (escala 2), bajados a 2560 con lanczos en la unión. 2560 y no 4K: el marco del PWA ocupa ~2/3 del ancho de la pantalla; con capturas a 2x es nítido
# y cada archivo pesa lo que un PWA offline puede guardar.
set -u
cd "$(dirname "$0")/.."
TRAMO=600
ESCALA=2
TR="out/tramos-vitrina"; OUT="out/vitrina"; mkdir -p "$OUT"
IDS=${@:-"pms channel-manager crm sitio-web rms"}
[ -d .stills/bundle-vit ] || npx remotion bundle src/index.ts --out-dir=.stills/bundle-vit --log=error >/dev/null 2>&1 || { echo "bundle falló"; exit 1; }
npx remotion compositions .stills/bundle-vit 2>&1 | grep -E "^vitrina-" > .stills/comps-vit.txt
for id in $IDS; do
  comp="vitrina-$id"
  total=$(awk -v id="$comp" '$1==id{print $4}' .stills/comps-vit.txt)
  [ -n "$total" ] || { echo "sin duración para $comp"; continue; }
  mkdir -p "$TR/$id"; : > "$TR/$id/lista.txt"
  for ((i=0; i<total; i+=TRAMO)); do
    fin=$(( i+TRAMO-1 < total-1 ? i+TRAMO-1 : total-1 ))
    f="$TR/$id/$(printf %05d $i).mp4"
    echo "file '$(basename "$f")'" >> "$TR/$id/lista.txt"
    [ -s "$f" ] && continue
    npx remotion render .stills/bundle-vit "$comp" "$f.tmp.mp4" --frames=$i-$fin --scale=$ESCALA --image-format=png --crf=10 --concurrency=2 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" && echo "  $id $i" || echo "FALLÓ $id $i"
    if command -v taskkill >/dev/null; then taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1; fi
  done
  n=$(grep -c . "$TR/$id/lista.txt"); hechos=$(ls "$TR/$id"/[0-9]*.mp4 2>/dev/null | grep -vc tmp)
  [ "$n" = "$hechos" ] || { echo "… $id: $hechos/$n tramos"; continue; }
  # Web: H.264 High, yuv420p, BT.709 etiquetado, faststart, GOP de 1 s para que el loop arranque sin espera.
  "${FFMPEG:-ffmpeg}" -y -loglevel error -f concat -safe 0 -i "$TR/$id/lista.txt" -an -vf "setpts=N/30/TB,scale=2560:1440:flags=lanczos:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709" -r 30 -c:v libx264 -profile:v high -crf 20 -preset slow -tune stillimage -g 30 -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "$OUT/$id.mp4" \
    && "${FFMPEG:-ffmpeg}" -y -loglevel error -i "$OUT/$id.mp4" -frames:v 1 -q:v 3 "$OUT/$id.jpg" \
    && echo "✓ $id ($total frames, $(du -h "$OUT/$id.mp4" | cut -f1))"
done
echo FIN

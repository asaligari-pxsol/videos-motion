#!/usr/bin/env bash
# Render por tramos con checkpoint: resumible, y no pierde todo si el sistema mata el proceso.
# Uso: bash scripts/render.sh [compId ...]   (sin args: las 10)
set -u
# Nombre de entrega (decisión, 23/09/2026): «PXSOL PMS <Video>-<formato>.mp4».
cd "$(dirname "$0")/.."
TRAMO=600
# Versión «situaciones y personas» (ids terminados en -P): carpeta y prefijo propios.
salida() {
  case "$1" in
    *-P) mkdir -p "out/situaciones-y-personas"; echo "out/situaciones-y-personas/PXSOL PMS + situaciones y personas ${1%-P}.mp4" ;;
    *) echo "out/PXSOL PMS $1.mp4" ;;
  esac
}
IDS=${@:-"Plano-16x9 Plano-1x1 General-16x9 General-1x1 Caja-16x9 Caja-1x1 Inventario-16x9 Inventario-1x1 Facturacion-16x9 Facturacion-1x1"}
npx remotion bundle src/index.ts --out-dir=.stills/bundle --log=error >/dev/null 2>&1 || { echo "bundle falló"; exit 1; }
npx remotion compositions .stills/bundle 2>&1 | grep -E "^[A-Za-z]+-(16x9|1x1)(-P)? " > .stills/comps.txt
for id in $IDS; do
  total=$(awk -v id="$id" '$1==id{print $4}' .stills/comps.txt)
  [ -n "$total" ] || { echo "sin duración para $id"; continue; }
  mkdir -p "out/tramos/$id"; : > "out/tramos/$id/lista.txt"
  for ((i=0; i<total; i+=TRAMO)); do
    fin=$(( i+TRAMO-1 < total-1 ? i+TRAMO-1 : total-1 ))
    f="out/tramos/$id/$(printf %05d $i).mp4"
    echo "file '$(basename "$f")'" >> "out/tramos/$id/lista.txt"
    if [ -s "$f" ]; then continue; fi
    npx remotion render .stills/bundle "$id" "$f.tmp.mp4" --frames=$i-$fin --concurrency=2 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" || echo "FALLÓ $id $i"
    # Chrome headless que quedó colgado (NO toca el Chrome del usuario, que es chrome.exe).
    if command -v taskkill >/dev/null; then taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1; else pkill -f chrome-headless-shell 2>/dev/null; fi
  done
  # Se re-codifica la unión con tiempos continuos: con -c copy quedan huecos de ~50 ms en cada
  # empalme (el audio mudo de cada tramo es más largo que el video) y se ven como micro-pausas.
  "${FFMPEG:-ffmpeg}" -y -loglevel error -f concat -safe 0 -i "out/tramos/$id/lista.txt" -an -vf "setpts=N/30/TB" -r 30     -c:v libx264 -crf 15 -preset slow -pix_fmt yuv420p -movflags +faststart "$(salida "$id")" && echo "✓ $id ($total frames)"
done
echo FIN

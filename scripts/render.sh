#!/usr/bin/env bash
# Render por tramos con checkpoint: resumible, y no pierde todo si el sistema mata el proceso.
# Uso: bash scripts/render.sh [compId ...]   (sin args: las 10)
set -u
cd "$(dirname "$0")/.."
TRAMO=600
IDS=${@:-"Plano-16x9 Plano-1x1 General-16x9 General-1x1 Caja-16x9 Caja-1x1 Inventario-16x9 Inventario-1x1 Facturacion-16x9 Facturacion-1x1"}
npx remotion bundle src/index.ts --out-dir=.stills/bundle --log=error >/dev/null 2>&1 || { echo "bundle falló"; exit 1; }
for id in $IDS; do
  total=$(npx remotion compositions .stills/bundle --log=error 2>/dev/null | awk -v id="$id" '$1==id{print $4}')
  mkdir -p "out/tramos/$id"; : > "out/tramos/$id/lista.txt"
  for ((i=0; i<total; i+=TRAMO)); do
    fin=$(( i+TRAMO-1 < total-1 ? i+TRAMO-1 : total-1 ))
    f="out/tramos/$id/$(printf %05d $i).mp4"
    echo "file '$(basename "$f")'" >> "out/tramos/$id/lista.txt"
    if [ -s "$f" ]; then continue; fi
    npx remotion render .stills/bundle "$id" "$f.tmp.mp4" --frames=$i-$fin --concurrency=2 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" || echo "FALLÓ $id $i"
    taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1
  done
  (cd "out/tramos/$id" && npx remotion ffmpeg -y -loglevel error -f concat -safe 0 -i lista.txt -c copy "../../$id.mp4") && echo "✓ $id ($total frames)"
done
echo FIN

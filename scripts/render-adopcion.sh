#!/usr/bin/env bash
# Render del video de adopción Pxsol IA en 4K (--scale=2), por tramos con checkpoint, y unión en BT.709.
# Uso: bash scripts/render-adopcion.sh [desde_tramo hasta_tramo]
set -u
cd "$(dirname "$0")/.."
ID=${ID:-PxsolIA-Adopcion-16x9}; TOTAL=${TOTAL:-1260}; TRAMO=180; TR="out/tramos-4k/$ID"
mkdir -p "$TR"
[ -d .stills/bundle ] || npx remotion bundle src/index.ts --out-dir=.stills/bundle --log=error >/dev/null 2>&1
: > "$TR/lista.txt"
for ((i=0; i<TOTAL; i+=TRAMO)); do
  fin=$(( i+TRAMO-1 < TOTAL-1 ? i+TRAMO-1 : TOTAL-1 ))
  f="$TR/$(printf %05d $i).mp4"; echo "file '$(basename "$f")'" >> "$TR/lista.txt"
  [ -s "$f" ] && continue
  if [ -n "${SOLO:-}" ] && [ "$i" != "$SOLO" ]; then continue; fi
  npx remotion render .stills/bundle "$ID" "$f.tmp.mp4" --frames=$i-$fin --scale=2 --image-format=png --crf=10 --concurrency=1 --log=error >/dev/null 2>&1 && mv "$f.tmp.mp4" "$f" && echo "✓ tramo $i" || echo "FALLÓ tramo $i"
  taskkill //F //IM chrome-headless-shell.exe >/dev/null 2>&1
done

#!/bin/bash
# figma-mp4-a-709.sh <entrada.mp4> <salida.mp4>
# El MP4 de Figma viene en BT.601 rango TV y SIN etiqueta: Meta y los navegadores lo leen como
# 709 y el color se lava. Esto lo convierte a BT.709 etiquetado, H.264 High, 30 fps, faststart
# y audio mudo. Ver sistema/EXPORT-ADS-Y-COLOR.md §1.
set -e
in="$1"; out="$2"; mkdir -p "$(dirname "$out")"
ffmpeg -v error -y -i "$in" -f lavfi -i anullsrc=r=48000:cl=stereo \
 -vf "scale=in_color_matrix=bt601:in_range=tv:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p" \
 -r 30 -c:v libx264 -profile:v high -preset slow -crf 14 \
 -x264-params colorprim=bt709:transfer=bt709:colormatrix=bt709 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
 -c:a aac -b:a 128k -shortest -movflags +faststart "$out" </dev/null

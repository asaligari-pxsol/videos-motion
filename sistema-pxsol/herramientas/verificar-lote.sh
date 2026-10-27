#!/bin/bash
# verificar-lote.sh <carpeta>
# Control de un lote de ads antes de entregar (sistema/EXPORT-ADS-Y-COLOR.md §4):
# MP4 = etiquetas BT.709, 30 fps, duración y loop (SSIM primer/último cuadro);
# PNG = RGB, perfil sRGB y tamaño exacto contra el «W×H» del nombre; nombres rotos («Â», «Ã»).
R="$1"; bad=0
while IFS= read -r f; do
  info=$(ffprobe -v error -select_streams v -show_entries stream=color_primaries,color_transfer,color_space,r_frame_rate -of csv=p=0 "$f" </dev/null)
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" </dev/null)
  ss=$(ffmpeg -i "$f" -sseof -0.04 -i "$f" -filter_complex "[0:v]trim=end_frame=1[a];[1:v]trim=end_frame=1[b];[a][b]ssim" -f null - </dev/null 2>&1 | grep -o "All:[0-9.]*" | cut -d: -f2)
  ok=1; [ "$info" = "bt709,bt709,bt709,30/1" ] || ok=0
  awk -v s="$ss" 'BEGIN{exit !(s>=0.99)}' || ok=0
  [ $ok = 1 ] || { bad=$((bad+1)); echo "REVISAR  $f  [$info] dur=$dur loop=$ss"; }
done < <(find "$R" -name "*.mp4" | sort)
echo "MP4 a revisar: $bad"
PYTHONUTF8=1 python -I - "$R" <<'PY'
import sys, glob, os, re
from PIL import Image
bad = n = 0
for f in glob.glob(sys.argv[1] + '/**/*.png', recursive=True):
    n += 1; im = Image.open(f); m = re.search(r'(\d+)×(\d+)\.png$', f)
    if im.mode != 'RGB' or 'icc_profile' not in im.info or (m and im.size != (int(m[1]), int(m[2]))):
        bad += 1; print('REVISAR', f, im.size, im.mode)
print('PNG revisados:', n, '· a revisar:', bad)
rot = [p for p in glob.glob(sys.argv[1] + '/**/*', recursive=True) if 'Â' in p or 'Ã' in p]
print('Nombres rotos:', len(rot))
PY

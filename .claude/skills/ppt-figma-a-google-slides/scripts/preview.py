import json,sys,os
# Uso: python preview.py <carpeta> <hoja> <segundos> <salida.jpg>  (99 = cuadro final)
os.chdir(sys.argv[1]); sys.argv=sys.argv[1:]
from PIL import Image, ImageSequence
S=1.5
lay={r['i']:r for r in json.load(open('out/layout.json',encoding='utf8'))}
i=int(sys.argv[1]); t=float(sys.argv[2]) if len(sys.argv)>2 else 99
bg=Image.open(f'out/s{i:02d}_bg.jpg').convert('RGBA')
for g in lay[i]['gifs']:
    im=Image.open('out/'+g['file']); fr=None; acc=0
    canvas=None
    for k,f in enumerate(ImageSequence.Iterator(im)):
        fr=f.convert('RGBA')
        if acc>=t*1000: break
        acc+=f.info.get('duration',40)
    bg.alpha_composite(fr,(int(round(g['x']*S)),int(round(g['y']*S))))
bg.convert('RGB').save(sys.argv[3])

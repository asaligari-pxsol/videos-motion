"""png-rgb-srgb.py <entrada.png> <salida.png>

El PNG de Figma sale RGBA y sin perfil de color: cada plataforma lo interpreta a su manera.
Esto lo pasa a RGB sobre blanco con el perfil sRGB incrustado. Ver sistema/EXPORT-ADS-Y-COLOR.md §1.
"""
import sys
from PIL import Image, ImageCms

im = Image.open(sys.argv[1])
if im.mode != 'RGB':
    bg = Image.new('RGB', im.size, (255, 255, 255))
    bg.paste(im, mask=im.split()[-1] if im.mode == 'RGBA' else None)
    im = bg
icc = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
im.save(sys.argv[2], 'PNG', icc_profile=icc, optimize=True)

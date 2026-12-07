"""Satelital del hero (webp en 4 anchos), ajustada a partir de
src/assets/lote-demo/satelital.jpg, que no se toca:

- Adentro del lote, donde el vigor es bajo (NDVI de capa-ndvi.png: el
  ambiente BAJA y las cabeceras), el maíz se ve estresado: menos verde, más
  hacia el amarillo, un poco más claro. Gradual (el NDVI se suaviza, sin los
  bloques de 10 m) y conservando la textura de la foto (surcos, pasadas).
- Toda la foto lleva un tinte verde suave y parejo, así el campo se ve vivo
  debajo del velo; el estrés del lote va encima.

Uso:
  python3 -I scripts/hero-satelital/satelital.py src/assets/lote-demo src/assets/hero-satelital
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

sys.path.insert(0, str(Path(__file__).parent))
from medir import decodificar  # noqa: E402

carpeta = Path(sys.argv[1])
salida = Path(sys.argv[2])
meta = json.loads((carpeta / 'meta.json').read_text())

foto = Image.open(carpeta / 'satelital.jpg').convert('RGB')
rgb = np.asarray(foto).astype(float) / 255.0
luz = (rgb * [0.299, 0.587, 0.114]).sum(-1, keepdims=True)

# Máscara del lote (borde suave, la de las capas).
amb = Image.open(carpeta / 'capa-ambientes.png').convert('RGBA')
lote = np.asarray(amb.getchannel('A').filter(ImageFilter.GaussianBlur(1.5))).astype(float)[..., None] / 255.0

# Estrés: 0 con vigor medio o alto (ALTA, MEDIA), hasta 1 con el NDVI más
# bajo del lote (el bajo de BAJA, las cabeceras); suavizado, sin bloques.
c = meta['capas']['capa-ndvi.png']
ndvi_img = np.asarray(Image.open(carpeta / 'capa-ndvi.png').convert('RGBA')).astype(float)
ndvi = decodificar(ndvi_img, c['paleta'], c['rango'])
estres = np.clip((0.64 - ndvi) / 0.18, 0, 1)
estres[ndvi_img[..., 3] == 0] = 0
estres = np.asarray(
    Image.fromarray((estres * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(16))
).astype(float)[..., None] / 255.0
estres = estres * lote

# Toda la foto: un tinte verde parejo (menos rojo y azul, un poco más de
# verde) y algo más de color. Sin tocar el tono, así no aparecen manchas.
verde = rgb * [0.93, 1.03, 0.9]
gris = (verde * [0.299, 0.587, 0.114]).sum(-1, keepdims=True)
base = np.clip(gris + (verde - gris) * 1.15, 0, 1)

# Adentro del lote, encima: el maíz estresado, del color de una hoja que se
# seca (verde oliva amarillento), con la luz de la foto (así quedan los
# surcos) y un poco más claro.
SECO = np.array([0.70, 0.64, 0.36])
seco = np.clip(SECO / (SECO * [0.299, 0.587, 0.114]).sum() * luz * 1.2, 0, 1)
mezcla = base + (seco - base) * 0.85 * estres
out = Image.fromarray((mezcla * 255).round().astype(np.uint8), 'RGB')
salida.mkdir(parents=True, exist_ok=True)
for ancho in (1280, 1920, 2560, 3840):
    alto = round(ancho * out.height / out.width)
    img = out if ancho == out.width else out.resize((ancho, alto), Image.LANCZOS)
    img.save(salida / f'satelital-{ancho}.webp', 'WEBP', quality=72, method=6)
    print(ancho, (salida / f'satelital-{ancho}.webp').stat().st_size // 1024, 'KB')

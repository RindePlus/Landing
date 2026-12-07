"""Capa de humedad (NDMI) del hero satelital, coherente con el resto de las
escenas: el ambiente BAJA es el más seco.

Por qué: el lote está en el centro de Córdoba (semiárido, con pivotes de
riego alrededor). Ahí el agua limita el rinde, y lo que rinde menos (BAJA:
cabeceras, sectores que retienen menos agua) es lo más seco; así lo dicen las
notificaciones de humedad (52 % en BAJA contra 68 % en el lote), la alerta de
sequía (BAJA, riego) y la brecha de rinde. La capa original de
src/assets/lote-demo seguía al relieve (el agua juntándose en el bajo) y no
cuadraba. Con el cultivo cerrado, el NDMI mide sobre todo el agua del
canopeo, que acompaña al vigor: la capa nueva sale del NDVI (85 %) con un
poco del relieve de la original (15 %), con la misma paleta, el mismo
rango, los mismos píxeles de 10 m y la misma máscara.

Uso (no toca src/assets/lote-demo):
  python3 -I scripts/hero-satelital/capa-humedad.py src/assets/lote-demo src/assets/hero-satelital/capa-humedad.png
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from medir import decodificar, hexrgb, rampa  # noqa: E402

carpeta = Path(sys.argv[1])
salida = Path(sys.argv[2])
meta = json.loads((carpeta / 'meta.json').read_text())
c_ndvi = meta['capas']['capa-ndvi.png']
c_hum = meta['capas']['capa-humedad.png']

ndvi_img = np.asarray(Image.open(carpeta / 'capa-ndvi.png').convert('RGBA')).astype(float)
hum_img = np.asarray(Image.open(carpeta / 'capa-humedad.png').convert('RGBA')).astype(float)
dentro = (ndvi_img[..., 3] > 0) & (hum_img[..., 3] > 0)

ndvi = decodificar(ndvi_img, c_ndvi['paleta'], c_ndvi['rango'])
relieve = decodificar(hum_img, c_hum['paleta'], c_hum['rango'])
relieve = relieve - relieve[dentro].mean()

# NDMI de un maíz cerrado con algo de estrés: sigue al NDVI.
ndmi = 0.9 * ndvi - 0.38 + 0.15 * relieve
lo, hi = c_hum['rango']
ndmi = np.clip(ndmi, lo, hi)

vals, cols = rampa(c_hum['paleta'], c_hum['rango'], pasos=256)
idx = np.clip(np.searchsorted(vals, ndmi), 0, len(vals) - 1)
rgb = cols[idx]

out = np.zeros_like(hum_img)
out[..., :3] = rgb
out[..., 3] = hum_img[..., 3]
out[~dentro] = 0
salida.parent.mkdir(parents=True, exist_ok=True)
Image.fromarray(out.round().astype(np.uint8), 'RGBA').save(salida, optimize=True)
print('ok', salida)

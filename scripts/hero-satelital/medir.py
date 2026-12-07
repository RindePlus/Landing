"""Valores medios de cada capa por ambiente (decodifica los colores con la
paleta de meta.json). Uso: python3 medir.py <carpeta lote-demo> [capa-humedad.png]"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

carpeta = Path(sys.argv[1])
meta = json.loads((carpeta / 'meta.json').read_text())


def hexrgb(h):
    return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)


def leer(nombre, ruta=None):
    return np.asarray(Image.open(ruta or carpeta / nombre).convert('RGBA')).astype(float)


def ambientes():
    img = leer('capa-ambientes.png')
    ley = meta['capas']['capa-ambientes.png']['leyenda']
    tonos = [(n, hexrgb(c)) for n, a, b in ley for c in (a, b)]
    d = np.stack([np.abs(img[..., :3] - t).sum(-1) for _, t in tonos], -1)
    return np.array([n for n, _ in tonos])[d.argmin(-1)], img[..., 3] > 200


def rampa(paleta, rango, pasos=64):
    pts = [(p, hexrgb(c)) for p, c in paleta]
    pos, col = [], []
    for (p0, c0), (p1, c1) in zip(pts, pts[1:]):
        for t in np.linspace(0, 1, pasos, endpoint=False):
            pos.append(p0 + (p1 - p0) * t)
            col.append(c0 + (c1 - c0) * t)
    pos.append(pts[-1][0])
    col.append(pts[-1][1])
    lo, hi = rango
    return lo + np.array(pos) * (hi - lo), np.array(col)


def decodificar(img, paleta, rango):
    vals, cols = rampa(paleta, rango)
    rgb = img[..., :3].reshape(-1, 3)
    unicos, inv = np.unique(rgb, axis=0, return_inverse=True)
    d = ((unicos[:, None, :] - cols[None]) ** 2).sum(-1)
    return vals[d.argmin(1)][inv.ravel()].reshape(img.shape[:2])


if __name__ == '__main__':
    amb, dentro = ambientes()
    capas = {
        'ndvi': ('capa-ndvi.png', None),
        'humedad': ('capa-humedad.png', sys.argv[2] if len(sys.argv) > 2 else None),
    }
    for clave, (nombre, ruta) in capas.items():
        c = meta['capas'][nombre]
        img = leer(nombre, ruta)
        v = decodificar(img, c['paleta'], c['rango'])
        m = dentro & (img[..., 3] > 200)
        fila = '  '.join(f'{n}: {v[m & (amb == n)].mean():.3f}' for n in ('ALTA', 'MEDIA', 'BAJA'))
        print(f'{clave:8} {fila}  lote: {v[m].mean():.3f}')

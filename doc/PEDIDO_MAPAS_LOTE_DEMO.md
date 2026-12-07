# Pedido: mapas de un lote demo sobre imagen satelital real (para el hero de la landing)

> Prompt para una sesión de Claude con acceso a la Plataforma (repo `~/RindePlus/Plataforma`, o la app con una cuenta demo). Copiar desde «Contexto» hasta el final.

---

## Contexto

La landing de Rinde Plus (`~/RindePlus/Landing`, Astro) tiene en el hero un lote dibujado en SVG por el que van pasando las escenas de una campaña. Cada escena muestra una capa del lote y una notificación de Rinde Plus. Lo vamos a reemplazar por **un lote real visto desde arriba, con imagen satelital real y las capas de la plataforma encima**. La landing va a superponer las capas en el navegador, con fundidos entre una y otra. Por eso **necesito cada capa por separado, con transparencia, y todas exactamente alineadas con la imagen base**.

Tu tarea es solo **exportar las imágenes y los datos**. No toques el código de la landing ni el de la plataforma (salvo un script descartable para exportar, si hace falta, que no se commitea).

## El lote

- Usá **un lote de la cuenta demo** (o uno propio de Rinde Plus). **Que no sea el lote de un cliente**, salvo que el cliente lo haya autorizado: la foto satelital es reconocible.
- Ideal: **entre 60 y 150 ha**, de forma más o menos rectangular (como un potrero típico de la pampa), con **tres ambientes ALTA / MEDIA / BAJA** bien marcados. Si además tiene un bajo y cabeceras con menos rinde, mejor.
- Ideal: que tenga **mapa de rinde** de una cosecha, **análisis de suelo con puntos de muestreo** e **imágenes Sentinel-2** de una campaña con cultivo verde (soja o maíz en pleno crecimiento).
- Si no hay un lote que tenga todo, priorizá en este orden: satelital + ambientes, NDVI, humedad (NDMI), rinde y muestreo.

## Encuadre y resolución (igual para todas las capas)

- **Una sola extensión geográfica (bbox) para todo**: el lote **centrado**, con alrededor un margen de campos vecinos de **unas 1,5 veces el ancho del lote a cada lado y 1 vez su alto arriba y abajo**. El lote termina ocupando cerca de **un cuarto del ancho de la imagen**. La landing recorta según la pantalla (en escritorio el lote va a la derecha; en celular, abajo y centrado).
- **Proporción 16:9.** Tamaño **3840 × 2160 px**. Si el mapa base no da para tanto detalle, 2560 × 1440 como mínimo.
- **Orientación al norte** y proyección Web Mercator (EPSG:3857), la misma que el visor de la plataforma.
- **Mismo bbox y mismo tamaño en píxeles en todos los archivos.** Esto es lo más importante: si una capa se corre un píxel, se nota.
- **Sin nada de interfaz:** ni controles, ni leyendas, ni rótulos, ni marcadores, ni el nombre del lote, ni la atribución dibujada encima (la atribución va en `meta.json` y la landing la muestra como texto).

## Qué exportar

Todo en **`~/RindePlus/Landing/src/assets/lote-demo/`** (crear la carpeta).

### 1. Imagen base

| Archivo | Qué es |
|---|---|
| `satelital.jpg` | La imagen satelital RGB **de alta resolución** (la del mapa base del visor, idealmente < 1 m/píxel) de todo el bbox. Calidad JPEG 90. Sin las capas y sin el contorno del lote. |
| `satelital-s2.jpg` | Opcional: la misma extensión en **color verdadero de Sentinel-2** (10 m), de la misma fecha que el NDVI. Sirve de respaldo si el mapa base no se puede usar por licencia. |

**Licencia del mapa base:** decime **de qué proveedor es** (Esri World Imagery, Mapbox, Google, MapTiler, Sentinel-2/Copernicus, etc.), **la atribución exacta que exige** y **si sus condiciones permiten usar una captura en un sitio de marketing**. Si no lo permiten o no estás seguro, avisá y usá Sentinel-2 o el proveedor que lo permita.

### 2. Capas (PNG con transparencia)

Cada capa es un **PNG RGBA** con el mismo bbox y tamaño que `satelital.jpg`: **el color de la capa solo dentro del contorno del lote**, transparente afuera. **Opacidad 100 %** dentro del lote (la landing aplica la transparencia). Con la **paleta y el estiramiento de color de la plataforma**, tal como los ve un usuario en el visor:

| Archivo | Capa | Escena de la landing |
|---|---|---|
| `capa-ambientes.png` | Ambientación ALTA / MEDIA / BAJA, con los colores de la plataforma | Planificar |
| `capa-ndvi.png` | NDVI de Sentinel-2 de una fecha con el cultivo verde y sin nubes. Píxeles de 10 m **sin suavizar** (vecino más cercano) | NDVI |
| `capa-humedad.png` | NDMI (o el índice de humedad que muestre la plataforma), **misma fecha** que el NDVI | Humedad |
| `capa-rinde.png` | Mapa de rinde de la cosecha (como lo dibuja la plataforma) | Cierre de campaña |
| `capa-ndvi-anterior.png` | Opcional: otro NDVI de unas semanas antes, para mostrar cambio | — |

Si la plataforma tiene otra capa lista que se vea bien (prescripción de fertilización, balance hídrico por ambiente, estrés de VigIA), exportala también con el mismo criterio y nombre `capa-<nombre>.png`, y anotala en `meta.json`.

### 3. Geometrías (GeoJSON, EPSG:4326)

| Archivo | Qué es |
|---|---|
| `lote.geojson` | El contorno del lote (un Polygon). |
| `ambientes.geojson` | Un Feature por ambiente, con `properties.ambiente` = `"ALTA"`, `"MEDIA"` o `"BAJA"`. |
| `muestras.geojson` | Los puntos de muestreo de suelo (Points), con `properties.ambiente`. Si no hay, 9 puntos razonables, 3 por ambiente y bien adentro de cada uno, marcados con `properties.ejemplo: true`. |

**Sin nombres de productor, campo ni establecimiento** en las propiedades: solo lo que se pide arriba.

### 4. `meta.json`

```json
{
  "bbox_4326": [oeste, sur, este, norte],
  "bbox_3857": [minx, miny, maxx, maxy],
  "tamano_px": [3840, 2160],
  "metros_por_pixel": 0.0,
  "hectareas": 0,
  "cultivo": "soja",
  "campana": "2025/26",
  "fecha_ndvi": "AAAA-MM-DD",
  "fecha_humedad": "AAAA-MM-DD",
  "fecha_rinde": "AAAA-MM-DD",
  "satelital": {
    "proveedor": "…",
    "atribucion": "texto exacto que hay que mostrar",
    "uso_en_marketing": "permitido | no permitido | dudoso, con el motivo",
    "fecha_imagen": "si se conoce"
  },
  "capas": {
    "capa-ambientes.png": { "leyenda": [["ALTA", "#hex"], ["MEDIA", "#hex"], ["BAJA", "#hex"]] },
    "capa-ndvi.png": { "rango": [0.0, 0.0], "paleta": "nombre o paradas de color" },
    "capa-humedad.png": { "rango": [0.0, 0.0], "paleta": "…" },
    "capa-rinde.png": { "unidad": "t/ha", "rango": [0.0, 0.0], "paleta": "…" }
  },
  "valores": {
    "rinde_potencial_por_ambiente_t_ha": { "ALTA": 0, "MEDIA": 0, "BAJA": 0 },
    "agua_util_lote_pct": 0,
    "agua_util_baja_pct": 0,
    "brecha_baja_t_ha": 0
  },
  "notas": "lo que haya que saber (nubes, capas que faltan, decisiones)"
}
```

En `valores`, poné lo que el lote demo muestre de verdad. La landing no cambia sus textos, pero me sirve saber si coinciden.

### 5. Vistas previas (para revisar, no se usan en la web)

En `~/RindePlus/Landing/src/assets/lote-demo/previas/`: un **JPG por capa compuesta sobre la satelital** (`previa-ambientes.jpg`, `previa-ndvi.jpg`, etc.), con la capa al 75 % de opacidad y el contorno del lote en blanco de 3 px, a 1920 × 1080.

## Cómo verificar antes de terminar

1. Abrí cada `capa-*.png` encima de `satelital.jpg` (por ejemplo, componiéndolas con Python/PIL) y comprobá que **el borde del lote coincide al píxel** en las cuatro esquinas.
2. Que fuera del lote las capas sean **totalmente transparentes** (alfa 0).
3. Que ningún archivo tenga texto, controles ni marcas de agua.
4. Que ninguna capa pese más de 2 MB (si pasa, PNG con paleta indexada o `pngquant`) y que `satelital.jpg` no pase de 3 MB.

## Qué devolver

Un resumen corto con: el lote elegido (sin nombre de cliente), su superficie, las capas que salieron y las que no (y por qué), **el proveedor y la atribución del satelital y si se puede usar en la web**, y cualquier diferencia entre los `valores` del lote y estos textos de la landing:

- Ambientes listos: rinde potencial de 8,6 a 10,4 t/ha según ambiente.
- Análisis de suelo: 9 muestras interpretadas, 3 por ambiente.
- Humedad del suelo: agua útil 68 % en el lote y 52 % en el ambiente BAJA.
- Cierre de campaña: brecha de rinde de 1,1 t/ha en el ambiente BAJA.

No commitees nada en el repo de la landing: dejá los archivos en la carpeta y avisá.

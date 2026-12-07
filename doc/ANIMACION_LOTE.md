# Animación del lote del hero

El lote dibujado a la derecha del hero no es sólo una ilustración: cada tanto pasa en él **un momento de la campaña** y Rinde Plus **responde con una notificación**. Este documento registra qué representa el conjunto, cada escena, sus textos y cómo cambiarlas.

## Qué representa el conjunto

- **El lote es uno entre muchos.** Es uno de los potreros del mosaico de fondo (2 × 2 celdas), alineado con el fondo: muchas hectáreas, una remarcada.
- **La ambientación de base se parece a una real**: tres ambientes (alta, media y baja) con dos tonos cada uno (seis colores, de terracota a verde, sin rojos fuertes), sin surcos, curvas ni dibujos encima. El lote es más bien parejo: rinde menos en las **cabeceras**, una franja irregular por todo el borde (de 15 a 70 m de ancho, cambia a lo largo del borde), y en un bajo que se anega; el resto es productividad alta. Sale de un campo continuo (relieve suave + cabeceras + bajo + variación de suelo, con semilla fija) clasificado por cuantiles y limpiado como un mapa de verdad (filtro de mayoría que saca franjas finitas e islas, bordes suavizados). Todo en `src/data/loteMapa.js`, calculado en el build.
- **Cada escena es una capa del lote, como en la plataforma**, y una notificación de Rinde Plus.
- **Las imágenes satelitales (NDVI, humedad) se ven como una de Sentinel-2**: píxeles de 10 m alineados al norte, ruido de sensor, el rango de color estirado al del lote como en los visores. El NDVI sigue al rinde con manchones de vigor; la humedad sigue al relieve (más agua en lo bajo) y es menor en las cabeceras. Cada píxel viaja en el HTML como un carácter (64 niveles, en `data-raster`) y `escenasLote.js` lo pinta en un canvas.
- **Pocas animaciones.** La capa aparece y se va con un fundido; la notificación llega con un fundido y 4 px de corrimiento. Sin barridos de «escaneo», sin soles, gotas ni viento, sin pops ni ondas.
- **Las notificaciones se ven como las de la app**: ícono, «Rinde Plus · Lote 7», «ahora», un título y un dato concreto.
- **Todo sigue la forma del lote.** Las pasadas de la cosechadora van alineadas con el lado de arriba del lote (`MARCO`) y todo se recorta con su alambrado.

### Reglas

1. **Sólo se responde con lo que la plataforma hace hoy.** Si se agrega una escena, su respuesta tiene que estar respaldada en la web.
2. **Una escena por vez**, con calma entre medio: nunca dos animaciones a la vez ni el lote siempre en movimiento.
3. **Sólo con el hero en pantalla y la pestaña visible.** Con `prefers-reduced-motion` no corre nada y el lote queda quieto.

## Hero satelital (`HERO_MODO = 'satelital'`)

El hero publicado usa un lote real sobre la imagen satelital (`src/components/HeroSatelital.jsx`, `src/data/loteSatelital.js`) con las mismas escenas, tiempos, notificaciones y script (`escenasLote.js`, `LoteMap.css`). Cada escena es una capa PNG de `src/assets/lote-demo/` (3840 × 2160, mismo encuadre): ambientes (planificar, y más tenue en preparar), NDVI, humedad y rinde (cerrar); los bordes de los ambientes, las muestras y las zonas de las alertas se dibujan en SVG desde los GeoJSON. Los datos de las capas son de ejemplo; la foto y el contorno, reales.

- **Humedad:** la capa de `lote-demo` seguía al relieve (el agua juntándose en el bajo) y contradecía a las notificaciones. El hero usa `src/assets/hero-satelital/capa-humedad.png`, que sale del NDVI (el agua del canopeo acompaña al vigor): BAJA es lo más seco, como dicen la humedad (52 % contra 68 %), la alerta de sequía y la brecha de rinde. En el centro de Córdoba, semiárido, lo que rinde menos es lo que tiene menos agua. Se regenera con `scripts/hero-satelital/capa-humedad.py`; `medir.py` da el valor medio de cada capa por ambiente.
- El hero dibujado (`'lote'`) todavía tiene la humedad que sigue al relieve (`loteMapa.js`).

## Las escenas

| Escena (`data-escena`) | Capa | Notificación (es) |
|---|---|---|
| `planificar` | Bordes blancos de los ambientes y su rótulo (ALTA / MEDIA / BAJA) | Ambientes listos · Rinde potencial de 8,6 a 10,4 t/ha según ambiente. |
| `preparar` | Bordes de los ambientes y 9 puntos de muestreo, 3 por ambiente, bien adentro de cada uno (`MUESTRAS`) | Análisis de suelo · 9 muestras interpretadas, 3 por ambiente. |
| `ndvi` | Imagen NDVI (píxeles de 10 m) | NDVI actualizado · Nueva imagen satelital: vigor parejo, más bajo en el ambiente BAJA. |
| `humedad` | Imagen de humedad (NDMI, píxeles de 10 m) | Humedad del suelo · Agua útil: 68 % en el lote y 52 % en el ambiente BAJA. |
| `acompanar` + `data-clima="sequia"` | El ambiente BAJA (la franja del borde y el bajo), rayado en naranja y con borde | Alerta hídrica · Ambiente BAJA con 32 % de agua útil… |
| `acompanar` + `data-clima="calor"` | Veladura cálida en todo el lote y su borde en naranja | Alerta de calor · Máximas de 36 °C el jueves y el viernes, en plena floración. |
| `acompanar` + `data-clima="lluvia"` | El ambiente ALTA (canopeo más denso), rayado en violeta | Alerta sanitaria · 48 mm en dos días: riesgo de enfermedades fúngicas en el ambiente ALTA. |
| `cerrar` | Mapa de rinde en bloques a lo largo de las pasadas, como los datos del monitor (cinco niveles, con ruido) | Cierre de campaña · Brecha de rinde de 1,1 t/ha en el ambiente BAJA. |

Los ambientes se nombran siempre ALTA, MEDIA y BAJA (HIGH / MEDIUM / LOW, ALTA / MÉDIA / BAIXA), también en las notificaciones; ninguna habla de «cabeceras». Los textos en inglés y portugués están en los diccionarios (`hero.avisos`), con `hero.avisoApp` (lote y «ahora») y `hero.ambientes` (rótulos).

## Tiempos

| | Duración |
|---|---|
| Entrada del lote | Al cargar, una sola vez: la ambientación aparece con un fundido de 0,8 s (desde 0,3 s) |
| Primera escena | 2,2 s después de que el hero entra en pantalla |
| Cada escena | 9 s (`--esc-dur`): la capa aparece 0–0,6 s · la notificación llega 1,1–1,5 s y se va 8,0–8,5 s · la capa se funde 8,2–8,8 s |
| Calma entre escenas | 7 s, con el lote quieto |

Orden: las seis escenas salen mezcladas al azar y no se repiten hasta que pasaron todas; al empezar otra vuelta, la primera no repite la última. En Acompañar, el clima sale al azar sin repetir el anterior.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Capas de cada escena (SVG) y notificaciones | `src/components/LoteMap.jsx` |
| Animaciones, colores y línea de tiempo | `src/components/LoteMap.css` |
| Qué escena corre y cuándo (orden, calma, pausa fuera de pantalla) y el pintado de los rasters | `src/scripts/escenasLote.js` |
| Textos de las notificaciones | `src/i18n/locales/{es,en,pt}.jsx`, clave `hero.avisos` |
| Forma del lote y su lugar en el mosaico | `src/components/LotesMosaic.jsx` (`LOTE_HERO`) |
| Ambientación (campo, ambientes, muestras, rótulos, NDVI, humedad, mapa de rinde) | `src/data/loteMapa.js` |

### Cómo cambiar algo

- **Un texto**: `hero.avisos` en los tres diccionarios. Corto, una línea o dos, con los términos que ya usa la web en ese idioma.
- **Un tiempo**: las constantes al principio de `escenasLote.js`; si cambia la duración de la escena, también `--esc-dur` y los porcentajes de `rp-esc-capa` y `rp-esc-aviso` en `LoteMap.css`.
- **La ambientación**: el relieve (`relieve`), las cabeceras (`cabecera`), el peso del ruido de suelo (`productividad`) y las proporciones (`CORTES`) en `src/data/loteMapa.js`; todo lo demás (ambientes, muestras, rótulos, rasters, mapa de rinde) se recalcula solo en el build.
- **Una escena nueva**:
  1. su id en `ESCENAS` (o un clima en `CLIMAS`) de `escenasLote.js`;
  2. su capa `<g className="rp-esc rp-esc--<id>">` en `LoteMap.jsx`, dibujada en el lienzo de 520 × 430 que se estira sobre el lote;
  3. su notificación: el id en `AVISOS` de `LoteMap.jsx` y el texto en los tres diccionarios;
  4. en `LoteMap.css`, su selector en la envolvente y en `rp-esc-aviso`, y las animaciones de sus elementos;
  5. una fila en la tabla de este documento;
- **Sacar una escena**: lo mismo al revés; que no quede su texto huérfano en los diccionarios.

### Cómo verla sin esperar

En el hero, en la consola del navegador, con el hero a la vista:

```js
const f = document.querySelector('.rp-lote');
f.dataset.clima = 'lluvia';      // sólo para acompanar
f.dataset.escena = 'acompanar';  // planificar | preparar | ndvi | humedad | acompanar | cerrar
```

El script puede pisarla con la escena que le toca; para revisar con calma conviene bloquear `escenasLote.js` (por ejemplo con `page.route` en `playwright-cli`).

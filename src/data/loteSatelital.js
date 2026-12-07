// Lote del hero sobre la imagen satelital real (HeroSatelital.jsx). Toma
// los archivos de src/assets/lote-demo/ (sólo los lee) y pasa las
// geometrías (EPSG:4326) a píxeles de la imagen (3840 × 2160, EPSG:3857,
// con el bbox_3857 de meta.json), en el build. Todo lo que se dibuja encima
// de la foto usa esas coordenadas: el SVG tiene viewBox="0 0 3840 2160" y
// los rótulos van en porcentajes del mismo cuadro, así quedan alineados al
// píxel con las capas PNG.
import meta from '../assets/lote-demo/meta.json';
import loteRaw from '../assets/lote-demo/lote.geojson?raw';
import ambientesRaw from '../assets/lote-demo/ambientes.geojson?raw';
import muestrasRaw from '../assets/lote-demo/muestras.geojson?raw';

const [ANCHO, ALTO] = meta.tamano_px;
const [X0, Y0, X1, Y1] = meta.bbox_3857;
const R = 6378137;

export const IMAGEN = { ancho: ANCHO, alto: ALTO };

// lon/lat → Web Mercator → píxel (y hacia abajo).
const px = ([lon, lat]) => {
  const mx = (R * lon * Math.PI) / 180;
  const my = R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  return [((mx - X0) / (X1 - X0)) * ANCHO, ((Y1 - my) / (Y1 - Y0)) * ALTO];
};

const r1 = (n) => Math.round(n * 10) / 10;
const anillo = (coords) => coords.map(px);
const dAnillo = (pts) => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}Z`;

const lote = JSON.parse(loteRaw).features[0].geometry.coordinates;
const LOTE_PTS = anillo(lote[0]);

// Contorno del lote, en píxeles de la imagen.
export const LOTE = dAnillo(LOTE_PTS);

// Caja del lote, con margen, en píxeles de la imagen: es el cuadro que
// ocupa la figura del hero. El resto de la foto va de fondo, alineado.
const MARGEN = 24;
const xs = LOTE_PTS.map(([x]) => x);
const ys = LOTE_PTS.map(([, y]) => y);
export const CAJA = {
  x: Math.min(...xs) - MARGEN,
  y: Math.min(...ys) - MARGEN,
  w: Math.max(...xs) - Math.min(...xs) + MARGEN * 2,
  h: Math.max(...ys) - Math.min(...ys) + MARGEN * 2,
};

// El contorno como clip-path: polygon() en porcentajes de la imagen.
export const LOTE_CLIP = `polygon(${LOTE_PTS.map(
  ([x, y]) => `${((x / ANCHO) * 100).toFixed(4)}% ${((y / ALTO) * 100).toFixed(4)}%`,
).join(', ')})`;

// Ángulo del lado norte (las pasadas y el rayado de las alertas lo siguen).
const [[ax, ay], [bx, by]] = LOTE_PTS;
export const ANGULO = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;

// Ambientes: un path por ambiente (MultiPolygon con huecos, evenodd).
const ambientes = JSON.parse(ambientesRaw).features;
const poligonos = (geom) =>
  (geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates).map((p) => p.map(anillo));

const CLAVE = { ALTA: 'alto', MEDIA: 'medio', BAJA: 'bajo' };
const POLIS = Object.fromEntries(
  ambientes.map((f) => [CLAVE[f.properties.ambiente], poligonos(f.geometry)]),
);
export const AMB = Object.fromEntries(
  Object.entries(POLIS).map(([k, polis]) => [k, polis.flat().map(dAnillo).join('')]),
);

// Rótulos: en el punto de cada ambiente más alejado de sus bordes (búsqueda
// en grilla), en porcentajes de la imagen.
const adentro = (x, y, rings) => {
  let dentro = false;
  for (const ring of rings) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro;
    }
  }
  return dentro;
};
const distSeg = (x, y, [x1, y1], [x2, y2]) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
};
const distBorde = (x, y, polis) => {
  let d = Infinity;
  for (const rings of polis) {
    for (const ring of rings) {
      for (let i = 0; i < ring.length - 1; i += 1) d = Math.min(d, distSeg(x, y, ring[i], ring[i + 1]));
    }
  }
  return d;
};
const centro = (polis) => {
  const todos = polis.flat(2);
  const minX = Math.min(...todos.map((p) => p[0]));
  const maxX = Math.max(...todos.map((p) => p[0]));
  const minY = Math.min(...todos.map((p) => p[1]));
  const maxY = Math.max(...todos.map((p) => p[1]));
  let mejor = [0, 0, -1];
  const paso = 6;
  for (let x = minX; x <= maxX; x += paso) {
    for (let y = minY; y <= maxY; y += paso) {
      if (!polis.some((rings) => adentro(x, y, rings))) continue;
      const d = distBorde(x, y, polis);
      if (d > mejor[2]) mejor = [x, y, d];
    }
  }
  return mejor;
};
export const ROTULOS = Object.entries(POLIS).map(([amb, polis]) => {
  const [x, y] = centro(polis);
  return { amb, x: (x / ANCHO) * 100, y: (y / ALTO) * 100 };
});

// Puntos de muestreo (de ejemplo), en píxeles de la imagen.
export const MUESTRAS = JSON.parse(muestrasRaw).features.map((f) => {
  const [x, y] = px(f.geometry.coordinates);
  return { x: r1(x), y: r1(y) };
});

// Atribución que pide Esri, tal cual (meta.json).
export const ATRIBUCION = meta.satelital.atribucion;

// Mapa de ambientes del lote del hero (LoteMap.jsx). Qué representa cada
// escena: doc/ANIMACION_LOTE.md.
//
// Como en un lote real, la ambientación sale de un campo continuo, y el
// lote es más bien parejo: rinde menos en las cabeceras, una franja
// irregular por todo el borde (donde da la vuelta la maquinaria:
// compactación, superposición), y el resto varía poco con un relieve suave
// (una media loma y un bajo leve) y algo de variación de suelo (ruido
// fractal, con semilla fija: se dibuja siempre igual). El campo se clasifica
// en cinco niveles por cuantiles y los bordes salen de sus isolíneas
// (marching squares), así tienen la forma de un mapa de verdad.
//
// Todo está en las coordenadas del mosaico de fondo (las mismas de
// LOTE_HERO) y se calcula en el build: el hero es estático.

import { LOTE_HERO } from '../components/LotesMosaic';

const { bbox } = LOTE_HERO;

// ---- El lote: contorno, adentro / afuera, marco propio ----

const nums = LOTE_HERO.d.match(/-?\d+(?:\.\d+)?/g).map(Number);
const CONTORNO = [];
for (let k = 0; k < nums.length; k += 2) CONTORNO.push([nums[k], nums[k + 1]]);

const adentro = (pts, px, py) => {
  let dentro = false;
  for (let a = 0, b = pts.length - 1; a < pts.length; b = a, a += 1) {
    const [xa, ya] = pts[a];
    const [xb, yb] = pts[b];
    if (ya > py !== yb > py && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) dentro = !dentro;
  }
  return dentro;
};

const distSegmento = (px, py, [xa, ya], [xb, yb]) => {
  const dx = xb - xa;
  const dy = yb - ya;
  const t = Math.max(0, Math.min(1, ((px - xa) * dx + (py - ya) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - xa - t * dx, py - ya - t * dy);
};

// Distancia al alambrado: positiva adentro del lote, negativa afuera.
const aLBorde = (x, y) => {
  let d = Infinity;
  for (let a = 0, b = CONTORNO.length - 1; a < CONTORNO.length; b = a, a += 1) {
    d = Math.min(d, distSegmento(x, y, CONTORNO[b], CONTORNO[a]));
  }
  return adentro(CONTORNO, x, y) ? d : -d;
};

// Marco del lote: el eje x va a lo largo del lado de arriba, como los
// surcos, las pasadas de la cosechadora y la grilla de prescripción.
const O = CONTORNO[0];
const ESQUINA = CONTORNO[2];
const RAD = Math.atan2(ESQUINA[1] - O[1], ESQUINA[0] - O[0]);
const COS = Math.cos(RAD);
const SIN = Math.sin(RAD);
export const ANGULO = (RAD * 180) / Math.PI;
const aMarco = ([x, y]) => [(x - O[0]) * COS + (y - O[1]) * SIN, -(x - O[0]) * SIN + (y - O[1]) * COS];
const deMarco = (a, b) => [O[0] + a * COS - b * SIN, O[1] + a * SIN + b * COS];
/** transform de SVG que pasa del marco del lote al del mosaico */
export const MARCO = `rotate(${ANGULO.toFixed(3)} ${O[0]} ${O[1]}) translate(${O[0]} ${O[1]})`;

// ---- El campo: relieve + variación de suelo ----

const hash = (i, j, s) => {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
const suave = (t) => t * t * (3 - 2 * t);
const ruido = (x, y, s) => {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const fx = suave(x - i);
  const fy = suave(y - j);
  const a = hash(i, j, s);
  const b = hash(i + 1, j, s);
  const c = hash(i, j + 1, s);
  const d = hash(i + 1, j + 1, s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
};
// Ruido fractal, de -0,5 a 0,5 aprox.
const fractal = (u, v) => {
  let total = 0;
  let amp = 1;
  let norma = 0;
  let f = 2.2;
  for (let k = 0; k < 3; k += 1) {
    total += amp * (ruido(u * f + 7.3, v * f + 3.1, 17 + k) - 0.5);
    norma += amp;
    amp *= 0.5;
    f *= 2.05;
  }
  return total / norma;
};

// Gaussiana alargada y girada (grados), en coordenadas 0–1 del lote.
const mancha = (u, v, cx, cy, sx, sy, giro = 0) => {
  const r = (giro * Math.PI) / 180;
  const du = u - cx;
  const dv = v - cy;
  const a = (du * Math.cos(r) + dv * Math.sin(r)) / sx;
  const b = (-du * Math.sin(r) + dv * Math.cos(r)) / sy;
  return Math.exp(-(a * a + b * b) / 2);
};

const uv = (x, y) => [(x - bbox.x) / bbox.w, (y - bbox.y) / bbox.h];

// Relieve suave: una media loma abajo a la izquierda y un bajo leve arriba
// a la derecha.
const relieve = (x, y) => {
  const [u, v] = uv(x, y);
  return (
    0.02 * u +
    0.06 * mancha(u, v, 0.3, 0.72, 0.35, 0.28) -
    0.05 * mancha(u, v, 0.7, 0.32, 0.26, 0.2, -20) +
    0.012 * fractal(u * 0.8 + 1.7, v * 0.8 + 6.2) // que las curvas no sean óvalos
  );
};

// Cabeceras: la franja de borde donde da la vuelta la maquinaria, en los
// cuatro lados (también las pasadas de contorno). No es pareja: su ancho
// va de unos 15 a 70 m (el lote mide ~420 unidades, unos 700 m) y cambia a
// lo largo del borde, más ancha en unos tramos y casi nada en otros.
const franja = (d, pleno, fin) => 1 - suave(Math.max(0, Math.min(1, (d - pleno) / (fin - pleno))));
const cabecera = (x, y) => {
  const [u, v] = uv(x, y);
  const ancho = 22 + 90 * fractal(u * 3.2 + 13, v * 3.2 + 21) + 24 * fractal(u * 9 + 3, v * 9 + 9);
  const d = Math.max(0, aLBorde(x, y));
  return franja(d, 0.45 * Math.max(8, ancho), Math.max(14, ancho));
};

const productividad = (x, y) => {
  const [u, v] = uv(x, y);
  return (
    1 +
    relieve(x, y) -
    0.12 * cabecera(x, y) -
    // el bajo, donde se anega; con las coordenadas torcidas por ruido para
    // que no salga como una diana
    0.1 *
      mancha(
        u + 0.09 * fractal(u * 3 + 1, v * 3 + 2),
        v + 0.09 * fractal(u * 3 + 7, v * 3 + 5),
        0.66,
        0.3,
        0.1,
        0.065,
        -25,
      ) +
    0.06 * fractal(u, v)
  );
};

// ---- Grilla de cálculo ----

const PASO = 4;
const MARGEN = 14;
const X0 = bbox.x - MARGEN;
const Y0 = bbox.y - MARGEN;
// +2: un borde de celdas «muy bajo» alrededor, así todas las isolíneas
// cierran y cada nivel es un conjunto de anillos.
const NX = Math.ceil((bbox.w + 2 * MARGEN) / PASO) + 3;
const NY = Math.ceil((bbox.h + 2 * MARGEN) / PASO) + 3;
const xDe = (i) => X0 + (i - 1) * PASO;
const yDe = (j) => Y0 + (j - 1) * PASO;
const FUERA = -1e9;

const grilla = (fn) => {
  const val = new Float64Array(NX * NY);
  for (let j = 0; j < NY; j += 1) {
    for (let i = 0; i < NX; i += 1) {
      const borde = i === 0 || j === 0 || i === NX - 1 || j === NY - 1;
      val[j * NX + i] = borde ? FUERA : fn(xDe(i), yDe(j));
    }
  }
  return val;
};

const PROD = grilla(productividad);
const REL = grilla(relieve);

const cuantiles = (val, qs) => {
  const dentro = [];
  for (let j = 1; j < NY - 1; j += 1) {
    for (let i = 1; i < NX - 1; i += 1) {
      if (adentro(CONTORNO, xDe(i), yDe(j))) dentro.push(val[j * NX + i]);
    }
  }
  dentro.sort((a, b) => a - b);
  return qs.map((q) => dentro[Math.floor(q * (dentro.length - 1))]);
};

// ---- Isolíneas (marching squares) ----

const simplificar = (pts, tol) => {
  if (pts.length < 4) return pts;
  const guardar = new Uint8Array(pts.length);
  guardar[0] = 1;
  guardar[pts.length - 1] = 1;
  const pila = [[0, pts.length - 1]];
  while (pila.length) {
    const [a, b] = pila.pop();
    let max = 0;
    let idx = -1;
    for (let k = a + 1; k < b; k += 1) {
      const d = distSegmento(pts[k][0], pts[k][1], pts[a], pts[b]);
      if (d > max) {
        max = d;
        idx = k;
      }
    }
    if (max > tol) {
      guardar[idx] = 1;
      pila.push([a, idx], [idx, b]);
    }
  }
  return pts.filter((_, k) => guardar[k]);
};

const area = (pts) => {
  let s = 0;
  for (let a = 0, b = pts.length - 1; a < pts.length; b = a, a += 1) {
    s += pts[b][0] * pts[a][1] - pts[a][0] * pts[b][1];
  }
  return Math.abs(s / 2);
};

const f1 = (n) => Math.round(n * 10) / 10;

/** Anillos de la isolínea `t` de `val`, ya en coordenadas del mosaico. */
const anillos = (val, t, { tol = 0.7, areaMin = 40 } = {}) => {
  const v = (i, j) => val[j * NX + i];
  const pos = new Map();
  const vecinos = new Map();
  // arista horizontal (i,j)–(i+1,j): 'h'; vertical (i,j)–(i,j+1): 'v'
  const nodo = (tipo, i, j) => {
    const id = `${tipo}${i},${j}`;
    if (!pos.has(id)) {
      const a = v(i, j);
      const b = tipo === 'h' ? v(i + 1, j) : v(i, j + 1);
      const s = (t - a) / (b - a);
      pos.set(id, tipo === 'h' ? [xDe(i) + s * PASO, yDe(j)] : [xDe(i), yDe(j) + s * PASO]);
    }
    return id;
  };
  const unir = (a, b) => {
    if (!vecinos.has(a)) vecinos.set(a, []);
    if (!vecinos.has(b)) vecinos.set(b, []);
    vecinos.get(a).push(b);
    vecinos.get(b).push(a);
  };
  for (let j = 0; j < NY - 1; j += 1) {
    for (let i = 0; i < NX - 1; i += 1) {
      const a = v(i, j) >= t; // arriba izq.
      const b = v(i + 1, j) >= t; // arriba der.
      const c = v(i + 1, j + 1) >= t; // abajo der.
      const d = v(i, j + 1) >= t; // abajo izq.
      if (a === b && b === c && c === d) continue;
      const T = () => nodo('h', i, j);
      const R = () => nodo('v', i + 1, j);
      const B = () => nodo('h', i, j + 1);
      const L = () => nodo('v', i, j);
      const cortes = [];
      if (a !== b) cortes.push(T);
      if (b !== c) cortes.push(R);
      if (c !== d) cortes.push(B);
      if (d !== a) cortes.push(L);
      if (cortes.length === 2) {
        unir(cortes[0](), cortes[1]());
      } else {
        // Punto de silla: decide el promedio del centro.
        const centro = (v(i, j) + v(i + 1, j) + v(i + 1, j + 1) + v(i, j + 1)) / 4 >= t;
        if (centro === a) {
          unir(T(), R());
          unir(B(), L());
        } else {
          unir(T(), L());
          unir(R(), B());
        }
      }
    }
  }
  const visto = new Set();
  const lista = [];
  for (const inicio of vecinos.keys()) {
    if (visto.has(inicio)) continue;
    const ring = [];
    let prev = null;
    let actual = inicio;
    while (actual && !visto.has(actual)) {
      visto.add(actual);
      ring.push(pos.get(actual));
      const sig = vecinos.get(actual).find((n) => n !== prev && !visto.has(n));
      prev = actual;
      actual = sig;
    }
    if (ring.length < 3 || area(ring) < areaMin) continue;
    // Anillo cerrado: se simplifica en dos mitades, cortado en el punto
    // más lejano al inicio.
    let k = 1;
    for (let n = 2; n < ring.length; n += 1) {
      const d = Math.hypot(ring[n][0] - ring[0][0], ring[n][1] - ring[0][1]);
      if (d > Math.hypot(ring[k][0] - ring[0][0], ring[k][1] - ring[0][1])) k = n;
    }
    lista.push([
      ...simplificar(ring.slice(0, k + 1), tol).slice(0, -1),
      ...simplificar([...ring.slice(k), ring[0]], tol).slice(0, -1),
    ]);
  }
  return lista;
};

const pathDe = (rings) =>
  rings.map((r) => `M${r.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z`).join('');

// ---- Niveles y ambientes ----

/** Niveles del mapa, de muy bajo (rojo) a muy alto (verde). */
export const NIVELES = ['low2', 'low', 'mid', 'high', 'high2'];
// Proporción acumulada del lote debajo de cada corte.
const CORTES = cuantiles(PROD, [0.02, 0.2, 0.44, 0.76]);

const nivelDe = (p) => NIVELES[CORTES.filter((c) => p >= c).length];

// Fondo de los rellenos «por debajo de» (evenodd con los anillos).
const LIENZO = `M${X0} ${Y0}H${X0 + bbox.w + 2 * MARGEN}V${Y0 + bbox.h + 2 * MARGEN}H${X0}Z`;
export const CAJA = { x: X0, y: Y0, w: bbox.w + 2 * MARGEN, h: bbox.h + 2 * MARGEN };

// La ambientación: tres ambientes (cada uno en dos tonos), como entrega una ambientación real
// (bajo: el 20 % que menos rinde; medio; alto: el 56 % que más rinde).
// Como en los mapas de verdad, se limpia: un filtro de mayoría saca
// franjas finitas e islas sueltas, y después se suavizan los bordes.
export const AMBIENTES = ['bajo', 'medio', 'alto'];
const CLASE = new Int8Array(NX * NY).fill(-1);
for (let j = 1; j < NY - 1; j += 1) {
  for (let i = 1; i < NX - 1; i += 1) {
    const p = PROD[j * NX + i];
    CLASE[j * NX + i] = p < CORTES[1] ? 0 : p < CORTES[2] ? 1 : 2;
  }
}
const RADIO = 2;
for (let pasada = 0; pasada < 3; pasada += 1) {
  const antes = CLASE.slice();
  for (let j = 1; j < NY - 1; j += 1) {
    for (let i = 1; i < NX - 1; i += 1) {
      const cuenta = [0, 0, 0];
      for (let dj = -RADIO; dj <= RADIO; dj += 1) {
        for (let di = -RADIO; di <= RADIO; di += 1) {
          const c = antes[(j + dj) * NX + (i + di)];
          if (c >= 0) cuenta[c] += 1;
        }
      }
      const mayor = cuenta.indexOf(Math.max(...cuenta));
      if (cuenta[mayor] > cuenta[antes[j * NX + i]]) CLASE[j * NX + i] = mayor;
    }
  }
}
// Dos tonos por ambiente: cada uno se parte en su mitad que menos rinde y
// la que más rinde (la mediana del ambiente), con el mismo filtro de
// mayoría, pero sin pasar de un ambiente a otro.
const medianas = [0, 1, 2].map((a) => {
  const vals = [];
  for (let n = 0; n < CLASE.length; n += 1) if (CLASE[n] === a) vals.push(PROD[n]);
  vals.sort((x, y) => x - y);
  return vals[Math.floor(vals.length / 2)];
});
const TONO = new Int8Array(NX * NY).fill(-1);
for (let n = 0; n < CLASE.length; n += 1) {
  if (CLASE[n] >= 0) TONO[n] = CLASE[n] * 2 + (PROD[n] >= medianas[CLASE[n]] ? 1 : 0);
}
for (let pasada = 0; pasada < 3; pasada += 1) {
  const antes = TONO.slice();
  for (let j = 1; j < NY - 1; j += 1) {
    for (let i = 1; i < NX - 1; i += 1) {
      const n = j * NX + i;
      const base = CLASE[n] * 2;
      const cuenta = [0, 0];
      for (let dj = -RADIO; dj <= RADIO; dj += 1) {
        for (let di = -RADIO; di <= RADIO; di += 1) {
          const t = antes[(j + dj) * NX + (i + di)] - base;
          if (t === 0 || t === 1) cuenta[t] += 1;
        }
      }
      TONO[n] = base + (cuenta[1] > cuenta[0] ? 1 : cuenta[1] < cuenta[0] ? 0 : antes[n] - base);
    }
  }
}

// «De la clase k para arriba», como campo 0–1 suavizado (caja de 3 × 3,
// dos veces) para que la isolínea en 0,5 no salga escalonada.
const desde = (grid, k) => {
  let val = new Float64Array(NX * NY);
  for (let n = 0; n < val.length; n += 1) val[n] = grid[n] >= k ? 1 : 0;
  for (let vez = 0; vez < 2; vez += 1) {
    const prev = val;
    val = new Float64Array(NX * NY).fill(FUERA);
    for (let j = 1; j < NY - 1; j += 1) {
      for (let i = 1; i < NX - 1; i += 1) {
        let suma = 0;
        for (let dj = -1; dj <= 1; dj += 1) {
          for (let di = -1; di <= 1; di += 1) suma += Math.max(0, prev[(j + dj) * NX + (i + di)]);
        }
        val[j * NX + i] = suma / 9;
      }
    }
  }
  return pathDe(anillos(val, 0.5, { tol: 0.8, areaMin: 120 }));
};
const DESDE_MEDIO = desde(CLASE, 1);
const DESDE_ALTO = desde(CLASE, 2);
/** Los seis tonos: el 0 de fondo y del 1 al 5 encima (evenodd). */
export const TONOS = [1, 2, 3, 4, 5].map((k) => (k === 2 ? DESDE_MEDIO : k === 4 ? DESDE_ALTO : desde(TONO, k)));
export const AMB = {
  bajo: `${LIENZO}${DESDE_MEDIO}`,
  medio: `${DESDE_MEDIO}${DESDE_ALTO}`,
  alto: DESDE_ALTO,
};
/** Bordes entre ambientes (para trazar). */
export const BORDES_AMB = `${DESDE_MEDIO}${DESDE_ALTO}`;

const NOMBRE = ['bajo', 'medio', 'alto'];
const ambienteEn = (x, y) => {
  const i = Math.max(1, Math.min(NX - 2, Math.round((x - X0) / PASO) + 1));
  const j = Math.max(1, Math.min(NY - 2, Math.round((y - Y0) / PASO) + 1));
  return NOMBRE[CLASE[j * NX + i]];
};
const prodEn = productividad;

// ---- Índices satelitales (escenas NDVI y Humedad) ----
// Como una imagen de Sentinel-2: píxeles de 10 m (6 unidades del mosaico)
// alineados al norte, no al lote, con algo de ruido de sensor. Los valores
// son los de un cultivo a mitad de campaña: NDVI cerca de 0,7 y más bajo en
// las cabeceras; humedad (NDMI) que sigue al relieve (más agua en lo bajo)
// y es menor en las cabeceras compactadas. Cada píxel va como un carácter
// (64 niveles) y escenasLote.js lo pinta en un canvas.

const ALFABETO = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const PIXEL = 6;
const RX0 = Math.floor(bbox.x / PIXEL) * PIXEL;
const RY0 = Math.floor(bbox.y / PIXEL) * PIXEL;
const RW = Math.ceil((bbox.x + bbox.w - RX0) / PIXEL);
const RH = Math.ceil((bbox.y + bbox.h - RY0) / PIXEL);

const raster = (fn, [lo, hi], ruidoSensor, seed) => {
  let datos = '';
  for (let j = 0; j < RH; j += 1) {
    for (let i = 0; i < RW; i += 1) {
      const val = fn(RX0 + (i + 0.5) * PIXEL, RY0 + (j + 0.5) * PIXEL) + (hash(i, j, seed) - 0.5) * ruidoSensor;
      const q = Math.round(((val - lo) / (hi - lo)) * 63);
      datos += ALFABETO[Math.max(0, Math.min(63, q))];
    }
  }
  return { x: RX0, y: RY0, ancho: RW, alto: RH, pixel: PIXEL, datos };
};

const [P_MED] = cuantiles(PROD, [0.5]);
const [R_MED] = cuantiles(REL, [0.5]);

// Paletas: [posición 0–1 en el rango, color]. Como en los visores, el
// rango está estirado al del lote: NDVI de 0,4 a 0,85, de amarillo a verde
// oscuro; NDMI de −0,1 a 0,5, de seco (ocre) a húmedo (azul).
export const INDICES = {
  ndvi: {
    ...raster(
      (x, y) => {
        const [u, v] = uv(x, y);
        // manchones de vigor (suelo, malezas, anegamiento) que no llegan
        // a cambiar el ambiente
        return 0.66 + 2 * (productividad(x, y) - P_MED) + 0.32 * fractal(u * 2.6 + 5, v * 2.6 + 2);
      },
      [0.4, 0.85],
      0.05,
      5,
    ),
    paleta: [
      [0, '#d8c46a'],
      [0.25, '#b5c858'],
      [0.45, '#86b84a'],
      [0.65, '#579c3c'],
      [0.82, '#357c2e'],
      [1, '#1b5a22'],
    ],
  },
  humedad: {
    ...raster(
      (x, y) => {
        const [u, v] = uv(x, y);
        return (
          0.24 -
          2.5 * (relieve(x, y) - R_MED) -
          0.1 * cabecera(x, y) +
          0.26 * fractal(u * 2.2 + 4.1, v * 2.2 + 8.7)
        );
      },
      [-0.1, 0.5],
      0.06,
      9,
    ),
    paleta: [
      [0, '#b8894f'],
      [0.3, '#e6dcc0'],
      [0.5, '#b9d5e2'],
      [0.75, '#5f9fcf'],
      [1, '#1d5aa3'],
    ],
  },
};

// ---- Lugares dentro de cada ambiente ----
// «Holgura» de un punto: cuánto se puede alejar sin salir de su ambiente
// ni del lote. Sirve para poner las muestras y los rótulos bien adentro.

const PASO_C = 8;
// En escritorio la notificación tapa la esquina de arriba a la derecha:
// ni muestras ni rótulos ahí.
const bajoAviso = (x, y) => x > bbox.x + 0.45 * bbox.w && y < bbox.y + 0.2 * bbox.h;
const CANDIDATOS = [];
for (let y = bbox.y + PASO_C / 2; y < bbox.y + bbox.h; y += PASO_C) {
  for (let x = bbox.x + PASO_C / 2; x < bbox.x + bbox.w; x += PASO_C) {
    const borde = aLBorde(x, y);
    if (borde < 8 || bajoAviso(x, y)) continue;
    const amb = ambienteEn(x, y);
    let holgura = borde;
    for (let r = 4; r < holgura; r += 4) {
      let sale = false;
      for (let k = 0; k < 16 && !sale; k += 1) {
        const ang = (k / 16) * Math.PI * 2;
        sale = ambienteEn(x + r * Math.cos(ang), y + r * Math.sin(ang)) !== amb;
      }
      if (sale) {
        holgura = r;
        break;
      }
    }
    CANDIDATOS.push({ x, y, amb, holgura });
  }
}

// Muestreo de suelo por ambiente: tres puntos en cada uno, repartidos
// (el más holgado primero y después el más lejos de los ya elegidos).
const MUESTRAS_POR_AMB = 3;
export const MUESTRAS = AMBIENTES.flatMap((amb) => {
  const delAmb = CANDIDATOS.filter((c) => c.amb === amb);
  // Las cabeceras son angostas: ahí alcanza con estar en el medio de la franja.
  const minimo = Math.min(12, 0.7 * Math.max(...delAmb.map((c) => c.holgura)));
  const lugares = delAmb.filter((c) => c.holgura >= minimo);
  const elegidos = [];
  while (elegidos.length < MUESTRAS_POR_AMB && lugares.length) {
    let mejor = null;
    let puntaje = -Infinity;
    for (const c of lugares) {
      const lejos = elegidos.length
        ? Math.min(...elegidos.map((e) => Math.hypot(e.x - c.x, e.y - c.y)))
        : 0;
      const p = elegidos.length ? Math.min(lejos, 130) + c.holgura * 0.6 : c.holgura;
      if (p > puntaje) {
        puntaje = p;
        mejor = c;
      }
    }
    elegidos.push(mejor);
  }
  return elegidos.map(({ x, y }) => ({ x: f1(x), y: f1(y), amb }));
});

// Rótulo de cada ambiente, en su lugar más holgado.
export const ROTULOS = AMBIENTES.map((amb) => {
  const mejor = CANDIDATOS.filter((c) => c.amb === amb).sort((a, b) => b.holgura - a.holgura)[0];
  return { amb, x: f1(mejor.x), y: f1(mejor.y) };
});

// ---- Grillas en el marco del lote ----

const MARCO_PTS = CONTORNO.map(aMarco);
const MA = Math.min(...MARCO_PTS.map((p) => p[0]));
const MB = Math.min(...MARCO_PTS.map((p) => p[1]));
const MA2 = Math.max(...MARCO_PTS.map((p) => p[0]));
const MB2 = Math.max(...MARCO_PTS.map((p) => p[1]));

// Celdas de `ancho` × `alto` en el marco que tocan el lote; `valor` recibe
// los puntos de muestra de la celda que caen adentro (en coordenadas del
// mosaico).
const celdas = (ancho, alto, valor) => {
  const lista = [];
  for (let b = Math.floor(MB / alto) * alto; b < MB2; b += alto) {
    for (let a = Math.floor(MA / ancho) * ancho; a < MA2; a += ancho) {
      const dentro = [];
      for (let sa = 0.1; sa < 1; sa += 0.2) {
        for (let sb = 0.1; sb < 1; sb += 0.2) {
          const p = deMarco(a + sa * ancho, b + sb * alto);
          if (adentro(CONTORNO, p[0], p[1])) dentro.push(p);
        }
      }
      if (dentro.length) lista.push({ a, b, valor: valor(dentro) });
    }
  }
  return lista;
};

const rects = (lista, ancho, alto) =>
  lista.map(({ a, b }) => `M${f1(a)} ${f1(b)}h${ancho}v${alto}h${-ancho}Z`).join('');

const porValor = (lista, ancho, alto, valores) =>
  valores.map((v) => [v, rects(lista.filter((c) => c.valor === v), ancho, alto)]);

// Cerrar: el mapa de rinde de la cosechadora, en bloques a lo largo de
// cada pasada, como los datos del monitor de rinde. Sigue al mapa de
// ambientes con el ruido de un monitor de verdad.
const BLOQUE = 12;
// Ruido del monitor de rinde, en proporción al rango de los niveles del medio.
const RUIDO_MONITOR = 0.35 * (CORTES[3] - CORTES[1]);
const PASADA = 14;
let semilla = 97;
const azar = () => {
  semilla += 1;
  return hash(semilla, 3, 29);
};
export const RINDE = porValor(
  celdas(BLOQUE, PASADA, (pts) => {
    const [x, y] = pts[Math.floor(pts.length / 2)];
    return nivelDe(prodEn(x, y) + (azar() - 0.5) * RUIDO_MONITOR);
  }),
  BLOQUE,
  PASADA,
  NIVELES,
);

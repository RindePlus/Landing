// Escenas del lote del hero: qué escena corre y cuándo. Las capas están en
// LoteMap.jsx y las animaciones en LoteMap.css; acá sólo se ponen y se
// sacan data-escena / data-clima en la figura. Qué representa cada escena y
// cómo cambiarlas: doc/ANIMACION_LOTE.md.
//
// Una escena por vez, con el lote quieto un buen rato entre medio. Las seis
// escenas salen en orden al azar y no se repiten hasta que pasaron todas
// (ni dos veces seguidas al empezar otra vuelta). Sólo corre con el hero en
// pantalla y la pestaña visible; con prefers-reduced-motion no corre nada.

// Momentos de la campaña y las capas satelitales del lote.
const ESCENAS = ['planificar', 'preparar', 'ndvi', 'humedad', 'acompanar', 'cerrar'];
// Acompañar muestra una condición de clima al azar.
const CLIMAS = ['sequia', 'calor', 'lluvia'];

const PRIMERA_MS = 2200; // después de la entrada del lote
const ESCENA_MS = 9200; // --esc-dur (9 s) y un respiro
const CALMA_MS = 7000; // lote quieto entre escenas

const figura = document.querySelector('.rp-home__hero .rp-lote');
const hero = figura?.closest('.rp-home__hero');
const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Índices satelitales (NDVI, humedad): cada píxel viene como un carácter
// (64 niveles) en data-raster; se pinta en un canvas con su paleta y se
// agranda sin suavizar, así se ven los píxeles de 10 m como en la imagen.
const ALFABETO = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const AUMENTO = 8;

const colores = (paleta) => {
  const rgb = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
  const tramos = paleta.map(([p, hex]) => [p, rgb(hex)]);
  return Array.from({ length: 64 }, (_, q) => {
    const t = q / 63;
    let k = 1;
    while (k < tramos.length - 1 && tramos[k][0] < t) k += 1;
    const [p0, c0] = tramos[k - 1];
    const [p1, c1] = tramos[k];
    const s = Math.max(0, Math.min(1, (t - p0) / (p1 - p0)));
    return c0.map((c, i) => Math.round(c + (c1[i] - c) * s));
  });
};

const pintar = (img) => {
  const { raster, paleta } = img.dataset;
  const ancho = Number(img.dataset.ancho);
  const alto = Number(img.dataset.alto);
  const lut = colores(JSON.parse(paleta));
  const chico = document.createElement('canvas');
  chico.width = ancho;
  chico.height = alto;
  const ctx = chico.getContext('2d');
  const datos = ctx.createImageData(ancho, alto);
  for (let k = 0; k < ancho * alto; k += 1) {
    const [r, g, b] = lut[ALFABETO.indexOf(raster[k])];
    datos.data.set([r, g, b, 255], k * 4);
  }
  ctx.putImageData(datos, 0, 0);
  const grande = document.createElement('canvas');
  grande.width = ancho * AUMENTO;
  grande.height = alto * AUMENTO;
  const g = grande.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(chico, 0, 0, grande.width, grande.height);
  img.setAttribute('href', grande.toDataURL());
};

if (figura && hero && !reducido && 'IntersectionObserver' in window) {
  figura.querySelectorAll('.rp-esc__raster').forEach(pintar);
  let enPantalla = false;
  let corriendo = false;
  let timer = 0;
  let cola = [];
  let ultima = null;
  let ultimoClima = null;

  const puede = () => enPantalla && !document.hidden;
  const esperar = (fn, ms) => {
    timer = window.setTimeout(fn, ms);
  };

  const mezclar = (lista) => {
    const a = [...lista];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const siguiente = () => {
    if (!cola.length) {
      cola = mezclar(ESCENAS);
      if (cola[0] === ultima) cola.push(cola.shift());
    }
    return cola.shift();
  };

  const escena = () => {
    if (!puede()) {
      corriendo = false;
      return;
    }
    const id = siguiente();
    ultima = id;
    if (id === 'acompanar') {
      const climas = CLIMAS.filter((c) => c !== ultimoClima);
      ultimoClima = climas[Math.floor(Math.random() * climas.length)];
      figura.dataset.clima = ultimoClima;
    }
    figura.dataset.escena = id;
    esperar(() => {
      delete figura.dataset.escena;
      delete figura.dataset.clima;
      esperar(escena, CALMA_MS);
    }, ESCENA_MS);
  };

  const reanudar = () => {
    if (corriendo || !puede()) return;
    corriendo = true;
    window.clearTimeout(timer);
    esperar(escena, PRIMERA_MS);
  };

  new IntersectionObserver(
    ([entrada]) => {
      enPantalla = entrada.isIntersecting;
      reanudar();
    },
    { threshold: 0.3 },
  ).observe(hero);

  document.addEventListener('visibilitychange', reanudar);
}

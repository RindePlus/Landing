// Ir a una sección: lo usan los enlaces del header (menús y cajón), la
// barra de secciones (SubNav) y la llegada con #ancla desde otra página.
//
// Todas las secciones quedan igual: el header a la vista (rp:mostrar-header)
// y el título de la sección, o el rótulo que lo encabeza, a MARGEN px
// debajo de la barra (el header más la barra de secciones, si la página la
// tiene). Así no depende de cuánto aire arriba tenga cada sección ni de si
// el header estaba escondido. Un elemento con [data-ancla] dentro de la
// sección manda sobre el título (por ejemplo, la caja teñida de cada grupo
// de Herramientas, para que se vea su borde).

const MARGEN = 32;

// Alto de lo fijo arriba con el header a la vista. La barra de secciones va
// 4 px montada sobre el header y 12 px más abajo (ver SubNav.css).
const altoBarra = () => {
  const header = document.querySelector('header');
  // Sin el cajón del celular (.header-nav), que va dentro del header y
  // puede estar abierto o cerrándose cuando se toca un enlace. En
  // escritorio el menú flota (position: absolute) y no suma al alto.
  const cajon = header?.querySelector('.header-nav');
  const enFlujo = cajon && getComputedStyle(cajon).position !== 'absolute';
  const alto = header ? header.offsetHeight - (enFlujo ? cajon.offsetHeight : 0) : 64;
  const subnav = document.querySelector('.rp-subnav');
  return subnav ? alto - 4 + 12 + subnav.offsetHeight : alto;
};

// Lo que tiene que quedar arriba: [data-ancla], o el primer título y, si lo
// encabeza un rótulo (kicker, momento de la lección), el rótulo.
const referenciaDe = (destino) => {
  const ancla = destino.querySelector('[data-ancla]');
  if (ancla) return ancla;
  const titulo = destino.matches('h1, h2') ? destino : destino.querySelector('h1, h2');
  if (!titulo) return destino;
  const previo = titulo.previousElementSibling;
  return previo && previo.tagName === 'P' ? previo : titulo;
};

// Posición en la página sin contar transform: las secciones que todavía no
// entraron (.rp-reveal) están corridas hacia abajo mientras aparecen.
const arribaDe = (el) => {
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
};

export const posicionDe = (destino) => {
  const ref = referenciaDe(destino);
  const y = arribaDe(ref) - altoBarra() - MARGEN;
  return Math.max(0, Math.round(y));
};

export const irA = (destino, behavior = 'smooth') => {
  // El header no toma este scroll como «bajar» y vuelve a la vista.
  window.dispatchEvent(new Event('rp:scroll-propio'));
  window.dispatchEvent(new Event('rp:mostrar-header'));
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: posicionDe(destino), behavior: reducido ? 'instant' : behavior });
};

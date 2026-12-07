// Qué visual lleva el hero de la home. Es el único interruptor:
//   'satelital' → la foto satelital real del lote demo con sus capas
//                 (HeroSatelital.jsx, src/assets/lote-demo/)
//   'lote'      → el lote dibujado en SVG sobre el mosaico de lotes
//                 (LoteMap.jsx + CampoHero de LotesMosaic.jsx)
// Para volver al hero dibujado alcanza con poner 'lote'.
//
// Mientras se prueba, con `pnpm dev` se puede forzar uno u otro con
// ?hero=lote o ?hero=satelital en la URL (HomeView.astro). En el build no
// cuenta: manda esta constante.
export const HERO_MODO = 'satelital';

export const HERO_MODOS = ['lote', 'satelital'];

import satelital1280 from '../assets/hero-satelital/satelital-1280.webp';
import satelital1920 from '../assets/hero-satelital/satelital-1920.webp';
import satelital2560 from '../assets/hero-satelital/satelital-2560.webp';
import satelital3840 from '../assets/hero-satelital/satelital-3840.webp';
import capaAmbientes from '../assets/lote-demo/capa-ambientes.png';
import capaNdvi from '../assets/lote-demo/capa-ndvi.png';
// La humedad no es la de lote-demo (seguía al relieve y no cuadraba con los
// textos): sale del NDVI, con BAJA lo más seco. scripts/hero-satelital/.
import capaHumedad from '../assets/hero-satelital/capa-humedad.png';
import capaRinde from '../assets/lote-demo/capa-rinde.png';
import avatar from '../assets/rindeplus-avatar.webp';
import { urlDe } from '../data/imagen';
import { AMB, ANGULO, CAJA, IMAGEN, LOTE, LOTE_CLIP, MUESTRAS, ROTULOS } from '../data/loteSatelital';
import './LoteMap.css';
import './HeroSatelital.css';

/* Hero con la foto satelital real del lote demo (src/assets/lote-demo/,
   sólo se lee). Se elige con HERO_MODO en src/data/hero.js; el hero
   dibujado (LoteMap.jsx) sigue intacto.

   Dos piezas, como el hero dibujado:
   - <FondoSatelital>: la foto entera, de fondo del hero, en una banda con
     cortes rectos y un velo parejo del color de la página. HomeView.astro
     la corre para que su lote caiga justo debajo de la figura.
   - <LoteSatelital>: la figura (a la derecha en escritorio, abajo en el
     celular). Es una ventana a la misma foto, del tamaño del lote: adentro,
     la foto recortada con el alambrado (sin velo: el lote remarcado) y una
     capa por escena. Todas las capas son de 3840 × 2160, con el mismo
     encuadre; van en un mismo cuadro (.rp-sat__marco) estirado a la foto
     entera, así quedan alineadas al píxel.

   Las escenas son las del hero dibujado: escenasLote.js pone data-escena
   (y data-clima) en la figura (.rp-lote) y LoteMap.css funde la capa y la
   notificación. Qué muestra cada una: doc/ANIMACION_LOTE.md. */

export const FOTO_SRCSET = [
  [satelital1280, 1280],
  [satelital1920, 1920],
  [satelital2560, 2560],
  [satelital3840, 3840],
]
  .map(([img, w]) => `${urlDe(img)} ${w}w`)
  .join(', ');
// La foto se ve unas 3,8 veces más ancha que la figura (el lote es un
// cuarto de la foto): ~1070 px en el celular, ~1900 en escritorio. El fondo
// y la figura usan el mismo srcset y sizes, así se baja una sola.
// En el celular se declara 720 px y no 1070: con pantallas de densidad 2 o
// 3 pedía la de 2560 o la de 3840 (hasta 300 KB) para una foto que va de
// fondo bajo el velo; así baja la de 1920 o la de 2560. HomeView.astro la
// precarga en el <head> con este mismo srcset y sizes.
export const FOTO_SIZES = '(max-width: 767px) 720px, 1900px';

const pct = (n) => `${n.toFixed(4)}%`;
// El cuadro de la foto entera, relativo a la figura (que es la caja del lote).
const MARCO = {
  left: pct((-CAJA.x / CAJA.w) * 100),
  top: pct((-CAJA.y / CAJA.h) * 100),
  width: pct((IMAGEN.ancho / CAJA.w) * 100),
  height: pct((IMAGEN.alto / CAJA.h) * 100),
};

// Capas raster: una por escena, con su opacidad (la de afuera la pone
// LoteMap.css con la animación de la escena).
const CAPAS = [
  { escena: 'planificar', src: capaAmbientes, opacidad: 0.85 },
  { escena: 'preparar', src: capaAmbientes, opacidad: 0.4 },
  { escena: 'ndvi', src: capaNdvi, opacidad: 0.9 },
  { escena: 'humedad', src: capaHumedad, opacidad: 0.9 },
  { escena: 'cerrar', src: capaRinde, opacidad: 0.92 },
];

const BORDES = Object.values(AMB).join('');
const AVISOS = ['planificar', 'preparar', 'ndvi', 'humedad', 'sequia', 'calor', 'lluvia', 'cerrar'];

// Sólo la foto principal va con prioridad alta: los espejos son la misma
// URL y no suman un pedido.
const Foto = ({ className, style, prioridad = false }) => (
  <img
    className={className}
    src={urlDe(satelital1920)}
    srcSet={FOTO_SRCSET}
    sizes={FOTO_SIZES}
    width={IMAGEN.ancho}
    height={IMAGEN.alto}
    alt=""
    decoding="async"
    fetchPriority={prioridad ? 'high' : undefined}
    style={style}
  />
);

// Atribución de la foto (Esri la pide como texto cerca de la imagen): en la
// esquina de abajo a la derecha de la banda, como en un mapa. HomeView.astro
// la pone en el hero, encima del velo.
export const CreditoSatelital = ({ texto }) => <p className="rp-sat-credito">{texto}</p>;

// La misma foto de fondo de otra sección (Instalar, que cierra la home
// espejando al hero): una banda con cortes rectos y el mismo velo, sin
// alinear a nada. Se muestra la esquina de los pivotes (abajo a la
// izquierda), no el lote, que ya está en el hero.
export const BandaSatelital = () => (
  <div className="rp-sat-banda" aria-hidden="true">
    <img
      src={urlDe(satelital1920)}
      srcSet={FOTO_SRCSET}
      sizes="150vw"
      width={IMAGEN.ancho}
      height={IMAGEN.alto}
      alt=""
      loading="lazy"
      decoding="async"
    />
  </div>
);

export const FondoSatelital = () => (
  <div className="rp-sat-fondo" data-sat-fondo>
    <Foto className="rp-sat-fondo__espejo rp-sat-fondo__espejo--izq" />
    <Foto className="rp-sat-fondo__foto" prioridad />
    <Foto className="rp-sat-fondo__espejo rp-sat-fondo__espejo--der" />
    <Foto className="rp-sat-fondo__espejo rp-sat-fondo__espejo--arr" />
    <Foto className="rp-sat-fondo__espejo rp-sat-fondo__espejo--aba" />
  </div>
);

export const LoteSatelital = ({ aria, avisos, ambientes, app }) => (
  <figure className="rp-lote rp-sat" style={{ aspectRatio: `${CAJA.w.toFixed(2)} / ${CAJA.h.toFixed(2)}` }}>
    <div className="rp-sat__marco" style={MARCO}>
      {/* El lote remarcado: la misma foto, recortada con el alambrado. */}
      <Foto className="rp-sat__foto" style={{ clipPath: LOTE_CLIP }} />

      {CAPAS.map(({ escena, src, opacidad }) => (
        <div key={escena} className={`rp-esc rp-esc--${escena} rp-sat__capa`}>
          <img src={urlDe(src)} alt="" loading="lazy" decoding="async" style={{ opacity: opacidad }} />
        </div>
      ))}

      <svg
        className="rp-sat__svg"
        viewBox={`0 0 ${IMAGEN.ancho} ${IMAGEN.alto}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={aria}
      >
        <defs>
          <clipPath id="rpSatClip">
            <path d={LOTE} />
          </clipPath>
          {['seco', 'sano'].map((tipo) => (
            <pattern
              key={tipo}
              id={`rpSatRayado-${tipo}`}
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
              patternTransform={`rotate(${(ANGULO + 45).toFixed(3)})`}
            >
              <line className={`rp-esc__raya rp-esc__raya--${tipo} rp-sat__raya`} x1="0" y1="0" x2="0" y2="14" />
            </pattern>
          ))}
        </defs>

        <g clipPath="url(#rpSatClip)">
          {/* Planificar y Preparar: los bordes de los ambientes */}
          <g className="rp-esc rp-esc--planificar">
            <path className="rp-esc__borde" d={BORDES} />
          </g>
          <g className="rp-esc rp-esc--preparar">
            <path className="rp-esc__borde" d={BORDES} />
            {MUESTRAS.map((m) => (
              <circle key={`${m.x}-${m.y}`} className="rp-esc__muestra" cx={m.x} cy={m.y} r="9" />
            ))}
          </g>

          {/* Acompañar: la zona de la alerta */}
          <g className="rp-esc rp-esc--sequia">
            <path className="rp-esc__zona" d={AMB.bajo} fillRule="evenodd" fill="url(#rpSatRayado-seco)" />
            <path className="rp-esc__zona-borde" d={AMB.bajo} />
          </g>
          <g className="rp-esc rp-esc--calor">
            <rect className="rp-esc__zona" x="0" y="0" width={IMAGEN.ancho} height={IMAGEN.alto} />
            <path className="rp-esc__zona-borde rp-esc__zona-borde--lote" d={LOTE} />
          </g>
          <g className="rp-esc rp-esc--lluvia">
            <path className="rp-esc__zona" d={AMB.alto} fillRule="evenodd" fill="url(#rpSatRayado-sano)" />
            <path className="rp-esc__zona-borde" d={AMB.alto} />
          </g>
        </g>

        <path className="rp-sat__alambrado" d={LOTE} />
      </svg>

      {/* Rótulos de los ambientes en HTML: así tienen un tamaño de letra fijo
          en cualquier ancho. */}
      {ambientes && (
        <div className="rp-esc rp-esc--planificar rp-sat__rotulos" aria-hidden="true">
          {ROTULOS.map((r) => (
            <span key={r.amb} className="rp-sat__rotulo" style={{ left: pct(r.x), top: pct(r.y) }}>
              {ambientes[r.amb]}
            </span>
          ))}
        </div>
      )}
    </div>

    {/* Notificaciones: las mismas del hero dibujado (LoteMap.jsx). */}
    {avisos && (
      <div className="rp-lote__avisos" aria-hidden="true">
        {AVISOS.map((id) => (
          <div key={id} className={`rp-lote__aviso rp-lote__aviso--${id}`}>
            <div className="rp-lote__aviso-cabeza">
              <img className="rp-lote__aviso-icono" src={urlDe(avatar)} alt="" width="16" height="16" />
              <span className="rp-lote__aviso-app">{app?.nombre ?? 'Rinde Plus'}</span>
              {app?.lote && <span className="rp-lote__aviso-lote">{app.lote}</span>}
              {app?.ahora && <span className="rp-lote__aviso-hora">{app.ahora}</span>}
            </div>
            <span className="rp-lote__aviso-titulo">{avisos[id].titulo}</span>
            <span className="rp-lote__aviso-texto">{avisos[id].texto}</span>
          </div>
        ))}
      </div>
    )}

  </figure>
);

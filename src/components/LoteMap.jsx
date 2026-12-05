import { LOTE_HERO } from './LotesMosaic';
import {
  AMB,
  ANGULO,
  BORDES_AMB,
  CAJA,
  INDICES,
  MARCO,
  MUESTRAS,
  RINDE,
  ROTULOS,
  TONOS,
} from '../data/loteMapa';
import avatar from '../assets/rindeplus-avatar.webp';
import { urlDe } from '../data/imagen';
import './LoteMap.css';

/* Lote de ejemplo del hero: un potrero con su ambientación (tres
   ambientes, calculados en src/data/loteMapa.js como en un mapa real: más
   bien parejo, con las cabeceras rindiendo menos), en dos tonos por
   ambiente.
   Es uno de los potreros del fondo (LOTE_HERO, en LotesMosaic.jsx): se
   dibuja en sus mismas coordenadas, así el script de HomeView.astro puede
   correr el fondo para que coincidan.

   Escenas: cada tanto se muestra una capa del lote, como en la plataforma
   (ambientes, muestreo, NDVI, humedad, una alerta, el mapa de rinde), y
   llega la notificación de Rinde Plus que le corresponde. Acá están todas
   las capas, ocultas; src/scripts/escenasLote.js elige cuál se ve
   (data-escena / data-clima en la figura) y LoteMap.css la funde. Qué
   representa cada una: doc/ANIMACION_LOTE.md.

   Colores en HomePage.css y LoteMap.css (.rp-lote__tono--* y demás) para
   que flipeen en dark; `var()` no funciona en atributos de presentación
   SVG. */

const { d: LOTE, bbox } = LOTE_HERO;
// Margen para que el trazo del borde no se corte.
const PAD = 4;
const VIEWBOX = `${bbox.x - PAD} ${bbox.y - PAD} ${bbox.w + PAD * 2} ${bbox.h + PAD * 2}`;
const FONDO = { x: CAJA.x, y: CAJA.y, width: CAJA.w, height: CAJA.h };

// Qué notificación corresponde a cada escena (Acompañar tiene una por clima).
const AVISOS = ['planificar', 'preparar', 'ndvi', 'humedad', 'sequia', 'calor', 'lluvia', 'cerrar'];

const LoteMap = ({ aria, avisos, ambientes, app }) => (
  <figure className="rp-lote">
    <svg className="rp-lote__map" viewBox={VIEWBOX} role="img" aria-label={aria}>
      <defs>
        <clipPath id="rpLoteClip">
          <path d={LOTE} />
        </clipPath>
        {/* rayado de la zona de una alerta: hídrica / calor y sanitaria */}
        {['seco', 'sano'].map((tipo) => (
          <pattern
            key={tipo}
            id={`rpLoteRayado-${tipo}`}
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${(ANGULO + 45).toFixed(3)})`}
          >
            <line className={`rp-esc__raya rp-esc__raya--${tipo}`} x1="0" y1="0" x2="0" y2="7" />
          </pattern>
        ))}
      </defs>

      <g className="rp-lote__cuerpo" clipPath="url(#rpLoteClip)">
        {/* ambientación: tres ambientes, dos tonos cada uno (el más bajo de
            fondo y cada tono encima) */}
        <g className="rp-lote__mapa">
          <rect className="rp-lote__tono--0" {...FONDO} />
          {TONOS.map((d, k) => (
            <path key={k} className={`rp-lote__tono--${k + 1}`} d={d} fillRule="evenodd" />
          ))}
        </g>

        {/* ---- Capas de las escenas (ocultas hasta que el script las active) ---- */}

        {/* Planificar: los bordes de los ambientes y su rótulo */}
        <g className="rp-esc rp-esc--planificar">
          <path className="rp-esc__borde" d={BORDES_AMB} />
          {ambientes &&
            ROTULOS.map((r) => (
              <text key={r.amb} className="rp-esc__rotulo" x={r.x} y={r.y}>
                {ambientes[r.amb]}
              </text>
            ))}
        </g>

        {/* Preparar el lote: muestreo de suelo, tres puntos por ambiente */}
        <g className="rp-esc rp-esc--preparar">
          <path className="rp-esc__borde" d={BORDES_AMB} />
          {MUESTRAS.map((m) => (
            <circle key={`${m.x}-${m.y}`} className="rp-esc__muestra" cx={m.x} cy={m.y} r="4.5" />
          ))}
        </g>

        {/* Índices satelitales: NDVI y humedad del suelo, como una imagen
            de Sentinel-2 (píxeles de 10 m, alineados al norte). El raster
            viaja en data-raster y escenasLote.js lo pinta en un canvas. */}
        {Object.entries(INDICES).map(([id, r]) => (
          <g key={id} className={`rp-esc rp-esc--${id}`}>
            <image
              className="rp-esc__raster"
              x={r.x}
              y={r.y}
              width={r.ancho * r.pixel}
              height={r.alto * r.pixel}
              preserveAspectRatio="none"
              data-raster={r.datos}
              data-ancho={r.ancho}
              data-alto={r.alto}
              data-paleta={JSON.stringify(r.paleta)}
            />
          </g>
        ))}

        {/* Acompañar, sequía: el ambiente bajo, rayado */}
        <g className="rp-esc rp-esc--sequia">
          <path className="rp-esc__zona" d={AMB.bajo} fillRule="evenodd" fill="url(#rpLoteRayado-seco)" />
          <path className="rp-esc__zona-borde" d={AMB.bajo} />
        </g>

        {/* Acompañar, calor: todo el lote */}
        <g className="rp-esc rp-esc--calor">
          <rect className="rp-esc__zona" {...FONDO} />
          {/* el clip deja ver la mitad de adentro del trazo */}
          <path className="rp-esc__zona-borde rp-esc__zona-borde--lote" d={LOTE} />
        </g>

        {/* Acompañar, lluvia: el ambiente alto (canopeo más denso) */}
        <g className="rp-esc rp-esc--lluvia">
          <path className="rp-esc__zona" d={AMB.alto} fillRule="evenodd" fill="url(#rpLoteRayado-sano)" />
          <path className="rp-esc__zona-borde" d={AMB.alto} />
        </g>

        {/* Cerrar: el mapa de rinde de la cosecha, en bloques por pasada */}
        <g className="rp-esc rp-esc--cerrar">
          <g transform={MARCO}>
            {RINDE.map(([nivel, d]) => (
              <path key={nivel} className={`rp-lote__rinde--${nivel}`} d={d} />
            ))}
          </g>
        </g>
      </g>

      <path className="rp-lote__outline" d={LOTE} />
    </svg>

    {/* Avisos: uno por escena, como las notificaciones de la app (ícono,
        Rinde Plus, el lote, hace cuánto; el título y el dato). aria-hidden:
        son decorativos y cambian solos. */}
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

export default LoteMap;

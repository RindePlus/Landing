import { useI18n } from '../i18n/I18nContext';
import { Ventana } from './PlataformaUI';
import './Graficos.css';

/* Gráficos de la campaña para el mosaico de la home: lo que la plataforma
   muestra y ninguna otra pieza cubre: el residuo de cada herbicida al
   preparar el lote y los cuatro rindes (potencial, fertilizando, cosechado
   y base) con la brecha que queda al cerrar. Cada uno va dentro de la
   ventana de la plataforma, con un renglón arriba que dice de qué lote es
   (y el cultivo), como en la plataforma. Las cifras son de ejemplo.

   Colores: las clases fx-* toman --fx-c1/--fx-c2 (y --fx-l1..3, las curvas
   de cada principio activo) de la paleta del gráfico (Graficos.css), que
   cambia sola en oscuro; `var()` no anda en los atributos de presentación
   del SVG, por eso van como clases.

   Dibujo: cada pieza dice cómo aparece (fx-a-trazo, fx-a-crece-y,
   fx-a-crece-x, fx-a-baja, fx-a-aparece, fx-a-punto) y cuándo (--d). Corre
   cuando la tarjeta aparece (.rp-is-visible, observer de BaseLayout); sin
   JS o con movimiento reducido se ven dibujados de entrada. Los trazos usan
   pathLength="1" para dibujarse con un solo valor de guiones. */
const d = (s) => ({ '--d': `${s}s` });

// Formato de números por idioma: 12.000 (es, pt) / 12,000 (en).
const NUM_LOCALE = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' };

const Grafico = ({ titulo, paleta, cabecera, alto, pie, children }) => (
  <Ventana titulo={titulo} className={`rp-graf rp-graf--${paleta}`}>
    <div className="rp-graf__cab">{cabecera}</div>
    <svg viewBox={`0 0 200 ${alto}`} fill="none" className="rp-graf__svg">
      {children}
    </svg>
    {pie}
  </Ventana>
);

/* Una curva de Bézier cúbica (M x0 y0 C x1 y1, x2 y2, x3 y3): la y donde
   pasa por una x dada (la x crece con t), por bisección. Para poner el
   punto de cada curva justo sobre la línea de la siembra. */
const yEnX = ([x0, y0, x1, y1, x2, y2, x3, y3], x) => {
  const b = (p0, p1, p2, p3, t) =>
    (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i += 1) {
    const t = (lo + hi) / 2;
    if (b(x0, x1, x2, x3, t) < x) lo = t;
    else hi = t;
  }
  return b(y0, y1, y2, y3, (lo + hi) / 2);
};

/* Carry-over de herbicidas (Preparar el lote): una curva por principio
   activo, con el residuo que baja con lluvias y riego desde la aplicación;
   la línea punteada es la siembra y el punto de cada curva, el residuo con
   que llega. Debajo, la referencia de colores. La atrazina, la de la
   alerta del mismo lote, es la que más tarda. */
const X_SIEMBRA = 148;
const CURVAS = [
  // Atrazina: la que más tarda.
  [10, 12, 66, 13, 122, 24, 190, 34],
  // Picloram.
  [10, 16, 56, 22, 102, 50, 190, 60],
  // Metsulfurón: se va rápido.
  [10, 20, 43, 33, 76, 70, 190, 80],
];

export const Carryover = () => {
  const t = useI18n().dict.ui.graficos.carryover;
  const cabecera = (
    <>
      <span><b>{t.lote}</b> · Santa Rosa</span>
      <span className="rp-graf__dato">{t.proximo}</span>
    </>
  );
  const pie = (
    <ul className="rp-graf__leyenda">
      {t.activos.map((nombre, i) => (
        <li key={nombre} className={`rp-graf__ref rp-graf__ref--${i + 1}`}>{nombre}</li>
      ))}
    </ul>
  );
  return (
    <Grafico titulo={t.titulo} paleta="blue" cabecera={cabecera} alto={100} pie={pie}>
      <line className="fx-grid" x1="6" y1="90" x2="194" y2="90" strokeWidth="0.8" />
      {CURVAS.map((c, i) => {
        const [x0, y0, x1, y1, x2, y2, x3, y3] = c;
        return (
          <path
            key={t.activos[i]}
            className={`fx-l${i + 1} fx-a-trazo`}
            style={d(0.3 + i * 0.2)}
            pathLength="1"
            d={`M${x0} ${y0} C ${x1} ${y1}, ${x2} ${y2}, ${x3} ${y3}`}
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
      <line className="fx-s2 fx-a-baja" style={d(1.4)} x1={X_SIEMBRA} y1="4" x2={X_SIEMBRA} y2="90" strokeWidth="1" strokeDasharray="3 3" />
      <text className="fx-label fx-a-aparece" style={d(1.4)} x={X_SIEMBRA} y="98" textAnchor="middle">{t.siembra}</text>
      {CURVAS.map((c, i) => (
        <circle
          key={t.activos[i]}
          className={`fx-dot fx-l${i + 1} fx-a-punto`}
          style={d(1.6 + i * 0.1)}
          cx={X_SIEMBRA}
          cy={yEnX(c, X_SIEMBRA)}
          r="2.6"
          strokeWidth="1.6"
        />
      ))}
    </Grafico>
  );
};

/* Los cuatro rindes de un lote de maíz: lo que puede dar (potencial, base y
   fertilizando) y lo que dio (cosechado), cada uno con su número. La
   brecha es el tramo del potencial que no se cosechó: en rojo sobre la
   barra del potencial y, con su número, arriba a la derecha. */
const RINDES = [12000, 10800, 9200, 7600];

export const Brecha = () => {
  const { locale, dict } = useI18n();
  const t = dict.ui.graficos.brecha;
  const fmt = new Intl.NumberFormat(NUM_LOCALE[locale] || 'es-AR').format;
  // Los rótulos, desde el borde izquierdo; las barras, después, y el
  // potencial mide ANCHO: lo que deja libre su número a la derecha (todo
  // el ancho del gráfico se aprovecha).
  const x0 = 44;
  const ANCHO = 124;
  const ancho = (v) => (v / RINDES[0]) * ANCHO;
  const filas = [
    { o: 0.3 },
    { o: 0.55 },
    { o: 1 },
    { o: 0.55, neutra: true },
  ].map((r, i) => ({ ...r, v: RINDES[i], w: ancho(RINDES[i]), rotulo: t.rindes[i] }));
  const cosechado = x0 + filas[2].w;
  const cabecera = (
    <>
      <span><b>{t.cultivo}</b> · {t.lote} · {t.unidad}</span>
      <span className="rp-graf__chip">{t.brecha} {fmt(RINDES[0] - RINDES[2])}</span>
    </>
  );
  return (
    <Grafico titulo={t.titulo} paleta="amber" cabecera={cabecera} alto={98}>
      {filas.map((r, i) => (
        <g key={r.rotulo}>
          <text className="fx-label fx-a-aparece" style={d(0.1 + i * 0.15)} x="0" y={18 + i * 24}>{r.rotulo}</text>
          <rect
            className={`${r.neutra ? 'fx-f-neutral' : 'fx-f1'} fx-a-crece-x`}
            style={d(0.2 + i * 0.15)}
            x={x0}
            y={6 + i * 24}
            width={r.w}
            height="16"
            rx="3"
            opacity={r.o}
          />
          <text className="fx-label fx-label--fuerte fx-a-aparece" style={d(0.8 + i * 0.15)} x={x0 + r.w + 5} y={18 + i * 24}>
            {fmt(r.v)}
          </text>
        </g>
      ))}
      {/* La brecha: aparece después de las barras, marcada desde lo cosechado. */}
      <g className="fx-a-aparece" style={d(1.3)}>
        <rect className="fx-band-risk fx-band-risk--strong" x={cosechado} y="6" width={x0 + filas[0].w - cosechado} height="16" rx="3" />
      </g>
      <line className="fx-s2 fx-a-baja" style={d(1.1)} x1={cosechado} y1="2" x2={cosechado} y2="74" strokeWidth="1.5" strokeDasharray="3 3" />
    </Grafico>
  );
};

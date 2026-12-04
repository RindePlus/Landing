import { useI18n } from '../i18n/I18nContext';
import { Ventana } from './PlataformaUI';
import './Graficos.css';

/* Gráficos de la campaña para el mosaico de la home: lo que la plataforma
   muestra y ninguna otra pieza cubre: el residuo de herbicidas al preparar
   el lote y los cuatro rindes (potencial, fertilizando, cosechado y base)
   con la brecha que queda al cerrar. Cada uno va dentro de la ventana de la
   plataforma, con el nombre de la tarjeta donde aparece. Sin cifras: muestran
   la relación.

   Colores: las clases fx-* toman --fx-c1/--fx-c2 de la paleta del gráfico
   (Graficos.css), que cambia sola en oscuro; `var()` no anda en los
   atributos de presentación del SVG, por eso van como clases.

   Dibujo: cada pieza dice cómo aparece (fx-a-trazo, fx-a-crece-y,
   fx-a-crece-x, fx-a-baja, fx-a-aparece, fx-a-punto) y cuándo (--d). Corre
   cuando la tarjeta aparece (.rp-is-visible, observer de BaseLayout); sin
   JS o con movimiento reducido se ven dibujados de entrada. Los trazos usan
   pathLength="1" para dibujarse con un solo valor de guiones. */
const d = (s) => ({ '--d': `${s}s` });

const Grafico = ({ titulo, paleta, children }) => (
  <Ventana titulo={titulo} className={`rp-graf rp-graf--${paleta}`}>
    <svg viewBox="0 0 200 130" fill="none" className="rp-graf__svg">
      {children}
    </svg>
  </Ventana>
);

/* Carry-over de herbicidas (Preparar el lote): el residuo decae con lluvias
   y riego y cruza las franjas de riesgo de fitotoxicidad alto/medio/bajo; la
   línea punteada marca cuándo el riesgo pasa a bajo para el cultivo que
   viene. */
export const Carryover = () => {
  const t = useI18n().dict.ui.graficos.carryover;
  return (
    <Grafico titulo={t.titulo} paleta="blue">
      {/* Las franjas de riesgo aparecen de a una, de alto a bajo. */}
      <g className="fx-a-aparece" style={d(0.1)}><rect className="fx-band-risk" x="16" y="16" width="62" height="86" /></g>
      <g className="fx-a-aparece" style={d(0.3)}><rect className="fx-band-warn" x="78" y="16" width="46" height="86" /></g>
      <g className="fx-a-aparece" style={d(0.5)}><rect className="fx-band-safe" x="124" y="16" width="62" height="86" /></g>
      <line className="fx-grid fx-a-aparece" style={d(0.2)} x1="16" y1="58" x2="186" y2="58" strokeWidth="1" strokeDasharray="4 3" />
      <line className="fx-grid" x1="16" y1="102" x2="186" y2="102" strokeWidth="0.8" />
      <path className="fx-s1 fx-a-trazo" style={d(0.4)} pathLength="1" d="M20 24 C 44 28, 62 40, 82 58 C 102 76, 130 90, 182 96" strokeWidth="2.5" strokeLinecap="round" />
      <line className="fx-s2 fx-a-baja" style={d(1.6)} x1="138" y1="24" x2="138" y2="102" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle className="fx-dot fx-s2 fx-a-punto" style={d(1.5)} cx="138" cy="90" r="3.5" strokeWidth="2" />
      <text className="fx-caption fx-a-aparece" style={d(0.4)} x="100" y="125" textAnchor="middle">{t.pie}</text>
    </Grafico>
  );
};

/* Los cuatro rindes: lo que puede dar el lote (potencial, base y
   fertilizando) y lo que dio (cosechado). La brecha es el tramo del
   potencial que no se cosechó. */
export const Brecha = () => {
  const t = useI18n().dict.ui.graficos.brecha;
  const filas = [
    { w: 112, o: 0.3 },
    { w: 92, o: 0.55 },
    { w: 76, o: 1 },
    { w: 58, o: 0.55, neutra: true },
  ].map((r, i) => ({ ...r, rotulo: t.rindes[i] }));
  // Inicio de las barras: con los rótulos a la izquierda, el conjunto
  // queda centrado en los 200 de ancho (las barras llegan hasta 179).
  const x0 = 67;
  const cosechado = x0 + filas[2].w;
  return (
    <Grafico titulo={t.titulo} paleta="amber">
      {filas.map((r, i) => (
        <g key={r.w}>
          <text className="fx-label fx-a-aparece" style={d(0.1 + i * 0.15)} x={x0 - 8} y={20 + i * 25} textAnchor="end">{r.rotulo}</text>
          <rect
            className={`${r.neutra ? 'fx-f-neutral' : 'fx-f1'} fx-a-crece-x`}
            style={d(0.2 + i * 0.15)}
            x={x0}
            y={8 + i * 25}
            width={r.w}
            height="16"
            rx="3"
            opacity={r.o}
          />
        </g>
      ))}
      {/* La brecha: aparece después de las barras, marcada desde lo cosechado. */}
      <g className="fx-a-aparece" style={d(1.3)}>
        <rect className="fx-band-risk fx-band-risk--strong" x={cosechado} y="8" width={x0 + filas[0].w - cosechado} height="16" rx="3" />
      </g>
      <line className="fx-s2 fx-a-baja" style={d(1.1)} x1={cosechado} y1="4" x2={cosechado} y2="74" strokeWidth="1.5" strokeDasharray="3 3" />
      <text className="fx-caption fx-a-aparece" style={d(0.4)} x="100" y="125" textAnchor="middle">{t.pie}</text>
    </Grafico>
  );
};

import {
  PiWarningOctagonFill,
  PiWarningFill,
  PiInfoFill,
  PiCaretRight,
  PiCheckCircleFill,
  PiSunFill,
  PiCloudSunFill,
  PiCloudRainFill,
  PiCloudFill,
} from 'react-icons/pi';
import { useId } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { urlDe } from '../data/imagen';
import rindeplusAvatar from '../assets/rindeplus-avatar.webp';
import './PlataformaUI.css';

// Piezas de la plataforma para la landing, a lo Notion: pedazos chicos de
// la interfaz de Rinde Plus, hechos en HTML para que se lean nítidos y se
// animen al aparecer. Copian la plataforma real (rótulos, semáforo, formato
// del aviso de WhatsApp: ver frontend/src/components/v2); los datos son de
// ejemplo y salen de dict.ui.
//
// Animación: cada pieza arma sus partes (.rp-ui-a, con --a de demora) cuando
// algo de arriba tiene .rp-is-visible (las secciones estáticas, por el
// observer de BaseLayout) o la pieza recibe `activa` (las islas, al elegir
// un momento). Sin JS o con movimiento reducido se ven armadas de entrada.

const a = (s) => ({ '--a': `${s}s` });

const ICONO_NIVEL = { critico: PiWarningOctagonFill, alerta: PiWarningFill, info: PiInfoFill, ok: PiCheckCircleFill };

// Marco de ventana: la barra con la dirección de la plataforma y, si hay,
// el título de la tarjeta (como las tarjetas del lote). `legible`: lo de
// adentro se anuncia (un gráfico con su descripción); si no, es decorativo.
export const Ventana = ({ titulo, children, className = '', activa, legible }) => {
  const t = useI18n().dict.ui;
  return (
    <div className={`rp-ui rp-ui-ventana ${activa ? 'is-on' : ''} ${className}`} aria-hidden={legible ? undefined : 'true'}>
      <div className="rp-ui-ventana__barra">
        <span className="rp-ui-ventana__puntos"><i /><i /><i /></span>
        <span className="rp-ui-ventana__url">{t.ventana}</span>
      </div>
      <div className="rp-ui-ventana__cuerpo">
        {titulo && (
          <p className="rp-ui-tarjeta__titulo">
            {titulo}
            <PiCaretRight />
          </p>
        )}
        {children}
      </div>
    </div>
  );
};

/* ---- Agua útil: el medidor de 240° con sus zonas y la aguja ---- */

const CX = 80;
const CY = 78;
const R = 54;
const angulo = (v) => 150 + 2.4 * v; // 0 → abajo a la izquierda, 100 → abajo a la derecha
const punto = (v, r = R) => {
  const t = (angulo(v) * Math.PI) / 180;
  return [CX + r * Math.cos(t), CY + r * Math.sin(t)];
};
const arco = (v0, v1) => {
  const [x0, y0] = punto(v0);
  const [x1, y1] = punto(v1);
  const grande = (v1 - v0) * 2.4 > 180 ? 1 : 0;
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 ${grande} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};

export const Medidor = ({ valor = 48, etiqueta, estado }) => {
  const [nx, ny] = punto(0, R - 16);
  return (
    <div className="rp-ui-medidor">
      <svg viewBox="0 0 160 132" className="rp-ui-medidor__svg">
        <path d={arco(0, 25)} className="rp-ui-medidor__zona rp-ui-medidor__zona--critico" />
        <path d={arco(25, 50)} className="rp-ui-medidor__zona rp-ui-medidor__zona--alerta" />
        <path d={arco(50, 100)} className="rp-ui-medidor__zona rp-ui-medidor__zona--ok" />
        <g className="rp-ui-medidor__aguja" style={{ '--giro': `${2.4 * valor}deg`, transformOrigin: `${CX}px ${CY}px` }}>
          <line x1={CX} y1={CY} x2={nx} y2={ny} />
        </g>
        <circle cx={CX} cy={CY} r="4" className="rp-ui-medidor__centro" />
        <text x={CX} y={CY + 30} textAnchor="middle" className="rp-ui-medidor__valor">
          {valor}
          <tspan className="rp-ui-medidor__unidad"> %</tspan>
        </text>
      </svg>
      <p className="rp-ui-medidor__etiqueta">{etiqueta}</p>
      {estado && <span className="rp-ui-pill rp-ui-pill--alerta">{estado}</span>}
    </div>
  );
};

export const AguaUtil = ({ activa, sinVentana }) => {
  const t = useI18n().dict.ui.agua;
  const cuerpo = (
    <div className="rp-ui-agua">
      <div className="rp-ui-a" style={a(0.05)}>
        <Medidor valor={48} etiqueta={t.etiqueta} estado={t.estado} />
      </div>
      <div className="rp-ui-agua__ambientes">
        <p className="rp-ui-rotulo rp-ui-a" style={a(0.2)}>{t.ambientes}</p>
        {t.zonas.map((z, i) => (
          <div key={z.nombre} className={`rp-ui-zona rp-ui-zona--${z.nivel} rp-ui-a`} style={a(0.3 + i * 0.12)}>
            <span>{z.nombre}</span>
            <strong>{z.valor} %</strong>
            <i style={{ '--v': `${z.valor}%` }} />
          </div>
        ))}
      </div>
      <p className="rp-ui-pie rp-ui-a" style={a(0.75)}>{t.pie}</p>
    </div>
  );
  if (sinVentana) return <div className={`rp-ui ${activa ? 'is-on' : ''}`} aria-hidden="true">{cuerpo}</div>;
  return <Ventana titulo={t.titulo} activa={activa}>{cuerpo}</Ventana>;
};

/* ---- Alertas: filas con el semáforo de la plataforma ---- */

export const Alertas = ({ activa, cuantas = 3, sinVentana }) => {
  const t = useI18n().dict.ui.alertas;
  const cuerpo = (
    <div className="rp-ui-alertas">
      {t.items.slice(0, cuantas).map((al, i) => {
        const Icono = ICONO_NIVEL[al.nivel];
        return (
          <div key={al.titulo} className={`rp-ui-alerta rp-ui-alerta--${al.nivel} rp-ui-a`} style={a(0.1 + i * 0.18)}>
            <span className="rp-ui-alerta__icono"><Icono /></span>
            <div className="rp-ui-alerta__texto">
              <p className="rp-ui-alerta__titulo">{al.titulo}</p>
              <p className="rp-ui-alerta__lote">{al.lote}</p>
              <p className="rp-ui-alerta__accion">
                <b>{t.accion}</b> {al.texto}
              </p>
            </div>
            <span className="rp-ui-alerta__seccion">
              {al.seccion}
              <PiCaretRight />
            </span>
          </div>
        );
      })}
    </div>
  );
  if (sinVentana) return <div className={`rp-ui ${activa ? 'is-on' : ''}`} aria-hidden="true">{cuerpo}</div>;
  return <Ventana titulo={t.titulo} activa={activa}>{cuerpo}</Ventana>;
};

/* ---- Aviso por WhatsApp: el resumen diario, línea por línea ---- */

// *texto* va en negrita y _texto_ en cursiva, como en WhatsApp.
const conNegritas = (s) =>
  s.split(/(\*[^*]+\*|_[^_]+_)/).map((p, i) => {
    if (p.startsWith('*')) return <b key={i}>{p.slice(1, -1)}</b>;
    if (p.startsWith('_')) return <i key={i}>{p.slice(1, -1)}</i>;
    return p;
  });

// `completo`: con la respuesta (tocar «Ver detalle») y el detalle por lote.
export const AvisoWhatsApp = ({ activa, completo }) => {
  const t = useI18n().dict.ui.whatsapp;
  return (
    <div className={`rp-ui rp-ui-wa ${activa ? 'is-on' : ''}`} aria-hidden="true">
      <div className="rp-ui-wa__barra">
        <img className="rp-ui-wa__avatar" src={urlDe(rindeplusAvatar)} alt="" width="28" height="28" />
        <span className="rp-ui-wa__contacto">{t.contacto}</span>
      </div>
      <div className="rp-ui-wa__chat">
        <div className="rp-ui-wa__burbuja rp-ui-a" style={a(0.1)}>
          <p className="rp-ui-a" style={a(0.25)}>{t.saludo}</p>
          <p className="rp-ui-a" style={a(0.45)}>{conNegritas(t.campo)}</p>
          <ul>
            {t.lineas.map((l, i) => (
              <li key={l} className="rp-ui-a" style={a(0.6 + i * 0.15)}>{l}</li>
            ))}
          </ul>
          <p className="rp-ui-a" style={a(1.1)}>{t.cierre}</p>
          <span className="rp-ui-wa__hora">{t.hora}</span>
        </div>
        <span className="rp-ui-wa__boton rp-ui-a" style={a(1.35)}>{t.boton}</span>
        {completo && (
          <>
            <div className="rp-ui-wa__burbuja rp-ui-wa__burbuja--propia rp-ui-a" style={a(1.9)}>
              <p>{t.respuesta}</p>
              <span className="rp-ui-wa__hora">{t.detalle.hora}</span>
            </div>
            <div className="rp-ui-wa__burbuja rp-ui-a" style={a(2.5)}>
              <p>{conNegritas(t.detalle.titulo)}</p>
              <p>{conNegritas(t.detalle.lote)}</p>
              <ul>
                {t.detalle.lineas.map((l, i) => (
                  <li key={l} className="rp-ui-a" style={a(2.7 + i * 0.15)}>{l}</li>
                ))}
              </ul>
              <span className="rp-ui-wa__hora">{t.detalle.hora}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* ---- Mapa NDVI: el lote en celdas con la rampa de la plataforma ---- */

const RAMPA = ['#8a542d', '#dbb970', '#f0eca5', '#b3df78', '#51c672', '#359792', '#1b5978'];
const COLS = 28;
const FILAS = 18;
// Valores fijos (sin azar: el mismo dibujo en el servidor y en el navegador),
// con una mancha baja y una zona alta, como un lote real.
const ndvi = (cc, ff) => {
  const c = cc / 2;
  const f = ff / 2;
  const v =
    0.55 +
    0.25 * Math.sin(c * 0.55 + 0.6) * Math.cos(f * 0.7 - 0.4) +
    0.18 * Math.cos((c - 9) * 0.45) -
    0.35 * Math.exp(-((c - 4) ** 2 + (f - 6) ** 2) / 6);
  return Math.max(0, Math.min(RAMPA.length - 1, Math.round(v * (RAMPA.length - 1))));
};
const CELDAS = Array.from({ length: COLS * FILAS }, (_, k) => {
  const c = k % COLS;
  const f = Math.floor(k / COLS);
  return { c, f, color: RAMPA[ndvi(c, f)] };
});

export const MapaNdvi = ({ activa, sinVentana }) => {
  const t = useI18n().dict.ui.mapa;
  const clip = `rp-ui-lote-${useId().replace(/:/g, '')}`;
  const cuerpo = (
    <div className="rp-ui-mapa">
      <div className="rp-ui-mapa__controles rp-ui-a" style={a(0.05)}>
        <span className="rp-ui-pill">{t.capa}</span>
        <span className="rp-ui-mapa__fecha">‹ {t.fecha} ›</span>
        <span className="rp-ui-segmento">
          <b>{t.escala[0]}</b>
          <span>{t.escala[1]}</span>
        </span>
      </div>
      <svg viewBox="0 0 280 170" className="rp-ui-mapa__svg">
        <defs>
          <clipPath id={clip}>
            <path d="M18 22 L250 8 L268 150 L34 162 Z" />
          </clipPath>
        </defs>
        <rect x="0" y="0" width="280" height="170" className="rp-ui-mapa__fondo" />
        <g clipPath={`url(#${clip})`}>
          {CELDAS.map(({ c, f, color }) => (
            <rect
              key={`${c}-${f}`}
              x={c * 10}
              y={f * 9.5}
              width="10.5"
              height="10"
              fill={color}
              className="rp-ui-mapa__celda"
              style={{ '--a': `${0.15 + c * 0.02 + f * 0.008}s` }}
            />
          ))}
        </g>
        <path d="M18 22 L250 8 L268 150 L34 162 Z" className="rp-ui-mapa__borde" />
      </svg>
      <div className="rp-ui-mapa__leyenda rp-ui-a" style={a(0.8)}>
        <span>{t.bajo}</span>
        <i style={{ background: `linear-gradient(90deg, ${RAMPA.join(', ')})` }} />
        <span>{t.alto}</span>
      </div>
    </div>
  );
  if (sinVentana) return <div className={`rp-ui ${activa ? 'is-on' : ''}`} aria-hidden="true">{cuerpo}</div>;
  return <Ventana titulo={t.titulo} activa={activa}>{cuerpo}</Ventana>;
};

/* ---- Análisis económico de la fertilización: el resumen del lote ---- */

export const Fertilizacion = ({ activa, sinVentana }) => {
  const t = useI18n().dict.ui.fert;
  const cuerpo = (
    <div className="rp-ui-fert">
      <p className="rp-ui-rotulo rp-ui-a" style={a(0.05)}>{t.resumen}</p>
      {t.filas.map((f, i) => (
        <div key={f.rotulo} className="rp-ui-fert__fila rp-ui-a" style={a(0.15 + i * 0.12)}>
          <span>{f.rotulo}</span>
          <strong>{f.valor}</strong>
        </div>
      ))}
      <div className="rp-ui-fert__fila rp-ui-fert__fila--total rp-ui-a" style={a(0.6)}>
        <span>{t.ganancia.rotulo}</span>
        <strong>{t.ganancia.valor}</strong>
      </div>
    </div>
  );
  if (sinVentana) return <div className={`rp-ui ${activa ? 'is-on' : ''}`} aria-hidden="true">{cuerpo}</div>;
  return <Ventana titulo={t.titulo} activa={activa}>{cuerpo}</Ventana>;
};

/* ---- Análisis de suelo: cada valor con su interpretación (el semáforo
   de la plataforma). ---- */

export const AnalisisSuelo = ({ activa }) => {
  const t = useI18n().dict.ui.suelo;
  return (
    <Ventana titulo={t.titulo} activa={activa}>
      <div className="rp-ui-suelo">
        <p className="rp-ui-rotulo rp-ui-a" style={a(0.05)}>{t.muestra}</p>
        {t.filas.map((f, i) => (
          <div key={f.rotulo} className="rp-ui-suelo__fila rp-ui-a" style={a(0.15 + i * 0.12)}>
            <span>{f.rotulo}</span>
            <strong>{f.valor}</strong>
            <span className={`rp-ui-suelo__estado rp-ui-suelo__estado--${f.nivel}`}>{f.estado}</span>
          </div>
        ))}
      </div>
    </Ventana>
  );
};

/* ---- Clima: el pronóstico de seis días del lote, como la tarjeta de la
   plataforma (día, cielo, máxima/mínima y la lluvia esperada). ---- */

const CIELO = { sol: PiSunFill, 'nubes-sol': PiCloudSunFill, lluvia: PiCloudRainFill, nubes: PiCloudFill };

export const Clima = ({ activa }) => {
  const t = useI18n().dict.ui.clima;
  return (
    <Ventana titulo={t.titulo} activa={activa}>
      <div className="rp-ui-clima">
        {t.dias.map((d, i) => {
          const Icono = CIELO[d.cielo];
          return (
            <div key={d.dia} className={`rp-ui-clima__dia rp-ui-a${i === 0 ? ' is-hoy' : ''}`} style={a(0.1 + i * 0.08)}>
              <span className="rp-ui-clima__nombre">{d.dia}</span>
              <Icono className={`rp-ui-clima__cielo rp-ui-clima__cielo--${d.cielo}`} />
              <span className="rp-ui-clima__temp"><b>{d.max}°</b> {d.min}°</span>
              <span className={`rp-ui-clima__mm${d.mm ? '' : ' is-cero'}`}>{d.mm} mm</span>
            </div>
          );
        })}
      </div>
    </Ventana>
  );
};

/* ---- Tablero: la lista de lotes con su estado ---- */

export const Tablero = ({ activa }) => {
  const t = useI18n().dict.ui.tablero;
  return (
    <div className={`rp-ui rp-ui-tablero ${activa ? 'is-on' : ''}`} aria-hidden="true">
      <p className="rp-ui-tablero__titulo rp-ui-a" style={a(0.05)}>
        {t.titulo}
        <span>{t.resumen}</span>
      </p>
      {t.filas.map((f, i) => (
        <div key={f.lote} className={`rp-ui-tablero__fila rp-ui-tablero__fila--${f.nivel} rp-ui-a`} style={a(0.15 + i * 0.1)}>
          <b>{f.lote}</b>
          <span>{f.cultivo}</span>
          <span className="rp-ui-tablero__agua"><i style={{ '--v': `${f.agua}%` }} />{f.agua} %</span>
        </div>
      ))}
    </div>
  );
};

/* ---- Lote: la ficha chica (nombre, detalle y ambiente) ---- */

export const FichaLote = ({ activa }) => {
  const t = useI18n().dict.ui.lote;
  return (
    <div className={`rp-ui rp-ui-ficha ${activa ? 'is-on' : ''}`} aria-hidden="true">
      <p className="rp-ui-ficha__nombre rp-ui-a" style={a(0.05)}>{t.nombre}</p>
      <p className="rp-ui-ficha__detalle rp-ui-a" style={a(0.15)}>{t.detalle}</p>
      <p className="rp-ui-ficha__ambiente rp-ui-a" style={a(0.3)}>
        <i />
        {t.ambiente} · <b>{t.rinde}</b>
      </p>
    </div>
  );
};

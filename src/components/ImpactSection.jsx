import { useEffect, useMemo, useRef, useState } from 'react';
import { LuChevronRight, LuX } from 'react-icons/lu';
import Reveal from './Reveal';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import {
  CIFRAS,
  HISTORIA,
  IMPACTO_CAMPANA,
  filasImpacto,
  formateador,
  formateadorPct,
} from '../data/impactoDatos';
import './ImpactSection.css';

// Formato de números por idioma: 110.000 (es, pt) / 110,000 (en).
const NUM_LOCALE = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' };

// Fila de indicadores. Los que tienen `tabla` abren su detalle por cultivo
// en un modal. (Los ⓘ con el cálculo de cada número se sacaron: sus textos
// están en doc/IMPACTO_INFO.md.)
const INDICADORES = [
  { id: 'hectareas', prefijo: '+', unidad: 'ha', tabla: true },
  { id: 'grano', prefijo: '+', unidad: 't', tabla: true },
  { id: 'carbono', prefijo: '~', unidad: 't', tabla: true },
  { id: 'suelo', prefijo: '+', unidad: '', tabla: true },
];

// En la tipografía de datos (monoespaciada) el punto o la coma de miles
// ocupa un ancho entero y "110.000" se lee "110 . 000": el separador va en
// la tipografía del texto, que es angosta (.rp-impact__sep).
const conSeparadores = (cifra) =>
  String(cifra).split(/([.,])/).map((parte, i) =>
    i % 2 ? <span key={i} className="rp-impact__sep">{parte}</span> : parte,
  );

const Tabla = ({ columnas, filas }) => (
  <div className="rp-impact__tabla">
    <table>
      <thead>
        <tr>
          {columnas.map((c) => (
            <th key={c} scope="col">{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filas.map((f, j) => (
          <tr key={f[0]} className={j === filas.length - 1 ? 'rp-impact__total' : undefined}>
            <th scope="row">{f[0]}</th>
            {f.slice(1).map((v, k) =>
              v && typeof v === 'object' ? (
                // Con barra: qué parte del total es la fila.
                <td key={k} className="rp-impact__con-barra">
                  <span className="rp-impact__barra" style={{ '--parte': v.parte }} aria-hidden="true" />
                  <span className="rp-impact__valor">{v.v}</span>
                </td>
              ) : (
                <td key={k}>{v}</td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ImpactSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.impacto;

  // Todos los números que usan los textos, ya formateados para el idioma.
  const { d, filas, valores } = useMemo(() => {
    const numLocale = NUM_LOCALE[locale] || 'es-AR';
    const fmt = formateador(numLocale);
    const pct = formateadorPct(numLocale);
    return {
      d: {
        campana: IMPACTO_CAMPANA,
        historia: fmt(CIFRAS.historia),
        campanas: HISTORIA.campanas,
        desde: HISTORIA.desde,
        hasta: HISTORIA.hasta,
      },
      filas: filasImpacto(fmt, pct, t.cultivos, t.total),
      valores: Object.fromEntries(INDICADORES.map((i) => [i.id, `${i.prefijo}${fmt(CIFRAS[i.id])}`])),
    };
  }, [locale, t]);

  /* ---- Modal con la tabla de un indicador ----
     Un <dialog> nativo: Escape lo cierra y el foco vuelve solo al botón que
     lo abrió. `abierto` es el indicador; `ultimo`, la tabla que se sigue
     viendo mientras el modal se va. */

  const [abierto, setAbierto] = useState(null);
  const ultimo = useRef(null);
  const dialogRef = useRef(null);
  const [pista, setPista] = useState(false);
  const pistaTimer = useRef(0);
  const listaRef = useRef(null);

  if (abierto) ultimo.current = abierto;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  const abrir = (id) => {
    window.clearTimeout(pistaTimer.current);
    setPista(false);
    setAbierto(id);
  };

  // Un clic en el fondo (fuera de la caja) cierra: el target es el dialog.
  const alClic = (event) => {
    if (event.target !== event.currentTarget) return;
    const r = event.currentTarget.getBoundingClientRect();
    const { clientX: x, clientY: y } = event;
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) setAbierto(null);
  };

  // Aviso de una sola vez: aparece cuando los indicadores entran en pantalla
  // y se va a los pocos segundos (o al tocar un indicador).
  useEffect(() => {
    const lista = listaRef.current;
    if (!lista || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setPista(true);
        pistaTimer.current = window.setTimeout(() => setPista(false), 4000);
      },
      { threshold: 0.6 },
    );
    io.observe(lista);
    return () => {
      io.disconnect();
      window.clearTimeout(pistaTimer.current);
    };
  }, []);

  const visible = abierto ?? ultimo.current;
  const tabla = visible && t.tablas[visible];

  return (
    <section className="rp-impacto" id="impacto" data-fondo-oscuro>
      <Reveal className="rp-impact__head">
        <h2 className="rp-impact__title">{t.title}</h2>
        <p className="rp-impact__subtitle">{t.subtitle(d)}</p>
      </Reveal>

      <Reveal delay={1} className="rp-impact__box">
        <ul className="rp-impact__inds" ref={listaRef}>
          {INDICADORES.map((ind) => {
            const contenido = (
              <>
                <strong>
                  {conSeparadores(valores[ind.id])}
                  {ind.unidad && <small>{ind.unidad}</small>}
                </strong>
                <span>{t.indicadores[ind.id](d)}</span>
              </>
            );
            return (
              <li key={ind.id} className="rp-impact__cell">
                {ind.tabla ? (
                  <button
                    type="button"
                    className={`rp-impact__ind rp-impact__ind--boton rp-impact__ind--${ind.id}`}
                    aria-haspopup="dialog"
                    aria-controls="rp-impact-dialog"
                    onClick={() => abrir(ind.id)}
                  >
                    {contenido}
                    <LuChevronRight className="rp-impact__caret" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="rp-impact__ind">{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>
        <p className={`rp-impact__pista${pista ? ' is-visible' : ''}`} aria-hidden="true">
          {t.pista}
        </p>
      </Reveal>

      <div className="rp-impact__pie">
        <p className="rp-impact__pie-linea">{t.pie.linea(d)}</p>
      </div>

      <dialog
        ref={dialogRef}
        id="rp-impact-dialog"
        className="rp-impact__dialog"
        data-tono={visible ?? undefined}
        aria-labelledby="rp-impact-dialog-titulo"
        onClose={() => setAbierto(null)}
        onClick={alClic}
      >
        {tabla && (
          <>
            <div className="rp-impact__item-head">
              <h3 id="rp-impact-dialog-titulo">{tabla.titulo(d)}</h3>
              <button
                type="button"
                className="rp-impact__cerrar"
                aria-label={t.cerrar}
                onClick={() => setAbierto(null)}
              >
                <LuX aria-hidden="true" />
              </button>
            </div>
            <Tabla columnas={tabla.columnas} filas={filas[visible]} />
          </>
        )}
      </dialog>
    </section>
  );
};

export default conIdioma(ImpactSection);

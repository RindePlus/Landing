import { PiCaretRight, PiGraduationCap, PiPlayCircle } from 'react-icons/pi';
import { LOGIN_URL } from '../data/links';
import { EDUCACION_PATH } from '../i18n/config';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { RotuloSeccion } from './RotuloSeccion';
import './Recursos.css';

// Recursos, como sección de la home: los seis primeros pasos, cada uno con
// una línea; debajo, dos renglones iguales: los tutoriales (se ven al
// ingresar) y la página de Educación.
// Textos: paginas.guia. Estática: se renderiza a HTML al compilar, sin JS.
const RecursosSection = () => {
  const { dict, locale } = useI18n();
  const t = dict.paginas.guia;
  return (
    <section className="rp-recursos" id="recursos" aria-labelledby="recursos-titulo">
      <header className="rp-recursos__head rp-reveal">
        <RotuloSeccion clave="recursos" />
        <h2 className="rp-recursos__titulo rp-titulo-marca" id="recursos-titulo">{t.kicker}</h2>
      </header>

      {/* Primeros pasos: un recorrido. Una línea une los seis puntos
          numerados, las dos filas de izquierda a derecha: al final de la
          primera baja por la derecha, vuelve entre las filas y entra al 4
          por la izquierda (en el celular, baja por la izquierda). Cada
          paso, una sola línea. */}
      <div className="rp-recursos__bloque" id="primeros-pasos">
        <h3 className="rp-sr-only">{t.pasosTitulo}</h3>
        <ol className="rp-recorrido rp-reveal">
          {t.pasos.map((texto, i) => (
            <li key={texto} className="rp-recorrido__paso">
              <span className="rp-recorrido__punto" aria-hidden="true">{i + 1}</span>
              <p className="rp-recorrido__texto">{texto}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tutoriales: lo que hay adentro de la plataforma para aprender cada
          pantalla. */}
      <div className="rp-recursos__bloque rp-recursos__tutoriales rp-reveal" id="tutoriales">
        <PiPlayCircle className="rp-recursos__icono" aria-hidden="true" />
        <div>
          <h3 className="rp-recursos__tut-titulo">{t.tutoriales.titulo}</h3>
          <p className="rp-recursos__tut-texto">{t.tutoriales.texto}</p>
        </div>
        <a className="rp-recursos__mas" href={LOGIN_URL}>
          {t.tutoriales.ingresar}
          <PiCaretRight aria-hidden="true" />
        </a>
      </div>

      {/* Educación: los conceptos agronómicos detrás de cada número. */}
      <div className="rp-recursos__bloque rp-recursos__tutoriales rp-recursos__renglon rp-reveal" id="educacion">
        <PiGraduationCap className="rp-recursos__icono" aria-hidden="true" />
        <div>
          <h3 className="rp-recursos__tut-titulo">{t.educacion.titulo}</h3>
          <p className="rp-recursos__tut-texto">{t.educacion.texto}</p>
        </div>
        <a className="rp-recursos__mas" href={EDUCACION_PATH[locale]}>
          {t.educacion.ver}
          <PiCaretRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export const Recursos = conIdioma(RecursosSection);

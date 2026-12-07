import { conIdioma, useI18n } from '../i18n/I18nContext';
import {
  DiagramaAmbientes,
  DiagramaAguaUtil,
  DiagramaCarryOver,
  DiagramaDosis,
  DiagramaBalance,
  DiagramaDpv,
  DiagramaNdvi,
  DiagramaBrecha,
} from './LearnDiagramas';
import { BIBLIOGRAFIA } from '../data/bibliografia';
// La grilla de líneas del trabajo propio es la de la home.
import './Recursos.css';
import './InnerPages.css';

// Piezas de la página Educación. LearnView.astro arma cada ficha con el
// texto (LeccionTexto) y su dibujo (LeccionDiagrama) o, en la ley del
// mínimo, la demo interactiva (LiebigDemo, una isla): una isla no puede ir
// dentro de un componente de React estático, por eso se arma en Astro.

const DIAGRAMAS = {
  ambientes: DiagramaAmbientes,
  'agua-util': DiagramaAguaUtil,
  'carry-over': DiagramaCarryOver,
  'dosis-optima': DiagramaDosis,
  'balance-hidrico': DiagramaBalance,
  dpv: DiagramaDpv,
  ndvi: DiagramaNdvi,
  brecha: DiagramaBrecha,
};

// Apertura: sólo el título, como Herramientas. Los atajos a cada concepto están en la barra
// de secciones (SubNav).
const Intro = () => {
  const t = useI18n().dict.paginas.educacion;
  return (
    <section className="rp-ed-intro" id="top">
      <div className="rp-ed-intro__texto">
        <h1 className="rp-ed-intro__titulo rp-fade-in rp-d-1">{t.title}</h1>
      </div>
    </section>
  );
};

const Texto = ({ i }) => {
  const t = useI18n().dict.paginas.educacion;
  const l = t.lecciones[i];
  return (
    <div className="rp-ficha__texto">
      <h2 className="rp-ficha__titulo rp-titulo-marca" id={`${l.id}-titulo`}>
        <a href={`#${l.id}`}>{l.termino}</a>
      </h2>
      <p className="rp-ficha__definicion">{l.definicion}</p>
      {/* Una nota sin recuadro, con una línea fina arriba: qué tener en
          cuenta al leer el número. */}
      <div className="rp-ficha__nota">
        <p className="rp-ficha__nota-titulo">{t.comoSeLee}</p>
        <p>{l.lectura}</p>
      </div>
    </div>
  );
};

const Diagrama = ({ i }) => {
  const l = useI18n().dict.paginas.educacion.lecciones[i];
  const Dibujo = DIAGRAMAS[l.id];
  return Dibujo ? <Dibujo e={l.etiquetas} label={l.termino} /> : null;
};

// De dónde sale la información: el trabajo propio y la bibliografía de
// terceros, cada cita con los conceptos que respalda. Al pie, los datos.
const Fuentes = ({ banda }) => {
  const ed = useI18n().dict.paginas.educacion;
  const t = ed.fuentes;
  const termino = (id) => ed.lecciones.find((l) => l.id === id)?.termino;
  return (
    <section className={`rp-ed-fuentes ${banda ? 'rp-banda' : ''}`} id="fuentes" aria-labelledby="fuentes-titulo">
      <header className="rp-ed-fuentes__head rp-reveal">
        <h2 className="rp-ab-h2 rp-titulo-marca" id="fuentes-titulo">{t.titulo}</h2>
      </header>

      <div className="rp-ed-fuentes__grid">
        {/* El trabajo propio, sin título: el de la sección ya lo dice. */}
        <div className="rp-ed-fuentes__bloque rp-ed-fuentes__bloque--propio rp-reveal">
          <ul className="rp-recursos__pasos rp-ed-propio">
            {t.propios.map((p) => (
              <li key={p.titulo} className="rp-recursos__paso">
                <h4>{p.titulo}</h4>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rp-ed-fuentes__bloque rp-reveal rp-reveal--delay-1">
          <h3>{t.terceros}</h3>
          <ol className="rp-ed-biblio">
            {BIBLIOGRAFIA.map((b) => (
              <li key={b.autores}>
                <p className="rp-ed-biblio__cita">
                  <strong>{b.autores}</strong> ({b.anio}). <cite>{b.titulo}</cite> {b.fuente}
                  {b.url && (
                    <>
                      {' '}
                      <a href={b.url} target="_blank" rel="noopener noreferrer">{t.ver}</a>
                    </>
                  )}
                </p>
                {/* Los conceptos que respalda, como enlaces de texto. */}
                <p className="rp-ed-biblio__conceptos">
                  {b.conceptos.map((c, k) => (
                    <span key={c}>
                      {k > 0 && ' · '}
                      <a href={`#${c}`}>{termino(c)}</a>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="rp-ed-fuentes__datos rp-reveal">
        <strong>{t.datos}.</strong> {t.datosTexto}
      </p>
    </section>
  );
};

export const LearnIntro = conIdioma(Intro);
export const LeccionTexto = conIdioma(Texto);
export const LeccionDiagrama = conIdioma(Diagrama);
export const LearnFuentes = conIdioma(Fuentes);

import {
  PiBellSimple, PiBookOpen, PiCaretDown, PiCaretRight, PiChartBar, PiCheckBold, PiCloudRain,
  PiCloudSun, PiCopy, PiFlask, PiHourglassMedium, PiPlant, PiPlayCircle, PiTractor, PiWarning,
} from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH, IA_PATH, NOVEDADES_PATH } from '../i18n/config';
import { LOGIN_URL } from '../data/links';
import { ChatIa } from './ChatIa';
import { LogosIa } from './Destacados';
import { AguaUtil, AnalisisSuelo, AvisoWhatsApp, Fertilizacion, MapaNdvi } from './PlataformaUI';
import './Destacados.css';
import './InnerPages.css';
import './Recursos.css';
import './ProductoPages.css';

// Páginas de Producto: Conector MCP (/mcp), Herramientas (/tools) y
// Novedades. Estáticas (se renderizan al compilar, sin JS); cada vista de
// src/views las arma con su barra de secciones (SubNav). Los textos están en
// src/i18n/locales/producto.{es,en,pt}.js.

const PAGINAS = { ia: IA_PATH, herramientas: HERRAMIENTAS_PATH, novedades: NOVEDADES_PATH };

// Un ícono por renglón de «Qué puede hacer», en el orden de los items de
// producto.*.js (el mismo en los tres idiomas): primero Consultar, después
// Cargar. Si se agrega o reordena un item allá, se acompaña acá.
const ICONOS_PUEDE = [
  [PiPlant, PiWarning, PiCloudSun, PiHourglassMedium, PiBookOpen],
  [PiCloudRain, PiTractor, PiChartBar, PiFlask, PiBellSimple],
];

// Apertura común: título, bajada, un enlace y, si hay, un dibujo al
// costado. Lleva id="top": la barra de secciones aparece al dejarla atrás.
const Apertura = ({ t, children, visual }) => (
  <section className={`rp-pr-apertura ${visual ? 'rp-pr-apertura--visual' : ''} ${t.lead ? '' : 'rp-pr-apertura--corta'}`} id="top">
    <div className="rp-pr-apertura__texto">
      <h1 className="rp-pr-apertura__titulo rp-fade-in rp-d-1">{t.titulo}</h1>
      {t.lead && <p className="rp-pr-apertura__lead rp-fade-in rp-d-3">{t.lead}</p>}
      {children && <div className="rp-pr-apertura__ctas rp-fade-in rp-d-4">{children}</div>}
    </div>
    {visual && <div className="rp-pr-apertura__visual rp-fade-in rp-d-3">{visual}</div>}
  </section>
);

const Encabezado = ({ titulo, bajada, id }) => (
  <header className="rp-pr-encabezado">
    <h2 className="rp-ab-h2 rp-titulo-marca" id={id}>{titulo}</h2>
    {bajada && <p className="rp-ab-bajada">{bajada}</p>}
  </header>
);

/* ============================================================
   Rinde Plus en tu IA
   ============================================================ */


const IaSection = () => {
  const { dict } = useI18n();
  const t = dict.paginas.ia;
  return (
    <>
      {/* Apertura: qué es en una línea y las IA con sus logos, como el
          destacado de la home. */}
      <Apertura t={t} visual={<ChatIa />}>
        <LogosIa aria={t.compatibles.aria} mas={t.compatibles.mas} />
        <a className="rp-home__hero-link" href="#conectar">
          {t.ctaConectar}
          <PiCaretDown aria-hidden="true" />
        </a>
      </Apertura>

      {/* Las preguntas como burbujas de chat sueltas, en dos columnas
          desparejas (se probó la grilla de líneas y se prefirieron así). */}
      <section className="rp-pr-bloque rp-pr-bloque--banda" id="ejemplos" aria-labelledby="ejemplos-titulo">
        <Encabezado id="ejemplos-titulo" titulo={t.ejemplos.titulo} />
        <ul className="rp-pr-preguntas rp-reveal">
          {t.ejemplos.items.map((pregunta) => (
            <li key={pregunta}>{pregunta}</li>
          ))}
        </ul>
      </section>

      {/* Consultar y cargar: dos columnas sobrias, sin cajas; cada renglón con
          un ícono chico y apagado. */}
      <section className="rp-pr-bloque" id="puede" aria-labelledby="puede-titulo">
        <Encabezado id="puede-titulo" titulo={t.puede.titulo} />
        <div className="rp-pr-puede rp-reveal">
          {[t.puede.consultar, t.puede.cargar].map((d, c) => (
            <div key={d.titulo} className="rp-pr-puede__col">
              <h3 className="rp-pr-puede__titulo">{d.titulo}</h3>
              <p className="rp-pr-puede__nota">{d.texto}</p>
              <ul className="rp-pr-puede__lista">
                {d.items.map((item, i) => {
                  const Icono = ICONOS_PUEDE[c][i];
                  return (
                    <li key={item}>
                      {Icono && <Icono className="rp-pr-puede__ico" aria-hidden="true" />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Los pasos como recorrido, el de «Uso de la plataforma» en la home:
          puntos numerados unidos por una línea (en el celular, bajando) y,
          debajo, el renglón de los tutoriales. Sin grilla: la de Seguridad
          va justo después. */}
      <section className="rp-pr-bloque rp-pr-bloque--banda" id="conectar" aria-labelledby="conectar-titulo">
        <Encabezado id="conectar-titulo" titulo={t.conectar.titulo} />
        <ol className="rp-pr-camino rp-reveal">
          {t.conectar.pasos.map((p, i) => (
            <li key={p.titulo} className="rp-pr-camino__paso">
              <span className="rp-pr-camino__punto" aria-hidden="true">{i + 1}</span>
              <h3 className="rp-recursos__paso-titulo">{p.titulo}</h3>
              <p className="rp-recursos__paso-texto">{p.texto}</p>
              {i === 0 && (
                // El botón copia la dirección: lo maneja el script de
                // ProductoView.astro (data-copiar), sin isla de React.
                <div className="rp-pr-url">
                  <code>{t.conectar.url}</code>
                  <button type="button" className="rp-pr-url__copiar" data-copiar={t.conectar.url} data-copiado={t.conectar.copiado}>
                    {/* Al copiar, el ícono pasa a un tilde (data-estado). */}
                    <PiCopy className="rp-pr-url__ico" aria-hidden="true" />
                    <PiCheckBold className="rp-pr-url__ico rp-pr-url__ico--ok" aria-hidden="true" />
                    <span>{t.conectar.copiar}</span>
                  </button>
                </div>
              )}
            </li>
          ))}
        </ol>
        <div className="rp-recursos__tutoriales rp-reveal">
          <PiPlayCircle className="rp-recursos__icono" aria-hidden="true" />
          <div>
            <h3 className="rp-recursos__tut-titulo">{t.conectar.tutoriales.titulo}</h3>
            <p className="rp-recursos__tut-texto">{t.conectar.tutoriales.texto}</p>
          </div>
          <a className="rp-recursos__mas" href={LOGIN_URL}>
            {t.conectar.tutoriales.ingresar}
            <PiCaretRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="rp-pr-bloque" id="seguridad" aria-labelledby="seguridad-titulo">
        <Encabezado id="seguridad-titulo" titulo={t.seguridad.titulo} />
        {/* La grilla de líneas de Recursos.css, sin números ni íconos. */}
        <ul className="rp-recursos__pasos rp-pr-seguridad rp-reveal">
          {t.seguridad.items.map((s) => (
            <li key={s.titulo} className="rp-recursos__paso">
              <h3 className="rp-recursos__paso-titulo">{s.titulo}</h3>
              <p className="rp-recursos__paso-texto">{s.texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

/* ============================================================
   Herramientas
   ============================================================ */

// Cada grupo, a lo mosaico de la home: un bloque apenas teñido con el
// título y la pieza de la plataforma que lo muestra a la
// izquierda, y sus herramientas en tarjetas blancas a la derecha. El
// primero, justo debajo del título de la página, va sin tono: sobre el
// mismo fondo que el título, separado por una línea fina.
const GRUPOS_HERRAMIENTAS = {
  'clima-agua': { tono: null, Pieza: AguaUtil },
  suelo: { tono: 'tierra', Pieza: AnalisisSuelo },
  cultivo: { tono: 'verde', Pieza: MapaNdvi },
  'nutricion-margen': { tono: 'amarillo', Pieza: Fertilizacion },
  avisos: { tono: 'azul', Pieza: AvisoWhatsApp },
};

const HerramientasSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.paginas.herramientas;
  return (
    <>
      <Apertura t={t} />
      {t.grupos.map((g) => {
        const { tono, Pieza } = GRUPOS_HERRAMIENTAS[g.id] ?? { tono: 'azul', Pieza: null };
        return (
          <section key={g.id} className="rp-pr-bloque rp-pr-grupo" id={g.id} aria-labelledby={`${g.id}-titulo`}>
            <div className={`rp-pr-grupo__caja ${tono ? `rp-pr-tono--${tono}` : 'rp-pr-grupo__caja--plana'} rp-reveal`} data-ancla>
              <div className="rp-pr-grupo__lado">
                <h2 className="rp-pr-grupo__titulo rp-titulo-marca" id={`${g.id}-titulo`}>{g.titulo}</h2>
                {Pieza && (
                  <div className="rp-pr-grupo__pieza">
                    <Pieza />
                  </div>
                )}
              </div>
              <ul className="rp-pr-grupo__lista rp-reveal-hijos">
                {g.items.map((h, i) => {
                  const contenido = (
                    <>
                      <h3 className="rp-pr-tarjeta__titulo">{h.titulo}</h3>
                      <p className="rp-pr-tarjeta__texto">{h.texto}</p>
                      {h.pagina && (
                        <span className="rp-destacado__mas">
                          {t.verMas}
                          <PiCaretRight aria-hidden="true" />
                        </span>
                      )}
                    </>
                  );
                  return (
                    <li key={h.titulo} style={{ '--i': i }}>
                      {h.pagina ? (
                        <a className="rp-pr-tarjeta rp-pr-tarjeta--enlace" href={PAGINAS[h.pagina][locale]}>{contenido}</a>
                      ) : (
                        <div className="rp-pr-tarjeta">{contenido}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
};

/* ============================================================
   Novedades
   ============================================================ */

const HTML_LANG = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' };

const NovedadesSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.paginas.novedades;
  const fecha = new Intl.DateTimeFormat(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <>
      <Apertura t={t} />
      <section className="rp-pr-bloque" aria-label={t.titulo}>
        <ol className="rp-pr-novedades">
          {t.entradas.map((n) => (
            <li key={`${n.fecha}-${n.titulo}`} className="rp-pr-novedad rp-reveal">
              <time className="rp-pr-novedad__fecha" dateTime={n.fecha}>{fecha.format(new Date(n.fecha))}</time>
              <article className="rp-pr-novedad__cuerpo">
                <p className="rp-pr-novedad__meta">
                  <span className={`rp-pr-tipo rp-pr-tipo--${n.tipo}`}>{t.tipos[n.tipo]}</span>
                  <span>{n.area}</span>
                </p>
                <h2 className="rp-pr-novedad__titulo">{n.titulo}</h2>
                <p className="rp-pr-novedad__texto">{n.texto}</p>
                {n.pagina && (
                  <a className="rp-destacado__mas" href={PAGINAS[n.pagina][locale]}>
                    {t.ver}
                    <PiCaretRight aria-hidden="true" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};

export const IaPage = conIdioma(IaSection);
export const HerramientasPage = conIdioma(HerramientasSection);
export const NovedadesPage = conIdioma(NovedadesSection);

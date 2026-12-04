import {
  PiCaretRight,
  PiCheckBold,
  PiCopy,
  PiEye,
  PiPencilSimple,
  PiPlayCircle,
  PiWhatsappLogo,
  PiPlusCircle,
} from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { GUIA_PATH, HERRAMIENTAS_PATH, HOME_PATH, IA_PATH, NOVEDADES_PATH } from '../i18n/config';
import { LOGIN_URL } from '../data/links';
import { whatsappUrl } from '../data/social';
import { urlDe } from '../data/imagen';
import rindeplusR from '../assets/rindeplus-r.webp';
import { ChatIa } from './ChatIa';
import { AguaUtil, AnalisisSuelo, AvisoWhatsApp, Fertilizacion, MapaNdvi } from './PlataformaUI';
import './Destacados.css';
import './InnerPages.css';
import './ProductoPages.css';

// Páginas de Producto y Recursos: Rinde Plus en tu IA, Herramientas, Uso de
// la plataforma y Novedades. Estáticas (se renderizan al compilar, sin JS);
// cada vista de src/views las arma con su barra de secciones (SubNav) y el
// panel «Hablemos de tus lotes». Los textos están en
// src/i18n/locales/producto.{es,en,pt}.js.

// La R del logo, chica: lo que la IA consulta en Rinde Plus.
const LogoR = () => <img className="rp-logo-r" src={urlDe(rindeplusR)} alt="" width="17" height="16" />;

const PAGINAS = { ia: IA_PATH, herramientas: HERRAMIENTAS_PATH, guia: GUIA_PATH, novedades: NOVEDADES_PATH };

const num = (i) => String(i + 1).padStart(2, '0');

// Apertura común: rótulo, título, bajada, botones y, si hay, un dibujo al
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
    <h2 className="rp-ab-h2" id={id}>{titulo}</h2>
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
      <Apertura t={t} visual={<ChatIa />}>
        <a className="rp-boton rp-boton--primario" href="#conectar">
          {t.ctaConectar}
          <PiCaretRight aria-hidden="true" />
        </a>
        <a className="rp-boton rp-boton--secundario" href={whatsappUrl(dict.whatsapp.message)} target="_blank" rel="noopener noreferrer">
          <PiWhatsappLogo aria-hidden="true" />
          {t.ctaHablar}
        </a>
      </Apertura>

      <section className="rp-pr-bloque rp-pr-que rp-reveal" id="que" aria-labelledby="que-titulo">
        <h2 className="rp-ab-h2" id="que-titulo">{t.que.titulo}</h2>
        <div className="rp-pr-que__texto">
          {t.que.parrafos.map((p) => <p key={p}>{p}</p>)}
          <p className="rp-pr-que__clientes">
            <span>{t.que.clientes}</span>
            {t.conectar.clientes.map((c) => (
              <span key={c.nombre} className="rp-pr-chip">{c.nombre}</span>
            ))}
            <span className="rp-pr-chip rp-pr-chip--mas">{t.conectar.mas.chip}</span>
          </p>
        </div>
      </section>

      <section className="rp-pr-bloque" id="ejemplos" aria-labelledby="ejemplos-titulo">
        <Encabezado id="ejemplos-titulo" titulo={t.ejemplos.titulo} bajada={t.ejemplos.bajada} />
        {/* Las preguntas en tarjetas iguales, todas del azul suave de la marca, la pregunta como la escribiría quien usa la IA y, abajo, lo
            que la IA consulta en Rinde Plus. */}
        <ul className="rp-pr-ejemplos rp-reveal-hijos">
          {t.ejemplos.items.map((e, i) => (
            <li key={e.pregunta} className="rp-pr-ejemplo rp-pr-tono--azul" style={{ '--i': i }}>
              <p className="rp-pr-ejemplo__pregunta">{e.pregunta}</p>
              <p className="rp-pr-ejemplo__usa">
                <LogoR />
                {e.usa}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rp-pr-bloque" id="puede" aria-labelledby="puede-titulo">
        <Encabezado id="puede-titulo" titulo={t.puede.titulo} />
        {/* Lo más importante de la página: dos bloques grandes y teñidos,
            con letra más grande. */}
        <div className="rp-pr-puede">
          {[t.puede.consultar, t.puede.cargar].map((d, i) => {
            const Icono = i === 0 ? PiEye : PiPencilSimple;
            return (
              <article key={d.titulo} className={`rp-pr-puede__bloque rp-pr-tono--azul rp-reveal`}>
                <h3 className="rp-pr-puede__titulo">
                  <Icono aria-hidden="true" />
                  {d.titulo}
                </h3>
                <p className="rp-pr-puede__nota">{d.texto}</p>
                <ul className="rp-pr-puede__lista">
                  {d.items.map((item) => (
                    <li key={item}>
                      <PiCheckBold aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rp-pr-bloque" id="conectar" aria-labelledby="conectar-titulo">
        <Encabezado id="conectar-titulo" titulo={t.conectar.titulo} bajada={t.conectar.bajada} />
        <div className="rp-pr-conectar">
          <ol className="rp-pr-pasos rp-pr-pasos--3">
            {t.conectar.pasos.map((p, i) => (
              <li key={p.titulo} className="rp-pr-paso rp-reveal">
                <span className="rp-pr-paso__num">{num(i)}</span>
                <h3 className="rp-pr-paso__titulo">{p.titulo}</h3>
                <p className="rp-pr-paso__texto">{p.texto}</p>
                {i === 0 && (
                  // El botón copia la dirección: lo maneja el script de
                  // IaView.astro (data-copiar), sin isla de React.
                  <div className="rp-pr-url">
                    <code>{t.conectar.url}</code>
                    <button type="button" className="rp-pr-url__copiar" data-copiar={t.conectar.url} data-copiado={t.conectar.copiado}>
                      <PiCopy aria-hidden="true" />
                      <span>{t.conectar.copiar}</span>
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <div className="rp-pr-clientes rp-reveal">
            {t.conectar.clientes.map((c) => (
              <div key={c.nombre} className="rp-pr-cliente">
                <h3 className="rp-pr-cliente__nombre">{c.nombre}</h3>
                <p className="rp-pr-cliente__texto">{c.texto}</p>
              </div>
            ))}
            {/* No son sólo estas tres: se van sumando más. */}
            <div className="rp-pr-cliente rp-pr-cliente--mas">
              <h3 className="rp-pr-cliente__nombre">
                <PiPlusCircle aria-hidden="true" />
                {t.conectar.mas.titulo}
              </h3>
              <p className="rp-pr-cliente__texto">{t.conectar.mas.texto}</p>
            </div>
            <p className="rp-pr-clientes__nota">
              <PiPlayCircle aria-hidden="true" />
              {t.conectar.tutoriales}
            </p>
          </div>
        </div>
      </section>

      <section className="rp-pr-bloque" id="seguridad" aria-labelledby="seguridad-titulo">
        <Encabezado id="seguridad-titulo" titulo={t.seguridad.titulo} />
        {/* Renglón por renglón, como «Nuestros compromisos» en Nosotros. */}
        <ul className="rp-pr-filas rp-reveal">
          {t.seguridad.items.map((s) => (
            <li key={s.titulo}>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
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
// título, el resumen y la pieza de la plataforma que lo muestra a la
// izquierda, y sus herramientas en tarjetas blancas a la derecha.
const GRUPOS_HERRAMIENTAS = {
  'clima-agua': { tono: 'azul', Pieza: AguaUtil },
  suelo: { tono: 'tierra', Pieza: AnalisisSuelo },
  cultivo: { tono: 'verde', Pieza: MapaNdvi },
  'nutricion-margen': { tono: 'amarillo', Pieza: Fertilizacion },
  avisos: { tono: 'naranja', Pieza: AvisoWhatsApp },
};

// Anatomía de un aviso, al pie del grupo de avisos y en su mismo tono: a
// la izquierda (debajo de la pieza de WhatsApp) el mensaje marcado en tres
// partes; a la derecha (debajo de la grilla) qué es cada una. Los números
// del mensaje son los del ejemplo de la documentación del balance hídrico.
const Anatomia = ({ a }) => {
  const m = a.mensaje;
  const lineas = [m.medido, m.criterio, m.decision];
  return (
    <div className="rp-pr-anatomia">
      <div className="rp-pr-anatomia__mensaje">
        <div className="rp-mensaje">
          <p className="rp-mensaje__cabecera">
            <span className="rp-aviso__marca" aria-hidden="true" />
            <strong>Rinde Plus</strong>
            <span>{m.hora}</span>
          </p>
          <p className="rp-mensaje__titulo">{m.encabezado}</p>
          <p className="rp-mensaje__lote">{m.lote}</p>
          {lineas.map((l, i) => (
            <p key={l} className="rp-mensaje__linea">
              <span className={`rp-marca rp-marca--${i + 1}`} aria-hidden="true">{i + 1}</span>
              <span className={`rp-mensaje__resalte rp-mensaje__resalte--${i + 1}`}>{l}</span>
            </p>
          ))}
        </div>
      </div>
      <div className="rp-pr-anatomia__texto">
        <h3 className="rp-pr-anatomia__titulo" id="anatomia-titulo">{a.titulo}</h3>
        <p className="rp-pr-anatomia__bajada">{a.bajada}</p>
        <ol className="rp-pr-anatomia__partes">
          {a.partes.map((p, i) => (
            <li key={p.titulo}>
              <span className={`rp-marca rp-marca--${i + 1}`} aria-hidden="true">{i + 1}</span>
              <div>
                <h4>{p.titulo}</h4>
                <p>{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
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
            <div className={`rp-pr-grupo__caja rp-pr-tono--${tono} rp-reveal`} data-ancla>
              <div className="rp-pr-grupo__lado">
                <h2 className="rp-pr-grupo__titulo" id={`${g.id}-titulo`}>{g.titulo}</h2>
                <p className="rp-pr-grupo__resumen">{g.resumen}</p>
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
              {g.id === 'avisos' && <Anatomia a={t.anatomia} />}
            </div>
          </section>
        );
      })}
    </>
  );
};

/* ============================================================
   Uso de la plataforma
   ============================================================ */

const GuiaSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.paginas.guia;
  const enlaceDe = (clave) => (clave === 'instalar' ? `${HOME_PATH[locale]}#instalar` : PAGINAS[clave]?.[locale]);
  return (
    <>
      <Apertura t={t}>
        <a className="rp-boton rp-boton--primario" href={LOGIN_URL}>
          {t.tutoriales.ingresar}
          <PiCaretRight aria-hidden="true" />
        </a>
      </Apertura>

      {/* Primeros pasos como un recorrido: a la izquierda (fija al
          bajar) el título y la entrada a la plataforma; a la derecha, los
          seis pasos unidos por una línea, con el número grande. */}
      <section className="rp-pr-bloque rp-pr-recorrido" id="pasos" aria-labelledby="pasos-titulo">
        <div className="rp-pr-recorrido__lado rp-reveal">
          <h2 className="rp-ab-h2" id="pasos-titulo">{t.pasosTitulo}</h2>
          <p className="rp-pr-recorrido__bajada">{t.pasosBajada}</p>
          <a className="rp-boton rp-boton--secundario" href={LOGIN_URL}>
            {t.tutoriales.ingresar}
            <PiCaretRight aria-hidden="true" />
          </a>
        </div>
        <ol className="rp-pr-recorrido__lista">
          {t.pasos.map((p, i) => (
            <li key={p.titulo} className="rp-pr-recorrido__paso rp-reveal">
              <span className="rp-pr-recorrido__num" aria-hidden="true">{i + 1}</span>
              <div className="rp-pr-recorrido__cuerpo">
                <h3 className="rp-pr-recorrido__titulo">{p.titulo}</h3>
                <p className="rp-pr-recorrido__texto">{p.texto}</p>
                {p.enlace && (
                  <a className="rp-destacado__mas" href={enlaceDe(p.enlace)}>
                    {p.enlace === 'ia' ? dict.paginas.ia.kicker : dict.header.paneles.recursos.guia.instalar}
                    <PiCaretRight aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rp-pr-bloque rp-pr-dos" id="ayuda" aria-label={t.secciones.ayuda}>
        <article className="rp-pr-tarjeta rp-pr-tarjeta--grande rp-reveal" id="tutoriales">
          <h2 className="rp-pr-tarjeta__titulo">
            <PiPlayCircle aria-hidden="true" />
            {t.tutoriales.titulo}
          </h2>
          <p className="rp-pr-tarjeta__texto">{t.tutoriales.texto}</p>
          <a className="rp-boton rp-boton--secundario" href={LOGIN_URL}>
            {t.tutoriales.ingresar}
            <PiCaretRight aria-hidden="true" />
          </a>
        </article>
        <article className="rp-pr-tarjeta rp-pr-tarjeta--grande rp-reveal">
          <h2 className="rp-pr-tarjeta__titulo">
            <PiWhatsappLogo aria-hidden="true" />
            {t.ayuda.titulo}
          </h2>
          <p className="rp-pr-tarjeta__texto">{t.ayuda.texto}</p>
          <a className="rp-boton rp-boton--secundario" href={whatsappUrl(dict.whatsapp.message)} target="_blank" rel="noopener noreferrer">
            {t.ayuda.cta}
            <PiCaretRight aria-hidden="true" />
          </a>
        </article>
      </section>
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
export const GuiaPage = conIdioma(GuiaSection);
export const NovedadesPage = conIdioma(NovedadesSection);

import { PiArrowRight, PiCheckBold } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { GUIA_PATH, HERRAMIENTAS_PATH, IA_PATH, NOVEDADES_PATH } from '../i18n/config';
import { ChatIa } from './ChatIa';
import './Destacados.css';

// Destacados de la home: lo que hoy se quiere dar a conocer (dict.destacados).
// Pensado para crecer: el primero va grande, con su dibujo; los que sigan,
// en tarjetas más chicas debajo. Para sumar uno se agrega a `items` en los
// diccionarios; `visual` elige el dibujo de VISUALES (o ninguno).
// Estático: se renderiza al compilar, sin JS.

const PAGINAS = { ia: IA_PATH, herramientas: HERRAMIENTAS_PATH, guia: GUIA_PATH, novedades: NOVEDADES_PATH };

const VISUALES = {
  chat: () => <ChatIa />,
};

const hrefDe = (item, locale) => (item.pagina ? PAGINAS[item.pagina][locale] : item.href);

const DestacadosSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.destacados;
  if (!t.items.length) return null;
  const [principal, ...resto] = t.items;
  const Visual = VISUALES[principal.visual];

  return (
    <section className="rp-destacados" id="destacados" aria-labelledby="destacados-titulo">
      <p className="rp-destacados__rotulo" id="destacados-titulo">{t.titulo}</p>

      <article className="rp-destacado rp-destacado--principal rp-reveal">
        <div className="rp-destacado__texto">
          {principal.etiqueta && <span className="rp-etiqueta-nuevo">{principal.etiqueta}</span>}
          <h2 className="rp-destacado__titulo">{principal.titulo}</h2>
          <p className="rp-destacado__bajada">{principal.texto}</p>
          {principal.puntos && (
            <ul className="rp-destacado__puntos">
              {principal.puntos.map((p) => (
                <li key={p}>
                  <PiCheckBold aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          <a className="rp-boton rp-boton--primario" href={hrefDe(principal, locale)}>
            {principal.cta}
            <PiArrowRight aria-hidden="true" />
          </a>
        </div>
        {Visual && (
          <div className="rp-destacado__visual">
            <Visual />
          </div>
        )}
      </article>

      {resto.length > 0 && (
        <div className="rp-destacados__resto">
          {resto.map((item) => (
            <a key={item.id} className="rp-destacado rp-destacado--chico rp-reveal" href={hrefDe(item, locale)}>
              {item.etiqueta && <span className="rp-etiqueta-nuevo">{item.etiqueta}</span>}
              <h3 className="rp-destacado__titulo">{item.titulo}</h3>
              <p className="rp-destacado__bajada">{item.texto}</p>
              <span className="rp-destacado__mas">
                {item.cta}
                <PiArrowRight aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

// Aviso arriba del título del hero: el primer destacado con `anuncio`.
const AnuncioSection = () => {
  const { locale, dict } = useI18n();
  const item = dict.destacados.items.find((d) => d.anuncio);
  if (!item) return null;
  return (
    <a className="rp-anuncio rp-fade-in rp-d-1" href={hrefDe(item, locale)}>
      {item.etiqueta && <span className="rp-etiqueta-nuevo">{item.etiqueta}</span>}
      <span className="rp-anuncio__texto">{item.anuncio}</span>
      <PiArrowRight aria-hidden="true" />
    </a>
  );
};

export const Destacados = conIdioma(DestacadosSection);
export const Anuncio = conIdioma(AnuncioSection);
// Sin envoltorio, para usarlo dentro de otra isla o componente que ya
// tiene el idioma (el hero).
export { AnuncioSection as AnuncioInterno };

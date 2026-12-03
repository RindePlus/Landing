import { PiArrowRight, PiCheckBold } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { GUIA_PATH, HERRAMIENTAS_PATH, IA_PATH, NOVEDADES_PATH } from '../i18n/config';
import { ChatIa } from './ChatIa';
import './Destacados.css';

// Destacados de la home: lo que queremos que conozca quien lee
// (dict.destacados). No es «lo nuevo»: se lee en cualquier momento.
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
    <section className="rp-destacados" id="destacados" aria-label={t.titulo}>

      <article className="rp-destacado rp-destacado--principal rp-reveal">
        <div className="rp-destacado__texto">
          {principal.kicker && <p className="rp-destacado__kicker">{principal.kicker}</p>}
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
              {item.kicker && <p className="rp-destacado__kicker">{item.kicker}</p>}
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

export const Destacados = conIdioma(DestacadosSection);

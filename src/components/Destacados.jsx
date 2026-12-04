import { PiCaretRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH, IA_PATH, NOVEDADES_PATH } from '../i18n/config';
import { ChatIa } from './ChatIa';
import claudeSvg from '../assets/ia/claude.svg?raw';
import chatgptSvg from '../assets/ia/chatgpt.svg?raw';
import geminiSvg from '../assets/ia/gemini.svg?raw';
import './Destacados.css';

// Destacados de la home: lo que queremos que conozca quien lee
// (dict.destacados). No es «lo nuevo»: se lee en cualquier momento.
// Pensado para crecer: el primero va grande y abierto (título, una línea,
// botón y su dibujo, sin tarjeta alrededor); los que sigan, en tarjetas
// más chicas debajo. Para sumar uno se agrega a `items` en los
// diccionarios; `visual` elige el dibujo de VISUALES (o ninguno).
// Estático: se renderiza al compilar, sin JS.

const PAGINAS = { ia: IA_PATH, herramientas: HERRAMIENTAS_PATH, novedades: NOVEDADES_PATH };

const VISUALES = {
  chat: () => <ChatIa />,
};

// Las IA con las que funciona el conector, en un solo color (currentColor:
// el gris del texto secundario, en claro y en oscuro). Tres y «y más».
const LOGOS_IA = [
  { nombre: 'Claude', svg: claudeSvg },
  { nombre: 'ChatGPT', svg: chatgptSvg },
  { nombre: 'Gemini', svg: geminiSvg },
];

// Los logos en fila, con «y más» al final. También en la apertura de /mcp.
export const LogosIa = ({ aria, mas }) => (
  <ul className="rp-destacado__logos" aria-label={aria}>
    {LOGOS_IA.map((l) => (
      <li key={l.nombre} className={`rp-destacado__logo rp-destacado__logo--${l.nombre.toLowerCase()}`}>
        <span role="img" aria-label={l.nombre} dangerouslySetInnerHTML={{ __html: l.svg }} />
      </li>
    ))}
    <li className="rp-destacado__logos-mas">{mas}</li>
  </ul>
);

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
          <h2 className="rp-destacado__titulo rp-titulo-marca">{principal.titulo}</h2>
          <p className="rp-destacado__bajada">{principal.texto}</p>
          {principal.compatibles && (
            <LogosIa aria={principal.compatibles.aria} mas={principal.compatibles.mas} />
          )}
          <a className="rp-destacado__link" href={hrefDe(principal, locale)}>
            {principal.cta}
            <PiCaretRight aria-hidden="true" />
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
              <h3 className="rp-destacado__titulo">{item.titulo}</h3>
              <p className="rp-destacado__bajada">{item.texto}</p>
              <span className="rp-destacado__mas">
                {item.cta}
                <PiCaretRight aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export const Destacados = conIdioma(DestacadosSection);

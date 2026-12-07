import { PiCaretRight } from 'react-icons/pi';
import vigiaLogo from '../assets/vigia/vigia-logo-light.webp';
import vigiaLogoDark from '../assets/vigia/vigia-logo-dark.webp';
import { urlDe } from '../data/imagen';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { RotuloSeccion } from './RotuloSeccion';
import { FOTOS_VIGIA } from '../data/fotos';
import './Vigia.css';

// La landing de VigIA BioEstrés en cada idioma.
const VIGIA_URL = {
  es: 'https://vigiabioestres.com/',
  en: 'https://vigiabioestres.com/en/',
  pt: 'https://vigiabioestres.com/pt/',
};

// VigIA, sección corta de la home entre Plataforma y Recursos: el nivel
// de estrés (agua útil del balance hídrico + DPV → nivel → recomendación),
// el logo y el acceso a la landing de VigIA BioEstrés (el enlace y el logo). No cuenta cómo se
// calcula ni la relación con Rinde Plus. Textos: dict.vigia.
// Estática: se renderiza a HTML al compilar, sin JS.
const VigiaSection = () => {
  const { dict, locale } = useI18n();
  const t = dict.vigia;
  const url = VIGIA_URL[locale];
  return (
    <section className="rp-vigia" id="vigia" aria-labelledby="vigia-titulo">
      <header className="rp-vigia__head rp-reveal">
        <div className="rp-vigia__intro">
          <RotuloSeccion clave="vigia" />
          <h2 className="rp-vigia__titulo rp-titulo-marca" id="vigia-titulo">{t.titulo}</h2>
          <p className="rp-vigia__texto">{t.texto}</p>
        </div>
        {/* El logo también lleva a la landing de VigIA. Las dos versiones:
            el CSS muestra la del tema activo. */}
        <a className="rp-vigia__logo" href={url} target="_blank" rel="noopener" aria-label={t.ctaAria}>
          <img src={urlDe(vigiaLogo)} alt="" width="398" height="324" loading="lazy" className="rp-vigia__logo-img rp-vigia__logo-img--light" />
          <img src={urlDe(vigiaLogoDark)} alt="" width="398" height="324" loading="lazy" className="rp-vigia__logo-img rp-vigia__logo-img--dark" />
        </a>
      </header>

      {/* Del dato a la acción: el monitoreo, el nivel y qué hacer. */}
      <ul className="rp-vigia__puntos rp-reveal">
        {t.puntos.map((p, i) => (
          <li key={p.titulo} className="rp-vigia__punto">
            {/* Una foto de campo de fondo en cada punto, oscurecida con un
                velo para que el texto blanco se lea encima. */}
            {FOTOS_VIGIA[i] && (
              <span className="rp-vigia__media" aria-hidden="true">
                <img
                  className="rp-vigia__foto"
                  src={urlDe(FOTOS_VIGIA[i])}
                  alt=""
                  width="960"
                  height="480"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            )}
            <h3 className="rp-vigia__punto-titulo">{p.titulo}</h3>
            <p className="rp-vigia__punto-texto">{p.texto}</p>
          </li>
        ))}
      </ul>

      <a
        className="rp-vigia__link rp-reveal"
        href={url}
        target="_blank"
        rel="noopener"
        aria-label={t.ctaAria}
      >
        {t.cta}
        <PiCaretRight aria-hidden="true" />
      </a>
    </section>
  );
};

export const Vigia = conIdioma(VigiaSection);

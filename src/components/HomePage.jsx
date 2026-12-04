import { FaAndroid, FaApple, FaWhatsapp } from 'react-icons/fa';
import { PiCaretDownBold } from 'react-icons/pi';
import Reveal from './Reveal';
import LoteMap from './LoteMap';
import { CampoInstalar } from './LotesMosaic';
import { whatsappUrl } from '../data/social';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import './HomePage.css';

/* ---------------- Subcomponents ---------------- */

// Contenido del hero: título, bajada, botones y el lote resaltado. La
// sección (fondo y carrusel de clientes) la arma HomeView.astro.
const HeroSection = () => {
  const { dict } = useI18n();
  const t = dict.hero;
  return (
    <div className="rp-home__hero-inner">
      <div className="rp-home__hero-text">
        <h1 className="rp-home__hero-title rp-rise rp-d-1">
          <span className="rp-home__hero-title-a">{t.titleA}</span>
          <span className="rp-home__hero-title-accent">{t.titleB}</span>
        </h1>

        <p className="rp-home__hero-subtitle rp-rise rp-d-3">{t.subtitle}</p>

        <div className="rp-home__hero-ctas rp-fade-in rp-d-4">
          <a
            href={whatsappUrl(dict.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="rp-boton rp-boton--primario rp-home__hero-cta"
          >
            <FaWhatsapp aria-hidden="true" />
            {t.ctaTalk}
          </a>
          <a href="#plataforma" className="rp-boton rp-boton--secundario rp-home__hero-cta rp-home__hero-cta--bajar">
            {t.ctaCampaign}
            <PiCaretDownBold aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="rp-home__hero-visual rp-fade-in rp-d-3">
        <LoteMap aria={t.mapAria} avisos={t.avisos} />
      </div>
    </div>
  );
};

const FinalCta = () => {
  const { dict } = useI18n();
  const t = dict.cta;
  return (
    <section className="rp-home__cta" id="contacto" data-fondo-oscuro>
      {/* Banda azul marino a todo el ancho, como Impacto; centrados, el
          título, la visión y el botón. data-fondo-oscuro: el header se
          ajusta encima. */}
      <Reveal className="rp-home__cta-panel">
        <h2 className="rp-home__cta-title">{t.title}</h2>
        <p className="rp-home__cta-vision">{t.vision}</p>
        <a
          href={whatsappUrl(dict.whatsapp.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="rp-home__hero-btn rp-home__cta-btn"
        >
          <FaWhatsapp aria-hidden="true" />
          {t.button}
        </a>
        <p className="rp-home__cta-hint">{t.hint}</p>
      </Reveal>
    </section>
  );
};

// Guía para instalar la plataforma como app (PWA). No es otra puerta de
// ingreso: el único acceso sigue siendo el botón del header.
const INSTALL_GUIDES = [
  { id: 'ios', icon: <FaApple /> },
  { id: 'android', icon: <FaAndroid /> },
];

const InstallAppSection = () => {
  const t = useI18n().dict.install;
  return (
    <section className="rp-install" id="instalar">
      <div className="rp-install__bg" aria-hidden="true"><CampoInstalar /></div>
      <div className="rp-install__inner">
        <Reveal className="rp-install__header">
          <h2 className="rp-install__title">
            {t.titleA}
            <span className="rp-install__title-accent">{t.titleB}</span>
          </h2>
          <p className="rp-install__subtitle">{t.subtitle}</p>
        </Reveal>

        <div className="rp-install__grid">
          {INSTALL_GUIDES.map(({ id, icon }, i) => (
            <Reveal key={id} delay={i + 1}>
              <article className={`rp-install__card rp-install__card--${id}`}>
                <div className="rp-install__top">
                  <span className="rp-install__icon">{icon}</span>
                  <h3 className="rp-install__name">{t[id].name}</h3>
                </div>
                <ol className="rp-install__steps">
                  {t[id].steps.map((step, n) => (
                    <li key={n}>
                      {/* El orden ya lo da la lista (<ol>): en pantalla, un
                          punto al final de la rama que baja del ícono. */}
                      <span className="rp-install__punto" aria-hidden="true" />
                      <div className="rp-install__step-text">{step}</div>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------- Exports ----------------
   Cada sección se usa desde src/views/HomeView.astro con su `lang`. Las
   estáticas se renderizan a HTML al compilar; las que tienen estado
   (Clientes) se hidratan como islas. */

export const Hero = conIdioma(HeroSection);
export const CtaFinal = conIdioma(FinalCta);
export const InstallApp = conIdioma(InstallAppSection);

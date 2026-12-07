import { FaAndroid, FaApple, FaWhatsapp } from 'react-icons/fa';
import { PiCaretDown } from 'react-icons/pi';
import Reveal from './Reveal';
import LoteMap from './LoteMap';
import { BandaSatelital, LoteSatelital } from './HeroSatelital';
import { CampoInstalar } from './LotesMosaic';
import { whatsappUrl } from '../data/social';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { RotuloSeccion } from './RotuloSeccion';
import { FotoBanda } from './FotoCampo';
import { FOTO_SOJA } from '../data/fotos';
import './HomePage.css';

/* ---------------- Subcomponents ---------------- */

// Contenido del hero: título, bajada, botones y el lote resaltado. La
// sección (fondo y carrusel de clientes) la arma HomeView.astro. `modo`:
// 'lote' (dibujado) o 'satelital' (foto real), de HERO_MODO en
// src/data/hero.js; 'ambos' sólo con `pnpm dev`, para elegir con ?hero=
// (HomeView.astro saca el que no va).
const HeroSection = ({ modo = 'lote' }) => {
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

        {/* Un solo enlace, como «Ver todas las herramientas» del mosaico,
            con el chevron hacia abajo: baja a la Plataforma. */}
        <div className="rp-home__hero-ctas rp-fade-in rp-d-4">
          <a href="#plataforma" className="rp-home__hero-link">
            {t.ctaCampaign}
            <PiCaretDown aria-hidden="true" />
          </a>
        </div>
      </div>

      {(modo === 'lote' || modo === 'ambos') && (
        <div className="rp-home__hero-visual rp-fade-in rp-d-3" data-hero-variante="lote">
          <LoteMap aria={t.mapAria} avisos={t.avisos} ambientes={t.ambientes} app={t.avisoApp} />
        </div>
      )}
      {(modo === 'satelital' || modo === 'ambos') && (
        <div className="rp-home__hero-visual rp-fade-in rp-d-3" data-hero-variante="satelital">
          <LoteSatelital
            aria={t.satelital.aria}
            avisos={t.avisos}
            ambientes={t.ambientes}
            app={t.avisoApp}
          />
        </div>
      )}
    </div>
  );
};

const FinalCta = () => {
  const { dict } = useI18n();
  const t = dict.cta;
  return (
    <section className="rp-home__cta" id="contacto" data-fondo-oscuro>
      {/* Banda a todo el ancho sobre una foto de soja al atardecer con el
          velo marino, como Impacto; centrados, el título, la visión y el
          botón. data-fondo-oscuro: el header se ajusta encima. */}
      <FotoBanda foto={FOTO_SOJA} foco="50% 62%" />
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

// `modo`, como en el hero (HERO_MODO): con el hero satelital, Instalar
// lleva la misma foto de fondo; con el dibujado, el mosaico de lotes.
const InstallAppSection = ({ modo = 'lote' }) => {
  const t = useI18n().dict.install;
  return (
    <section className="rp-install" id="instalar">
      {(modo === 'lote' || modo === 'ambos') && (
        <div className="rp-install__bg" aria-hidden="true" data-hero-variante="lote"><CampoInstalar /></div>
      )}
      {(modo === 'satelital' || modo === 'ambos') && (
        <div className="rp-home__bg-variante" data-hero-variante="satelital"><BandaSatelital /></div>
      )}
      <div className="rp-install__inner">
        <Reveal className="rp-install__header">
          <RotuloSeccion clave="instalar" />
          <h2 className="rp-install__title rp-titulo-marca">{t.title}</h2>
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
                      {/* El orden ya lo da la lista (<ol>): en pantalla, la
                          rama que baja del ícono dobla hacia cada paso. */}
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

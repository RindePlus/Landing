import React, { useEffect, useRef } from 'react';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { urlDe } from '../data/imagen';
import altinaLogo from '../assets/related companies/altina.webp';
import chiaraviglioLogo from '../assets/related companies/chiaraviglio.webp';
import promeLogo from '../assets/related companies/prome.webp';
import muniraLogo from '../assets/related companies/munira.webp';
import chiaratechLogo from '../assets/related companies/chiaratech.webp';
import aaasLogo from '../assets/related companies/aaas.webp';
import kimzzaLogo from '../assets/related companies/kimzza.webp';
import conciLogo from '../assets/related companies/conci.webp';
import AapresidLogo from '../assets/related companies/aapresid.webp';
import halconLogo from '../assets/related companies/halcon.webp';
import bioredLogo from '../assets/related companies/biored.webp';
import agroconsultorLogo from '../assets/related companies/agroconsultor.webp';
import biozelenLogo from '../assets/related companies/biozelen.webp';
import speedagroLogo from '../assets/related companies/speedagro.webp';
import './TrustedCompanies.css';

// Alto de cada logo según su proporción, para que todos ocupen más o menos
// la misma superficie (el mismo «peso» en la fila): los anchos (Aapresid,
// SpeedAgro) más bajos y los compactos (Munira, BioRed) más altos, con un
// tope a cada lado. AREA es el alto de un logo de proporción 1:1; `ajuste`
// corrige uno puntual (trazo muy fino o muy pesado).
const AREA = 74;
const ALTO_MIN = 34;
const ALTO_MAX = 64;
const altoDe = (company) => {
  const { width, height } = company.logo ?? {};
  if (!width || !height) return ALTO_MIN;
  const alto = (AREA / Math.sqrt(width / height)) * (company.ajuste ?? 1);
  return Math.round(Math.min(ALTO_MAX, Math.max(ALTO_MIN, alto)));
};
const anchoDe = (company) => {
  const { width, height } = company.logo ?? {};
  return width && height ? Math.round((altoDe(company) * width) / height) : undefined;
};

const TrustedCompanies = () => {
  const t = useI18n().dict.trusted;
  const carouselRef = useRef(null);

  // `mono: true` → single-color artwork with no brand-color version; on
  // hover it goes to full black (light mode) / full white (dark mode)
  // instead of revealing colors.
  // El alto sale de la proporción de cada archivo (altoDe): los WebP están
  // recortados a su dibujo.
  const companies = [
    { id: 0, logo: altinaLogo, name: 'Altina' },
    { id: 1, logo: chiaraviglioLogo, name: 'Chiaraviglio Hnos' },
    { id: 2, logo: promeLogo, name: 'Prome AgroNegocios' },
    { id: 3, logo: muniraLogo, name: 'Munira Foods', mono: true },
    { id: 4, logo: chiaratechLogo, name: 'Chiara Tech' },
    { id: 5, logo: aaasLogo, name: 'Agro Assistance Service' },
    { id: 6, logo: kimzzaLogo, name: 'Kimzza' },
    { id: 7, logo: conciLogo, name: 'Conci Riego', mono: true },
    { id: 8, logo: AapresidLogo, name: 'Aapresid' },
    { id: 10, logo: halconLogo, name: 'Halcón' },
    { id: 11, logo: bioredLogo, name: 'BioRed' },
    { id: 12, logo: agroconsultorLogo, name: 'Agroconsultor' },
    { id: 13, logo: biozelenLogo, name: 'Bio Zelen' },
    { id: 14, logo: speedagroLogo, name: 'SpeedAgro' },
  ];

  // Duplicate companies for seamless loop
  const duplicatedCompanies = [...companies, ...companies];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let animationId;
    let position = 0;
    const speed = 60;
    let isDragging = false;
    let startX = 0;
    let dragOffset = 0;
    let lastTime = performance.now();

    const clampPosition = () => {
      const half = carousel.scrollWidth / 2;
      if (position <= -half) position += half;
      if (position > 0) position -= half;
    };

    const animate = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!isDragging) {
        position -= speed * dt;
        clampPosition();
        carousel.style.transform = `translateX(${position}px)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    const getX = (e) => (e.touches ? e.touches[0].clientX : e.clientX);

    const onStart = (e) => {
      isDragging = true;
      startX = getX(e);
      dragOffset = position;
      carousel.style.cursor = 'grabbing';
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const delta = getX(e) - startX;
      position = dragOffset + delta;
      clampPosition();
      carousel.style.transform = `translateX(${position}px)`;
    };

    const onEnd = () => {
      isDragging = false;
      carousel.style.cursor = 'grab';
    };

    carousel.style.cursor = 'grab';

    carousel.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    carousel.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      carousel.removeEventListener('mousedown', onStart);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      carousel.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, []);

  return (
    <section className="trusted-companies-section">
      <div className="trusted-companies-container">
        <h2 className="trusted-companies-title">{t.title}</h2>

        <div className="carousel-wrapper">
          <div className="carousel-track" ref={carouselRef}>
            {duplicatedCompanies.map((company, index) => (
              <div
                key={`${company.id}-${index}`}
                className={`company-logo ${company.mono ? 'company-logo--mono' : ''}`}
              >
                <img
                  src={urlDe(company.logo)}
                  alt={company.name}
                  // Ancho y alto reservan el lugar antes de que cargue.
                  width={anchoDe(company)}
                  height={altoDe(company)}
                  loading="lazy"
                  decoding="async"
                  // El alto va en una variable: el CSS lo escala en el celular.
                  style={{ '--alto-logo': `${altoDe(company)}px` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default conIdioma(TrustedCompanies); 

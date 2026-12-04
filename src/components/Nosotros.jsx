import { PiUser } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { urlDe } from '../data/imagen';
import fotoMarcos from '../assets/equipo/marcos-flesia.webp';
import fotoSantiago from '../assets/equipo/santiago-quesada.webp';
import fotoDiego from '../assets/equipo/diego-chiaraviglio.webp';
import fotoCantarero from '../assets/equipo/marcelo-cantarero.webp';
import fotoLuque from '../assets/equipo/sergio-luque.webp';
import fotoFerace from '../assets/equipo/emiliano-ferace.webp';
import fotoDallorso from '../assets/equipo/juan-dallorso.webp';
import fotoAndreoni from '../assets/equipo/lucas-andreoni.webp';
import logoFcaUnc from '../assets/colaboradores/fca-unc.webp';
import logoAaas from '../assets/soporte/aaas.webp';
import logoAgroconsultor from '../assets/soporte/agroconsultor.webp';
import logoBiored from '../assets/colaboradores/biored-horizontal.webp';
import './Nosotros.css';

// Nosotros, como sección de la home (antes era una página aparte): quiénes
// somos en una línea y, en pestañas, el equipo y los colaboradores
// externos. Se renderiza a HTML al compilar; las pestañas las maneja un
// script chico de HomeView (sin React en el cliente). Las apariciones
// usan .rp-reveal (HomePage.css y el script de BaseLayout).

// Fotos del equipo (la de Marcos es la de la landing de VigIA). Quien no
// tiene foto todavía lleva un ícono de persona en el mismo círculo.
const FOTOS = {
  'Marcos Flesia': fotoMarcos,
  'Santiago Quesada': fotoSantiago,
  'Diego Chiaraviglio': fotoDiego,
  'Marcelo Cantarero': fotoCantarero,
  'Sergio Luque': fotoLuque,
  'Emiliano Ferace': fotoFerace,
  "Juan Dall'Orso": fotoDallorso,
  'Lucas Andreoni': fotoAndreoni,
};

// Institución o empresa de cada colaborador externo: su logo va al pie de
// la tarjeta. Todos con el mismo peso a la vista: el alto (`h`, en px)
// sale de que cada logo ocupe la misma superficie (los anchos quedan más
// bajos y los compactos más altos), con un tope de alto. BioRed va en
// horizontal (ícono a la izquierda y el nombre a la derecha), armado
// desde su logo apilado. `escala` corrige a ojo los que llenan su caja más
// o menos que el resto (Agroconsultor y FCA-UNC, con renglones chicos).
const AREA_LOGO = 4000;
const ALTO_MAX_LOGO = 48;
const altoLogo = (img, escala = 1) =>
  Math.min(ALTO_MAX_LOGO, Math.round(escala * Math.sqrt((AREA_LOGO * img.height) / img.width)));

const ORGS = Object.fromEntries(
  Object.entries({
    fca: { logo: logoFcaUnc, nombre: 'FCA-UNC', escala: 1.15 },
    aas: { logo: logoAaas, nombre: 'Agro Assistance Service' },
    agroconsultor: { logo: logoAgroconsultor, nombre: 'Agroconsultor', escala: 1.08 },
    biored: { logo: logoBiored, nombre: 'BioRed' },
  }).map(([id, o]) => [id, { ...o, h: altoLogo(o.logo, o.escala) }]),
);

// Una tarjeta por persona: foto (o ícono), nombre, el rol (qué hace en
// Rinde Plus o con nosotros) y el título. Los colaboradores van con la
// foto chica al costado y suman al pie «Junto al equipo de» (o su cargo,
// `m.junto`, como los profesores) con el logo de su institución o
// empresa; así su tarjeta mide lo mismo que la del equipo.
const Persona = ({ m, i, junto }) => {
  // Colaborador (lleva institución): foto chica a la izquierda, nombre y
  // título a su derecha; debajo el rol y, al pie, el logo.
  const horizontal = Boolean(m.org);
  const foto = FOTOS[m.nombre];
  const org = m.org && ORGS[m.org];
  return (
    <li className={`rp-persona ${horizontal ? 'rp-persona--h' : ''} rp-reveal rp-reveal--delay-${Math.min(i + 1, 4)}`}>
      {foto ? (
        <img className="rp-persona__foto" src={urlDe(foto)} alt="" width="80" height="80" loading="lazy" decoding="async" />
      ) : (
        <span className="rp-persona__foto rp-persona__foto--vacia" aria-hidden="true">
          <PiUser />
        </span>
      )}
      <h3 className="rp-persona__nombre">{m.nombre}</h3>
      <p className="rp-persona__rol">{m.rol}</p>
      <p className="rp-persona__profesion">{m.profesion}</p>
      {org && (
        <p className="rp-persona__org">
          {(m.junto || junto) && <span className="rp-persona__junto">{m.junto || junto}</span>}
          <img
            src={urlDe(org.logo)}
            alt={org.nombre}
            height={org.h}
            width={Math.round((org.h * org.logo.width) / org.logo.height)}
            style={{ height: `${org.h}px` }}
            loading="lazy"
            decoding="async"
          />
        </p>
      )}
    </li>
  );
};

// La cabecera, alineada a la izquierda: el título y una línea de quiénes
// somos; a la derecha, las pestañas. Debajo, un grupo por vez: el equipo
// o los colaboradores externos. Sin JS (o antes de que corra) se ven los
// dos grupos, uno debajo del otro; el script de HomeView arma las
// pestañas (data-pestanas) y oculta el que no está elegido.
const NosotrosSection = () => {
  const t = useI18n().dict.equipo;
  const c = t.colaboradores;
  const grupos = [
    { id: 'equipo', label: t.pestana },
    { id: 'colaboradores', label: c.titulo },
  ];
  return (
    <section className="rp-equipo" id="nosotros" aria-labelledby="nosotros-titulo" data-pestanas>
      <header className="rp-equipo__head rp-reveal">
        <div>
          <h2 className="rp-equipo__titulo" id="nosotros-titulo">{t.titulo}</h2>
          <p className="rp-equipo__bajada">{t.bajada}</p>
        </div>
        <div className="rp-equipo__pestanas" role="tablist" aria-labelledby="nosotros-titulo" hidden>
          {grupos.map((g, i) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`nosotros-tab-${g.id}`}
              className="rp-equipo__pestana"
              aria-selected={i === 0}
              aria-controls={`nosotros-${g.id}`}
              tabIndex={i === 0 ? 0 : -1}
            >
              {g.label}
            </button>
          ))}
        </div>
      </header>
      <div className="rp-equipo__paneles">
        <div className="rp-equipo__panel" id="nosotros-equipo" role="tabpanel" aria-labelledby="nosotros-tab-equipo">
          <ul className="rp-equipo__grupo">
            {t.miembros.map((m, i) => <Persona key={m.nombre} m={m} i={i} />)}
          </ul>
        </div>
        <div className="rp-equipo__panel" id="nosotros-colaboradores" role="tabpanel" aria-labelledby="nosotros-tab-colaboradores">
          <ul className="rp-equipo__externos">
            {c.miembros.map((m, i) => <Persona key={m.nombre} m={m} i={i} junto={c.junto} />)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const Nosotros = conIdioma(NosotrosSection);

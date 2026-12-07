import { PiCodeBold, PiPlantBold } from 'react-icons/pi';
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
import { RotuloSeccion } from './RotuloSeccion';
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
// tiene foto todavía lleva sus iniciales en el mismo círculo.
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
const AREA_LOGO = 5200;
const ALTO_MAX_LOGO = 54;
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

// La marca de disciplina, en la esquina de la foto: una planta en verde
// para agronomía y el código en azul para software. Sólo el equipo (los
// colaboradores no llevan `area`).
const AREAS = { agro: PiPlantBold, sis: PiCodeBold };

const Area = ({ area }) => {
  const Icono = AREAS[area];
  return Icono ? (
    <span className={`rp-persona__area rp-persona__area--${area}`} aria-hidden="true">
      <Icono />
    </span>
  ) : null;
};

const iniciales = (nombre) =>
  nombre
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('');

// Una tarjeta por persona: foto (o ícono), nombre, el rol (qué hace en
// Rinde Plus o con nosotros) y el título. Los colaboradores van con la
// foto chica al costado y suman al pie, en mayúscula chica y en una sola
// línea, «Junto al equipo de» y debajo el logo de su institución o
// empresa; así su tarjeta mide lo mismo que la del equipo.
const Persona = ({ m, i, junto }) => {
  // Colaborador (lleva institución): una cápsula con la foto a la
  // izquierda (su aro es el borde de la cápsula) y el nombre y el
  // título a su derecha; debajo el rol y, al pie, el logo.
  const horizontal = Boolean(m.org);
  const foto = FOTOS[m.nombre];
  const org = m.org && ORGS[m.org];
  const avatar = (
    <span className="rp-persona__avatar">
      {foto ? (
        <img className="rp-persona__foto" src={urlDe(foto)} alt="" width="116" height="116" loading="lazy" decoding="async" />
      ) : (
        <span className="rp-persona__foto rp-persona__foto--vacia" aria-hidden="true">
          {iniciales(m.nombre)}
        </span>
      )}
      <Area area={m.area} />
    </span>
  );
  const nombre = <h3 className="rp-persona__nombre">{m.nombre}</h3>;
  const rol = <p className="rp-persona__rol">{m.rol}</p>;
  // Un «\n» en el título marca dónde cortarlo en escritorio, para que
  // ocupe dos renglones como los de al lado (en otros anchos, sigue
  // corrido). Los colaboradores externos no llevan título: sólo el nombre.
  const [antes, despues] = (m.profesion || '').split('\n');
  const profesion = antes && (
    <p className="rp-persona__profesion">
      {antes}
      {despues && (
        <>
          <br className="rp-persona__corte" /> {despues}
        </>
      )}
    </p>
  );
  return (
    <li className={`rp-persona ${horizontal ? 'rp-persona--h' : ''} rp-reveal rp-reveal--delay-${Math.min(i + 1, 4)}`}>
      {horizontal ? (
        <>
          <div className="rp-persona__capsula">
            {avatar}
            <div className="rp-persona__datos">
              {nombre}
              {profesion}
            </div>
          </div>
          {rol}
        </>
      ) : (
        <>
          {avatar}
          {nombre}
          {rol}
          {profesion}
        </>
      )}
      {org && (
        <p className="rp-persona__org">
          <span className="rp-persona__junto">{m.cargo || junto}</span>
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

// La sección, sobre la banda gris. La cabecera, alineada a la izquierda:
// el título y una línea de quiénes somos; a la derecha, las pestañas.
// Debajo, un grupo por vez: el equipo o los colaboradores externos. Sin JS (o antes de que corra) se ven los dos grupos,
// uno debajo del otro; el script de HomeView arma las pestañas
// (data-pestanas) y oculta el que no está elegido.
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
        <div className="rp-equipo__texto">
          <RotuloSeccion clave="nosotros" />
          <h2 className="rp-equipo__titulo rp-titulo-marca" id="nosotros-titulo">{t.titulo}</h2>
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

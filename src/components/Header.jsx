import { useState, useRef, useEffect } from 'react';
import { LuLogIn } from 'react-icons/lu';
import {
  PiSun,
  PiMoon,
  PiBooks,
  PiCheck,
  PiDrop,
  PiGraduationCap,
  PiPlugs,
  PiWhatsappLogo,
  PiAppWindow,
  PiChartLineUp,
  PiDeviceMobile,
  PiUsersThree,
  PiEnvelopeSimple,
} from 'react-icons/pi';
import rindeplusLogo from '../assets/rindeplus-logo-light.webp';
import rindeplusLogoDark from '../assets/rindeplus-logo-dark.webp';
import { LOGIN_URL } from '../data/links';
import { whatsappUrl } from '../data/social';
import { urlDe } from '../data/imagen';
import { useRpTheme } from '../hooks/useRpTheme';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import {
  EDUCACION_PATH,
  HOME_PATH,
  IA_PATH,
  LOCALES,
  LOCALE_LABELS,
} from '../i18n/config';
import { irA } from '../scripts/irA';
import './Header.css';

// Header: el ☰ a la izquierda, el logo al centro y las acciones a la
// derecha. El ☰ abre el menú (drawer) con las secciones de la home (en la
// home se marca la que se está leyendo) y, debajo, las páginas sueltas:
// en escritorio, en un panel debajo del ☰; en tablet y celular, a todo el
// ancho, con el tema, el idioma y WhatsApp. Arriba de todo es vidrio; se
// oculta al seguir bajando y vuelve al subir un tramo sostenido (no con un
// toque sin querer).
const HIDE_DISTANCE = 120;
const SHOW_DISTANCE = 120;
const TOP_ZONE = 160;
// Un giro de la rueda del mouse hacia arriba trae el header de vuelta (un
// solo evento grande y aislado). En un pad los eventos son chicos y
// seguidos: ahí sigue mandando SHOW_DISTANCE.
const GIRO_RUEDA_MIN = 50;
const PAUSA_RUEDA_MS = 150;

// Las secciones de la home en el menú, con su ícono. Se arman con el
// prefijo `inicio`.
const DESTINOS = {
  impacto: { seccion: 'impacto', icono: PiChartLineUp },
  plataforma: { seccion: 'plataforma', icono: PiAppWindow },
  vigia: { seccion: 'vigia', icono: PiDrop },
  recursos: { seccion: 'recursos', icono: PiBooks },
  // «Hablemos de tus lotes», al final de la home.
  contacto: { seccion: 'contacto', icono: PiEnvelopeSimple },
  nosotros: { seccion: 'nosotros', icono: PiUsersThree },
  instalar: { seccion: 'instalar', icono: PiDeviceMobile },
};

const Icono = ({ clave }) => {
  const I = DESTINOS[clave].icono;
  return <I aria-hidden="true" />;
};

// Las secciones de la home en el menú, en el orden de la página.
const SECCIONES = ['impacto', 'plataforma', 'vigia', 'recursos', 'contacto', 'nosotros', 'instalar'];

// Las páginas sueltas, al pie de las secciones (t.paginas).
const PAGINAS = [
  { clave: 'mcp', rutas: IA_PATH, icono: PiPlugs },
  { clave: 'educacion', rutas: EDUCACION_PATH, icono: PiGraduationCap },
];

// Selector de idioma: cada opción es un enlace a esta misma página en el
// otro idioma. Antes de salir guarda la sección visible y cuánto se había
// leído de ella; BaseLayout la recupera en la página nueva, así el cambio
// no lleva arriba de todo.
const guardarPosicion = (destino) => {
  const secciones = [...document.querySelectorAll('section[id], footer[id]')];
  let actual = null;
  for (const el of secciones) {
    if (el.getBoundingClientRect().top <= 0) actual = el;
  }
  try {
    if (!actual) {
      sessionStorage.removeItem('rp-idioma-scroll');
      return;
    }
    const r = actual.getBoundingClientRect();
    const proporcion = r.height ? Math.min(1, -r.top / r.height) : 0;
    sessionStorage.setItem('rp-idioma-scroll', JSON.stringify({ destino, id: actual.id, proporcion }));
  } catch {
    // Sin sessionStorage (modo privado estricto): se cambia igual, arriba.
  }
};

// `rutas`: la página actual en cada idioma (el selector lleva ahí).
// `inicio`: prefijo de los enlaces a secciones; vacío en la home, la home
// del idioma en las demás páginas.
const Header = ({ rutas = HOME_PATH, inicio = '' }) => {
  const { locale, dict } = useI18n();
  const t = dict.header;
  const { theme, toggleTheme } = useRpTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Sobre las bandas oscuras ([data-fondo-oscuro], el footer) el fondo
  // translúcido pasa a casi opaco, para que se lean logo y menú.
  const [sobreOscuro, setSobreOscuro] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  // Sección de la home que se está leyendo (sólo en la home).
  const [activa, setActiva] = useState(null);
  const headerRef = useRef(null);
  const hamburguesaRef = useRef(null);
  const langRef = useRef(null);
  // Scroll que hace la página sola o un enlace del header: no muestra ni
  // oculta el header.
  const navegando = useRef(false);
  const finNavegar = useRef(0);

  const enHome = inicio === '';

  const href = (clave) => `${inicio}#${DESTINOS[clave].seccion}`;

  // En la home se marca la sección que cruza el 35 % de la ventana.
  useEffect(() => {
    if (!enHome) return undefined;
    const secciones = SECCIONES
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    let ticking = false;
    const update = () => {
      ticking = false;
      const linea = window.innerHeight * 0.35;
      const actual = secciones.findLast((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= linea && r.bottom > linea;
      });
      setActiva(actual ? actual.id : null);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enHome]);

  // Cierra el menú al tocar fuera del header o con Escape (que devuelve el
  // foco al ☰).
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setIsMenuOpen(false);
    };
    const handleKey = (event) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      hamburguesaRef.current?.focus();
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isMenuOpen]);

  // Cierra el selector de idioma al tocar fuera o con Escape.
  useEffect(() => {
    if (!isLangOpen) return undefined;
    const handlePointerDown = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) setIsLangOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsLangOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isLangOpen]);

  // La barra de secciones (SubNav) se acomoda según el header esté a la
  // vista o no: se avisa con una clase en <html>.
  useEffect(() => {
    document.documentElement.classList.toggle('rp-header-oculto', isHidden && !isMenuOpen);
  }, [isHidden, isMenuOpen]);

  // Ocultar al bajar / mostrar al subir, fondo al bajar y alto del header
  // (--alto-header, para scroll-margin-top y la barra de secciones). Tanto
  // para ocultarse como para volver exige un recorrido sostenido en esa
  // dirección: un scroll corto sin querer no lo mueve.
  useEffect(() => {
    let lastY = window.scrollY;
    let anchorY = lastY;
    let direction = 0;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);
      const alto = headerRef.current?.offsetHeight ?? 64;
      document.documentElement.style.setProperty('--alto-header', `${alto}px`);
      setSobreOscuro(
        [...document.querySelectorAll('[data-fondo-oscuro]')].some((el) => {
          const r = el.getBoundingClientRect();
          return r.top < alto && r.bottom > 0;
        }),
      );

      if (navegando.current) {
        direction = 0;
        anchorY = y;
        lastY = y;
        ticking = false;
        window.clearTimeout(finNavegar.current);
        finNavegar.current = window.setTimeout(() => { navegando.current = false; }, 200);
        return;
      }

      const nextDirection = Math.sign(y - lastY);
      if (nextDirection !== 0 && nextDirection !== direction) {
        direction = nextDirection;
        anchorY = lastY;
      }
      const travelled = Math.abs(y - anchorY);
      if (y < TOP_ZONE) {
        setIsHidden(false);
      } else if (direction > 0 && travelled >= HIDE_DISTANCE) {
        setIsHidden(true);
      } else if (direction < 0 && travelled >= SHOW_DISTANCE) {
        setIsHidden(false);
      }
      lastY = y;
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    // Scroll que hace la página sola (rp:scroll-propio: Impacto al cerrar su
    // tabla, la barra de secciones al ir a una): no muestra ni oculta el
    // header.
    const scrollPropio = () => {
      navegando.current = true;
      window.clearTimeout(finNavegar.current);
      finNavegar.current = window.setTimeout(() => { navegando.current = false; }, 300);
    };

    // Un giro de rueda hacia arriba, grande y después de una pausa (un
    // mouse, no un pad), trae el header de vuelta sin esperar el tramo.
    let ultimaRueda = 0;
    const handleWheel = (event) => {
      const ahora = event.timeStamp;
      const aislado = ahora - ultimaRueda > PAUSA_RUEDA_MS;
      ultimaRueda = ahora;
      if (event.deltaY >= 0 || !aislado || navegando.current) return;
      const giro = event.deltaMode !== 0 || Math.abs(event.deltaY) >= GIRO_RUEDA_MIN;
      if (!giro || window.scrollY < TOP_ZONE) return;
      direction = -1;
      anchorY = window.scrollY;
      setIsHidden(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    // Al ir a una sección (src/scripts/irA.js) el header queda a la vista.
    const mostrar = () => {
      direction = 0;
      anchorY = window.scrollY;
      setIsHidden(false);
    };
    window.addEventListener('rp:scroll-propio', scrollPropio);
    window.addEventListener('rp:mostrar-header', mostrar);
    window.addEventListener('wheel', handleWheel, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('rp:scroll-propio', scrollPropio);
      window.removeEventListener('rp:mostrar-header', mostrar);
      window.removeEventListener('wheel', handleWheel);
      window.clearTimeout(finNavegar.current);
    };
  }, []);

  const elegirIdioma = (event, code) => {
    setIsLangOpen(false);
    setIsMenuOpen(false);
    if (code === locale) {
      event.preventDefault();
      return;
    }
    guardarPosicion(rutas[code]);
  };

  // Enlace del header a una sección: cierra menús y, si la sección está en
  // esta misma página (Contacto: las páginas internas terminan en
  // «Hablemos de tus lotes»), baja ahí sin recargar.
  const irASeccion = (event, seccion) => {
    setIsMenuOpen(false);
    if (!seccion) return;
    const destino = document.getElementById(seccion);
    if (!destino) return;
    event.preventDefault();
    window.history.replaceState(null, '', `#${seccion}`);
    // Un cuadro después: el cajón del celular ya se cerró y soltó el
    // scroll. El lugar, igual que desde cualquier lado (src/scripts/irA.js).
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => irA(destino)));
  };

  // Un renglón del menú: ícono y nombre de una sección de la home. En la
  // home se marca la que se está leyendo.
  const opcion = (clave) => {
    const marcada = enHome && activa === DESTINOS[clave].seccion;
    return (
      <a
        key={clave}
        href={href(clave)}
        className={`menu-item ${marcada ? 'menu-item--active' : ''}`}
        aria-current={marcada ? 'location' : undefined}
        onClick={(event) => irASeccion(event, DESTINOS[clave].seccion)}
      >
        <Icono clave={clave} />
        <span>{t.secciones[clave]}</span>
      </a>
    );
  };

  // Un renglón de una página suelta; marcada si es la que se está viendo.
  const pagina = ({ clave, rutas: destino, icono }) => {
    const I = icono;
    const actual = rutas[locale] === destino[locale];
    return (
      <a
        key={clave}
        href={destino[locale]}
        className={`menu-item ${actual ? 'menu-item--active' : ''}`}
        aria-current={actual ? 'page' : undefined}
        onClick={() => setIsMenuOpen(false)}
      >
        <I aria-hidden="true" />
        <span>{t.paginas[clave]}</span>
      </a>
    );
  };

  return (
    <header
      ref={headerRef}
      className={`header ${isMenuOpen ? 'header--menu-open' : ''} ${isHidden && !isMenuOpen ? 'header--hidden' : ''} ${isScrolled ? 'header--scrolled' : ''} ${sobreOscuro ? 'header--sobre-oscuro' : ''}`}
    >
      <div className="header-content">
        <a href={`${inicio}#top`} className="header-logo" aria-label={t.logoAlt} onClick={() => setIsMenuOpen(false)}>
          {/* Las dos versiones del logo: el CSS muestra la del tema activo
              (data-rp-theme), así no parpadea antes de hidratar. */}
          <img src={urlDe(rindeplusLogo)} alt={t.logoAlt} width="344" height="121" fetchPriority="high" className="logo-image logo-image--light" />
          <img src={urlDe(rindeplusLogoDark)} alt="" aria-hidden="true" width="344" height="121" fetchPriority="high" className="logo-image logo-image--dark" />
        </a>

        {/* El menú: las secciones de la home en el orden de la página y,
            separadas por una línea, las páginas sueltas. En escritorio es
            un panel debajo del ☰; en tablet y celular, un drawer a todo el
            ancho. */}
        <nav className={`header-nav ${isMenuOpen ? 'header-nav--open' : ''}`} id="header-menu" aria-label={t.openMenu} inert={!isMenuOpen || undefined}>
          {SECCIONES.map(opcion)}

          <div className="header-nav__paginas" role="group" aria-label={t.paginas.titulo}>
            {PAGINAS.map(pagina)}
          </div>

          {/* En el drawer, una sola fila: el tema como switch a la
              izquierda y el idioma a la derecha. */}
          <div className="header-nav__theme">
            <button
              type="button"
              className="rp-theme-switch"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={t.themeSwitchAria}
              onClick={toggleTheme}
            >
              <span className="rp-theme-switch__icon rp-theme-switch__icon--sun">
                <PiSun />
              </span>
              <span className="rp-theme-switch__icon rp-theme-switch__icon--moon">
                <PiMoon />
              </span>
              <span className="rp-theme-switch__knob" />
            </button>
            <span className="header-nav__lang-opciones" role="group" aria-label={t.language}>
              {LOCALES.map((code) => (
                <a
                  key={code}
                  href={rutas[code]}
                  hrefLang={code}
                  lang={code}
                  aria-label={LOCALE_LABELS[code]}
                  aria-current={locale === code ? 'true' : undefined}
                  className="header-nav__lang-opcion"
                  onClick={(event) => elegirIdioma(event, code)}
                >
                  {code.toUpperCase()}
                </a>
              ))}
            </span>
          </div>

          <a
            className="header-nav__whatsapp"
            href={whatsappUrl(dict.whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
          >
            <PiWhatsappLogo aria-hidden="true" />
            <span>{dict.whatsapp.cta}</span>
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.toLight : t.toDark}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
          >
            {theme === 'dark' ? <PiSun /> : <PiMoon />}
          </button>

          <div className="header-lang" ref={langRef}>
            <button
              type="button"
              className="header-lang__btn"
              aria-haspopup="menu"
              aria-expanded={isLangOpen}
              aria-label={t.language}
              onClick={() => setIsLangOpen((open) => !open)}
            >
              <span>{locale.toUpperCase()}</span>
            </button>
            <ul className={`header-lang__menu ${isLangOpen ? 'header-lang__menu--open' : ''}`} role="menu">
              {LOCALES.map((code) => (
                <li key={code} role="none">
                  <a
                    href={rutas[code]}
                    hrefLang={code}
                    lang={code}
                    role="menuitemradio"
                    aria-checked={locale === code}
                    className="header-lang__option"
                    tabIndex={isLangOpen ? 0 : -1}
                    onClick={(event) => elegirIdioma(event, code)}
                  >
                    <span className="header-lang__code">{code.toUpperCase()}</span>
                    <span>{LOCALE_LABELS[code]}</span>
                    {locale === code && <PiCheck className="header-lang__check" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a className="header-login" href={LOGIN_URL} aria-label={t.loginLong} title={t.loginLong}>
            <span className="header-login__texto">{t.login}</span>
            <LuLogIn aria-hidden="true" />
          </a>
        </div>

        <button
          ref={hamburguesaRef}
          type="button"
          className={`hamburger-button ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={t.openMenu}
          aria-expanded={isMenuOpen}
          aria-controls="header-menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>
    </header>
  );
};

export default conIdioma(Header);

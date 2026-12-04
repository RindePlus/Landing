import { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { LuLogIn } from 'react-icons/lu';
import {
  PiSun,
  PiMoon,
  PiBooks,
  PiDotsThreeVertical,
  PiCheck,
  PiWhatsappLogo,
  PiHouse,
  PiAppWindow,
  PiSquaresFour,
  PiSparkle,
  PiChartLineUp,
  PiListNumbers,
  PiPlayCircle,
  PiGraduationCap,
  PiDeviceMobile,
  PiUsersThree,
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
  HERRAMIENTAS_PATH,
  HOME_PATH,
  IA_PATH,
  LOCALES,
  LOCALE_LABELS,
} from '../i18n/config';
import { irA } from '../scripts/irA';
import './Header.css';

// Header: las secciones de la home a la izquierda, directas (en la home se
// marca la que se está leyendo), el logo al centro, Contacto y las acciones
// a la derecha. Si las secciones no entran antes del logo, en su lugar va
// un ⋮ que las abre en un panel, como el menú del celular. Arriba de todo
// es vidrio; se oculta al seguir bajando y vuelve al subir un tramo
// sostenido (no con un toque sin querer).
const HIDE_DISTANCE = 120;
const SHOW_DISTANCE = 120;
const TOP_ZONE = 160;
// Paneles: se abren al apoyar el mouse un instante y se cierran al salir,
// con un margen para cruzar del botón al panel sin que se cierre.
const ABRIR_MS = 90;
const CERRAR_MS = 180;
// Con un panel abierto, pasar por encima del otro menú no lo cambia en el
// acto: hay que quedarse un momento. Así se puede bajar en diagonal hasta
// el panel cruzando el otro botón.
const CAMBIAR_MS = 220;
// Un giro de la rueda del mouse hacia arriba trae el header de vuelta (un
// solo evento grande y aislado). En un pad los eventos son chicos y
// seguidos: ahí sigue mandando SHOW_DISTANCE.
const GIRO_RUEDA_MIN = 50;
const PAUSA_RUEDA_MS = 150;

// Adónde lleva cada entrada de los menús, y su ícono (en el drawer del
// celular y en los paneles). `seccion`: una sección de la home (se arma
// con el prefijo `inicio`); `ruta`: una página. Cada destino aparece una
// sola vez.
const DESTINOS = {
  inicio: { ruta: HOME_PATH, icono: PiHouse },
  plataforma: { seccion: 'plataforma', icono: PiAppWindow },
  herramientas: { ruta: HERRAMIENTAS_PATH, icono: PiSquaresFour },
  ia: { ruta: IA_PATH, icono: PiSparkle },
  impacto: { seccion: 'impacto', icono: PiChartLineUp },
  recursos: { seccion: 'recursos', icono: PiBooks },
  // Recursos: las partes de la sección Recursos de la home.
  pasos: { seccion: 'primeros-pasos', icono: PiListNumbers },
  tutoriales: { seccion: 'tutoriales', icono: PiPlayCircle },
  educacion: { ruta: EDUCACION_PATH, icono: PiGraduationCap },
  instalar: { seccion: 'instalar', icono: PiDeviceMobile },
  nosotros: { seccion: 'nosotros', icono: PiUsersThree },
};

const Icono = ({ clave }) => {
  const I = DESTINOS[clave].icono;
  return <I aria-hidden="true" />;
};

// Las secciones de la home en el header de escritorio, en el orden de la
// página (Contacto va aparte, a la derecha).
const SECCIONES = ['impacto', 'plataforma', 'recursos', 'nosotros', 'instalar'];
// Margen mínimo entre la última sección y el logo.
const AIRE_LOGO = 24;

// Los destinos de cada lista, en el orden de la página.
const LISTA_PRODUCTO = ['inicio', 'ia', 'impacto', 'plataforma'];
const LISTA_RECURSOS = ['pasos', 'tutoriales', 'educacion', 'instalar'];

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
  // Panel abierto en escritorio: 'secciones' (el ⋮) o null.
  const [panel, setPanel] = useState(null);
  // Las secciones no entran antes del logo: va el ⋮ en su lugar.
  const [compacto, setCompacto] = useState(false);
  // Sección de la home que se está leyendo (sólo en la home).
  const [activa, setActiva] = useState(null);
  const headerRef = useRef(null);
  const menusRef = useRef(null);
  const listaRef = useRef(null);
  const langRef = useRef(null);
  const temporizador = useRef(0);
  // Scroll que hace la página sola o un enlace del header: no muestra ni
  // oculta el header.
  const navegando = useRef(false);
  const finNavegar = useRef(0);

  const aqui = rutas[locale];
  const enHome = inicio === '';

  const href = (clave) => {
    const d = DESTINOS[clave];
    return d.ruta ? d.ruta[locale] : `${inicio}#${d.seccion}`;
  };

  // ---- Paneles ----
  const programar = useCallback((fn, ms) => {
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(fn, ms);
  }, []);
  const cerrarPanel = useCallback(() => {
    window.clearTimeout(temporizador.current);
    setPanel(null);
  }, []);
  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  // Mouse: abre al apoyarse. Con el otro panel abierto, cambia sólo si el
  // mouse se queda en el botón (CAMBIAR_MS), no al cruzarlo de pasada.
  const alEntrar = (nombre) => (event) => {
    if (event.pointerType !== 'mouse') return;
    if (panel === nombre) {
      window.clearTimeout(temporizador.current);
      return;
    }
    programar(() => setPanel(nombre), panel ? CAMBIAR_MS : ABRIR_MS);
  };
  const alSalir = (event) => {
    if (event.pointerType !== 'mouse') return;
    programar(() => setPanel(null), CERRAR_MS);
  };
  const alQuedarse = () => window.clearTimeout(temporizador.current);

  // El panel se abre debajo de su menú, alineado a la izquierda con él. Si
  // no entra a la derecha (Contacto), se corre hacia la izquierda.
  const panelRef = useRef(null);
  const [posPanel, setPosPanel] = useState(12);
  useLayoutEffect(() => {
    if (!panel) return undefined;
    const ubicar = () => {
      const boton = document.getElementById(`header-btn-${panel}`);
      const caja = panelRef.current;
      if (!boton || !caja) return;
      const b = boton.getBoundingClientRect();
      const margen = 12;
      const x = Math.max(margen, Math.min(b.left - 8, window.innerWidth - caja.offsetWidth - margen));
      setPosPanel(x);
    };
    ubicar();
    window.addEventListener('resize', ubicar);
    return () => window.removeEventListener('resize', ubicar);
  }, [panel]);

  // ¿Entran las secciones antes del logo? La lista se sigue midiendo aunque
  // esté oculta (en compacto queda fuera de la vista, sin ocupar lugar), así
  // vuelve a aparecer apenas hay lugar. Cambia con el ancho, el idioma y la
  // fuente.
  useLayoutEffect(() => {
    const menus = menusRef.current;
    const lista = listaRef.current;
    const logo = headerRef.current?.querySelector('.header-logo');
    if (!menus || !lista || !logo) return undefined;
    const medir = () => {
      if (!menus.offsetParent) return; // celular: no hay menú de escritorio
      const lugar = logo.getBoundingClientRect().left - menus.getBoundingClientRect().left - AIRE_LOGO;
      const entra = lista.scrollWidth <= lugar;
      setCompacto(!entra);
      if (entra) setPanel((p) => (p === 'secciones' ? null : p));
    };
    medir();
    const observer = new ResizeObserver(medir);
    observer.observe(headerRef.current);
    observer.observe(lista);
    document.fonts?.ready.then(medir);
    return () => observer.disconnect();
  }, [locale]);

  // En la home se marca la sección que cruza el 35 % de la ventana.
  useEffect(() => {
    if (!enHome) return undefined;
    const secciones = [...SECCIONES, 'contacto']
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

  // Escape y click fuera cierran el panel; Escape devuelve el foco al botón.
  useEffect(() => {
    if (!panel) return undefined;
    const handleKey = (event) => {
      if (event.key !== 'Escape') return;
      document.getElementById(`header-btn-${panel}`)?.focus();
      cerrarPanel();
    };
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) cerrarPanel();
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [panel, cerrarPanel]);

  // Cierra el drawer de celular al tocar fuera del header o con Escape.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setIsMenuOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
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
        setPanel(null);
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
    cerrarPanel();
    if (!seccion) return;
    const destino = document.getElementById(seccion);
    if (!destino) return;
    event.preventDefault();
    window.history.replaceState(null, '', `#${seccion}`);
    // Un cuadro después: el cajón del celular ya se cerró y soltó el
    // scroll. El lugar, igual que desde cualquier lado (src/scripts/irA.js).
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => irA(destino)));
  };

  const enlace = (clave, className, contenido) => {
    const d = DESTINOS[clave];
    const actual = d.ruta && d.ruta[locale] === aqui;
    return (
      <a
        key={clave}
        href={href(clave)}
        className={className}
        aria-current={actual ? 'page' : undefined}
        onClick={(event) => irASeccion(event, d.seccion)}
      >
        {contenido}
      </a>
    );
  };

  const tp = t.paneles.producto;
  const tituloProducto = (clave) => {
    if (clave === 'inicio') return tp.inicio.titulo;
    if (clave === 'ia') return tp.ia.titulo;
    return tp.inicio.items[clave].titulo;
  };
  // Recursos, por ahora sólo el uso de la plataforma: sus partes con los
  // nombres de esa página.
  const guia = dict.paginas.guia;
  const tituloRecursos = (clave) => {
    if (clave === 'instalar') return t.paneles.recursos.guia.instalar;
    if (clave === 'educacion') return t.paneles.recursos.educacion.titulo;
    return guia.secciones[clave];
  };

  // Un renglón de una lista: ícono y nombre.
  const opcion = (clave, className, titulo) =>
    enlace(
      clave,
      className,
      <>
        <Icono clave={clave} />
        <span>{titulo(clave)}</span>
      </>,
    );

  const disparador = (nombre, contenido, props = {}) => (
    <button
      type="button"
      id={`header-btn-${nombre}`}
      className="menu-item menu-item--menu"
      aria-expanded={panel === nombre}
      aria-controls={`header-panel-${nombre}`}
      onClick={() => setPanel((p) => (p === nombre ? null : nombre))}
      onPointerEnter={alEntrar(nombre)}
      onPointerLeave={alSalir}
      {...props}
    >
      {contenido}
    </button>
  );

  const tituloSeccion = (clave) => t.secciones[clave];

  return (
    <header
      ref={headerRef}
      className={`header ${isMenuOpen ? 'header--menu-open' : ''} ${isHidden && !isMenuOpen ? 'header--hidden' : ''} ${isScrolled ? 'header--scrolled' : ''} ${sobreOscuro ? 'header--sobre-oscuro' : ''} ${panel ? 'header--panel' : ''}`}
    >
      <div className="header-content">
        <a href={`${inicio}#top`} className="header-logo" aria-label={t.logoAlt} onClick={() => { setIsMenuOpen(false); cerrarPanel(); }}>
          {/* Las dos versiones del logo: el CSS muestra la del tema activo
              (data-rp-theme), así no parpadea antes de hidratar. */}
          <img src={urlDe(rindeplusLogo)} alt={t.logoAlt} width="344" height="121" fetchPriority="high" className="logo-image logo-image--light" />
          <img src={urlDe(rindeplusLogoDark)} alt="" aria-hidden="true" width="344" height="121" fetchPriority="high" className="logo-image logo-image--dark" />
        </a>

        {/* Escritorio: las secciones de la home, directas. Si no entran
            antes del logo, el ⋮ las abre en un panel. */}
        <nav
          ref={menusRef}
          className={`header-menus ${compacto ? 'header-menus--compacto' : ''}`}
          aria-label={t.subnav}
        >
          <div className="header-secciones" ref={listaRef} aria-hidden={compacto || undefined}>
            {SECCIONES.map((clave) => {
              const marcada = enHome && activa === DESTINOS[clave].seccion;
              return (
                <a
                  key={clave}
                  href={href(clave)}
                  className={`menu-item ${marcada ? 'menu-item--active' : ''}`}
                  aria-current={marcada ? 'location' : undefined}
                  tabIndex={compacto ? -1 : undefined}
                  onClick={(event) => irASeccion(event, DESTINOS[clave].seccion)}
                >
                  {t.secciones[clave]}
                </a>
              );
            })}
          </div>
          {compacto &&
            disparador('secciones', <PiDotsThreeVertical aria-hidden="true" />, {
              'aria-label': t.subnav,
              title: t.subnav,
            })}
        </nav>

        {/* Panel de escritorio, debajo del ⋮: las secciones en una lista
            corta, con su ícono, como en el celular. */}
        <div
          ref={panelRef}
          className={`header-panel ${panel ? 'header-panel--abierto' : ''}`}
          style={{ '--panel-x': `${posPanel}px` }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && alQuedarse()}
          onPointerLeave={alSalir}
        >
          <div
            id="header-panel-secciones"
            className="header-panel__contenido"
            hidden={panel !== 'secciones'}
          >
            {SECCIONES.map((clave) => opcion(clave, 'header-panel__opcion', tituloSeccion))}
          </div>
        </div>

        {/* Celular y tablet: todo el menú en un drawer, con los mismos
            grupos que los paneles. */}
        <nav className={`header-nav ${isMenuOpen ? 'header-nav--open' : ''}`} id="header-menu" aria-label={t.openMenu}>
          <p className="header-nav__grupo">{t.nav.producto}</p>
          {LISTA_PRODUCTO.map((clave) => opcion(clave, 'menu-item menu-item--drawer', tituloProducto))}
          <p className="header-nav__grupo">{t.nav.herramientas}</p>
          {enlace(
            'herramientas',
            'menu-item menu-item--drawer',
            <>
              <Icono clave="herramientas" />
              <span>{t.paneles.herramientas.ver}</span>
            </>,
          )}
          <p className="header-nav__grupo">{t.nav.recursos}</p>
          {LISTA_RECURSOS.map((clave) => opcion(clave, 'menu-item menu-item--drawer', tituloRecursos))}
          {enlace(
            'nosotros',
            'menu-item menu-item--drawer menu-item--suelto',
            <>
              <Icono clave="nosotros" />
              <span>{t.nav.about}</span>
            </>,
          )}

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
          {/* Contacto baja a «Hablemos de tus lotes», al final de cada página
              (en las que no lo tienen, al de la home). */}
          <a
            className={`menu-item header-contacto ${enHome && activa === 'contacto' ? 'menu-item--active' : ''}`}
            href={`${HOME_PATH[locale]}#contacto`}
            onClick={(event) => irASeccion(event, 'contacto')}
          >
            {t.nav.contact}
          </a>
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

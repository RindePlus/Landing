import { irA } from '../scripts/irA';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import './SubNav.css';

// Barra de secciones (a lo Slack o Google): una píldora flotante con los
// atajos de la página en la que se está. Aparece cuando la apertura (#top)
// ya pasó entera por debajo del header, y se acomoda debajo del header, o
// arriba de todo cuando el header se oculta (Header.jsx pone
// .rp-header-oculto en <html>). Marca la sección
// que cruza el 35 % de la ventana, como hacía antes el header (al final
// de la página, la última a la vista). La marca es
// una sola píldora que se desliza de un atajo al otro, como las pestañas
// de Nosotros (Nosotros.css).
//
// `items`: [{ id, label }] en el orden de la página.
const SubNav = ({ items }) => {
  const t = useI18n().dict.header;
  const [visible, setVisible] = useState(false);
  const [activa, setActiva] = useState(null);
  const listaRef = useRef(null);

  useEffect(() => {
    const apertura = document.getElementById('top');
    const secciones = items
      .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
      .filter((s) => s.el);
    let ticking = false;

    const update = () => {
      ticking = false;
      const alto = window.innerHeight;
      const fin = apertura ? apertura.getBoundingClientRect().bottom : 0;
      // Recién cuando la apertura terminó de pasar: debajo del header, o del
      // borde de la pantalla si el header está oculto.
      const raiz = document.documentElement;
      const tope = raiz.classList.contains('rp-header-oculto')
        ? 0
        : parseFloat(getComputedStyle(raiz).getPropertyValue('--alto-header')) || 64;
      setVisible(fin <= tope);
      const linea = alto * 0.35;
      // Al final de la página las últimas secciones, si son cortas, nunca
      // suben hasta la línea: ahí se marca la última que está a la vista.
      const alFinal = window.scrollY + alto >= raiz.scrollHeight - 2;
      const actual = alFinal
        ? secciones.findLast((s) => s.el.getBoundingClientRect().top < alto)
        : secciones.findLast((s) => {
          const r = s.el.getBoundingClientRect();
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
  }, [items]);

  // La píldora de la sección activa (SubNav.css): se le pasa dónde está el
  // atajo y cuánto mide, y el CSS la desliza hasta ahí. Al aparecer (antes
  // no había ninguna) o si cambia el ancho de los atajos, se ubica sin
  // deslizarse.
  const habiaActiva = useRef(false);
  const ubicar = (lista, el) => {
    lista.style.setProperty('--marca-x', `${el.offsetLeft}px`);
    lista.style.setProperty('--marca-w', `${el.offsetWidth}px`);
  };
  const quieto = (lista) => {
    lista.dataset.indicador = 'quieto';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (lista.dataset.indicador === 'quieto') lista.dataset.indicador = 'listo';
    }));
  };
  useLayoutEffect(() => {
    const lista = listaRef.current;
    if (!lista) return;
    const el = activa && lista.querySelector(`[data-id="${activa}"]`);
    if (!el) {
      lista.dataset.indicador = 'oculto';
      habiaActiva.current = false;
      return;
    }
    ubicar(lista, el);
    if (!habiaActiva.current) quieto(lista);
    habiaActiva.current = true;
  }, [activa]);
  useEffect(() => {
    const lista = listaRef.current;
    if (!lista) return undefined;
    const observer = new ResizeObserver(() => {
      const el = lista.querySelector('[aria-current="location"]');
      if (!el) return;
      quieto(lista);
      ubicar(lista, el);
    });
    lista.querySelectorAll('a').forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, [items]);

  // En el celular la barra se desliza de costado: la sección activa queda a
  // la vista.
  useEffect(() => {
    if (!activa || !listaRef.current) return;
    const el = listaRef.current.querySelector(`[data-id="${activa}"]`);
    if (!el) return;
    const lista = listaRef.current;
    const izquierda = el.offsetLeft - (lista.clientWidth - el.offsetWidth) / 2;
    lista.scrollTo({ left: izquierda, behavior: 'smooth' });
  }, [activa]);

  const ir = (event, id) => {
    const destino = document.getElementById(id);
    if (!destino) return;
    event.preventDefault();
    // El mismo lugar que desde el header (src/scripts/irA.js).
    irA(destino);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className={`rp-subnav ${visible ? 'rp-subnav--visible' : ''}`} aria-label={t.subnav} aria-hidden={!visible}>
      <ul className="rp-subnav__lista" ref={listaRef} data-indicador="oculto">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-id={item.id}
              className={`rp-subnav__item ${activa === item.id ? 'rp-subnav__item--activa' : ''}`}
              aria-current={activa === item.id ? 'location' : undefined}
              tabIndex={visible ? undefined : -1}
              onClick={(event) => ir(event, item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default conIdioma(SubNav);

import { useEffect, useRef, useState } from 'react';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import './SubNav.css';

// Barra de secciones (a lo Slack o Google): una píldora flotante con los
// atajos de la página en la que se está. Aparece al dejar atrás la apertura
// (#top) y se acomoda debajo del header, o arriba de todo cuando el header
// se oculta (Header.jsx pone .rp-header-oculto en <html>). Marca la sección
// que cruza el 35 % de la ventana, como hacía antes el header.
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
      setVisible(fin < alto * 0.25);
      const linea = alto * 0.35;
      const actual = secciones.findLast((s) => {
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
    // Scroll de la página: el header no lo toma como «bajar».
    window.dispatchEvent(new Event('rp:scroll-propio'));
    destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className={`rp-subnav ${visible ? 'rp-subnav--visible' : ''}`} aria-label={t.subnav} aria-hidden={!visible}>
      <ul className="rp-subnav__lista" ref={listaRef}>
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

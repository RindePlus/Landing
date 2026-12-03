import { PiArrowUpRight, PiArrowRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH } from '../i18n/config';
import { AguaUtil, Alertas, AvisoWhatsApp, MapaNdvi, Fertilizacion } from './PlataformaUI';
import './Mosaico.css';

// Mosaico de herramientas de la home, a lo Google: tarjetas con fondos de
// color apenas teñidos, cada una con una pieza de la plataforma arriba y,
// debajo, el rótulo y una línea. El aviso de WhatsApp ocupa dos filas.
// Cada tarjeta lleva a su grupo en la página de Herramientas. Estático: las
// piezas se arman cuando la tarjeta aparece (.rp-reveal de BaseLayout).
const TARJETAS = [
  { id: 'agua', grupo: 'clima-agua', tono: 'azul', Pieza: AguaUtil },
  { id: 'whatsapp', grupo: 'avisos', tono: 'verde', Pieza: (p) => <AvisoWhatsApp {...p} completo />, alta: true },
  { id: 'alertas', grupo: 'avisos', tono: 'rosa', Pieza: (p) => <Alertas {...p} cuantas={2} /> },
  { id: 'mapa', grupo: 'cultivo', tono: 'amarillo', Pieza: MapaNdvi },
  { id: 'fert', grupo: 'nutricion-margen', tono: 'violeta', Pieza: Fertilizacion },
];

const MosaicoSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.mosaico;
  return (
    <section className="rp-mosaico" id="herramientas" aria-labelledby="mosaico-titulo">
      <header className="rp-mosaico__head rp-reveal">
        <h2 className="rp-mosaico__titulo" id="mosaico-titulo">{t.titulo}</h2>
        <p className="rp-mosaico__bajada">{t.bajada}</p>
        <a className="rp-boton rp-boton--primario" href={HERRAMIENTAS_PATH[locale]}>
          {t.cta}
          <PiArrowRight aria-hidden="true" />
        </a>
      </header>

      <div className="rp-mosaico__grilla">
        {TARJETAS.map((tarjeta, i) => {
          const { id, grupo, tono, alta } = tarjeta;
          const Pieza = tarjeta.Pieza;
          const c = t.tarjetas[id];
          return (
            <a
              key={id}
              href={`${HERRAMIENTAS_PATH[locale]}#${grupo}`}
              className={`rp-mosaico__tarjeta rp-mosaico__tarjeta--${tono} ${alta ? 'rp-mosaico__tarjeta--alta' : ''} rp-reveal rp-reveal--delay-${(i % 3) + 1}`}
            >
              <div className="rp-mosaico__pieza">
                <Pieza />
              </div>
              <p className="rp-mosaico__rotulo">{c.rotulo}</p>
              <p className="rp-mosaico__texto">{c.texto}</p>
              <PiArrowUpRight className="rp-mosaico__flecha" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </section>
  );
};

export const Mosaico = conIdioma(MosaicoSection);

import { PiArrowUpRight, PiArrowRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH } from '../i18n/config';
import { AguaUtil, Alertas, AvisoWhatsApp, Clima, MapaNdvi, Fertilizacion } from './PlataformaUI';
import './Mosaico.css';

// Mosaico de herramientas de la home, a lo Google: tarjetas con fondos de
// color apenas teñidos, cada una con una pieza de la plataforma arriba y,
// debajo, el rótulo y una línea.
// Cada tarjeta lleva a su grupo en la página de Herramientas. Estático: las
// piezas se arman cuando la tarjeta aparece (.rp-reveal de BaseLayout).
// En escritorio, tres columnas fijas: en la del medio el aviso de WhatsApp
// (alto, con la conversación entera) y debajo el clima, chico; así ninguna
// columna queda con hueco.
const COLUMNAS = [
  [
    { id: 'agua', grupo: 'clima-agua', tono: 'azul', Pieza: AguaUtil },
    { id: 'mapa', grupo: 'cultivo', tono: 'amarillo', Pieza: MapaNdvi },
  ],
  [
    { id: 'whatsapp', grupo: 'avisos', tono: 'verde', Pieza: (p) => <AvisoWhatsApp {...p} completo />, alta: true },
    { id: 'clima', grupo: 'clima-agua', tono: 'celeste', Pieza: Clima },
  ],
  [
    { id: 'alertas', grupo: 'avisos', tono: 'naranja', Pieza: (p) => <Alertas {...p} cuantas={2} /> },
    { id: 'fert', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Fertilizacion, ancha: true },
  ],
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
        {COLUMNAS.map((columna, col) => (
          <div key={columna[0].id} className="rp-mosaico__col">
            {columna.map((tarjeta, fila) => {
              const { id, grupo, tono, alta, ancha } = tarjeta;
              const Pieza = tarjeta.Pieza;
              const c = t.tarjetas[id];
              const clases = [
                'rp-mosaico__tarjeta',
                `rp-mosaico__tarjeta--${tono}`,
                alta && 'rp-mosaico__tarjeta--alta',
                ancha && 'rp-mosaico__tarjeta--ancha',
                'rp-reveal',
                `rp-reveal--delay-${col + fila + 1}`,
              ].filter(Boolean).join(' ');
              return (
                <a key={id} href={`${HERRAMIENTAS_PATH[locale]}#${grupo}`} className={clases}>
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
        ))}
      </div>
    </section>
  );
};

export const Mosaico = conIdioma(MosaicoSection);

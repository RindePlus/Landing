import { PiCaretRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH } from '../i18n/config';
import { AguaUtil, Alertas, AvisoWhatsApp, Clima, MapaNdvi, Fertilizacion } from './PlataformaUI';
import { Brecha, Carryover } from './Graficos';
import './Mosaico.css';

// La plataforma en la home: un mosaico chico, a lo Google, de ocho
// tarjetas en cuatro columnas de dos. Cada tarjeta tiene un fondo apenas
// teñido, una pieza de la plataforma arriba (entera, un poco achicada) y el
// rótulo y una línea debajo. Las piezas tienen alturas distintas: en cada
// columna se alternan una baja y una alta, así las uniones quedan
// intercaladas y las columnas terminan parejas (se estiran a la más alta).
// El detalle está en la página de Herramientas: cada tarjeta lleva a su
// grupo. Estático: las piezas se arman cuando la tarjeta aparece
// (.rp-reveal de BaseLayout). Los dos gráficos (Graficos.jsx: los cuatro
// rindes y el carry-over) vienen de la vieja sección de los cinco
// momentos: lo que no tenía otra pieza.
const COLUMNAS = [
  [
    { id: 'brecha', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Brecha },
    { id: 'agua', grupo: 'clima-agua', tono: 'azul', Pieza: AguaUtil },
  ],
  [
    { id: 'alertas', grupo: 'avisos', tono: 'naranja', Pieza: (p) => <Alertas {...p} cuantas={2} /> },
    { id: 'mapa', grupo: 'cultivo', tono: 'amarillo', Pieza: MapaNdvi },
  ],
  [
    { id: 'clima', grupo: 'clima-agua', tono: 'celeste', Pieza: Clima },
    { id: 'whatsapp', grupo: 'avisos', tono: 'verde', Pieza: (p) => <AvisoWhatsApp {...p} completo /> },
  ],
  [
    { id: 'fert', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Fertilizacion },
    { id: 'carryover', grupo: 'suelo', tono: 'azul', Pieza: Carryover },
  ],
];

const MosaicoSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.mosaico;
  return (
    <section className="rp-mosaico" id="plataforma" aria-labelledby="mosaico-titulo">
      <header className="rp-mosaico__head rp-reveal">
        <h2 className="rp-mosaico__titulo" id="mosaico-titulo">{t.titulo}</h2>
        <p className="rp-mosaico__bajada">{t.bajada}</p>
        <a className="rp-boton rp-boton--primario" href={HERRAMIENTAS_PATH[locale]}>
          {t.cta}
          <PiCaretRight aria-hidden="true" />
        </a>
      </header>

      <div className="rp-mosaico__grilla">
        {COLUMNAS.map((columna, col) => (
          <div key={columna[0].id} className="rp-mosaico__col">
            {columna.map((tarjeta, fila) => {
              const { id, grupo, tono } = tarjeta;
              const Pieza = tarjeta.Pieza;
              const c = t.tarjetas[id];
              return (
                <a
                  key={id}
                  href={`${HERRAMIENTAS_PATH[locale]}#${grupo}`}
                  className={`rp-mosaico__tarjeta rp-mosaico__tarjeta--${tono} rp-reveal rp-reveal--delay-${Math.min(col + fila + 1, 4)}`}
                >
                  <div className="rp-mosaico__pieza">
                    <Pieza />
                  </div>
                  <p className="rp-mosaico__rotulo">{c.rotulo}</p>
                  <p className="rp-mosaico__texto">{c.texto}</p>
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

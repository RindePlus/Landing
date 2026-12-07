import { PiCaretRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH } from '../i18n/config';
import { AguaUtil, Alertas, AvisoWhatsApp, Clima, MapaNdvi, Fertilizacion, Monitoreo } from './PlataformaUI';
import { Brecha, Carryover } from './Graficos';
import { RotuloSeccion } from './RotuloSeccion';
import './Mosaico.css';

// La plataforma en la home: un mosaico de nueve tarjetas en cuatro
// columnas, alineadas arriba, en dos tonos intercalados como un damero
// (gris y azul suave, --b; el `tono` de cada una queda por si se vuelve a
// teñir). Cada tarjeta tiene
// el rótulo arriba, la pieza de la plataforma (entera, un poco achicada) y
// la línea que la explica debajo, como un epígrafe. A lo masonry: cada
// tarjeta mide lo que su contenido y las columnas terminan a distinta
// altura. Las tres piezas más bajas (clima, monitoreo, fertilización) van
// juntas en la columna de tres, y las más altas (WhatsApp, alertas con sus
// tres avisos) en columnas de dos, así los finales no quedan tan
// desparejos.
// El detalle está en la página de Herramientas: cada tarjeta lleva a su
// grupo. Estático: las piezas se arman cuando la tarjeta aparece
// (.rp-reveal de BaseLayout). Los dos gráficos (Graficos.jsx: los cuatro
// rindes y el carry-over) vienen de la vieja sección de los cinco
// momentos: lo que no tenía otra pieza.
const COLUMNAS = [
  [
    { id: 'brecha', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Brecha },
    { id: 'whatsapp', grupo: 'avisos', tono: 'verde', Pieza: (p) => <AvisoWhatsApp {...p} completo /> },
  ],
  [
    { id: 'alertas', grupo: 'avisos', tono: 'naranja', Pieza: Alertas },
    { id: 'mapa', grupo: 'cultivo', tono: 'amarillo', Pieza: MapaNdvi },
  ],
  [
    { id: 'carryover', grupo: 'suelo', tono: 'azul', Pieza: Carryover },
    { id: 'agua', grupo: 'clima-agua', tono: 'celeste', Pieza: AguaUtil },
  ],
  [
    { id: 'clima', grupo: 'clima-agua', tono: 'celeste', Pieza: Clima },
    { id: 'monitoreo', grupo: 'cultivo', tono: 'amarillo', Pieza: Monitoreo },
    { id: 'fert', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Fertilizacion },
  ],
];

const MosaicoSection = () => {
  const { locale, dict } = useI18n();
  const t = dict.mosaico;
  return (
    <section className="rp-mosaico" id="plataforma" aria-labelledby="mosaico-titulo">
      <header className="rp-mosaico__head rp-reveal">
        <div>
          <RotuloSeccion clave="plataforma" />
          <h2 className="rp-mosaico__titulo rp-titulo-marca" id="mosaico-titulo">{t.titulo}</h2>
        </div>
        <a className="rp-mosaico__link" href={HERRAMIENTAS_PATH[locale]}>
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
                  className={`rp-mosaico__tarjeta rp-mosaico__tarjeta--${tono}${(col + fila) % 2 ? ' rp-mosaico__tarjeta--b' : ''} rp-reveal rp-reveal--delay-${Math.min(col + fila + 1, 4)}`}
                >
                  <h3 className="rp-mosaico__rotulo">{c.rotulo}</h3>
                  <div className="rp-mosaico__pieza">
                    <Pieza />
                  </div>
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

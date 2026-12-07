import { PiCaretRight } from 'react-icons/pi';
import { conIdioma, useI18n } from '../i18n/I18nContext';
import { HERRAMIENTAS_PATH } from '../i18n/config';
import { AguaUtil, Alertas, AvisoWhatsApp, Clima, MapaNdvi, Fertilizacion, Monitoreo } from './PlataformaUI';
import { Brecha, Carryover } from './Graficos';
import { RotuloSeccion } from './RotuloSeccion';
import './Mosaico.css';

// La plataforma en la home: un mosaico de nueve tarjetas en cuatro
// columnas, alineadas arriba y separadas por la grilla de líneas finas
// de la home (el `tono` de cada una queda por si se vuelve a teñir).
// Cada tarjeta tiene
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
  // Las columnas más cortas reparten su aire (más abajo que arriba): con este
  // orden las líneas entre las tarjetas del centro quedan desparejas.
  [
    { id: 'mapa', grupo: 'cultivo', tono: 'amarillo', Pieza: MapaNdvi },
    { id: 'carryover', grupo: 'suelo', tono: 'azul', Pieza: Carryover },
  ],
  [
    { id: 'agua', grupo: 'clima-agua', tono: 'celeste', Pieza: AguaUtil },
    { id: 'alertas', grupo: 'avisos', tono: 'naranja', Pieza: Alertas },
  ],
  [
    { id: 'clima', grupo: 'clima-agua', tono: 'celeste', Pieza: Clima },
    { id: 'monitoreo', grupo: 'cultivo', tono: 'amarillo', Pieza: Monitoreo },
    { id: 'fert', grupo: 'nutricion-margen', tono: 'tierra', Pieza: Fertilizacion },
  ],
];

// Número de cada tarjeta en el orden de la página (0 a 8): Mosaico.css le
// da uno de tres tonos según ese número y el ancho, para que ninguna toque
// a otra del mismo tono.
const PRIMERA = COLUMNAS.map((_, i) => COLUMNAS.slice(0, i).reduce((n, c) => n + c.length, 0));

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

      {/* Dos mitades de dos columnas: en escritorio se ven las cuatro
          columnas; en tablet, cada mitad es una columna (masonry de dos). */}
      <div className="rp-mosaico__grilla">
        {[0, 1].map((m) => (
          <div key={m} className="rp-mosaico__mitad">
            {COLUMNAS.slice(m * 2, m * 2 + 2).map((columna, k) => {
              const col = m * 2 + k;
              return (
                <div key={columna[0].id} className="rp-mosaico__col">
                  {/* El aire de las columnas más cortas: un poco arriba y
                      más abajo (ver Mosaico.css). */}
                  <span className="rp-mosaico__aire rp-mosaico__aire--arriba" aria-hidden="true" />
                  {columna.map((tarjeta, fila) => {
                    const { id, grupo, tono } = tarjeta;
                    const Pieza = tarjeta.Pieza;
                    const c = t.tarjetas[id];
                    return (
                      <a
                        key={id}
                        href={`${HERRAMIENTAS_PATH[locale]}#${grupo}`}
                        className={`rp-mosaico__tarjeta rp-mosaico__tarjeta--${tono} rp-mosaico__tarjeta--n${PRIMERA[col] + fila} rp-reveal rp-reveal--delay-${Math.min(col + fila + 1, 4)}`}
                      >
                        <h3 className="rp-mosaico__rotulo">{c.rotulo}</h3>
                        <div className="rp-mosaico__pieza">
                          <Pieza />
                        </div>
                        <p className="rp-mosaico__texto">{c.texto}</p>
                      </a>
                    );
                  })}
                  <span className="rp-mosaico__aire rp-mosaico__aire--abajo" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};

export const Mosaico = conIdioma(MosaicoSection);

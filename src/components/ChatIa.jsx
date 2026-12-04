import { PiArrowUpBold, PiCaretRight } from 'react-icons/pi';
import { useI18n } from '../i18n/I18nContext';
import { urlDe } from '../data/imagen';
import rindeplusR from '../assets/rindeplus-r.webp';
import './ChatIa.css';

// Conversación de ejemplo con una IA conectada a Rinde Plus por MCP, como
// se ve un chat cualquiera (sin la marca de ninguno): arriba «Tu asistente
// de IA» (sin marca: puede ser cualquiera) y el conector activo; la pregunta en una
// burbuja a la derecha, la línea plegada de la consulta a Rinde Plus, la
// respuesta como texto corrido y la caja para responder abajo. Dibujo
// estático (sin JS), con los textos de dict.chatIa. `compacto`: la versión
// chica del panel Producto del header (sin la caja y con un solo lote).
export const ChatIa = ({ compacto = false }) => {
  const t = useI18n().dict.chatIa;
  const lotes = compacto ? t.lotes.slice(0, 1) : t.lotes;
  return (
    <div
      className={`rp-chat ${compacto ? 'rp-chat--compacto' : ''}`}
      role={compacto ? undefined : 'img'}
      aria-label={compacto ? undefined : t.aria}
    >
      {!compacto && (
        <div className="rp-chat__header" aria-hidden="true">
          <span className="rp-chat__titulo">{t.titulo}</span>
          <span className="rp-chat__conector">{t.conectado}</span>
        </div>
      )}
      <div className="rp-chat__hilo">
        <p className="rp-chat__usuario">{t.pregunta}</p>
        <div className="rp-chat__ia">
          <p className="rp-chat__herramienta">
            <img src={urlDe(rindeplusR)} alt="" width="14" height="13" />
            <span>{t.herramienta}</span>
            <PiCaretRight aria-hidden="true" />
          </p>
          <p>{t.respuesta}</p>
          <ul>
            {lotes.map((l) => (
              <li key={l.nombre}>
                <strong>{l.nombre}</strong>: {l.texto}
              </li>
            ))}
          </ul>
          {!compacto && <p>{t.cierre}</p>}
        </div>
      </div>
      {!compacto && (
        <div className="rp-chat__caja" aria-hidden="true">
          <span>{t.composer}</span>
          <span className="rp-chat__enviar" title={t.enviar}>
            <PiArrowUpBold />
          </span>
        </div>
      )}
    </div>
  );
};

import { useI18n } from '../i18n/I18nContext';
import { urlDe } from '../data/imagen';
import rindeplusR from '../assets/rindeplus-r.webp';
import './ChatIa.css';

// Conversación de ejemplo con una IA conectada a Rinde Plus por MCP: la
// pregunta, la herramienta de Rinde Plus que la IA usa y la respuesta con
// los datos del lote. Dibujo estático (sin JS), con los textos de
// dict.chatIa. `compacto`: la versión chica del panel del header (sólo la
// pregunta, la herramienta y el primer lote).
export const ChatIa = ({ compacto = false }) => {
  const t = useI18n().dict.chatIa;
  const lotes = compacto ? t.lotes.slice(0, 1) : t.lotes;
  return (
    <div
      className={`rp-chat ${compacto ? 'rp-chat--compacto' : ''}`}
      role={compacto ? undefined : 'img'}
      aria-label={compacto ? undefined : t.aria}
    >
      <p className="rp-chat__pregunta">{t.pregunta}</p>
      <p className="rp-chat__herramienta">
        <img src={urlDe(rindeplusR)} alt="" width="14" height="13" />
        <span>{t.herramienta}</span>
      </p>
      <div className="rp-chat__respuesta">
        {!compacto && <p>{t.respuesta}</p>}
        <ul className="rp-chat__lotes">
          {lotes.map((l) => (
            <li key={l.nombre} className={`rp-chat__lote rp-chat__lote--${l.nivel}`}>
              <span className="rp-chat__punto" />
              <span className="rp-chat__lote-nombre">{l.nombre}</span>
              <span className="rp-chat__lote-dato">{l.dato}</span>
            </li>
          ))}
        </ul>
        {!compacto && <p>{t.cierre}</p>}
      </div>
    </div>
  );
};

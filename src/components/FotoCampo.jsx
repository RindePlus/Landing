import { urlDe } from '../data/imagen';
import './FotoCampo.css';

/* Fotos de campo reales (Wikimedia Commons, CC BY-SA; autor, licencia y
   enlace en el pie del footer, src/data/fotos.js). Cada una en dos tamaños:
   el grande (2048–2400 px) para pantallas anchas y el de 1200 px.

   <FotoBanda>: de fondo, a todo el ancho de la ventana, con un velo en el
   azul marino de la marca para que el texto blanco pase AA sobre cualquier
   parte de la foto. La sección que la usa tiene que tener position:
   relative e isolation: isolate. Las fotos van sólo así: nada de fotos a
   media pantalla ni detrás de un componente. */

const srcSet = (foto) => `${urlDe(foto.chica)} 1200w, ${urlDe(foto.grande)} ${foto.ancho}w`;

export const FotoBanda = ({ foto, foco = '50% 50%' }) => (
  <div className="rp-foto-banda" aria-hidden="true">
    <img
      src={urlDe(foto.chica)}
      srcSet={srcSet(foto)}
      sizes="100vw"
      alt=""
      loading="lazy"
      decoding="async"
      style={{ objectPosition: foco }}
    />
  </div>
);

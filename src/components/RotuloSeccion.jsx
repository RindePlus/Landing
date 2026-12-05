import { useI18n } from '../i18n/I18nContext';

// Rótulo arriba del título de cada sección de la home: el mismo nombre que
// la sección tiene en el header (header.secciones), así no se desfasan.
// Estilo en index.css (.rp-rotulo-seccion).
export const RotuloSeccion = ({ clave }) => {
  const { dict } = useI18n();
  return <p className="rp-rotulo-seccion">{dict.header.secciones[clave]}</p>;
};

// Idiomas del sitio: español en la raíz (/), inglés en /en/ y portugués de
// Brasil en /pt/. Para sumar uno se agrega acá, en HTML_LANG/LOCALE_LABELS,
// su diccionario en ./locales, en astro.config.mjs y su página en src/pages.
export const LOCALES = ['es', 'en', 'pt'];
export const DEFAULT_LOCALE = 'es';

// Valor de <html lang> por idioma: español latam, inglés US, portugués BR.
export const HTML_LANG = {
  es: 'es-419',
  en: 'en-US',
  pt: 'pt-BR',
};

// og:locale por idioma.
export const OG_LOCALE = {
  es: 'es_AR',
  en: 'en_US',
  pt: 'pt_BR',
};

export const LOCALE_LABELS = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
};

// Ruta de la home en cada idioma.
export const HOME_PATH = {
  es: '/',
  en: '/en/',
  pt: '/pt/',
};

// Ruta de la política de privacidad en cada idioma (src/pages).
export const PRIVACY_PATH = {
  es: '/privacidad/',
  en: '/en/privacy/',
  pt: '/pt/privacidade/',
};

// Rutas de Nosotros y Educación en cada idioma, con el slug traducido.
export const NOSOTROS_PATH = {
  es: '/nosotros/',
  en: '/en/about/',
  pt: '/pt/sobre/',
};

export const EDUCACION_PATH = {
  es: '/educacion/',
  en: '/en/learn/',
  pt: '/pt/educacao/',
};

// Idioma de la página a partir de Astro.currentLocale.
export const idiomaDe = (locale) => (LOCALES.includes(locale) ? locale : DEFAULT_LOCALE);

// Páginas del menú Producto y Recursos (header), con el slug traducido.
export const IA_PATH = {
  es: '/ia/',
  en: '/en/ai/',
  pt: '/pt/ia/',
};

export const HERRAMIENTAS_PATH = {
  es: '/herramientas/',
  en: '/en/tools/',
  pt: '/pt/ferramentas/',
};

export const GUIA_PATH = {
  es: '/guia/',
  en: '/en/guide/',
  pt: '/pt/guia/',
};

// Novedades: en pausa. La página no se publica (no hay archivo en
// src/pages) ni aparece en el header, pero quedan el componente
// (NovedadesPage en ProductoPages.jsx) y sus textos para retomarla: basta
// con volver a crear src/pages/novedades/index.astro y sus traducciones.
export const NOVEDADES_PATH = {
  es: '/novedades/',
  en: '/en/whats-new/',
  pt: '/pt/novidades/',
};

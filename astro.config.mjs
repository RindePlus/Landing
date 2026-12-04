// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Sitio estático publicado en GitHub Pages desde /docs, como VigIA-Landing.
// Astro genera un .html por página, así que no hace falta el truco del
// 404.html que usaba la SPA de Vite.
export default defineConfig({
  // public/CNAME tiene que coincidir con site, o Pages pierde el dominio.
  site: 'https://rindeplus.com',
  base: '/',
  outDir: './docs',
  trailingSlash: 'ignore',
  integrations: [react()],
  // Nosotros dejó de ser una página: es una sección de la home. Los links
  // viejos (compartidos o indexados) llevan a esa sección en su idioma.
  redirects: {
    '/nosotros': '/#nosotros',
    '/en/about': '/en/#nosotros',
    '/pt/sobre': '/pt/#nosotros',
    // Lo mismo con Uso de la plataforma: es la sección Recursos.
    '/guia': '/#recursos',
    '/en/guide': '/en/#recursos',
    '/pt/guia': '/pt/#recursos',
    // Las páginas sueltas pasaron a slugs en inglés sin barra final.
    '/ia': '/mcp',
    '/en/ai': '/en/mcp',
    '/pt/ia': '/pt/mcp',
    '/herramientas': '/tools',
    '/pt/ferramentas': '/pt/tools',
    '/educacion': '/learn',
    '/pt/educacao': '/pt/learn',
  },
  // Español en la raíz (/), inglés bajo /en/ y portugués de Brasil bajo
  // /pt/. Cada idioma tiene su página en src/pages; Astro.currentLocale dice
  // en cuál se está renderizando.
  i18n: {
    locales: ['es', 'en', 'pt'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  build: {
    // pagina.astro → pagina.html (servida en /pagina, sin barra final) y
    // carpeta/index.astro → carpeta/index.html (la home de cada idioma y
    // privacidad siguen con barra).
    format: 'preserve',
    assets: 'assets',
    // El CSS va dentro del HTML: sin hojas aparte que bloqueen el primer
    // render (en celular cada pedido extra suma un viaje de red).
    inlineStylesheets: 'always',
  },
});

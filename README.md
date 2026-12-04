# Rinde Plus · Landing

Landing de [rindeplus.com](https://rindeplus.com) (Astro + islas de React): la home, Nosotros, Educación, Rinde Plus en tu IA, Herramientas, Uso de la plataforma y Novedades: cuenta qué hace la plataforma de inteligencia agronómica Rinde Plus. El ingreso a la plataforma es el botón «Ingresar» del header, que lleva a `https://cloud.rindeplus.com/login`.

## Desarrollo

El gestor de paquetes es `pnpm`. Node 22.12 o superior.

```bash
pnpm install
pnpm dev       # servidor local (http://localhost:4321)
pnpm lint      # ESLint
pnpm check     # astro check (tipos en .astro)
pnpm build     # genera docs/
pnpm preview   # sirve docs/ como en producción
pnpm validate  # lint + check + build
```

## Deploy

GitHub Pages sirve la carpeta `docs/` de `main` en rindeplus.com (ver `public/CNAME` y `site` en `astro.config.mjs`). `docs/` es salida de `pnpm build`: Astro la vacía y la regenera, no se edita a mano. Las rutas que no existen caen en `docs/404.html` (`src/pages/404.astro`), que manda a la home del idioma conservando query y hash.

## Idiomas

Español (latam) en `/`, inglés (US) en `/en/` y portugués (BR) en `/pt/`: una página HTML por idioma, con su `<title>`, descripción, `canonical` y `hreflang`. Los textos viven en `src/i18n/locales/{es,en,pt}.jsx` y se leen con `useI18n()`. Cada componente recibe el idioma de la página como `lang` (los exports van envueltos en `conIdioma`). El selector ES/EN/PT del header lleva a la otra URL y vuelve a la misma sección.

## Estructura

```
src/
├── pages/                  # index.astro, en/, pt/ y 404.astro
├── views/HomeView.astro    # la home: qué secciones son estáticas y cuáles islas
├── views/ProductoView.astro# IA, Herramientas, Uso y Novedades (una vista, cuatro páginas)
├── layouts/BaseLayout.astro# <head>, tema sin flash, header, footer, WhatsApp
├── components/
│   ├── HomePage.jsx        # hero, beneficios, clientes, CTA, instalar app
│   ├── ImpactSection.jsx   # indicadores y tablas por cultivo
│   ├── Graficos.jsx        # gráficos de la campaña del mosaico (potencial, carry-over, brecha)
│   ├── Header.jsx          # Producto ▾ / Recursos ▾ (paneles), tema, idioma, Ingresar
│   ├── SubNav.jsx          # barra de secciones de cada página (aparece al bajar)
│   ├── Destacados.jsx      # lo nuevo en la home (hoy, Rinde Plus en tu IA)
│   ├── ProductoPages.jsx   # IA, Herramientas, Uso de la plataforma, Novedades
│   ├── Footer.jsx
│   └── ...
├── scripts/escenasLote.js  # qué escena del lote del hero corre y cuándo
├── data/                   # links de login y redes, fotos
├── hooks/                  # tema claro/oscuro, intersection observer
├── i18n/                   # provider, config y diccionarios
└── index.css               # tokens y estilos base (ver DESIGN.md)
```

El lote del hero tiene escenas animadas, una por momento de la campaña, con su notificación de Rinde Plus: qué representa cada una, sus textos y cómo cambiarlas está en [`doc/ANIMACION_LOTE.md`](doc/ANIMACION_LOTE.md).

Las secciones sin estado (hero, CTA, instalar, footer) se renderizan a HTML al compilar y no cargan JavaScript. Las que tienen interacción se hidratan como islas: el header al cargar, el widget de WhatsApp cuando el navegador está libre, y clientes, impacto y beneficios al llegar a la pantalla.

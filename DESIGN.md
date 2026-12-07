---
name: Rinde Plus
description: Landing agro técnica y sobria de inteligencia agronómica por lote, con los neutros, la tipografía y las formas de la Plataforma (v2) y la marca de Rinde Plus en azul y amarillo.
colors:
  canvas: "#f6f8fa"
  surface: "#ffffff"
  surface-2: "#eef2f6"
  border: "#e2e8f0"
  border-muted: "#edf1f5"
  border-strong: "#cbd5e1"
  ink: "#0f172a"
  ink-muted: "#475569"
  ink-subtle: "#5b6779"
  marino: "#0c2154"
  azul: "#1a62e2"
  amarillo: "#e5bd13"
  accent: "#1a56cc"
  accent-soft: "#e2e8f4"
  campo: "#3b6e25"
  agua: "#2a6f73"
  alerta: "#8a5300"
  perdida: "#b3261e"
  carbono: "#7a4b26"
  whatsapp: "#25d366"
  whatsapp-ink: "#0b2e13"
  on-marino-fg: "#ece8df"
  on-marino-muted: "#b8c6e0"
  on-marino-subtle: "#9fb1d3"
  dark-canvas: "#0d1117"
  dark-surface: "#161b22"
  dark-ink: "#e6edf3"
  dark-marino-bg: "#0f1a2e"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "-0.03em"
  brand:
    fontFamily: "Aileron, Inter, sans-serif"
    fontStyle: italic
    fontWeight: 600
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  data:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontWeight: 500
    letterSpacing: "-0.04em"
rounded:
  sm: "6px"
  btn: "10px"
  card: "12px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.btn}"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.whatsapp-ink}"
    rounded: "{rounded.btn}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  footer:
    backgroundColor: "{colors.marino}"
    textColor: "{colors.on-marino-muted}"
---

# Design System: Rinde Plus

> Fuente normativa: los tokens de [`src/index.css`](src/index.css). Este archivo los resume para la skill `impeccable` y para quien diseñe. Si un valor de acá no coincide con `index.css`, manda `index.css`; actualizá este archivo.

## Overview

La landing sigue a la **Plataforma** (repo `RindePlus`, tema v2: `frontend/src/app/v2-theme.css` y `docs/design/lenguaje-visual-v2.md`): sus neutros gris pizarra, Inter en todo, controles de 10 px y contenedores de 12 px, tarjetas con borde y sin sombra, sin degradés, y su modo oscuro tipo GitHub. Lo que la landing no toma es el verde de acción de la Plataforma: acá la marca es el **azul** del logo (con el **marino** en las bandas) y los detalles toman el **amarillo**.

La página se lee como un buen informe agronómico: papel neutro, tinta oscura, datos precisos y color sólo donde significa algo. Es sobria y de densidad media. Se evitan los recursos de landing generada:
- títulos con degradé;
- etiquetas en mayúsculas de colores;
- desenfoques al aparecer;
- pulsos y animaciones infinitas.

## Colors

### Marca
- **Azul marino** (#0f2747): el lugar del verde bosque de VigIA. Fondo del footer. En oscuro, como fondo pasa a #0f1a2e.
- **Azul** (#1a62e2) y **amarillo** (#f2cd00): los dos colores del logo. El amarillo no pasa como texto sobre el fondo claro: va en trazos (la línea de la sección activa del menú), íconos y puntos, o sobre el marino.
- **Acento de interacción** (#1a56cc): enlaces, foco y hover. Es el azul del logo un punto más oscuro, para que pase AA como texto chico. En oscuro, #8fb0ef.

### Con significado (no son de marca)
- **Verde campo** (#3b6e25): el cultivo a salvo, el grano.
- **Agua** (#2a6f73), **ámbar alerta** (#8a5300), **rojo pérdida** (#b3261e), **tierra** (#7a4b26, carbono en el suelo).
- **WhatsApp** (#25d366) con texto oscuro (#0b2e13): el blanco no llega a 3:1.

### Neutros (los de la Plataforma)
- **Fondo** (#f6f8fa) y **superficie** (#ffffff): tarjetas y paneles. Bordes #e2e8f0 (fuerte #cbd5e1).
- **Tinta** (#0f172a): texto principal y botón principal. **Tinta suave** (#475569) y **tenue** (#5b6779): se leen también al sol, en el celular.
- **Sobre el marino:** texto blanco y secundarios blancos translúcidos que pasan AA.
- **Oscuro:** el de la Plataforma (GitHub dark): #0d1117 / #161b22, bordes #30363d, texto #e6edf3.

## Typography

- **Títulos y texto:** Inter, como la Plataforma; títulos en 600, en marino (`--rp-marino`). **Marca:** Aileron itálica (`--font-marca`), en los títulos de marca: el h1 de las páginas internas (IA, Herramientas, Educación, en azul), «Hablemos de tus lotes» y los títulos de sección de la home (Destacados, Impacto, Plataforma, Recursos, Nosotros, Instalar; clase `.rp-titulo-marca`). El del hero va en la misma itálica de la marca pero en bold (Aileron Bold Italic, 700). Los h2 de las páginas internas (/mcp, /tools, /learn) van igual que los de la home: itálica de marca, en marino, sin bajada.
- **Aire entre secciones:** uno solo, `--pad-seccion` (64 → 112 px).
- **Escala de títulos (tokens en `index.css`):** página `--titulo-pagina` (40 → 32 px en celular; también «Hablemos de tus lotes». Con 48 se veían demasiado grandes; las aperturas de Herramientas y Educación van sin bajada), sección `--titulo-seccion` (36 → 30), grupo dentro de una página `--titulo-grupo` (30 → 24), bajada `--bajada` (18 px, en el gris secundario, 12 px debajo del título). En la home sólo llevan bajada Destacados, Impacto y «Hablemos de tus lotes»; las demás secciones, sólo el título.
- **Rótulo de sección:** arriba del título de las secciones claras de la home (Plataforma, Recursos, Nosotros, Instalar), el nombre que la sección tiene en el header (`RotuloSeccion.jsx`, `.rp-rotulo-seccion`): 14 px, 600, mayúsculas con 0,08em, en azul, sin líneas a los costados. Las bandas azules, Destacados y VigIA no lo llevan (VigIA ya tiene su logo al lado del título). El hero de la home es la excepción: Aileron Bold Italic (700), su tamaño se ajusta al ancho de la columna y lleva dos colores. Un componente nuevo usa estos tokens, no tamaños sueltos.
- **Alineación:** todos los títulos y bajadas a la izquierda, en escritorio y en celular (el hero también). Sólo las bandas azules (Impacto y «Hablemos de tus lotes») van centradas. **Cifras:** Chivo Mono 500 (indicadores de Impacto), con el separador de miles en la fuente del texto (`.rp-impact__sep`) para que "110.000" no se lea "110 . 000".
- **Carga:** alojadas en `public/fonts/` (`@font-face` en `index.css`), variables, sólo latin y latin-ext; Inter latin se precarga en `src/layouts/BaseLayout.astro`. Sin Google Fonts. IBM Plex Sans queda en `public/fonts/` sólo para `scripts/og/generar.py`.
- **Escalas:** `--text-*` con su `--leading-*`, `--space-*` y `--ease-fluid` / `--dur-*`, las mismas de VigIA.

## Components

> Decisiones del estilo editorial de la home (fotos, radios, grillas, espacios, celular, texto) y lo que falta llevar a /mcp, /tools y /learn: [`doc/ESTILO_EDITORIAL.md`](doc/ESTILO_EDITORIAL.md).

- **Header:** a la izquierda las secciones de la home, directas y en el orden de la página (Impacto, Plataforma, Recursos, Contacto, Nosotros, Instalar), con la que se está leyendo marcada con una línea debajo (azul en claro, amarillo en oscuro); el logo al centro; a la derecha tema, idioma e Ingresar. Si las secciones no entran antes del logo, un ⋮ las abre en un panel. Vidrio con una línea fina; se oculta al bajar un tramo sostenido (120 px) y vuelve al subir: con **un giro de la rueda** del mouse (un evento grande y aislado) o, en un pad, con 120 px sostenidos. En celular: ☰ | logo | ingresar, y el drawer con **la misma lista**, sin grupos ni subsecciones, alineada con la X; debajo, tema, idioma y WhatsApp. Las páginas internas (IA, Herramientas, Educación) se enlazan desde sus secciones, no desde el header.
- **Las secciones de las páginas internas no van en el header** sino en la **barra de secciones** (`SubNav.jsx`, a lo Slack o Google): una píldora flotante que aparece al dejar atrás la apertura (`#top`), se acomoda debajo del header (o arriba de todo cuando se oculta) y marca la sección actual. La home no la usa: sus secciones son el header.
- **Destacados** (`Destacados.jsx`, `dict.destacados`): lo que queremos que conozca quien lee. **No se presentan como «nuevo»** (se leen en cualquier momento): llevan un rótulo con el tema. El primero va grande debajo del hero, con su dibujo; los que se sumen, en tarjetas chicas debajo.
- **Primera pantalla de la home:** al cargar, sólo el hero; la sección siguiente no asoma hasta bajar un poco. Se cumple hasta 1920×1080; en monitores más altos el tope del hero (880 px, ADR-001) la deja asomar.
- **Chat de ejemplo** (`ChatIa.jsx`): en un marco de líneas finas con las esquinas cruzadas (sin caja redondeada), como un chat cualquiera, sin marca: la pregunta en burbuja, la consulta a Rinde Plus como una línea plegada, la respuesta como texto corrido y la caja para responder. Sin puntos de colores ni tarjetas dentro de la respuesta.
- **Botón principal:** el azul de la marca (como Ingresar) o tinta sobre papel; 10 px de radio, como `.btn` de la Plataforma.
- **Footer:** banda marino, casi de borde a borde (margen de 24 a 64 px según la ventana), logo en blanco, redes en círculos con borde y, abajo, el copyright y los créditos de las fotos de campo.
- **Íconos:** en el mismo renglón que el título, sin recuadro (como en Nosotros), y no en todas partes: donde la lista se entiende sin ellos (Seguridad en la página de la IA, Nuestros compromisos) van renglones sin ícono. Lo que no es una secuencia no lleva números ni colores por categoría (el índice de Educación es una lista de enlaces).
- **La plataforma a la vista (a lo Notion):** piezas chicas de la interfaz de Rinde Plus hechas en HTML (`PlataformaUI.jsx`): la ventana con `cloud.rindeplus.com`, el medidor de agua útil, las alertas con el semáforo, el aviso de WhatsApp, el mapa NDVI, el resumen de fertilización, el tablero de lotes. Copian la plataforma real (rótulos, colores del semáforo, formato del aviso); los datos son de ejemplo. Se arman por partes al aparecer o al elegirse, y con movimiento reducido se ven armadas. Son lo único, junto con los paneles, que lleva sombra: flotan.
- **Fotos de campo reales** (`FotoCampo.jsx`, `src/data/fotos.js`, Wikimedia Commons con créditos al pie del footer): de fondo a todo el ancho con un velo marino en Impacto (lotes de la pampa desde el avión: muchas hectáreas) y en «Hablemos de tus lotes» (soja). Cada foto tiene que mostrar lo que dice su texto. Nada de fotos a media pantalla ni detrás de un componente (Destacados va sin foto): las fotos van de fondo a todo el ancho de una banda o, en VigIA, de fondo en cada punto: baldosas con esquinas rectas separadas por la grilla, la foto oscurecida con un velo marino y el título y la línea en blanco abajo, sin hover (no son enlaces). Fotos: maíz en directa y pulverizadora (de la landing de VigIA) y maíz con estrés por sequía.
- **Radios con mesura:** esquinas rectas en el mosaico (grilla de líneas); esquinas rectas también en las tarjetas de Instalar (con su árbol de pasos); 10 px en botones; 12 px sólo en las piezas de la plataforma y los paneles. Nada de tarjetas «burbuja».
- **Fondos (historial):** el mosaico de herramientas usaba un tono suave por tarjeta; desde 2026-12-07 van pegadas, en tres tonos apagados (gris azulado, arena y verde gris) sin que dos vecinas repitan tono (reparto por ancho en `Mosaico.css`), con las líneas en el borde fuerte, separadas por la grilla de líneas finas de la home (como Impacto y VigIA, con las marcas de corte afuera), con 32 px de relleno y del alto de su contenido; las columnas más cortas reparten el aire que les sobra, 35 % arriba y 65 % abajo, así arrancan y terminan a distinta altura (apenas arriba, más abajo) y las líneas entre tarjetas quedan escalonadas (el orden de las tarjetas del centro está elegido para eso); en tablet, dos columnas (una por mitad) con la misma regla; el rótulo en mayúsculas chicas y sin la barra del navegador en cada pieza. Al pasar el mouse, un punto más oscuro. Sólo tonos del lote y de la marca: azul, verde campo, amarillo, celeste (agua), naranja (alerta, como en el mapa del lote) y tierra (suelo); nada de violeta ni rosa. «Por qué Rinde Plus» va a sangre sobre fotos de campo, sin marco: nada de cajas redondeadas por todos lados. Nunca saturados, y con su versión oscura.
- **Movimiento al bajar:** los bloques entran (`.rp-reveal`) y los grupos de piezas entran escalonados (`.rp-reveal-hijos`, cada hijo con `--i`). Los carruseles avanzan solos sólo con la sección a la vista, con una barra que muestra cuánto falta; las fotos tienen un acercamiento lento mientras están activas.
- **Tonos por todo el sitio:** el mosaico usa tres tonos apagados (gris azulado, arena y verde gris). Las bandas de borde a borde usan los tonos de los grupos de Herramientas, con más contraste entre sí: en Educación, la primera lección va sin tono (con una línea fina debajo del título, como el primer grupo de Herramientas) y las demás en tierra, verde y amarillo, en rueda, con el dibujo sin caja sobre la banda. En Rinde Plus en tu IA, las preguntas son burbujas de chat en el azul suave, como la pregunta del chat.
- **Tarjetas sueltas de un solo color:** fuera del mosaico y de Herramientas, las tarjetas que van juntas no mezclan tonos: son blancas (Nosotros, Uso de la plataforma).
- **Nosotros:** fotos circulares sin aro ni ícono de disciplina, todas en blanco y negro; al pasar el mouse por la persona, la foto toma su color.
- **Saltos a una sección:** todos pasan por `src/scripts/irA.js` (menús del header, cajón del celular, barra de secciones, llegada con #ancla, atrás/adelante): el header queda a la vista y el título de la sección (o su rótulo, o un `[data-ancla]`) a 32 px debajo de la barra. No usar `scrollIntoView` ni depender de `scroll-margin` para esto.
- **Hero sin botones:** sólo «Ver la plataforma», como enlace de texto azul con chevron hacia abajo (el mismo estilo que «Ver todas las herramientas»). El contacto queda en la sección «Hablemos de tus lotes».
- **Carruseles sin flechas sobre la imagen:** en «Por qué Rinde Plus» la lista de puntos es el índice.
- **Footer:** un tono más oscuro que la banda «Hablemos de tus lotes», con una línea arriba, en todas las páginas.
- **El contacto cierra todas las páginas:** «Hablemos de tus lotes» va siempre al final, justo antes del footer.
- **Tarjetas:** superficie, borde de 1 px, 12 px de radio, **sin sombra**; si se puede tocar, al pasar el mouse cambia el borde. Sólo lo que flota (paneles, menús, la barra de secciones) lleva sombra (`--gh-shadow-overlay`).

### Lote del hero (Signature Component)
- **Qué es:** un lote real de 89 ha del centro de Córdoba visto desde el satélite (imagen de Esri / Vantor), nítido, sobre la misma foto de fondo con un velo (muchas hectáreas, una remarcada). Se elige con `HERO_MODO` en `src/data/hero.js`: `'satelital'` (el de ahora, `HeroSatelital.jsx`) o `'lote'` (el dibujado en SVG sobre el mosaico de lotes, `LoteMap.jsx`). Con `pnpm dev` se fuerza con `?hero=lote` o `?hero=satelital`.
- **La foto:** de fondo en una banda con cortes rectos, sin difuminados: en escritorio todo el hero (texto, lote y clientes encima); en celular y tablet, desde debajo del texto. Velo parejo del color de la página: 60 % en claro y 55 % en oscuro en escritorio (el mínimo con el que el título, la bajada y el enlace pasan AA; la bajada va en la tinta principal y, en claro, el enlace en el azul de hover), 40 % en celular. Del lado del texto la foto no alcanza: se completa con la misma foto espejada. La foto está ajustada (`scripts/hero-satelital/satelital.py`): el maíz se ve estresado donde el vigor es bajo (ambiente BAJA) y el campo, un poco más verde. La de `src/assets/lote-demo/` no se toca.
- **Atribución:** «© Esri, Vantor, Earthstar Geographics», en la esquina de abajo a la derecha de la banda, sin recuadro. Esri la pide como texto cerca de la imagen: no puede ir al footer.
- **En celular** la notificación va arriba del lote, no encima.
- **Instalar** lleva la misma foto (la esquina de los pivotes) con el velo al 76 % en claro, con `HERO_MODO = 'satelital'`; con `'lote'`, el mosaico dibujado.
- **Escenas:** cada tanto pasa un momento de la campaña (planificar, preparar, fertilizar, acompañar con una condición de clima, cerrar), Rinde Plus lo analiza (un barrido azul) y responde con una notificación. Una por vez, con calma entre medio; el viento cruza en la calma, sin respuesta. Todo en [`doc/ANIMACION_LOTE.md`](doc/ANIMACION_LOTE.md).

## Pantallas grandes

Decisión completa en [`doc/ADR-001-pantallas-grandes.md`](doc/ADR-001-pantallas-grandes.md).

- **Alto:** ninguna sección mide `100vh`/`100svh`. El hero es la excepción, con tope: `min(100svh, 880px)`. Las bandas con `min-height` llevan un tope en px.
- **Escalones por ancho de ventana** (`min-width`), no por resolución, porque el escalado de Windows cambia el ancho que recibe la página:
  - Desde 1800 px: `html` a 17 px, `--ancho-contenido` 1240, `--ancho-amplio` 1400.
  - Desde 2300 px: `html` a 18 px, 1320 y 1480.
  - Por debajo de 1800: 16 px, 1160 y 1320.
- **Unidades:** el texto va en rem y los espaciados en px, así crece el texto sin inflar el aire entre secciones.
- **Anchos:** los contenedores de página usan los tokens `--ancho-contenido` y `--ancho-amplio`. Las columnas de texto y los bloques internos van en rem.
- **Lo que va en px y acompaña al texto** (logo, botones e íconos del header) usa `--header-*`, que crece en los mismos escalones.
- **Título del hero:** con tope en rem. Antes de ensanchar una columna, medir cuántos renglones ocupa el título: con menos renglones, el bloque queda más bajo.

**Regla para agentes:** cada cambio de alto, ancho o espaciado se verifica en 1366×768, 1536×864, 1920×1080, 2560×1440, 2560×1080 y 390×844 antes de darlo por terminado. En cada tamaño se revisa:
- que no haya scroll lateral;
- el aire arriba y abajo de cada sección, marcando lo que pase de ~120 px sin motivo;
- los anchos máximos;
- los tamaños de título y texto.

Se comparan las medidas antes y después, y se confirma que 1366 y 390 no cambiaron sin querer. Se sacan capturas del hero en 1366, 1920 y 2560, en claro y oscuro. Al final, `pnpm validate`. El modo dispositivo sirve para las proporciones; el tamaño físico del texto se juzga en un monitor real.

## Do's and Don'ts

### Do:
- **Do** usar los tokens de `index.css`, sin hex sueltos en los componentes.
- **Do** dar a cada color su significado: azul y amarillo son la marca; verde, ámbar, rojo y tierra dicen algo del cultivo.
- **Do** animar sólo opacidad y transform, con `var(--ease-fluid)`, con alternativa para `prefers-reduced-motion`.
- **Do** verificar en celular (390 px) y escritorio, claro y oscuro, con `playwright-cli` (`npx -y @playwright/cli@0.1.22`).

### Don't:
- **Don't** usar el verde bosque de VigIA, el verde de acción de la Plataforma (#018c34) ni azules de librería (#0969da y similares).
- **Don't** sumar páginas al header: el header son las secciones de la home; una página nueva se enlaza desde su sección y sus partes van en la barra de secciones.
- **Don't** usar degradés en el texto, pulsos ni animaciones infinitas.
- **Don't** poner amarillo como texto sobre el fondo claro.

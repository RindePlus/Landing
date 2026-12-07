# Estilo editorial: decisiones de diseño (2026-12-07)

> Lo que se decidió al rediseñar la home (branch `feat/home-estilo-editorial`) para que se vea más profesional, a lo Squarespace. Sirve de guía para llevar el mismo criterio a las páginas internas (/mcp, /tools, /learn). Los tokens y el resto del sistema siguen en [`DESIGN.md`](../DESIGN.md); si algo de acá contradice a `DESIGN.md`, se actualiza `DESIGN.md`.

## Principios

1. **No cambiar contenido para cambiar el estilo.** Se tocan formas, espacios, imágenes y orden visual; los textos sólo se tocan cuando el problema es de tono (ver «Texto»).
2. **Un solo lenguaje en toda la página:** fondo liso, **grilla de líneas finas** (con las marcas de corte afuera) y, como mucho, **una banda con foto**. Nada de mezclar tarjetas pastel, cajas translúcidas, burbujas y grillas en la misma página.
3. **Menos radio.** El border-radius por todos lados se lee como página hecha con IA.
4. **Cada imagen tiene que mostrar lo que dice su texto.** Si no hay una que coincida, va sin imagen.

## Fotos

- **Sí:** de fondo a todo el ancho de una banda, con el velo marino (`FotoBanda`, `FotoCampo.css`): Impacto y «Hablemos de tus lotes». Y como fondo de una baldosa, oscurecida, con el texto en blanco encima (las tres de VigIA, separadas por un espacio).
- **No:** fotos a media pantalla, fotos al costado de un bloque de texto ni fotos detrás de un componente (el chat de la IA, por ejemplo): lo descentran. Se probó y se descartó.
- **Contenido:** revisar que la foto muestre lo del texto (el estrés de VigIA es un maizal con sequía, no una tormenta ni un cultivo sano).
- **Velo:** marino, más denso donde va el texto; el blanco tiene que pasar AA sobre cualquier parte de la foto.
- **Licencias y créditos:** sólo fotos con licencia libre (Wikimedia Commons, CC BY / CC BY-SA). Autor, licencia y enlace en `src/data/fotos.js` y el título en `dict.credits.photos` (es/en/pt), en el mismo orden; el footer los muestra en un renglón.
- **Tamaños:** dos versiones en webp, la grande (2000–2400 px) y una de 1200 px, con `srcset`.

## Radios

| Qué | Radio |
|---|---|
| Fotos, baldosas de foto, mosaico de piezas | 0 (esquinas rectas) |
| Tarjetas sueltas (Instalar) | 0 (esquinas rectas; los pasos siguen con el árbol de líneas, que el usuario prefirió a una lista numerada) |
| Botones | 10 px |
| El chat de la IA (home y /mcp) | 0: marco de líneas finas con las esquinas cruzadas, como Impacto (la caja de «Responder…» sigue redonda) |
| Piezas de la plataforma, paneles, menús | 12 px (copian la app) |

## Grillas y tarjetas

- **Grilla de líneas** para agrupar cosas (Impacto, mosaico de Plataforma, Seguridad de /mcp, el marco del chat): líneas de 1 px y las de afuera pasándose 12 px (`--sobra`). **Sin abusar:** dos secciones seguidas no la repiten; las baldosas con foto de VigIA, que van justo después del mosaico, se separan con un espacio (16 px; 12 px en el celular), sin líneas.
- **Masonry con aire repartido:** en el mosaico, las columnas cortas reparten lo que les sobra (35 % arriba, 65 % abajo) para que las líneas queden escalonadas sin dejar aire vacío adentro de las tarjetas. En tablet, dos columnas con la misma regla; en el celular, una.
- **Títulos alineados entre celdas vecinas** (subgrid) cuando van en fila, como las baldosas de VigIA.
- **Tres tonos, sin repetir entre vecinas:** en el mosaico las tarjetas usan tres tonos apagados de la misma claridad (gris azulado #eef2f8, arena #f3f0e9 y verde gris #ebf3ee; en oscuro #151b24, #1d1b16, #141d19), repartidos para que ninguna toque a otra del mismo tono (arriba, abajo o en la columna de al lado). Como los vecinos cambian con el ancho, hay un reparto por ancho en `Mosaico.css` (cuatro columnas; dos anchas y celular; dos angostas, hasta 800 px), con cada tarjeta numerada en el orden de la página (`--n0` a `--n8`). Si se agregan, quitan o reordenan tarjetas, hay que recalcular el reparto y verificarlo en varios anchos. Seis tonos por tema tapaban las líneas: se descartaron. Las líneas van en el borde fuerte y por encima de las tarjetas (`z-index`, porque la animación de entrada las pinta encima).
- **Sin la barra del navegador** (`cloud.rindeplus.com`) cuando hay varias piezas juntas: con una se entiende; repetida, ensucia.
- Los rótulos de las tarjetas del mosaico van en mayúsculas chicas (12 px, 0,08em).

## Espacios

- Un solo aire arriba y abajo de cada sección: `--pad-seccion` (64 → 112 px). Entre dos secciones del mismo fondo que van juntas (Plataforma → VigIA), sin línea y con un solo `--pad-seccion` entre las dos.
- Relleno de las celdas de grilla: 32 px en escritorio y 24 px en el celular; las piezas no tocan las líneas.
- Footer casi de borde a borde (margen de 24 a 64 px) y con aire arriba y abajo.

## Celular

- Logos de marca que acompañan a una sección (VigIA) van **arriba de todo**, y entonces el rótulo de la sección no se repite.
- Nada de acordeones para esconder piezas: la idea es que se vean. Si una sección queda muy larga, se achican las piezas (zoom 0,7) antes que esconderlas.

## Personas

- Fotos circulares, sin aro de color ni íconos encima, **en blanco y negro**; toman su color al pasar el mouse por la persona.

## Logos de clientes

- El alto de cada logo sale de su proporción (misma superficie aproximada), entre 34 y 64 px, en gris al 60 %; el color aparece al pasar el mouse.

## Texto

- Enlaces y llamados de texto con **frases nominales**, no infinitivos: «Cómo funciona», «Todas las herramientas», «Más sobre VigIA BioEstrés», «Más detalle», «Fuente». Excepciones que se conservan: «Ver la plataforma», «Ingresar para verlos», «Ver Educación», el botón «Ingresar», los aria-label y el «Ver detalle» del mock de WhatsApp.
- Sin negritas de énfasis en las bajadas (el énfasis lo da el título).

## Pendiente en las páginas internas

### /mcp (Rinde Plus en tu IA)
- [ ] Pasar el aire entre secciones a `--pad-seccion`.
- [ ] «Preguntas que puedes hacer»: hoy son burbujas azules sueltas; revisar si van en la grilla de líneas (una por celda) o como lista con líneas finas.
- [ ] «De la consulta a la carga» y «Cómo conectarla»: unificar en la grilla de líneas con las marcas de corte (Seguridad ya la usa).
- [ ] Revisar radios: el chat ya va con el marco de líneas cruzadas; los bloques de código quedan en 12 px (son piezas); el resto, rectos o 6 px.

### /tools (Herramientas)
- [ ] Los grupos van en bandas teñidas de cuatro colores (beige, verde, amarillo, celeste): en la home se descartaron los tonos por tema; probar un solo tono o bandas alternadas con el fondo, y sin radio.
- [ ] Sacar la barra del navegador de las piezas, como en el mosaico.
- [ ] Pasar el aire entre secciones a `--pad-seccion`.

### /learn (Educación)
- [ ] Los dibujos de cada ficha van en cajas redondeadas con un tinte pastel por momento de la campaña: pasar a esquinas rectas (o 6 px) y revisar si el tinte se queda o va un fondo neutro.
- [ ] Las fichas alternan dibujo a la izquierda y a la derecha: está bien (no son fotos), pero revisar que no se lea como «media pantalla».
- [ ] Bibliografía: ya usa «Fuente»; revisar el espacio entre entradas y alinearla con la grilla.
- [ ] Pasar el aire entre secciones a `--pad-seccion`.

### Todas
- [ ] Revisar en escritorio, tablet (768–1100) y celular (390), y en modo oscuro.
- [ ] Revisar que ninguna imagen nueva vaya a media pantalla ni detrás de un componente.

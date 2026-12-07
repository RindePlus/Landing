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

- Logos de marca que acompañan a una sección (VigIA) van **arriba de todo**.
- VigIA va **sin el rótulo «VIGIA»** en ningún ancho (2026-12-07, a pedido del usuario): el logo ya nombra la sección.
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
- [x] ~~Pasar el aire entre secciones a `--pad-seccion`.~~ Los bloques y el cierre de la apertura (la del chat) usan `--pad-seccion`; se mantiene la alternancia de banda blanca y fondo gris.
- [x] ~~«Preguntas que puedes hacer»: burbujas azules sueltas.~~ **Se quedan las burbujas** (dos columnas desparejas; en el celular, alternadas de lado): se probó la grilla de líneas, una pregunta por celda, y el usuario prefirió las burbujas. No volver a proponer la grilla acá. Título: «Preguntas de ejemplo» (en/pt igual), sin el verbo en segunda persona.
- [x] ~~«De la consulta a la carga» y «Cómo conectarla»: unificar en la grilla de líneas.~~ No se unificaron en la grilla: con «Cómo conectarla» y Seguridad, quedaban tres grillas seguidas. Quedó: **burbujas** (Preguntas) → **renglones con líneas** (De la consulta a la carga, como estaba) → **recorrido** (Cómo conectarla) → **grilla** (Seguridad, la única de la página).
- [x] ~~«Cómo conectarla»~~ es un recorrido como el de «Uso de la plataforma» en la home, en una fila y centrado como en la home: cada punto numerado centrado sobre su texto (y la dirección para copiar, al ancho de su contenido, centrada debajo), con la línea pasando por detrás de centro a centro (sin cortes alrededor de cada punto), que se dibuja al entrar; antes del 1 entra punteada y después del 3 sale punteada, desvaneciéndose, como el 1 y el 6 de la home. En tablet angosta y celular (hasta 820 px), uno debajo del otro con la línea bajando por detrás y sin punta, como en la home. Resuelve el paso 03 que en tablet quedaba solo en una grilla de dos columnas.
- [x] Seguridad: «Vence a los 30 días» pasó a «El permiso dura 30 días» (en: «The permission lasts 30 days»; pt: «A permissão dura 30 dias»), que retoma el permiso de «Sin compartir la contraseña».
- [x] ~~Revisar radios.~~ Las burbujas de las preguntas conservan su forma de burbuja (es un chat); el resto, recto (chat con su marco, grilla); el campo para copiar la dirección sigue en 10 px (es un control). El azul del botón «Copiar» (#1a56cc) es el mismo, escrito igual, de Ingresar y los botones primarios: se deja.

### /tools (Herramientas)
- [x] ~~Los grupos van en bandas teñidas de cuatro colores: probar un solo tono.~~ **Se quedan los cuatro colores** (tierra, verde, amarillo, azul; el primero sin tono con una línea debajo del título): el contraste entre bandas es lo que ordena la página, y son los mismos que se eligieron para /learn.
- [x] ~~Sacar la barra del navegador de las piezas.~~ Fuera, como en el mosaico.
- [x] ~~Pasar el aire entre secciones a `--pad-seccion`.~~ Cada banda usa `--pad-seccion` (en el celular, hasta 600 px, sigue en 48 px).
- [x] El título de cada grupo va solo arriba y, debajo, la pieza y la grilla de líneas en la misma fila, **la grilla centrada con la pieza** (antes iba centrada con título + pieza; se probó alinearla con el título y quedaba corrida hacia arriba cuando la pieza es alta). Las líneas se pasan 12 px como en el resto del sitio (eran 16).
- [x] En el celular las piezas van achicadas (zoom 0,8): antes de la lista ocupaban casi una pantalla.
- **Excepción aceptada:** las cinco bandas llevan la grilla de líneas, una seguida de la otra. No rompe la regla de «nunca en dos secciones seguidas» porque cada banda tiene su color y no se lee como repetición. No «arreglarla».

### /learn (Educación)
- [x] ~~Los dibujos en cajas redondeadas con un tinte pastel por momento de la campaña.~~ **Los dibujos van sin caja** y el color va en **la banda de la ficha**, de borde a borde, como los grupos de /tools: la primera ficha, sin tono, sobre el mismo fondo que el título y separada por una línea fina al ancho del contenido; las demás, con los tonos de los grupos de /tools (tierra #f3ede3, verde #e6f4ea, amarillo #fef7e0; en oscuro #29241c, #13291c, #2b2513) en rueda, así dos seguidas nunca repiten. «De dónde sale la información» cierra en la banda blanca. Historial: se probó el tono en una caja recta detrás del dibujo (el usuario prefirió teñir la sección) y después los tres tonos del mosaico de la home (gris azulado, arena, verde gris), que para bandas enteras tenían **poco contraste** entre sí: para bandas, los de /tools. El tinte por momento de la campaña se sacó. Las fichas entran con `.rp-reveal-hijos` (se mueven el texto y el dibujo, no la banda).
- [x] ~~Las fichas alternan dibujo a la izquierda y a la derecha.~~ Se queda: son diagramas en su caja, al alto del texto; no se leen como «media pantalla».
- [x] ~~Bibliografía.~~ El trabajo propio (tres puntos) va en la grilla de líneas, tres celdas desde tablet y renglones en el celular; la bibliografía, debajo y sin otra línea, **en una sola columna** (se probaron dos y el usuario prefirió una), con el mismo aire entre entradas (16 px) y una línea fina arriba de cada una. «Fuente» y los enlaces a los conceptos, igual.
- [x] ~~Pasar el aire entre secciones a `--pad-seccion`.~~ Cada ficha y «De dónde sale la información» usan `--pad-seccion` (cada ficha es una banda de su tono).
- [x] Etiquetas del dibujo de Ambientes en mayúsculas: ALTA / MEDIA / BAJA (en: HIGH / MEDIUM / LOW; pt: ALTA / MÉDIA / BAIXA). El texto de «Qué tener en cuenta» («un rinde bajo en el ambiente bajo») quedó como estaba.

### Todas
- [ ] Revisar en escritorio, tablet (768–1100) y celular (390), y en modo oscuro.
- [ ] Revisar que ninguna imagen nueva vaya a media pantalla ni detrás de un componente.

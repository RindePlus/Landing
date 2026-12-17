import { LuShare } from 'react-icons/lu';
import paginasBase from './paginas.es';
import producto from './producto.es';
import piezas from './ui.es';
import { APP_URL } from '../../data/links';

// Nosotros y Educación (./paginas.es.js); IA, Herramientas, Uso y
// Novedades (./producto.es.js).
const paginas = { ...paginasBase, ...producto };

// Enlace a la plataforma en los pasos de instalación: se toca y se abre.
const APP = (
  <a className="rp-install__link" href={APP_URL}>
    cloud.rindeplus.com
  </a>
);

// Español latam con base argentina y tono neutro: sin verbos en segunda
// persona (ahí se separan vos y tú), con posesivos tu/tus que sirven para
// ambos. Infinitivo, impersonal o primera del plural. Sin preguntas en los
// títulos. Solo se cuenta lo que la plataforma hace hoy.

const es = {
  // Piezas de la plataforma y mosaico de la home (ui.*.js).
  ...piezas,
  // Nosotros y Educación (./paginas.es.js).
  paginas,

  meta: {
    title: 'Rinde Plus · Inteligencia agronómica para cada lote',
    description:
      'Rinde Plus integra el clima, el suelo, los ambientes y la historia de cada lote y los convierte en decisiones: qué hacer, cuándo y si conviene.',
  },

  whatsapp: {
    message: 'Hola, quiero más información sobre Rinde Plus',
    cta: 'Hablemos por WhatsApp',
  },

  header: {
    openMenu: 'Abrir menú',
    nav: {
      producto: 'Producto',
      herramientas: 'Herramientas',
      recursos: 'Recursos',
      about: 'Nosotros',
      contact: 'Contacto',
    },
    // Paneles de los menús del header (Header.jsx). Cada entrada lleva a un
    // lugar distinto y ninguna se repite. Producto: qué es Rinde Plus (la IA
    // y lo que está en la página principal, con ese rótulo). Herramientas:
    // los grupos con todas sus herramientas. Recursos: las páginas para
    // aprender y partes de ellas. Contacto: los canales, sin salir de la
    // página.
    paneles: {
      producto: {
        // Va a la izquierda, en el orden de la página principal.
        inicio: {
          titulo: 'Inicio',
          items: {
            impacto: { titulo: 'Impacto', texto: 'Hectáreas, grano y carbono de la última campaña.' },
            plataforma: { titulo: 'Plataforma', texto: 'Las herramientas de cada lote, del plan al cierre.' },
          },
        },
        ia: { titulo: 'Rinde Plus en tu IA', texto: 'Tus lotes en Claude, ChatGPT y Gemini, con un conector MCP.', cta: 'Cómo funciona' },
      },
      herramientas: { ver: 'Todas las herramientas' },
      recursos: {
        guia: { titulo: 'Uso de la plataforma', instalar: 'La app en el celular' },
        educacion: { titulo: 'Educación' },
      },
      contacto: { oficina: 'Oficina', copiar: 'Copiar el mail', copiado: 'Copiado', escribir: 'Escribir un mail' },
    },
    // Barra de secciones (SubNav.jsx): aparece al bajar de la apertura.
    subnav: 'Secciones de esta página',
    secciones: {
      impacto: 'Impacto',
      plataforma: 'Plataforma',
      vigia: 'VigIA',
      recursos: 'Recursos',
      instalar: 'Instalar',
      nosotros: 'Nosotros',
      contacto: 'Contacto',
    },
    // Páginas sueltas al pie del menú (Header.jsx).
    paginas: { titulo: 'Páginas', mcp: 'Conector MCP', educacion: 'Educación' },
    themeDark: 'Modo oscuro',
    themeLight: 'Modo claro',
    themeSwitchAria: 'Cambiar entre modo claro y oscuro',
    toLight: 'Activar modo claro',
    toDark: 'Activar modo oscuro',
    login: 'Ingresar',
    loginLong: 'Ingresar a la plataforma',
    language: 'Idioma',
    logoAlt: 'Rinde Plus',
  },

  // Destacados de la home: lo que queremos que conozca quien lee (no «lo
  // nuevo»: se lee en cualquier momento). Hoy es uno, la conexión con la
  // IA; para sumar otro se agrega un elemento a `items` (y su dibujo en
  // Destacados.jsx, o ninguno). El primero va grande debajo del hero.
  destacados: {
    titulo: 'Destacados',
    items: [
      {
        id: 'ia',
        pagina: 'ia',
        titulo: 'Rinde Plus también responde desde tu IA',
        texto: 'La IA de todos los días consulta las alertas, el clima y las campañas de cada lote, y carga datos con confirmación.',
        compatibles: { aria: 'Funciona con', mas: 'y más' },
        cta: 'Cómo funciona',
        visual: 'chat',
      },
    ],
  },

  // Conversación de ejemplo (dibujo del destacado, del panel Producto y de
  // la página de la IA): como se ve un chat cualquiera, sin marca.
  chatIa: {
    titulo: 'Tu asistente de IA',
    conectado: 'Rinde Plus conectado',
    aria: 'Ejemplo de conversación con una IA conectada a Rinde Plus',
    pregunta: '¿Qué lotes tienen alerta de estrés hídrico esta semana?',
    herramienta: 'Consultó Rinde Plus',
    respuesta: 'Dos lotes de La Esperanza están en alerta:',
    lotes: [
      { nombre: 'Lote 14 (soja)', texto: 'agua útil en 48 %, debajo del umbral de la etapa.' },
      { nombre: 'Lote 9 (maíz)', texto: '55 %, cerca del umbral.' },
    ],
    cierre: 'El pronóstico no trae lluvia hasta el jueves. ¿Cargo el riego del Lote 14?',
    composer: 'Responder…',
    enviar: 'Enviar',
  },

  // Sección VigIA de la home (Vigia.jsx), entre Plataforma y Recursos: el
  // nivel de estrés y lo que pide, sin contar cómo se calcula. Solo
  // logo, texto y el acceso a la landing de VigIA BioEstrés. Sin
  // «inteligencia artificial», satélite ni NDVI: «VigIA» es solo la marca.
  vigia: {
    titulo: 'El nivel de estrés de cada lote, todos los días',
    texto: 'VigIA combina el balance hídrico con el déficit de presión de vapor (DPV) para estimar con precisión el estrés del cultivo.',
    puntos: [
      { titulo: 'Monitoreo diario', texto: 'Cada ambiente del lote, actualizado todos los días con el último pronóstico del clima.' },
      { titulo: 'Nivel de estrés', texto: 'Sin estrés, leve, moderado o alto, según el agua útil y el DPV.' },
      { titulo: 'Recomendaciones accionables', texto: 'Aplicar un bioinsumo, regar si el lote tiene riego o monitorear enfermedades si hay riesgo fúngico.' },
    ],
    cta: 'Más sobre VigIA BioEstrés',
    ctaAria: 'Más sobre VigIA BioEstrés (se abre en otra pestaña)',
  },

  hero: {
    titleA: 'Inteligencia agronómica',
    titleB: 'para cada lote',
    subtitle: (
      <>
        Rinde Plus integra el clima, el suelo, los ambientes y la historia de
        cada lote y los convierte en decisiones.
      </>
    ),
    ctaCampaign: 'Ver la plataforma',
    mapAria: 'Lote dibujado con su mapa de vigor por ambientes, surcos de siembra y curvas de nivel',
    // Hero con la foto satelital (HERO_MODO = 'satelital', HeroSatelital.jsx).
    // La atribución de Esri va como texto cerca de la imagen: lo mínimo que
    // piden sus términos de mapas estáticos (Esri y sus proveedores).
    satelital: {
      aria: 'Imagen satelital de un lote de 89 ha en el centro de Córdoba, rodeado de otros lotes, con sus capas de ambientes, NDVI, humedad y rinde',
      credito: '© Esri, Vantor, Earthstar Geographics',
    },
    // Notificaciones de las escenas del lote del hero (doc/ANIMACION_LOTE.md):
    // una por momento de la campaña; Acompañar tiene una por clima. Como las
    // de la app: título y un dato concreto.
    avisoApp: { lote: 'Lote 7', ahora: 'ahora' },
    // Rótulos de los tres ambientes (escena Planificar).
    ambientes: { alto: 'ALTA', medio: 'MEDIA', bajo: 'BAJA' },
    avisos: {
      planificar: { titulo: 'Ambientes listos', texto: 'Rinde potencial de 8,6 a 10,4 t/ha según ambiente.' },
      preparar: { titulo: 'Análisis de suelo', texto: '9 muestras interpretadas, 3 por ambiente.' },
      ndvi: { titulo: 'NDVI actualizado', texto: 'Nueva imagen satelital: vigor parejo, más bajo en el ambiente BAJA.' },
      humedad: { titulo: 'Humedad del suelo', texto: 'Agua útil: 68 % en el lote y 52 % en el ambiente BAJA.' },
      sequia: { titulo: 'Alerta hídrica', texto: 'Ambiente BAJA con 32 % de agua útil. Hace falta riego para el rinde objetivo.' },
      calor: { titulo: 'Alerta de calor', texto: 'Máximas de 36 °C el jueves y el viernes, en plena floración.' },
      lluvia: { titulo: 'Alerta sanitaria', texto: '48 mm en dos días: riesgo de enfermedades fúngicas en el ambiente ALTA.' },
      cerrar: { titulo: 'Cierre de campaña', texto: 'Brecha de rinde de 1,1 t/ha en el ambiente BAJA.' },
    },
  },

  trusted: {
    title: 'Confían en nosotros',
  },

  // Sección Impacto. Los números llegan ya formateados en `d` (ver
  // ImpactSection.jsx); acá solo va el texto. "Campaña" es el año agrícola;
  // cada lote en un año es un "ciclo productivo".
  impacto: {
    title: 'Más grano y más captura de CO₂',
    subtitle: (d) => `Números de la campaña ${d.campana} en los lotes que sigue Rinde Plus.`,
    indicadores: {
      hectareas: (d) => `monitoreadas en la última campaña (${d.campana})`,
      grano: () => 'de grano extra por el manejo de brechas',
      carbono: () => 'de CO₂ extra que queda en el suelo',
      suelo: () => 'análisis de suelo interpretados',
    },
    pista: 'Los indicadores con flecha abren el detalle por cultivo',
    cerrar: 'Cerrar detalle',
    cultivos: { maiz: 'Maíz', soja: 'Soja', trigo: 'Trigo', girasol: 'Girasol', otros: 'Otros cultivos' },
    total: 'Total',
    tablas: {
      hectareas: {
        titulo: (d) => `Hectáreas por cultivo, campaña ${d.campana}`,
        columnas: ['Cultivo', 'Hectáreas', 'Parte', 'Rinde promedio (kg/ha)'],
      },
      grano: {
        titulo: (d) => `Grano extra por cultivo, campaña ${d.campana}`,
        columnas: ['Cultivo', 'kg/ha extra', 'Grano extra'],
      },
      carbono: {
        titulo: (d) => `Carbono extra por cultivo (t CO₂), campaña ${d.campana}`,
        columnas: ['Cultivo', 'Fijado', 'Vuelve al suelo', 'Queda estable'],
      },
      suelo: {
        titulo: (d) => `Análisis de suelo por cultivo, campaña ${d.campana}`,
        columnas: ['Cultivo', 'Análisis', 'Parte'],
      },
    },
    pie: {
      linea: (d) => `+${d.historia} ha de datos productivos en ${d.campanas} campañas (${d.desde} a ${d.hasta})`,
    },
  },

  // Nosotros, como sección de la home (Nosotros.jsx): el equipo y los
  // colaboradores externos, cada uno con su institución o empresa.
  equipo: {
    titulo: 'Agronomía y software, un mismo equipo',
    // Pestañas (un grupo a la vez): la del equipo; la otra usa colaboradores.titulo.
    pestana: 'Equipo',
    miembros: [
      { nombre: 'Marcos Flesia', rol: 'Cofundador y CEO', profesion: 'Ing. agrónomo, MSc en Ciencia de Datos', area: 'agro' },
      { nombre: 'Diego Chiaraviglio', rol: 'Cofundador y director científico', profesion: 'Ing. agrónomo, Esp. en Ciencia del Suelo', area: 'agro' },
      { nombre: 'Santiago Quesada', rol: 'Socio y CTO', profesion: 'Ing. en sistemas de información', area: 'sis' },
      { nombre: 'Manuel Frías', rol: 'Desarrollo de software', profesion: 'Ing. en sistemas de información', area: 'sis' },
      { nombre: 'Ángeles Sanz', rol: 'Responsable de producto y clientes', profesion: 'Ingeniera\nagrónoma', area: 'agro' },
      { nombre: 'Tomás Abrate', rol: 'Desarrollo de software', profesion: 'Ing. en sistemas de información', area: 'sis' },
    ],
    colaboradores: {
      titulo: 'Colaboradores externos',
      junto: 'Junto al equipo de',
      miembros: [
        { nombre: 'Marcelo Cantarero', rol: 'Validación teórica y académica', cargo: 'Prof. Cultivos Extensivos', org: 'fca' },
        { nombre: 'Sergio Luque', rol: 'Validación teórica y académica', cargo: 'Prof. Cultivos Extensivos', org: 'fca' },
        { nombre: 'Emiliano Ferace', rol: 'Validación a campo y manejo del suelo', org: 'aas' },
        { nombre: "Juan Dall'Orso", rol: 'Ensayos de insumos y manejo de cultivos', org: 'agroconsultor' },
        { nombre: 'Lucas Andreoni', rol: 'Bioinsumos y agricultura regenerativa', org: 'biored' },
      ],
    },
  },

  cta: {
    title: 'Hablemos de tus lotes',
    vision:
      'Nuestra visión: que cada lote se decida con criterio agronómico, no solo los de quien puede pagarse un equipo técnico.',
    button: 'Hablemos por WhatsApp',
    hint: 'Sin formularios · respuesta del equipo en menos de 24 h',
  },

  install: {
    title: 'Rinde Plus en tu celular',
    ios: {
      name: 'iPhone',
      steps: [
        <>Abrir {APP} en <strong>Safari</strong>.</>,
        <>Tocar <strong>Compartir</strong> <LuShare className="rp-install__inline-icon" aria-hidden="true" />, en la barra de abajo.</>,
        <>Elegir <strong>Agregar a pantalla de inicio</strong>.</>,
        <>Tocar <strong>Agregar</strong> para confirmar.</>,
      ],
    },
    android: {
      name: 'Android',
      steps: [
        <>Abrir {APP} en <strong>Chrome</strong>.</>,
        <>Tocar el menú <strong>⋮</strong> de arriba a la derecha.</>,
        <>Elegir <strong>Instalar app</strong> o <strong>Agregar a pantalla principal</strong>.</>,
        <>Tocar <strong>Instalar</strong> para confirmar.</>,
      ],
    },
  },

  credits: {
    lead: 'Fotos',
    via: 'vía Wikimedia Commons',
    photos: [
      'Lotes de la pampa desde el avión, Murray Foubister',
      'Sembrado de soja en Argentina, Alfonso',
      'Maíz en siembra directa, Tiago Firmino Boaventura',
      'Maíz con estrés por sequía, CraneStation',
      'Pulverizadora sobre soja, United Soybean Board / Soybean Checkoff',
    ],
  },

  footer: {
    email: 'Email',
    emailAria: 'Enviar email a inforindeplus@gmail.com',
    instagram: 'Instagram',
    instagramAria: 'Abrir Instagram de Rinde Plus',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Abrir chat de WhatsApp',
    officeAria: 'Ver ubicación en Google Maps',
    rights: 'Todos los derechos reservados.',
    made: 'Hecho con datos y criterio agronómico',
    legalNav: 'Información legal',
    privacy: 'Política de privacidad',
  },
};

export default es;

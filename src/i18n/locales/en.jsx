import { LuShare } from 'react-icons/lu';
import paginasBase from './paginas.en';
import producto from './producto.en';
import piezas from './ui.en';
import { APP_URL } from '../../data/links';

const paginas = { ...paginasBase, ...producto };

// Enlace a la plataforma en los pasos de instalación: se toca y se abre.
const APP = (
  <a className="rp-install__link" href={APP_URL}>
    cloud.rindeplus.com
  </a>
);

// US English. Same structure and claims as es.jsx: only what the platform
// does today. 'Lote' → field, 'ambiente' → management zone, 'campaña' →
// season. No questions in headings.

const en = {
  // Piezas de la plataforma y mosaico de la home (ui.*.js).
  ...piezas,
  // About and Learn (./paginas.en.js); AI, Tools, Using the platform and
  // What's new (./producto.en.js).
  paginas,

  meta: {
    title: 'Rinde Plus · Agronomic intelligence for every field',
    description:
      'Rinde Plus brings together the weather, soil, management zones and history of every field and turns them into decisions: what to do, when, and whether it pays.',
  },

  whatsapp: {
    message: "Hi, I'd like more information about Rinde Plus",
    cta: "Let's talk on WhatsApp",
  },

  header: {
    openMenu: 'Open menu',
    nav: {
      producto: 'Product',
      herramientas: 'Tools',
      recursos: 'Resources',
      about: 'About',
      contact: 'Contact',
    },
    // Header menu panels (Header.jsx). Every entry goes somewhere different
    // and none repeats. Product: what Rinde Plus is (the AI and what is on
    // the home page, labeled as such). Tools: the groups with all their
    // tools. Resources: the pages to learn and parts of them. Contact: the
    // channels, without leaving the page.
    paneles: {
      producto: {
        // Va a la izquierda, en el orden de la página principal.
        inicio: {
          titulo: 'Home',
          items: {
            impacto: { titulo: 'Impact', texto: 'Hectares, grain and carbon from the latest season.' },
            plataforma: { titulo: 'Platform', texto: 'The tools for each field, from plan to harvest.' },
          },
        },
        ia: { titulo: 'Rinde Plus in your AI', texto: 'Your fields in Claude, ChatGPT and Gemini, with an MCP connector.', cta: 'How it works' },
      },
      herramientas: { ver: 'All tools' },
      recursos: {
        guia: { titulo: 'Using the platform', instalar: 'The app on your phone' },
        educacion: { titulo: 'Learn' },
      },
      contacto: { oficina: 'Office', copiar: 'Copy the email', copiado: 'Copied', escribir: 'Write an email' },
    },
    // Section bar (SubNav.jsx): shows up after scrolling past the hero.
    subnav: 'Sections on this page',
    secciones: {
      impacto: 'Impact',
      plataforma: 'Platform',
      vigia: 'VigIA',
      recursos: 'Resources',
      instalar: 'Install',
      nosotros: 'About',
      contacto: 'Contact',
    },
    // Páginas sueltas al pie del menú (Header.jsx).
    paginas: { titulo: 'Pages', mcp: 'MCP connector', educacion: 'Learn' },
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
    themeSwitchAria: 'Switch between light and dark mode',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    login: 'Log in',
    loginLong: 'Log in to the platform',
    language: 'Language',
    logoAlt: 'Rinde Plus',
  },

  // Home highlights: what we want readers to know about (not "what's new":
  // it can be read at any time). Today there is one, the AI connection; to
  // add another, add an element to `items` (and its illustration in
  // Destacados.jsx, or none). The first one goes large below the hero.
  destacados: {
    titulo: 'Highlights',
    items: [
      {
        id: 'ia',
        pagina: 'ia',
        titulo: 'Rinde Plus also answers from your AI',
        texto: 'The AI used every day checks each field’s alerts, weather and seasons, and logs data with confirmation.',
        compatibles: { aria: 'Works with', mas: 'and more' },
        cta: 'How it works',
        visual: 'chat',
      },
    ],
  },

  // Sample conversation (highlight, Product panel and AI page illustration):
  // how any chat looks, unbranded.
  chatIa: {
    titulo: 'Your AI assistant',
    conectado: 'Rinde Plus connected',
    aria: 'Sample conversation with an AI connected to Rinde Plus',
    pregunta: 'Which fields have a water stress alert this week?',
    herramienta: 'Checked Rinde Plus',
    respuesta: 'Two fields at La Esperanza are on alert:',
    lotes: [
      { nombre: 'Field 14 (soybean)', texto: 'available water at 48%, below the stage threshold.' },
      { nombre: 'Field 9 (corn)', texto: '55%, close to the threshold.' },
    ],
    cierre: 'The forecast shows no rain until Thursday. Should I log irrigation for Field 14?',
    composer: 'Reply…',
    enviar: 'Send',
  },

  // VigIA section of the home page (Vigia.jsx), between Platform and
  // Resources: the stress index and what it calls for, not how it works.
  vigia: {
    titulo: 'The stress level of every field, every day',
    texto: 'VigIA combines the water balance with the vapor pressure deficit (VPD) to estimate crop stress accurately.',
    puntos: [
      { titulo: 'Daily monitoring', texto: 'Every zone of the field, updated daily with the latest weather forecast.' },
      { titulo: 'Stress level', texto: 'No stress, mild, moderate or high, based on available water and VPD.' },
      { titulo: 'Actionable recommendations', texto: 'Apply a biological input, irrigate if the field has irrigation, or scout for diseases when there is fungal risk.' },
    ],
    cta: 'More about VigIA BioEstrés',
    ctaAria: 'More about VigIA BioEstrés (opens in a new tab)',
  },

  hero: {
    titleA: 'Agronomic intelligence',
    titleB: 'for every field',
    subtitle: (
      <>
        Rinde Plus brings together the weather, soil, management zones and
        history of every field and turns them into decisions.
      </>
    ),
    ctaCampaign: 'See the platform',
    mapAria: 'A field drawn with its vigor map by management zone, crop rows and contour lines',
    // Hero con la foto satelital (HERO_MODO = 'satelital', HeroSatelital.jsx).
    // La atribución de Esri va como texto cerca de la imagen: lo mínimo que
    // piden sus términos de mapas estáticos (Esri y sus proveedores).
    satelital: {
      aria: 'Satellite image of an 89 ha field in central Córdoba, Argentina, surrounded by other fields, with its management zone, NDVI, moisture and yield layers',
      credito: '© Esri, Vantor, Earthstar Geographics',
    },
    // Hero field scene notifications (doc/ANIMACION_LOTE.md).
    avisoApp: { lote: 'Field 7', ahora: 'now' },
    ambientes: { alto: 'HIGH', medio: 'MEDIUM', bajo: 'LOW' },
    avisos: {
      planificar: { titulo: 'Zones ready', texto: 'Potential yield from 8.6 to 10.4 t/ha by zone.' },
      preparar: { titulo: 'Soil test', texto: '9 samples interpreted, 3 per zone.' },
      ndvi: { titulo: 'NDVI updated', texto: 'New satellite image: even vigor, lower in the LOW zone.' },
      humedad: { titulo: 'Soil moisture', texto: 'Available water: 68% across the field, 52% in the LOW zone.' },
      sequia: { titulo: 'Water alert', texto: 'LOW zone at 32% available water. Irrigation needed for the target yield.' },
      calor: { titulo: 'Heat alert', texto: 'Highs of 36 °C on Thursday and Friday, right at flowering.' },
      lluvia: { titulo: 'Disease alert', texto: '48 mm in two days: fungal disease risk in the HIGH zone.' },
      cerrar: { titulo: 'Season close', texto: 'Yield gap of 1.1 t/ha in the LOW zone.' },
    },
  },

  trusted: {
    title: 'Trusted by',
  },

  // Impact section. Numbers arrive already formatted in `d` (see
  // ImpactSection.jsx). "Season" is the crop year; each field in a year is a
  // "production cycle".
  impacto: {
    title: 'More grain and more CO₂ capture',
    subtitle: (d) => `Figures from the ${d.campana} season across the fields Rinde Plus follows.`,
    indicadores: {
      hectareas: (d) => `monitored in the latest season (${d.campana})`,
      grano: () => 'of extra grain from yield gap management',
      carbono: () => 'of extra CO₂ that stays in the soil',
      suelo: () => 'soil tests interpreted',
    },
    pista: 'Figures with an arrow open the breakdown by crop',
    cerrar: 'Close breakdown',
    cultivos: { maiz: 'Corn', soja: 'Soybean', trigo: 'Wheat', girasol: 'Sunflower', otros: 'Other crops' },
    total: 'Total',
    tablas: {
      hectareas: {
        titulo: (d) => `Hectares by crop, ${d.campana} season`,
        columnas: ['Crop', 'Hectares', 'Share', 'Average yield (kg/ha)'],
      },
      grano: {
        titulo: (d) => `Extra grain by crop, ${d.campana} season`,
        columnas: ['Crop', 'Extra kg/ha', 'Extra grain'],
      },
      carbono: {
        titulo: (d) => `Extra carbon by crop (t CO₂), ${d.campana} season`,
        columnas: ['Crop', 'Fixed', 'Returns to soil', 'Stays stable'],
      },
      suelo: {
        titulo: (d) => `Soil tests by crop, ${d.campana} season`,
        columnas: ['Crop', 'Soil tests', 'Share'],
      },
    },
    pie: {
      linea: (d) => `+${d.historia} ha of production data over ${d.campanas} seasons (${d.desde} to ${d.hasta})`,
    },
  },

  // About, as a home section (Nosotros.jsx): the team and the external
  // collaborators, each with their institution or company.
  equipo: {
    titulo: 'Agronomy and software, one team',
    // Pestañas (un grupo a la vez): la del equipo; la otra usa colaboradores.titulo.
    pestana: 'Team',
    miembros: [
      { nombre: 'Marcos Flesia', rol: 'Co-founder & CEO', profesion: 'Agronomist, MSc in Data Science', area: 'agro' },
      { nombre: 'Diego Chiaraviglio', rol: 'Co-founder & Chief Science Officer', profesion: 'Agronomist, specialist in Soil Science', area: 'agro' },
      { nombre: 'Santiago Quesada', rol: 'Partner & CTO', profesion: 'Information systems engineer', area: 'sis' },
      { nombre: 'Manuel Frías', rol: 'Software development', profesion: 'Information systems engineer', area: 'sis' },
      { nombre: 'Ángeles Sanz', rol: 'Product & customer lead', profesion: 'Agronomist', area: 'agro' },
      { nombre: 'Tomás Abrate', rol: 'Software development', profesion: 'Information systems engineer', area: 'sis' },
    ],
    colaboradores: {
      titulo: 'External collaborators',
      junto: 'With the team at',
      miembros: [
        { nombre: 'Marcelo Cantarero', rol: 'Theoretical and academic validation', cargo: 'Field Crops professor', org: 'fca' },
        { nombre: 'Sergio Luque', rol: 'Theoretical and academic validation', cargo: 'Field Crops professor', org: 'fca' },
        { nombre: 'Emiliano Ferace', rol: 'Field validation and soil management', org: 'aas' },
        { nombre: "Juan Dall'Orso", rol: 'Input and crop management trials', org: 'agroconsultor' },
        { nombre: 'Lucas Andreoni', rol: 'Biologicals and regenerative agriculture', org: 'biored' },
      ],
    },
  },

  cta: {
    title: "Let's talk about your fields",
    vision:
      'Our vision: every field decided with agronomic judgment, not only those of growers who can afford a technical team.',
    button: "Let's talk on WhatsApp",
    hint: 'No forms · the team replies within 24 h',
  },

  install: {
    title: 'Rinde Plus on your phone',
    ios: {
      name: 'iPhone',
      steps: [
        <>Open {APP} in <strong>Safari</strong>.</>,
        <>Tap <strong>Share</strong> <LuShare className="rp-install__inline-icon" aria-hidden="true" /> in the bottom bar.</>,
        <>Choose <strong>Add to Home Screen</strong>.</>,
        <>Tap <strong>Add</strong> to confirm.</>,
      ],
    },
    android: {
      name: 'Android',
      steps: [
        <>Open {APP} in <strong>Chrome</strong>.</>,
        <>Tap the <strong>⋮</strong> menu at the top right.</>,
        <>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</>,
        <>Tap <strong>Install</strong> to confirm.</>,
      ],
    },
  },

  credits: {
    lead: 'Photos',
    via: 'via Wikimedia Commons',
    photos: [
      'Pampas fields from the air, Murray Foubister',
      'Soybean field in Argentina, Alfonso',
      'No-till corn, Tiago Firmino Boaventura',
      'Drought-stressed corn, CraneStation',
      'Sprayer on soybeans, United Soybean Board / Soybean Checkoff',
    ],
  },

  footer: {
    email: 'Email',
    emailAria: 'Send an email to inforindeplus@gmail.com',
    instagram: 'Instagram',
    instagramAria: 'Open Rinde Plus on Instagram',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Open WhatsApp chat',
    officeAria: 'See location on Google Maps',
    rights: 'All rights reserved.',
    made: 'Built with data and agronomic judgment',
    legalNav: 'Legal information',
    privacy: 'Privacy policy',
  },
};

export default en;

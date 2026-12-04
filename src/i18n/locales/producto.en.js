// Product and Resources pages (English, US): Rinde Plus in your AI, Tools,
// Using the platform and What's new. Same structure as producto.es.js and
// the same rules as en.jsx: only what the platform does today. 'Lote' →
// field, 'campo' → farm, 'ambiente' → management zone, 'campaña' → season.

const producto = {
  ia: {
    meta: {
      title: 'Rinde Plus in your AI · Claude, ChatGPT and Gemini',
      description:
        'With the Rinde Plus MCP connector, Claude, ChatGPT and Gemini check each field’s alerts, weather and seasons, and with permission log rain, applications and scouting.',
    },
    kicker: 'Rinde Plus in your AI',
    titulo: 'Your fields, in the conversation with your AI',
    lead:
      'Rinde Plus connects with Claude, ChatGPT and Gemini. The AI checks each field’s data to answer, and with permission logs what happens in the field: no switching screens, same account.',
    ctaConectar: 'How to connect it',
    ctaHablar: 'Ask the team',
    secciones: {
      que: 'What it is',
      ejemplos: 'Examples',
      puede: 'What it can do',
      conectar: 'How to connect it',
      seguridad: 'Security',
    },
    que: {
      titulo: 'One connector, the AI you already use',
      parrafos: [
        'MCP (Model Context Protocol) is the open standard an AI uses to connect with other tools. Rinde Plus has its own connector: an address added once in the AI you already use.',
        'From there the AI stops answering with internet averages and talks about your own fields: which fields have alerts, how much it rained on each one, what stage the crop is in or what carryover risk a herbicide carries.',
      ],
      clientes: 'Works with the AI you prefer:',
    },
    ejemplos: {
      titulo: 'Questions you can already ask',
      bajada: 'For each question, the AI picks what to check in Rinde Plus and answers with the account’s data.',
      items: [
        { pregunta: 'Which fields have critical alerts today?', usa: 'Alerts' },
        { pregunta: 'How much did it rain on Field 14 over the last 15 days, and what does the forecast say?', usa: 'Weather' },
        { pregunta: 'A summary of the soybean seasons at La Esperanza, to send to the grower.', usa: 'Fields and seasons' },
        { pregunta: 'Can I plant corn on Field 9 with the herbicide applied in June?', usa: 'Carryover' },
        { pregunta: 'Log yesterday’s 23 mm of rain on the fields of the Santa Rosa farm.', usa: 'Rain logging' },
        { pregunta: 'With this lab report, load the soil test for Field 3.', usa: 'Soil test' },
      ],
    },
    puede: {
      titulo: 'What it can do',
      consultar: {
        titulo: 'Check',
        texto: 'Always available.',
        items: [
          'Fields and seasons: crop, variety, planting date, stage and yield',
          'Alerts for all fields or for one, with severity and zones',
          'Weather: 15 days of rain and temperature and a 15-day forecast',
          'Herbicide carryover risk by zone and active ingredient',
          'The Rinde Plus documentation, to explain alerts and calculations',
        ],
      },
      cargar: {
        titulo: 'Log and change data',
        texto: 'Only if enabled when connecting, and with confirmation.',
        items: [
          'Rain and irrigation',
          'Applications and scouting',
          'Harvested yield and season data',
          'Soil tests, also from the lab report',
          'Which fields alerts come from, and the assistant’s preferences',
        ],
      },
    },
    conectar: {
      titulo: 'How to connect it',
      bajada: 'Three steps, one time only. Available to any user with an active plan.',
      url: 'https://mcp.rindeplus.com',
      copiar: 'Copy',
      copiado: 'Copied',
      pasos: [
        { titulo: 'Copy the address', texto: 'It’s the same for every AI.' },
        { titulo: 'Add it as a connector', texto: 'In the AI’s settings, as a custom connector or remote MCP server.' },
        { titulo: 'Sign in with Rinde Plus', texto: 'The Rinde Plus sign-in opens: that’s where you choose whether the AI only checks data or also logs it.' },
      ],
      clientes: [
        { nombre: 'Claude', texto: 'On claude.ai or Claude Desktop: Settings → Connectors → Add custom connector.' },
        { nombre: 'ChatGPT', texto: 'With developer mode on: Settings → Apps & Connectors → Create.' },
        { nombre: 'Gemini', texto: 'In Gemini Enterprise or Gemini CLI, as a remote MCP server.' },
      ],
      // Las tres de arriba no son las únicas: se suman más (en «Qué es» y en «Cómo conectarla»).
      mas: { chip: 'and many more', titulo: 'With the AI you prefer', texto: 'Not just Claude, ChatGPT and Gemini: Rinde Plus uses MCP, an open standard, so it connects to any assistant that supports it. And the list keeps growing.' },
      tutoriales: 'In the platform, under Tutorials, there is a step-by-step video for each one.',
    },
    seguridad: {
      titulo: 'Security and control',
      items: [
        { titulo: 'No password sharing', texto: 'The connection uses OAuth: you sign in to Rinde Plus and the AI gets a permission, never the password.' },
        { titulo: 'Check, or also log', texto: 'Checking is always included; logging and changing data is a separate checkbox when connecting.' },
        { titulo: 'Every entry is confirmed', texto: 'Before writing, the AI shows what it is about to log; it is saved only once confirmed.' },
        { titulo: 'The same permissions as the web', texto: 'The AI sees only the user’s fields and does only what their role allows in the platform.' },
        { titulo: 'Connections expire', texto: 'Each connection lasts 30 days; after that, you sign in again.' },
      ],
    },
  },

  herramientas: {
    meta: {
      title: 'Tools · Rinde Plus',
      description:
        'Weather, water balance, soil, management zones, scouting, fertilization, margin, alerts and reports: everything Rinde Plus tracks on each field.',
    },
    kicker: 'Tools',
    titulo: 'Everything Rinde Plus tracks on each field',
    // Anatomía de un aviso: va dentro del grupo de avisos (ProductoPages.jsx).
    anatomia: {
      titulo: 'Anatomy of an alert',
      bajada:
        'Every alert says what was measured, which criteria were used to read it and what to do. This one comes from the water balance, as it arrives on WhatsApp.',
      mensaje: {
        encabezado: 'Water stress · Early alert',
        medido: 'Available water 52.3% · VPD 1.2 kPa',
        criterio: 'Threshold 60% · VPD max 1.7 · three days in a row',
        decision: 'Apply if the forecast pushes VPD up.',
        lote: 'Field 14 · low zone',
        hora: '7:02',
      },
      partes: [
        { titulo: 'What was measured', texto: 'Available water comes from the zone’s daily water balance; VPD, from temperature and humidity at the field’s location.' },
        { titulo: 'The criteria', texto: 'The threshold depends on the crop and its growth stage. One day isn’t enough: the alert needs three days in a row.' },
        { titulo: 'The decision', texto: 'The level says how serious it is and what to do. If data were missing, the alert would say so instead of making it up.' },
      ],
    },
    grupos: [
      {
        id: 'clima-agua',
        titulo: 'Weather and water',
        resumen: 'Rain, temperature, available water and irrigation for each field.', // en el menú Herramientas del header
        items: [
          { icono: 'clima', titulo: 'Season weather', texto: 'Rain, temperature and humidity at the field’s location, with the forecast for the coming days.' },
          { icono: 'agua', titulo: 'Water balance', texto: 'Plant available water in the profile, day by day and by zone, with the source of each value.' },
          { icono: 'riego', titulo: 'Irrigation', texto: 'How much water is needed to reach the target yield, and a record of each irrigation.' },
          { icono: 'calor', titulo: 'Vapor pressure deficit', texto: 'VPD, with its own range for each crop stage.' },
        ],
      },
      {
        id: 'suelo',
        titulo: 'Soil',
        resumen: 'Analyses, connected labs, amendments and carry-over.', // en el menú Herramientas del header
        items: [
          { icono: 'suelo', titulo: 'Soil tests', texto: 'Chemistry, texture, available water, compaction and bulk density, interpreted with the ranges of the lab’s method.' },
          { icono: 'laboratorio', titulo: 'Connected labs', texto: 'The lab loads its results straight into the account’s spreadsheet, with a record of every change.' },
          { icono: 'enmienda', titulo: 'Amendments', texto: 'What to correct in the soil and how much, by zone.' },
          { icono: 'herbicida', titulo: 'Herbicide carryover', texto: 'Which crop can be planted after each application, by zone and active ingredient.' },
        ],
      },
      {
        id: 'cultivo',
        titulo: 'Crop and crop health',
        resumen: 'Zones, maps, scouting and crop stress.', // en el menú Herramientas del header
        items: [
          { icono: 'ambientes', titulo: 'Zones and trials', texto: 'The field split into management zones, with each grower’s trial strips.' },
          { icono: 'satelite', titulo: 'Maps and imagery', texto: 'Sentinel-2 satellite indices and the field’s maps in a single view.' },
          { icono: 'monitoreo', titulo: 'Scouting', texto: 'Field visits with their location; the scout’s visits are held for review.' },
          { icono: 'vigia', titulo: 'Crop stress', texto: 'VIG IA stress index to decide when a biological input is worth applying.' },
        ],
      },
      {
        id: 'nutricion-margen',
        titulo: 'Nutrition and margin',
        resumen: 'Rates, response curves, yield gaps and margin.', // en el menú Herramientas del header
        items: [
          { icono: 'dosis', titulo: 'Fertilization', texto: 'The economic optimum rate by zone, with the field’s prices.' },
          { icono: 'curva', titulo: 'Response curves', texto: 'How much yield each pound of nutrient returns, with trials from the grower’s own farm.' },
          { icono: 'brecha', titulo: 'Yield gaps', texto: 'Base, potential, fertilized and harvested yield: where yield was lost.' },
          { icono: 'margen', titulo: 'Economic analysis', texto: 'The margin of the field and of each zone before deciding.' },
        ],
      },
      {
        id: 'avisos',
        titulo: 'Alerts and reports',
        resumen: 'WhatsApp alerts, PDF reports and AI.', // en el menú Herramientas del header
        items: [
          { icono: 'alerta', titulo: 'Alerts', texto: 'Water, heat, disease and crop injury alerts, with their severity and the field’s zones.' },
          { icono: 'whatsapp', titulo: 'WhatsApp assistant', texto: 'A daily notice you can reply to, and logging of rain, irrigation and scouting from the chat.' },
          { icono: 'informe', titulo: 'PDF reports', texto: 'Field, fertilization, water and crop health reports, ready to share.' },
          { icono: 'ia', titulo: 'Rinde Plus in your AI', texto: 'The same data in Claude, ChatGPT and Gemini.', pagina: 'ia' },
        ],
      },
    ],
    verMas: 'Learn more',
  },

  guia: {
    meta: {
      title: 'Using the platform · Rinde Plus',
      description: 'Getting started with Rinde Plus: sign in, load fields and soil, follow the season, get alerts and share reports.',
    },
    kicker: 'Using the platform',
    titulo: 'Getting started with Rinde Plus',
    lead: 'From the first upload to the first alert, in the order the platform is used.',
    secciones: {
      pasos: 'Getting started',
      // Tutoriales y ayuda van en un mismo bloque: un solo atajo.
      ayuda: 'Tutorials and help',
    },
    pasosTitulo: 'Getting started',
    pasosBajada: 'Six steps, from the first upload to the first alert.',
    pasos: [
      { titulo: 'Sign in', texto: 'At cloud.rindeplus.com, with the user created by the account administrator. On a phone it installs as an app.', enlace: 'instalar' },
      { titulo: 'Load farms and fields', texto: 'Companies, farms, fields and seasons from the admin panel, one by one or with bulk boundary upload.' },
      { titulo: 'Add the soil', texto: 'Soil tests are entered in a spreadsheet, imported from the lab’s file or loaded by the lab itself.' },
      { titulo: 'Follow each field', texto: 'The field screen brings together the season’s weather, available water, zones, scouting, applications and alerts.' },
      { titulo: 'Get the alerts', texto: 'Each user chooses which companies and fields send them WhatsApp alerts. The alert can be replied to.' },
      { titulo: 'Share and ask', texto: 'PDF reports ready to send and, once connected, the same queries from Claude, ChatGPT or Gemini.', enlace: 'ia' },
    ],
    tutoriales: {
      titulo: 'Video tutorials',
      texto: 'Inside the platform, the Tutorials button opens short videos for each screen, with search and a link to share each one.',
      ingresar: 'Log in to the platform',
    },
    ayuda: {
      titulo: 'If something doesn’t work',
      texto: 'The team answers on WhatsApp, with someone who knows the platform and the field.',
      cta: 'Message the team',
    },
  },

  novedades: {
    meta: {
      title: 'What’s new · Rinde Plus',
      description: 'The latest additions to the Rinde Plus platform, newest first.',
    },
    kicker: 'What’s new',
    titulo: 'The latest in Rinde Plus',
    lead: 'What has been added to the platform, newest first.',
    // `fecha` in ISO (YYYY-MM-DD): the page formats it in the language.
    // `tipo`: nuevo | mejora. `pagina` (optional): ia, herramientas or guia.
    entradas: [
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Rinde Plus in your AI',
        titulo: 'Soil tests, straight from the lab report',
        texto: 'Hand the lab report to the AI and it loads the field’s soil test: first it asks for anything missing and shows a preview. The upload can be undone.',
        pagina: 'ia',
      },
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Account',
        titulo: 'Linked accounts',
        texto: 'Anyone who works for several accounts links them from their profile and switches between them from the header, with a single sign-in.',
      },
      {
        fecha: '2026-12-01',
        tipo: 'mejora',
        area: 'Adverse events',
        titulo: 'Photos, videos and satellite imagery for each adverse event',
        texto: 'Each adverse event carries its photos, screenshots, videos, documents or satellite images, stored privately.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'nuevo',
        area: 'Soil',
        titulo: 'Lab user',
        texto: 'Each account can give its lab its own user to load soil tests straight into the account’s spreadsheets, with a record of every change.',
        pagina: 'herramientas',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Alerts',
        titulo: 'Choose which fields send alerts',
        texto: 'Each user turns WhatsApp alerts on or off by company, farm or field, also by asking the assistant or the AI.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Scouting',
        titulo: 'Scouting with review',
        texto: 'The scout’s visits stay pending until the person in charge reviews them, and the home screen filters fields with visits to review.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'nuevo',
        area: 'Cover crops',
        titulo: 'Termination alerts on WhatsApp',
        texto: 'The assistant flags when it is time to terminate the cover crop, asks whether it was done and records it.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'mejora',
        area: 'Weather',
        titulo: 'VPD with a range by stage',
        texto: 'Vapor pressure deficit is calculated for the full day, and each crop stage has its own range.',
      },
    ],
    tipos: { nuevo: 'New', mejora: 'Improved' },
    ver: 'Learn more',
  },
};

export default producto;

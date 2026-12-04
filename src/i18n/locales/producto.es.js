// Textos de las páginas de Producto y Recursos (español): Rinde Plus en tu
// IA, Herramientas, Uso de la plataforma y Novedades. Mismas reglas que
// es.jsx: tono neutro, sin segunda persona, sólo lo que la plataforma hace
// hoy. Los datos salen del repo RindePlus: el conector MCP de asistente/
// (README, «MCP externo»), las secciones del lote de
// frontend/src/lib/v2/loteSecciones.ts y los commits de cada novedad. Si
// cambia algo allá, se revisa acá.

const producto = {
  ia: {
    meta: {
      title: 'Conector MCP · Rinde Plus',
      description:
        'Con el conector MCP de Rinde Plus, Claude, ChatGPT, Gemini y otras IA consultan las alertas, el clima y las campañas de cada lote, y con permiso cargan lluvias, aplicaciones y monitoreos.',
    },
    titulo: 'Tus lotes, en la conversación con tu IA',
    lead:
      'Claude, ChatGPT, Gemini y cualquier IA compatible consultan los datos de cada lote y, con permiso, cargan lo que pasa en el campo. Con la misma cuenta de Rinde Plus.',
    ctaConectar: 'Cómo conectarla',
    secciones: {
      que: 'Qué es',
      ejemplos: 'Ejemplos',
      puede: 'Qué puede hacer',
      conectar: 'Cómo conectarla',
      seguridad: 'Seguridad',
    },
    que: {
      titulo: 'Un conector, la IA de siempre',
      parrafos: [
        'MCP (Model Context Protocol) es el estándar abierto con el que una IA se conecta con otras herramientas. El conector de Rinde Plus es una dirección que se agrega una vez: desde ahí la IA responde con los datos del campo propio, no con promedios de internet.',
      ],
      clientes: 'Funciona con:',
    },
    ejemplos: {
      titulo: 'Preguntas que ya se pueden hacer',
      items: [
        { pregunta: '¿Qué lotes tienen alertas críticas hoy?', usa: 'Alertas' },
        { pregunta: '¿Cuánto llovió en el Lote 14 en los últimos 15 días y qué dice el pronóstico?', usa: 'Clima' },
        { pregunta: 'Un resumen de las campañas de soja de La Esperanza, para mandarle al productor.', usa: 'Lotes y campañas' },
        { pregunta: '¿Puedo sembrar maíz en el Lote 9 con el herbicida que se aplicó en junio?', usa: 'Carry-over' },
        { pregunta: 'Cargar 23 mm de lluvia de ayer en los lotes del campo Santa Rosa.', usa: 'Carga de lluvia' },
        { pregunta: 'Con este informe del laboratorio, cargar el análisis de suelo del Lote 3.', usa: 'Análisis de suelo' },
      ],
    },
    puede: {
      titulo: 'Qué puede hacer',
      consultar: {
        titulo: 'Consultar',
        texto: 'Siempre disponible.',
        items: [
          'Lotes y campañas: cultivo, variedad, siembra, etapa y rinde',
          'Alertas, con severidad y zonas',
          'Clima: los últimos 15 días y el pronóstico',
          'Carry-over de herbicidas por zona y principio activo',
          'La documentación de Rinde Plus',
        ],
      },
      cargar: {
        titulo: 'Cargar y cambiar datos',
        texto: 'Con permiso, y cada carga se confirma.',
        items: [
          'Lluvias y riegos',
          'Aplicaciones y monitoreos',
          'Rinde y datos de la campaña',
          'Análisis de suelo, también desde el informe del laboratorio',
          'De qué lotes llegan las alertas',
        ],
      },
    },
    conectar: {
      titulo: 'Cómo conectarla',
      bajada: 'Una sola vez, con cualquier plan activo.',
      url: 'https://mcp.rindeplus.com',
      copiar: 'Copiar',
      copiado: 'Copiada',
      pasos: [
        { titulo: 'Copiar la dirección', texto: 'La misma para todas las IA.' },
        { titulo: 'Agregarla como conector', texto: 'En la configuración de la IA, como conector personalizado o servidor MCP remoto.' },
        { titulo: 'Ingresar con Rinde Plus', texto: 'Y elegir si la IA solo consulta o también carga datos.' },
      ],
      clientes: [
        { nombre: 'Claude', texto: 'En claude.ai o Claude Desktop: Configuración → Conectores → Agregar conector personalizado.' },
        { nombre: 'ChatGPT', texto: 'Con el modo desarrollador activado: Configuración → Aplicaciones y conectores → Crear.' },
        { nombre: 'Gemini', texto: 'En Gemini Enterprise o Gemini CLI, como servidor MCP remoto.' },
      ],
      // No son las únicas: MCP es un estándar abierto (chip en «Qué es»).
      mas: { chip: 'y muchas más' },
      tutoriales: 'En Tutoriales, dentro de la plataforma, hay un video paso a paso para cada una.',
    },
    seguridad: {
      titulo: 'Seguridad',
      items: [
        { titulo: 'Sin compartir la contraseña', texto: 'La conexión usa OAuth: la IA recibe un permiso, nunca la contraseña.' },
        { titulo: 'Los permisos de la web', texto: 'La IA ve solo los lotes del usuario y hace solo lo que su rol permite.' },
        { titulo: 'Conexión con vencimiento', texto: 'Cada conexión dura 30 días; después se vuelve a ingresar.' },
      ],
    },
  },

  herramientas: {
    meta: {
      title: 'Herramientas · Rinde Plus',
      description:
        'Clima, balance hídrico, suelo, ambientes, monitoreo, fertilización, margen, alertas e informes: todo lo que Rinde Plus mira en cada lote.',
    },
    titulo: 'Todo lo que mira Rinde Plus en cada lote',
    grupos: [
      {
        id: 'clima-agua',
        titulo: 'Clima y agua',
        items: [
          { icono: 'clima', titulo: 'Clima de la campaña', texto: 'Lluvia, temperatura y humedad en la ubicación del lote, con el pronóstico de los próximos días.' },
          { icono: 'agua', titulo: 'Balance hídrico', texto: 'El agua útil del perfil, día por día y por ambiente, con el origen de cada valor.' },
          { icono: 'riego', titulo: 'Riego', texto: 'Cuánta agua hace falta para llegar al rinde objetivo, y el registro de cada riego.' },
          { icono: 'calor', titulo: 'Déficit de presión de vapor', texto: 'El DPV, con un rango propio para cada etapa del cultivo.' },
        ],
      },
      {
        id: 'suelo',
        titulo: 'Suelo',
        items: [
          { icono: 'suelo', titulo: 'Análisis de suelo', texto: 'Química, textura, agua útil, compactación y densidad, interpretados con los rangos del método del laboratorio.' },
          { icono: 'laboratorio', titulo: 'Laboratorios conectados', texto: 'El laboratorio carga sus análisis directo en la planilla de la cuenta, con registro de cada cambio.' },
          { icono: 'enmienda', titulo: 'Enmiendas', texto: 'Qué corregir en el suelo y cuánto, por ambiente.' },
          { icono: 'herbicida', titulo: 'Carry-over de herbicidas', texto: 'Qué cultivo se puede sembrar después de cada aplicación, por zona y principio activo.' },
        ],
      },
      {
        id: 'cultivo',
        titulo: 'Cultivo y sanidad',
        items: [
          { icono: 'ambientes', titulo: 'Ambientes y ensayos', texto: 'El lote dividido en ambientes, con las franjas de ensayo de cada productor.' },
          { icono: 'satelite', titulo: 'Mapas e imágenes', texto: 'Índices satelitales Sentinel-2 y los mapas del lote en una misma vista.' },
          { icono: 'monitoreo', titulo: 'Monitoreo', texto: 'Visitas de campo con su ubicación; las del monitoreador quedan para revisar.' },
          { icono: 'vigia', titulo: 'Estrés del cultivo', texto: 'Un índice de estrés para decidir cuándo conviene un bioinsumo.' },
        ],
      },
      {
        id: 'nutricion-margen',
        titulo: 'Nutrición y margen',
        items: [
          { icono: 'dosis', titulo: 'Fertilización', texto: 'La dosis óptima económica por ambiente, con los precios del lote.' },
          { icono: 'curva', titulo: 'Curvas de respuesta', texto: 'Cuánto rinde cada kilo de nutriente, con los ensayos del propio campo.' },
          { icono: 'brecha', titulo: 'Brechas de rendimiento', texto: 'Rinde base, potencial, fertilizando y cosechado: dónde se perdió rinde.' },
          { icono: 'margen', titulo: 'Análisis económico', texto: 'El margen del lote y de cada ambiente antes de decidir.' },
        ],
      },
      {
        id: 'avisos',
        titulo: 'Avisos e informes',
        items: [
          { icono: 'alerta', titulo: 'Alertas', texto: 'Hídricas, de calor, de enfermedades y de fitotoxicidad, con su severidad y las zonas del lote.' },
          { icono: 'whatsapp', titulo: 'Asistente por WhatsApp', texto: 'Un aviso diario que se puede responder, y la carga de lluvias, riegos y monitoreos desde el chat.' },
          { icono: 'informe', titulo: 'Informes en PDF', texto: 'Del lote, de fertilización, hídrico y de sanidad, listos para compartir.' },
          { icono: 'ia', titulo: 'Conector MCP', texto: 'Los mismos datos en Claude, ChatGPT, Gemini y otras IA.', pagina: 'ia' },
        ],
      },
    ],
    verMas: 'Ver más',
  },

  // Uso de la plataforma: la sección Recursos de la home (Recursos.jsx) y
  // sus entradas en el menú. Ya no es una página aparte.
  guia: {
    kicker: 'Uso de la plataforma',
    secciones: {
      pasos: 'Primeros pasos',
      tutoriales: 'Tutoriales',
    },
    pasosTitulo: 'Primeros pasos',
    pasos: [
      { titulo: 'Ingresar', texto: 'Desde la computadora o el celular, como una app.' },
      { titulo: 'Cargar campos y lotes', texto: 'Uno por uno o todos los contornos de una vez.' },
      { titulo: 'Sumar el suelo', texto: 'Lo puede cargar el mismo laboratorio.' },
      { titulo: 'Seguir cada lote', texto: 'Clima, agua útil, monitoreos y alertas en una pantalla.' },
      { titulo: 'Recibir los avisos', texto: 'Por WhatsApp, de los lotes que cada uno elige.' },
      { titulo: 'Compartir y preguntar', texto: 'Informes en PDF y consultas desde Claude, ChatGPT o Gemini.' },
    ],
    tutoriales: {
      titulo: 'Tutoriales',
      texto: 'Un video corto de cada pantalla, disponible al ingresar a la plataforma.',
      ingresar: 'Ingresar para verlos',
    },
    educacion: {
      titulo: 'Educación',
      texto: 'Nueve conceptos agronómicos y cómo se ven en Rinde Plus.',
      ver: 'Ver Educación',
    },
  },

  novedades: {
    meta: {
      title: 'Novedades · Rinde Plus',
      description: 'Lo último que sumó la plataforma Rinde Plus, de lo más reciente a lo más viejo.',
    },
    kicker: 'Novedades',
    titulo: 'Lo último en Rinde Plus',
    lead: 'Lo que se sumó a la plataforma, de lo más reciente a lo más viejo.',
    // `fecha` en ISO (AAAA-MM-DD): la página la escribe en el idioma.
    // `tipo`: nuevo | mejora. `pagina` (opcional): ia o herramientas.
    entradas: [
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Rinde Plus en tu IA',
        titulo: 'El análisis de suelo, desde el informe del laboratorio',
        texto: 'Se le pasa a la IA el informe del laboratorio y carga el análisis del lote: antes pregunta lo que falta y muestra la vista previa. La carga se puede deshacer.',
        pagina: 'ia',
      },
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Cuenta',
        titulo: 'Cuentas vinculadas',
        texto: 'Quien trabaja para varias cuentas las vincula desde su perfil y cambia de una a otra desde el header, con un solo ingreso.',
      },
      {
        fecha: '2026-12-01',
        tipo: 'mejora',
        area: 'Adversidades',
        titulo: 'Fotos, videos e imágenes satelitales en cada adversidad',
        texto: 'Cada adversidad lleva sus fotos, capturas, videos, documentos o imágenes satelitales, guardados en privado.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'nuevo',
        area: 'Suelo',
        titulo: 'Usuario laboratorio',
        texto: 'Cada cuenta puede darle a su laboratorio un usuario propio para cargar los análisis directo en sus planillas, con registro de cada cambio.',
        pagina: 'herramientas',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Alertas',
        titulo: 'Elegir de qué lotes llegan las alertas',
        texto: 'Cada usuario apaga o prende las alertas de WhatsApp por empresa, campo o lote, también pidiéndoselo al asistente o a la IA.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Monitoreo',
        titulo: 'Monitoreos con revisión',
        texto: 'Las visitas del monitoreador quedan pendientes hasta que las revisa el responsable, y la home filtra los lotes con visitas por revisar.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'nuevo',
        area: 'Cultivos de servicio',
        titulo: 'Avisos de secado por WhatsApp',
        texto: 'El asistente avisa cuándo conviene secar el cultivo de servicio, pregunta si ya se hizo y lo registra.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'mejora',
        area: 'Clima',
        titulo: 'DPV con rango por etapa',
        texto: 'El déficit de presión de vapor se calcula para el día completo y cada etapa del cultivo tiene su propio rango.',
      },
    ],
    tipos: { nuevo: 'Nuevo', mejora: 'Mejora' },
    ver: 'Ver más',
  },
};

export default producto;

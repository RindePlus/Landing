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
      title: 'Rinde Plus en tu IA · Claude, ChatGPT y Gemini',
      description:
        'Con el conector MCP de Rinde Plus, Claude, ChatGPT y Gemini consultan las alertas, el clima y las campañas de cada lote, y con permiso cargan lluvias, aplicaciones y monitoreos.',
    },
    kicker: 'Rinde Plus en tu IA',
    titulo: 'Tus lotes, en la conversación con tu IA',
    lead:
      'Rinde Plus se conecta con Claude, ChatGPT y Gemini. La IA consulta los datos de cada lote para responder, y con permiso carga lo que pasa en el campo: sin cambiar de pantalla, con la misma cuenta.',
    ctaConectar: 'Cómo conectarla',
    ctaHablar: 'Consultar al equipo',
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
        'MCP (Model Context Protocol) es el estándar abierto con el que una IA se conecta con otras herramientas. Rinde Plus tiene su propio conector: una dirección que se agrega una vez en la IA que ya se usa.',
        'Desde ahí la IA deja de responder con promedios de internet y pasa a hablar del campo propio: qué lotes tienen alertas, cuánto llovió en cada uno, en qué etapa está el cultivo o qué riesgo de carry-over tiene un herbicida.',
      ],
      clientes: 'Funciona con la IA que prefieras:',
    },
    ejemplos: {
      titulo: 'Preguntas que ya se pueden hacer',
      bajada: 'La IA elige qué consultar en Rinde Plus para cada pregunta y responde con los datos de la cuenta.',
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
          'Lotes y campañas: cultivo, variedad, fecha de siembra, etapa y rinde',
          'Alertas de todos los lotes o de uno, con severidad y zonas',
          'Clima: lluvia y temperatura de 15 días y pronóstico de 15 días',
          'Riesgo de carry-over de herbicidas por zona y principio activo',
          'La documentación de Rinde Plus, para explicar alertas y cálculos',
        ],
      },
      cargar: {
        titulo: 'Cargar y cambiar datos',
        texto: 'Sólo si se habilita al conectar, y con confirmación.',
        items: [
          'Lluvias y riegos',
          'Aplicaciones y monitoreos',
          'Rinde cosechado y datos de la campaña',
          'Análisis de suelo, también desde el informe del laboratorio',
          'De qué lotes llegan las alertas y las preferencias del asistente',
        ],
      },
    },
    conectar: {
      titulo: 'Cómo conectarla',
      bajada: 'Tres pasos, una sola vez. Disponible para cualquier usuario con un plan activo.',
      url: 'https://mcp.rindeplus.com',
      copiar: 'Copiar',
      copiado: 'Copiada',
      pasos: [
        { titulo: 'Copiar la dirección', texto: 'Es la misma para todas las IA.' },
        { titulo: 'Agregarla como conector', texto: 'En la configuración de la IA, como conector personalizado o servidor MCP remoto.' },
        { titulo: 'Ingresar con Rinde Plus', texto: 'Se abre el ingreso de Rinde Plus: ahí se elige si la IA sólo consulta o también carga datos.' },
      ],
      clientes: [
        { nombre: 'Claude', texto: 'En claude.ai o Claude Desktop: Configuración → Conectores → Agregar conector personalizado.' },
        { nombre: 'ChatGPT', texto: 'Con el modo desarrollador activado: Configuración → Aplicaciones y conectores → Crear.' },
        { nombre: 'Gemini', texto: 'En Gemini Enterprise o Gemini CLI, como servidor MCP remoto.' },
      ],
      // Las tres de arriba no son las únicas: se suman más (en «Qué es» y en «Cómo conectarla»).
      mas: { chip: 'y muchas más', titulo: 'Con la IA que prefieras', texto: 'No sólo Claude, ChatGPT y Gemini: Rinde Plus usa MCP, un estándar abierto, así que se conecta con cualquier asistente que lo admita. Y cada vez son más.' },
      tutoriales: 'En la plataforma, en Tutoriales, hay un video paso a paso para cada una.',
    },
    seguridad: {
      titulo: 'Seguridad y control',
      items: [
        { titulo: 'Sin compartir la contraseña', texto: 'La conexión usa OAuth: se ingresa en Rinde Plus y la IA recibe un permiso, nunca la contraseña.' },
        { titulo: 'Consultar, o también cargar', texto: 'Consultar viene siempre; cargar y cambiar datos es una casilla aparte al conectar.' },
        { titulo: 'Cada carga se confirma', texto: 'Antes de escribir, la IA muestra qué va a cargar; sólo se guarda al confirmarlo.' },
        { titulo: 'Los permisos de la web', texto: 'La IA ve sólo los lotes del usuario y hace sólo lo que su rol permite en la plataforma.' },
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
    kicker: 'Herramientas',
    titulo: 'Todo lo que mira Rinde Plus en cada lote',
    // Anatomía de un aviso: va dentro del grupo de avisos (ProductoPages.jsx).
    anatomia: {
      titulo: 'Anatomía de un aviso',
      bajada:
        'Cada aviso dice qué se midió, con qué criterio se leyó y qué conviene hacer. Este es uno del balance hídrico, como llega por WhatsApp.',
      mensaje: {
        encabezado: 'Estrés hídrico · Alerta temprana',
        medido: 'Agua útil 52,3 % · DPV 1,2 kPa',
        criterio: 'Umbral 60 % · DPV máx. 1,7 · tres días seguidos',
        decision: 'Aplicar si el pronóstico sube el DPV.',
        lote: 'Lote 14 · ambiente bajo',
        hora: '7:02',
      },
      partes: [
        { titulo: 'Lo medido', texto: 'El agua útil sale del balance hídrico del ambiente, día por día; el DPV, de la temperatura y la humedad en la ubicación del lote.' },
        { titulo: 'El criterio', texto: 'El umbral depende del cultivo y de la etapa en la que está. Un día suelto no alcanza: la alerta pide tres días seguidos.' },
        { titulo: 'La decisión', texto: 'El nivel dice qué tan grave es y qué conviene hacer. Si faltara un dato, el aviso lo diría en lugar de inventarlo.' },
      ],
    },
    grupos: [
      {
        id: 'clima-agua',
        titulo: 'Clima y agua',
        resumen: 'Lluvia, temperatura, agua útil y riego de cada lote.', // en el menú Herramientas del header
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
        resumen: 'Análisis, laboratorios, enmiendas y carry-over.', // en el menú Herramientas del header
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
        resumen: 'Ambientes, mapas, monitoreo y estrés del cultivo.', // en el menú Herramientas del header
        items: [
          { icono: 'ambientes', titulo: 'Ambientes y ensayos', texto: 'El lote dividido en ambientes, con las franjas de ensayo de cada productor.' },
          { icono: 'satelite', titulo: 'Mapas e imágenes', texto: 'Índices satelitales Sentinel-2 y los mapas del lote en una misma vista.' },
          { icono: 'monitoreo', titulo: 'Monitoreo', texto: 'Visitas de campo con su ubicación; las del monitoreador quedan para revisar.' },
          { icono: 'vigia', titulo: 'Estrés del cultivo', texto: 'Índice VIG IA de estrés para decidir cuándo conviene un bioinsumo.' },
        ],
      },
      {
        id: 'nutricion-margen',
        titulo: 'Nutrición y margen',
        resumen: 'Dosis, curvas de respuesta, brechas y margen.', // en el menú Herramientas del header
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
        resumen: 'Alertas por WhatsApp, informes en PDF y la IA.', // en el menú Herramientas del header
        items: [
          { icono: 'alerta', titulo: 'Alertas', texto: 'Hídricas, de calor, de enfermedades y de fitotoxicidad, con su severidad y las zonas del lote.' },
          { icono: 'whatsapp', titulo: 'Asistente por WhatsApp', texto: 'Un aviso diario que se puede responder, y la carga de lluvias, riegos y monitoreos desde el chat.' },
          { icono: 'informe', titulo: 'Informes en PDF', texto: 'Del lote, de fertilización, hídrico y de sanidad, listos para compartir.' },
          { icono: 'ia', titulo: 'Rinde Plus en tu IA', texto: 'Los mismos datos en Claude, ChatGPT y Gemini.', pagina: 'ia' },
        ],
      },
    ],
    verMas: 'Ver más',
  },

  guia: {
    meta: {
      title: 'Uso de la plataforma · Rinde Plus',
      description: 'Primeros pasos en Rinde Plus: ingresar, cargar lotes y suelo, seguir la campaña, recibir avisos y compartir informes.',
    },
    kicker: 'Uso de la plataforma',
    titulo: 'Primeros pasos en Rinde Plus',
    lead: 'De la primera carga al primer aviso, en el orden en que se usa la plataforma.',
    secciones: {
      pasos: 'Primeros pasos',
      // Tutoriales y ayuda van en un mismo bloque: un solo atajo.
      ayuda: 'Tutoriales y ayuda',
    },
    pasosTitulo: 'Primeros pasos',
    pasosBajada: 'Seis pasos, de la primera carga al primer aviso.',
    pasos: [
      { titulo: 'Ingresar', texto: 'En cloud.rindeplus.com, con el usuario que crea el administrador de la cuenta. En el celular se instala como una app.', enlace: 'instalar' },
      { titulo: 'Cargar campos y lotes', texto: 'Empresas, campos, lotes y campañas desde el panel de administración, uno por uno o con la carga masiva de contornos.' },
      { titulo: 'Sumar el suelo', texto: 'Los análisis se cargan en planilla, se importan desde el archivo del laboratorio o los carga el mismo laboratorio.' },
      { titulo: 'Seguir cada lote', texto: 'La pantalla del lote junta clima, agua útil, ambientes, monitoreos, aplicaciones y alertas de la campaña.' },
      { titulo: 'Recibir los avisos', texto: 'Cada usuario elige de qué empresas y lotes le llegan las alertas por WhatsApp. El aviso se puede responder.' },
      { titulo: 'Compartir y preguntar', texto: 'Informes en PDF listos para mandar y, si se conecta, las mismas consultas desde Claude, ChatGPT o Gemini.', enlace: 'ia' },
    ],
    tutoriales: {
      titulo: 'Tutoriales en video',
      texto: 'Dentro de la plataforma, el botón Tutoriales abre videos cortos de cada pantalla, con buscador y un enlace para compartir cada uno.',
      ingresar: 'Ingresar a la plataforma',
    },
    ayuda: {
      titulo: 'Si algo no sale',
      texto: 'El equipo responde por WhatsApp, con alguien que conoce la plataforma y el campo.',
      cta: 'Escribir al equipo',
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
    // `tipo`: nuevo | mejora. `pagina` (opcional): ia, herramientas o guia.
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

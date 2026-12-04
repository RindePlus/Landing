// Páginas de Produto e Recursos (português do Brasil): Rinde Plus na sua
// IA, Ferramentas, Uso da plataforma e Novidades. Mesma estrutura de
// producto.es.js e mesmas regras de pt.jsx: só o que a plataforma faz hoje.
// 'Lote' → talhão, 'campo' → fazenda, 'ambiente' → ambiente de manejo,
// 'campaña' → safra, 'rinde' → produtividade.

const producto = {
  ia: {
    meta: {
      title: 'Rinde Plus na sua IA · Claude, ChatGPT e Gemini',
      description:
        'Com o conector MCP da Rinde Plus, Claude, ChatGPT e Gemini consultam os alertas, o clima e as safras de cada talhão e, com permissão, registram chuvas, aplicações e monitoramentos.',
    },
    kicker: 'Rinde Plus na sua IA',
    titulo: 'Seus talhões, na conversa com a sua IA',
    lead:
      'A Rinde Plus se conecta com Claude, ChatGPT e Gemini. A IA consulta os dados de cada talhão para responder e, com permissão, registra o que acontece no campo: sem trocar de tela, com a mesma conta.',
    ctaConectar: 'Como conectar',
    ctaHablar: 'Falar com a equipe',
    secciones: {
      que: 'O que é',
      ejemplos: 'Exemplos',
      puede: 'O que pode fazer',
      conectar: 'Como conectar',
      seguridad: 'Segurança',
    },
    que: {
      titulo: 'Um conector, a IA de sempre',
      parrafos: [
        'MCP (Model Context Protocol) é o padrão aberto com que uma IA se conecta a outras ferramentas. A Rinde Plus tem seu próprio conector: um endereço que se adiciona uma vez na IA que já se usa.',
        'A partir daí a IA deixa de responder com médias da internet e passa a falar do próprio campo: quais talhões têm alertas, quanto choveu em cada um, em que estádio está a cultura ou que risco de carryover tem um herbicida.',
      ],
      clientes: 'Funciona com a IA que você preferir:',
    },
    ejemplos: {
      titulo: 'Perguntas que já dá para fazer',
      bajada: 'A cada pergunta, a IA escolhe o que consultar na Rinde Plus e responde com os dados da conta.',
      items: [
        { pregunta: 'Quais talhões têm alertas críticos hoje?', usa: 'Alertas' },
        { pregunta: 'Quanto choveu no Talhão 14 nos últimos 15 dias e o que diz a previsão?', usa: 'Clima' },
        { pregunta: 'Um resumo das safras de soja da La Esperanza, para mandar ao produtor.', usa: 'Talhões e safras' },
        { pregunta: 'Posso semear milho no Talhão 9 com o herbicida aplicado em junho?', usa: 'Carryover' },
        { pregunta: 'Registrar 23 mm de chuva de ontem nos talhões da fazenda Santa Rosa.', usa: 'Registro de chuva' },
        { pregunta: 'Com este laudo do laboratório, cadastrar a análise de solo do Talhão 3.', usa: 'Análise de solo' },
      ],
    },
    puede: {
      titulo: 'O que pode fazer',
      consultar: {
        titulo: 'Consultar',
        texto: 'Sempre disponível.',
        items: [
          'Talhões e safras: cultura, cultivar, data de semeadura, estádio e produtividade',
          'Alertas de todos os talhões ou de um, com severidade e zonas',
          'Clima: chuva e temperatura de 15 dias e previsão de 15 dias',
          'Risco de carryover de herbicidas por zona e princípio ativo',
          'A documentação da Rinde Plus, para explicar alertas e cálculos',
        ],
      },
      cargar: {
        titulo: 'Registrar e alterar dados',
        texto: 'Só se for habilitado ao conectar, e com confirmação.',
        items: [
          'Chuvas e irrigações',
          'Aplicações e monitoramentos',
          'Produtividade colhida e dados da safra',
          'Análises de solo, também a partir do laudo do laboratório',
          'De quais talhões chegam os alertas e as preferências do assistente',
        ],
      },
    },
    conectar: {
      titulo: 'Como conectar',
      bajada: 'Três passos, uma única vez. Disponível para qualquer usuário com um plano ativo.',
      url: 'https://mcp.rindeplus.com',
      copiar: 'Copiar',
      copiado: 'Copiado',
      pasos: [
        { titulo: 'Copiar o endereço', texto: 'É o mesmo para todas as IAs.' },
        { titulo: 'Adicionar como conector', texto: 'Nas configurações da IA, como conector personalizado ou servidor MCP remoto.' },
        { titulo: 'Entrar com a Rinde Plus', texto: 'Abre-se o acesso da Rinde Plus: ali se escolhe se a IA só consulta ou também registra dados.' },
      ],
      clientes: [
        { nombre: 'Claude', texto: 'No claude.ai ou no Claude Desktop: Configurações → Conectores → Adicionar conector personalizado.' },
        { nombre: 'ChatGPT', texto: 'Com o modo desenvolvedor ativado: Configurações → Aplicativos e conectores → Criar.' },
        { nombre: 'Gemini', texto: 'No Gemini Enterprise ou no Gemini CLI, como servidor MCP remoto.' },
      ],
      // Las tres de arriba no son las únicas: se suman más (en «Qué es» y en «Cómo conectarla»).
      mas: { chip: 'e muitas mais', titulo: 'Com a IA que você preferir', texto: 'Não só Claude, ChatGPT e Gemini: o Rinde Plus usa MCP, um padrão aberto, então se conecta com qualquer assistente que o suporte. E são cada vez mais.' },
      tutoriales: 'Na plataforma, em Tutoriais, há um vídeo passo a passo para cada uma.',
    },
    seguridad: {
      titulo: 'Segurança e controle',
      items: [
        { titulo: 'Sem compartilhar a senha', texto: 'A conexão usa OAuth: o acesso é feito na Rinde Plus e a IA recebe uma permissão, nunca a senha.' },
        { titulo: 'Consultar, ou também registrar', texto: 'Consultar vem sempre; registrar e alterar dados é uma opção à parte ao conectar.' },
        { titulo: 'Cada registro é confirmado', texto: 'Antes de gravar, a IA mostra o que vai registrar; só é salvo depois da confirmação.' },
        { titulo: 'As permissões da web', texto: 'A IA vê só os talhões do usuário e faz só o que o seu perfil permite na plataforma.' },
        { titulo: 'Conexão com validade', texto: 'Cada conexão dura 30 dias; depois é preciso entrar de novo.' },
      ],
    },
  },

  herramientas: {
    meta: {
      title: 'Ferramentas · Rinde Plus',
      description:
        'Clima, balanço hídrico, solo, ambientes, monitoramento, adubação, margem, alertas e relatórios: tudo o que a Rinde Plus acompanha em cada talhão.',
    },
    kicker: 'Ferramentas',
    titulo: 'Tudo o que a Rinde Plus acompanha em cada talhão',
    // Anatomía de un aviso: va dentro del grupo de avisos (ProductoPages.jsx).
    anatomia: {
      titulo: 'Anatomia de um aviso',
      bajada:
        'Cada aviso diz o que foi medido, com que critério foi lido e o que convém fazer. Este é um do balanço hídrico, como chega pelo WhatsApp.',
      mensaje: {
        encabezado: 'Estresse hídrico · Alerta antecipado',
        medido: 'Água disponível 52,3 % · DPV 1,2 kPa',
        criterio: 'Limiar 60 % · DPV máx. 1,7 · três dias seguidos',
        decision: 'Aplicar se a previsão subir o DPV.',
        lote: 'Talhão 14 · ambiente baixo',
        hora: '7:02',
      },
      partes: [
        { titulo: 'O que foi medido', texto: 'A água disponível vem do balanço hídrico diário do ambiente; o DPV, da temperatura e da umidade na localização do talhão.' },
        { titulo: 'O critério', texto: 'O limiar depende da cultura e do estádio em que está. Um dia isolado não basta: o alerta pede três dias seguidos.' },
        { titulo: 'A decisão', texto: 'O nível diz quão grave é e o que convém fazer. Se faltasse um dado, o aviso diria em vez de inventá-lo.' },
      ],
    },
    grupos: [
      {
        id: 'clima-agua',
        titulo: 'Clima e água',
        resumen: 'Chuva, temperatura, água útil e irrigação de cada talhão.', // en el menú Herramientas del header
        items: [
          { icono: 'clima', titulo: 'Clima da safra', texto: 'Chuva, temperatura e umidade na localização do talhão, com a previsão dos próximos dias.' },
          { icono: 'agua', titulo: 'Balanço hídrico', texto: 'A água disponível no perfil, dia a dia e por ambiente, com a origem de cada valor.' },
          { icono: 'riego', titulo: 'Irrigação', texto: 'Quanta água falta para atingir a produtividade-alvo, e o registro de cada irrigação.' },
          { icono: 'calor', titulo: 'Déficit de pressão de vapor', texto: 'O DPV, com uma faixa própria para cada estádio da cultura.' },
        ],
      },
      {
        id: 'suelo',
        titulo: 'Solo',
        resumen: 'Análises, laboratórios, corretivos e carry-over.', // en el menú Herramientas del header
        items: [
          { icono: 'suelo', titulo: 'Análise de solo', texto: 'Química, textura, água disponível, compactação e densidade, interpretadas com as faixas do método do laboratório.' },
          { icono: 'laboratorio', titulo: 'Laboratórios conectados', texto: 'O laboratório cadastra suas análises direto na planilha da conta, com registro de cada alteração.' },
          { icono: 'enmienda', titulo: 'Corretivos', texto: 'O que corrigir no solo e quanto, por ambiente.' },
          { icono: 'herbicida', titulo: 'Carryover de herbicidas', texto: 'Que cultura pode ser semeada depois de cada aplicação, por zona e princípio ativo.' },
        ],
      },
      {
        id: 'cultivo',
        titulo: 'Cultura e sanidade',
        resumen: 'Ambientes, mapas, monitoramento e estresse da cultura.', // en el menú Herramientas del header
        items: [
          { icono: 'ambientes', titulo: 'Ambientes e ensaios', texto: 'O talhão dividido em ambientes, com as faixas de ensaio de cada produtor.' },
          { icono: 'satelite', titulo: 'Mapas e imagens', texto: 'Índices de satélite Sentinel-2 e os mapas do talhão numa mesma tela.' },
          { icono: 'monitoreo', titulo: 'Monitoramento', texto: 'Visitas a campo com sua localização; as do monitor ficam para revisão.' },
          { icono: 'vigia', titulo: 'Estresse da cultura', texto: 'Índice de estresse VIG IA para decidir quando vale a pena um bioinsumo.' },
        ],
      },
      {
        id: 'nutricion-margen',
        titulo: 'Nutrição e margem',
        resumen: 'Doses, curvas de resposta, lacunas e margem.', // en el menú Herramientas del header
        items: [
          { icono: 'dosis', titulo: 'Adubação', texto: 'A dose de máxima eficiência econômica por ambiente, com os preços do talhão.' },
          { icono: 'curva', titulo: 'Curvas de resposta', texto: 'Quanto rende cada quilo de nutriente, com os ensaios do próprio campo.' },
          { icono: 'brecha', titulo: 'Lacunas de produtividade', texto: 'Produtividade base, potencial, adubada e colhida: onde se perdeu produtividade.' },
          { icono: 'margen', titulo: 'Análise econômica', texto: 'A margem do talhão e de cada ambiente antes de decidir.' },
        ],
      },
      {
        id: 'avisos',
        titulo: 'Alertas e relatórios',
        resumen: 'Alertas por WhatsApp, relatórios em PDF e IA.', // en el menú Herramientas del header
        items: [
          { icono: 'alerta', titulo: 'Alertas', texto: 'Hídricos, de calor, de doenças e de fitotoxicidade, com sua severidade e as zonas do talhão.' },
          { icono: 'whatsapp', titulo: 'Assistente pelo WhatsApp', texto: 'Um aviso diário que pode ser respondido, e o registro de chuvas, irrigações e monitoramentos pelo chat.' },
          { icono: 'informe', titulo: 'Relatórios em PDF', texto: 'Do talhão, de adubação, hídrico e de sanidade, prontos para compartilhar.' },
          { icono: 'ia', titulo: 'Rinde Plus na sua IA', texto: 'Os mesmos dados no Claude, no ChatGPT e no Gemini.', pagina: 'ia' },
        ],
      },
    ],
    verMas: 'Ver mais',
  },

  guia: {
    meta: {
      title: 'Uso da plataforma · Rinde Plus',
      description: 'Primeiros passos na Rinde Plus: entrar, cadastrar talhões e solo, acompanhar a safra, receber avisos e compartilhar relatórios.',
    },
    kicker: 'Uso da plataforma',
    titulo: 'Primeiros passos na Rinde Plus',
    lead: 'Do primeiro cadastro ao primeiro aviso, na ordem em que a plataforma é usada.',
    secciones: {
      pasos: 'Primeiros passos',
      // Tutoriales y ayuda van en un mismo bloque: un solo atajo.
      ayuda: 'Tutoriais e ajuda',
    },
    pasosTitulo: 'Primeiros passos',
    pasosBajada: 'Seis passos, do primeiro cadastro ao primeiro alerta.',
    pasos: [
      { titulo: 'Entrar', texto: 'Em cloud.rindeplus.com, com o usuário criado pelo administrador da conta. No celular, instala-se como um app.', enlace: 'instalar' },
      { titulo: 'Cadastrar fazendas e talhões', texto: 'Empresas, fazendas, talhões e safras pelo painel de administração, um por um ou com o cadastro em massa de contornos.' },
      { titulo: 'Incluir o solo', texto: 'As análises são lançadas em planilha, importadas do arquivo do laboratório ou cadastradas pelo próprio laboratório.' },
      { titulo: 'Acompanhar cada talhão', texto: 'A tela do talhão reúne clima, água disponível, ambientes, monitoramentos, aplicações e alertas da safra.' },
      { titulo: 'Receber os avisos', texto: 'Cada usuário escolhe de quais empresas e talhões recebe os alertas pelo WhatsApp. O aviso pode ser respondido.' },
      { titulo: 'Compartilhar e perguntar', texto: 'Relatórios em PDF prontos para enviar e, se conectada, as mesmas consultas pelo Claude, ChatGPT ou Gemini.', enlace: 'ia' },
    ],
    tutoriales: {
      titulo: 'Tutoriais em vídeo',
      texto: 'Dentro da plataforma, o botão Tutoriais abre vídeos curtos de cada tela, com busca e um link para compartilhar cada um.',
      ingresar: 'Entrar na plataforma',
    },
    ayuda: {
      titulo: 'Se algo não der certo',
      texto: 'A equipe responde pelo WhatsApp, com alguém que conhece a plataforma e o campo.',
      cta: 'Escrever para a equipe',
    },
  },

  novedades: {
    meta: {
      title: 'Novidades · Rinde Plus',
      description: 'O que a plataforma Rinde Plus incorporou por último, do mais recente ao mais antigo.',
    },
    kicker: 'Novidades',
    titulo: 'O mais recente na Rinde Plus',
    lead: 'O que foi incorporado à plataforma, do mais recente ao mais antigo.',
    // `fecha` em ISO (AAAA-MM-DD): a página a escreve no idioma.
    // `tipo`: nuevo | mejora. `pagina` (opcional): ia, herramientas ou guia.
    entradas: [
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Rinde Plus na sua IA',
        titulo: 'A análise de solo, a partir do laudo do laboratório',
        texto: 'Basta passar o laudo do laboratório para a IA e ela cadastra a análise do talhão: antes pergunta o que falta e mostra a prévia. O cadastro pode ser desfeito.',
        pagina: 'ia',
      },
      {
        fecha: '2026-12-02',
        tipo: 'nuevo',
        area: 'Conta',
        titulo: 'Contas vinculadas',
        texto: 'Quem trabalha para várias contas as vincula pelo seu perfil e passa de uma para outra pelo cabeçalho, com um só acesso.',
      },
      {
        fecha: '2026-12-01',
        tipo: 'mejora',
        area: 'Adversidades',
        titulo: 'Fotos, vídeos e imagens de satélite em cada adversidade',
        texto: 'Cada adversidade leva suas fotos, capturas de tela, vídeos, documentos ou imagens de satélite, guardados de forma privada.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'nuevo',
        area: 'Solo',
        titulo: 'Usuário laboratório',
        texto: 'Cada conta pode dar ao seu laboratório um usuário próprio para cadastrar as análises direto nas suas planilhas, com registro de cada alteração.',
        pagina: 'herramientas',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Alertas',
        titulo: 'Escolher de quais talhões chegam os alertas',
        texto: 'Cada usuário liga ou desliga os alertas do WhatsApp por empresa, fazenda ou talhão, inclusive pedindo ao assistente ou à IA.',
      },
      {
        fecha: '2026-11-30',
        tipo: 'mejora',
        area: 'Monitoramento',
        titulo: 'Monitoramentos com revisão',
        texto: 'As visitas do monitor ficam pendentes até o responsável revisá-las, e a home filtra os talhões com visitas a revisar.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'nuevo',
        area: 'Plantas de cobertura',
        titulo: 'Avisos de dessecação pelo WhatsApp',
        texto: 'O assistente avisa quando convém dessecar a planta de cobertura, pergunta se já foi feito e registra.',
      },
      {
        fecha: '2026-11-26',
        tipo: 'mejora',
        area: 'Clima',
        titulo: 'DPV com faixa por estádio',
        texto: 'O déficit de pressão de vapor é calculado para o dia inteiro, e cada estádio da cultura tem sua própria faixa.',
      },
    ],
    tipos: { nuevo: 'Novo', mejora: 'Melhoria' },
    ver: 'Ver mais',
  },
};

export default producto;

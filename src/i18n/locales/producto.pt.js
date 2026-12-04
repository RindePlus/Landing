// Páginas de Produto e Recursos (português do Brasil): Rinde Plus na sua
// IA, Ferramentas, Uso da plataforma e Novidades. Mesma estrutura de
// producto.es.js e mesmas regras de pt.jsx: só o que a plataforma faz hoje.
// 'Lote' → talhão, 'campo' → fazenda, 'ambiente' → ambiente de manejo,
// 'campaña' → safra, 'rinde' → produtividade.

const producto = {
  ia: {
    meta: {
      title: 'Conector MCP · Rinde Plus',
      description:
        'Com o conector MCP da Rinde Plus, Claude, ChatGPT, Gemini e outras IAs consultam os alertas, o clima e as safras de cada talhão e, com permissão, registram chuvas, aplicações e monitoramentos.',
    },
    titulo: 'Seus talhões, na conversa com a sua IA',
    lead:
      'Com o conector MCP, a IA do dia a dia consulta os dados de cada talhão e, com permissão, registra o que acontece no campo.',
    compatibles: { aria: 'Funciona com', mas: 'e mais' },
    ctaConectar: 'Como conectar',
    secciones: {
      ejemplos: 'Exemplos',
      puede: 'Consultar e registrar',
      conectar: 'Como conectar',
      seguridad: 'Segurança',
    },
    ejemplos: {
      titulo: 'Perguntas que você pode fazer',
      items: [
        'Quais talhões têm alertas críticos hoje?',
        'Quanto choveu no Talhão 14 nesta quinzena e o que diz a previsão?',
        'Posso semear milho no Talhão 9 com o herbicida aplicado em junho?',
        'Registrar 23 mm de chuva de ontem nos talhões da Santa Rosa.',
      ],
    },
    puede: {
      titulo: 'Da consulta ao registro',
      consultar: {
        titulo: 'Consultar',
        texto: 'Sempre disponível.',
        items: [
          'Talhões e safras: cultura, variedade, semeadura, estádio e produtividade',
          'Alertas, com severidade e zonas',
          'Clima: os últimos 15 dias e a previsão',
          'Carryover de herbicidas por zona e princípio ativo',
          'A documentação da Rinde Plus',
        ],
      },
      cargar: {
        titulo: 'Registrar e alterar dados',
        texto: 'Com permissão, e cada registro é confirmado.',
        items: [
          'Chuvas e irrigações',
          'Aplicações e monitoramentos',
          'Produtividade e dados da safra',
          'Análises de solo, também a partir do laudo do laboratório',
          'De quais talhões chegam os alertas',
        ],
      },
    },
    conectar: {
      titulo: 'Como conectar',
      url: 'https://mcp.rindeplus.com',
      copiar: 'Copiar',
      copiado: 'Copiado',
      pasos: [
        { titulo: 'Copiar o endereço', texto: 'O mesmo para todas as IAs.' },
        { titulo: 'Adicionar como conector', texto: 'Nas configurações da IA, como conector personalizado ou servidor MCP remoto.' },
        { titulo: 'Entrar com a Rinde Plus', texto: 'E escolher se a IA só consulta ou também registra dados.' },
      ],
      tutoriales: { titulo: 'Tutoriais', texto: 'Cada IA se configura de um jeito: dentro da plataforma há um vídeo passo a passo para Claude, ChatGPT e Gemini.', ingresar: 'Entrar para ver' },
    },
    seguridad: {
      titulo: 'Segurança',
      items: [
        { titulo: 'Sem compartilhar a senha', texto: 'A conexão usa OAuth: a IA recebe uma permissão, nunca a senha.' },
        { titulo: 'As mesmas permissões da web', texto: 'A IA vê só os talhões do usuário e faz só o que o seu perfil permite.' },
        { titulo: 'Nada é registrado sem confirmar', texto: 'Antes de mudar um dado, a IA mostra o que vai registrar e espera a confirmação.' },
        { titulo: 'Vence em 30 dias', texto: 'Depois é preciso entrar de novo com a Rinde Plus.' },
      ],
    },
  },

  herramientas: {
    meta: {
      title: 'Ferramentas · Rinde Plus',
      description:
        'Clima, balanço hídrico, solo, ambientes, monitoramento, adubação, margem, alertas e relatórios: tudo o que a Rinde Plus acompanha em cada talhão.',
    },
    titulo: 'Tudo o que a Rinde Plus acompanha em cada talhão',
    grupos: [
      {
        id: 'clima-agua',
        titulo: 'Clima e água',
        items: [
          { icono: 'clima', titulo: 'Clima da safra', texto: 'Chuva, temperatura, umidade e previsão no talhão.' },
          { icono: 'agua', titulo: 'Balanço hídrico', texto: 'A água disponível no perfil, dia a dia e por ambiente.' },
          { icono: 'riego', titulo: 'Irrigação', texto: 'Quanta água falta para a produtividade-alvo, e cada irrigação registrada.' },
          { icono: 'calor', titulo: 'Déficit de pressão de vapor', texto: 'Com uma faixa própria para cada estádio da cultura.' },
        ],
      },
      {
        id: 'suelo',
        titulo: 'Solo',
        items: [
          { icono: 'suelo', titulo: 'Análise de solo', texto: 'Química, textura, água disponível e compactação, com as faixas do laboratório.' },
          { icono: 'laboratorio', titulo: 'Laboratórios conectados', texto: 'O laboratório cadastra suas análises direto na conta.' },
          { icono: 'enmienda', titulo: 'Corretivos', texto: 'O que corrigir no solo e quanto, por ambiente.' },
          { icono: 'herbicida', titulo: 'Carryover de herbicidas', texto: 'O que pode ser semeado depois de cada aplicação.' },
        ],
      },
      {
        id: 'cultivo',
        titulo: 'Cultura e sanidade',
        items: [
          { icono: 'ambientes', titulo: 'Ambientes e ensaios', texto: 'O talhão em ambientes, com as faixas de ensaio.' },
          { icono: 'satelite', titulo: 'Mapas e imagens', texto: 'Índices Sentinel-2 e os mapas do talhão numa tela.' },
          { icono: 'monitoreo', titulo: 'Monitoramento', texto: 'Visitas a campo com sua localização, e sua revisão.' },
          { icono: 'vigia', titulo: 'Estresse da cultura', texto: 'Quando vale a pena aplicar um bioinsumo.' },
        ],
      },
      {
        id: 'nutricion-margen',
        titulo: 'Nutrição e margem',
        items: [
          { icono: 'dosis', titulo: 'Adubação', texto: 'A dose de máxima eficiência econômica por ambiente.' },
          { icono: 'curva', titulo: 'Curvas de resposta', texto: 'Quanto rende cada quilo de nutriente no próprio campo.' },
          { icono: 'brecha', titulo: 'Lacunas de produtividade', texto: 'Base, potencial, adubada e colhida: onde se perdeu produtividade.' },
          { icono: 'margen', titulo: 'Análise econômica', texto: 'A margem do talhão e de cada ambiente.' },
        ],
      },
      {
        id: 'avisos',
        titulo: 'Alertas e relatórios',
        items: [
          { icono: 'alerta', titulo: 'Alertas', texto: 'Hídricos, de calor, de doenças e de fitotoxicidade, por zona.' },
          { icono: 'whatsapp', titulo: 'Assistente pelo WhatsApp', texto: 'Um aviso diário para responder e registrar dados pelo chat.' },
          { icono: 'informe', titulo: 'Relatórios em PDF', texto: 'Do talhão, de adubação, hídrico e de sanidade.' },
          { icono: 'ia', titulo: 'Conector MCP', texto: 'Os mesmos dados no Claude, ChatGPT, Gemini e outras IAs.', pagina: 'ia' },
        ],
      },
    ],
    verMas: 'Ver mais',
  },

  // Uso de la plataforma: la sección Recursos de la home (Recursos.jsx) y
  // sus entradas en el menú. Ya no es una página aparte.
  guia: {
    kicker: 'Uso da plataforma',
    secciones: {
      pasos: 'Primeiros passos',
      tutoriales: 'Tutoriais',
    },
    pasosTitulo: 'Primeiros passos',
    pasos: [
      { titulo: 'Entrar', texto: 'Do computador ou do celular, como um app.' },
      { titulo: 'Cadastrar fazendas e talhões', texto: 'Um por um ou todos os contornos de uma vez.' },
      { titulo: 'Incluir o solo', texto: 'O próprio laboratório pode cadastrar.' },
      { titulo: 'Acompanhar cada talhão', texto: 'Clima, água disponível, monitoramentos e alertas em uma tela.' },
      { titulo: 'Receber os avisos', texto: 'Pelo WhatsApp, dos talhões que cada um escolhe.' },
      { titulo: 'Compartilhar e perguntar', texto: 'Relatórios em PDF e consultas pelo Claude, ChatGPT ou Gemini.' },
    ],
    tutoriales: {
      titulo: 'Tutoriais',
      texto: 'Um vídeo curto de cada tela, disponível ao entrar na plataforma.',
      ingresar: 'Entrar para assistir',
    },
    educacion: {
      titulo: 'Educação',
      texto: 'Nove conceitos agronômicos e como aparecem no Rinde Plus.',
      ver: 'Ver Educação',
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

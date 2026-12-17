import { LuShare } from 'react-icons/lu';
import paginasBase from './paginas.pt';
import producto from './producto.pt';
import piezas from './ui.pt';
import { APP_URL } from '../../data/links';

const paginas = { ...paginasBase, ...producto };

// Enlace a la plataforma en los pasos de instalación: se toca y se abre.
const APP = (
  <a className="rp-install__link" href={APP_URL}>
    cloud.rindeplus.com
  </a>
);

// Português do Brasil. Mesma estrutura e mesmas afirmações de es.jsx: só o
// que a plataforma faz hoje. 'Lote' → talhão, 'ambiente' → ambiente de
// manejo, 'campaña' → safra. Tom neutro, sem perguntas nos títulos.

const pt = {
  // Piezas de la plataforma y mosaico de la home (ui.*.js).
  ...piezas,
  // Sobre nós e Educação (./paginas.pt.js); IA, Ferramentas, Uso e
  // Novidades (./producto.pt.js).
  paginas,

  meta: {
    title: 'Rinde Plus · Inteligência agronômica para cada talhão',
    description:
      'A Rinde Plus integra o clima, o solo, os ambientes e o histórico de cada talhão e transforma tudo em decisões: o que fazer, quando e se vale a pena.',
  },

  whatsapp: {
    message: 'Olá, quero mais informações sobre a Rinde Plus',
    cta: 'Vamos conversar pelo WhatsApp',
  },

  header: {
    openMenu: 'Abrir menu',
    nav: {
      producto: 'Produto',
      herramientas: 'Ferramentas',
      recursos: 'Recursos',
      about: 'Sobre nós',
      contact: 'Contato',
    },
    // Painéis dos menus do header (Header.jsx). Cada entrada leva a um lugar
    // diferente e nenhuma se repete. Produto: o que é a Rinde Plus (a IA e o
    // que está na página inicial, com esse rótulo). Ferramentas: os grupos
    // com todas as suas ferramentas. Recursos: as páginas para aprender e
    // partes delas. Contato: os canais, sem sair da página.
    paneles: {
      producto: {
        // Va a la izquierda, en el orden de la página principal.
        inicio: {
          titulo: 'Início',
          items: {
            impacto: { titulo: 'Impacto', texto: 'Hectares, grão e carbono da última safra.' },
            plataforma: { titulo: 'Plataforma', texto: 'As ferramentas de cada talhão, do planejamento ao fechamento.' },
          },
        },
        ia: { titulo: 'Rinde Plus na sua IA', texto: 'Seus talhões no Claude, ChatGPT e Gemini, com um conector MCP.', cta: 'Como funciona' },
      },
      herramientas: { ver: 'Todas as ferramentas' },
      recursos: {
        guia: { titulo: 'Uso da plataforma', instalar: 'O app no celular' },
        educacion: { titulo: 'Educação' },
      },
      contacto: { oficina: 'Escritório', copiar: 'Copiar o e-mail', copiado: 'Copiado', escribir: 'Escrever um e-mail' },
    },
    // Barra de seções (SubNav.jsx): aparece ao rolar além da abertura.
    subnav: 'Seções desta página',
    secciones: {
      impacto: 'Impacto',
      plataforma: 'Plataforma',
      vigia: 'VigIA',
      recursos: 'Recursos',
      instalar: 'Instalar',
      nosotros: 'Sobre nós',
      contacto: 'Contato',
    },
    // Páginas sueltas al pie del menú (Header.jsx).
    paginas: { titulo: 'Páginas', mcp: 'Conector MCP', educacion: 'Educação' },
    themeDark: 'Modo escuro',
    themeLight: 'Modo claro',
    themeSwitchAria: 'Alternar entre modo claro e escuro',
    toLight: 'Ativar modo claro',
    toDark: 'Ativar modo escuro',
    login: 'Entrar',
    loginLong: 'Entrar na plataforma',
    language: 'Idioma',
    logoAlt: 'Rinde Plus',
  },

  // Destaques da home: o que queremos que quem lê conheça (não «novidades»:
  // pode ser lido a qualquer momento). Hoje é um, a conexão com a IA; para
  // somar outro, adiciona-se um elemento a `items` (e seu desenho em
  // Destacados.jsx, ou nenhum). O primeiro fica grande abaixo do hero.
  destacados: {
    titulo: 'Destaques',
    items: [
      {
        id: 'ia',
        pagina: 'ia',
        titulo: 'A Rinde Plus também responde pela sua IA',
        texto: 'A IA do dia a dia consulta os alertas, o clima e as safras de cada talhão e registra dados com confirmação.',
        compatibles: { aria: 'Funciona com', mas: 'e mais' },
        cta: 'Como funciona',
        visual: 'chat',
      },
    ],
  },

  // Conversa de exemplo (desenho do destaque, do painel Produto e da
  // página da IA): como fica qualquer chat, sem marca.
  chatIa: {
    titulo: 'Seu assistente de IA',
    conectado: 'Rinde Plus conectado',
    aria: 'Exemplo de conversa com uma IA conectada à Rinde Plus',
    pregunta: 'Quais talhões têm alerta de estresse hídrico esta semana?',
    herramienta: 'Consultou a Rinde Plus',
    respuesta: 'Dois talhões da La Esperanza estão em alerta:',
    lotes: [
      { nombre: 'Talhão 14 (soja)', texto: 'água disponível em 48 %, abaixo do limite da fase.' },
      { nombre: 'Talhão 9 (milho)', texto: '55 %, perto do limite.' },
    ],
    cierre: 'A previsão não traz chuva até quinta-feira. Registro a irrigação do Talhão 14?',
    composer: 'Responder…',
    enviar: 'Enviar',
  },

  // Seção VigIA da home (Vigia.jsx), entre Plataforma e Recursos: o
  // índice de estresse e o que ele pede, sem contar como é calculado.
  vigia: {
    titulo: 'O nível de estresse de cada talhão, todos os dias',
    texto: 'O VigIA combina o balanço hídrico com o déficit de pressão de vapor (DPV) para estimar com precisão o estresse da cultura.',
    puntos: [
      { titulo: 'Monitoramento diário', texto: 'Cada ambiente do talhão, atualizado todos os dias com a última previsão do tempo.' },
      { titulo: 'Nível de estresse', texto: 'Sem estresse, leve, moderado ou alto, segundo a água útil e o DPV.' },
      { titulo: 'Recomendações acionáveis', texto: 'Aplicar um bioinsumo, irrigar se o talhão tem irrigação ou monitorar doenças se há risco fúngico.' },
    ],
    cta: 'Mais sobre o VigIA BioEstrés',
    ctaAria: 'Mais sobre o VigIA BioEstrés (abre em outra aba)',
  },

  hero: {
    titleA: 'Inteligência agronômica',
    titleB: 'para cada talhão',
    subtitle: (
      <>
        A Rinde Plus integra o clima, o solo, os ambientes e o histórico de
        cada talhão e transforma tudo em decisões.
      </>
    ),
    ctaCampaign: 'Ver a plataforma',
    mapAria: 'Talhão desenhado com seu mapa de vigor por ambiente, linhas de plantio e curvas de nível',
    // Hero con la foto satelital (HERO_MODO = 'satelital', HeroSatelital.jsx).
    // La atribución de Esri va como texto cerca de la imagen: lo mínimo que
    // piden sus términos de mapas estáticos (Esri y sus proveedores).
    satelital: {
      aria: 'Imagem de satélite de um talhão de 89 ha no centro de Córdoba, Argentina, cercado por outros talhões, com suas camadas de ambientes, NDVI, umidade e produtividade',
      credito: '© Esri, Vantor, Earthstar Geographics',
    },
    // Notificações das cenas do talhão do hero (doc/ANIMACION_LOTE.md).
    avisoApp: { lote: 'Talhão 7', ahora: 'agora' },
    ambientes: { alto: 'ALTA', medio: 'MÉDIA', bajo: 'BAIXA' },
    avisos: {
      planificar: { titulo: 'Ambientes prontos', texto: 'Produtividade potencial de 8,6 a 10,4 t/ha por ambiente.' },
      preparar: { titulo: 'Análise de solo', texto: '9 amostras interpretadas, 3 por ambiente.' },
      ndvi: { titulo: 'NDVI atualizado', texto: 'Nova imagem de satélite: vigor uniforme, menor no ambiente BAIXA.' },
      humedad: { titulo: 'Umidade do solo', texto: 'Água disponível: 68 % no talhão e 52 % no ambiente BAIXA.' },
      sequia: { titulo: 'Alerta hídrico', texto: 'Ambiente BAIXA com 32 % de água disponível. Irrigação necessária para a produtividade-alvo.' },
      calor: { titulo: 'Alerta de calor', texto: 'Máximas de 36 °C na quinta e na sexta, em plena floração.' },
      lluvia: { titulo: 'Alerta sanitário', texto: '48 mm em dois dias: risco de doenças fúngicas no ambiente ALTA.' },
      cerrar: { titulo: 'Fechamento da safra', texto: 'Lacuna de produtividade de 1,1 t/ha no ambiente BAIXA.' },
    },
  },

  trusted: {
    title: 'Confiam em nós',
  },

  // Seção Impacto. Os números chegam já formatados em `d` (ver
  // ImpactSection.jsx). "Safra" é o ano agrícola; cada talhão num ano é um
  // "ciclo produtivo".
  impacto: {
    title: 'Mais grão e mais captura de CO₂',
    subtitle: (d) => `Números da safra ${d.campana} nos talhões que a Rinde Plus acompanha.`,
    indicadores: {
      hectareas: (d) => `monitorados na última safra (${d.campana})`,
      grano: () => 'de grão extra pelo manejo de lacunas',
      carbono: () => 'de CO₂ extra que fica no solo',
      suelo: () => 'análises de solo interpretadas',
    },
    pista: 'Os indicadores com seta abrem o detalhe por cultura',
    cerrar: 'Fechar detalhe',
    cultivos: { maiz: 'Milho', soja: 'Soja', trigo: 'Trigo', girasol: 'Girassol', otros: 'Outras culturas' },
    total: 'Total',
    tablas: {
      hectareas: {
        titulo: (d) => `Hectares por cultura, safra ${d.campana}`,
        columnas: ['Cultura', 'Hectares', 'Parcela', 'Produtividade média (kg/ha)'],
      },
      grano: {
        titulo: (d) => `Grão extra por cultura, safra ${d.campana}`,
        columnas: ['Cultura', 'kg/ha extra', 'Grão extra'],
      },
      carbono: {
        titulo: (d) => `Carbono extra por cultura (t CO₂), safra ${d.campana}`,
        columnas: ['Cultura', 'Fixado', 'Volta ao solo', 'Fica estável'],
      },
      suelo: {
        titulo: (d) => `Análises de solo por cultura, safra ${d.campana}`,
        columnas: ['Cultura', 'Análises', 'Parcela'],
      },
    },
    pie: {
      linea: (d) => `+${d.historia} ha de dados produtivos em ${d.campanas} safras (${d.desde} a ${d.hasta})`,
    },
  },

  // Sobre nós, como seção da home (Nosotros.jsx): a equipe e os
  // colaboradores externos, cada um com sua instituição ou empresa.
  equipo: {
    titulo: 'Agronomia e software, uma mesma equipe',
    // Pestañas (un grupo a la vez): la del equipo; la otra usa colaboradores.titulo.
    pestana: 'Equipe',
    miembros: [
      { nombre: 'Marcos Flesia', rol: 'Cofundador e CEO', profesion: 'Eng. agrônomo, mestre em Ciência de Dados', area: 'agro' },
      { nombre: 'Diego Chiaraviglio', rol: 'Cofundador e diretor científico', profesion: 'Eng. agrônomo, Esp. em Ciência do Solo', area: 'agro' },
      { nombre: 'Santiago Quesada', rol: 'Sócio e CTO', profesion: 'Eng. de sistemas de informação', area: 'sis' },
      { nombre: 'Manuel Frías', rol: 'Desenvolvimento de software', profesion: 'Eng. de sistemas de informação', area: 'sis' },
      { nombre: 'Ángeles Sanz', rol: 'Responsável por produto e clientes', profesion: 'Engenheira\nagrônoma', area: 'agro' },
      { nombre: 'Tomás Abrate', rol: 'Desenvolvimento de software', profesion: 'Eng. de sistemas de informação', area: 'sis' },
    ],
    colaboradores: {
      titulo: 'Colaboradores externos',
      junto: 'Com a equipe da',
      miembros: [
        { nombre: 'Marcelo Cantarero', rol: 'Validação teórica e acadêmica', cargo: 'Prof. Culturas Extensivas', org: 'fca' },
        { nombre: 'Sergio Luque', rol: 'Validação teórica e acadêmica', cargo: 'Prof. Culturas Extensivas', org: 'fca' },
        { nombre: 'Emiliano Ferace', rol: 'Validação a campo e manejo do solo', org: 'aas' },
        { nombre: "Juan Dall'Orso", rol: 'Ensaios de insumos e manejo de culturas', org: 'agroconsultor' },
        { nombre: 'Lucas Andreoni', rol: 'Bioinsumos e agricultura regenerativa', org: 'biored' },
      ],
    },
  },

  cta: {
    title: 'Vamos falar dos seus talhões',
    vision:
      'Nossa visão: que cada talhão seja decidido com critério agronômico, não só os de quem pode pagar uma equipe técnica.',
    button: 'Vamos conversar pelo WhatsApp',
    hint: 'Sem formulários · resposta da equipe em menos de 24 h',
  },

  install: {
    title: 'A Rinde Plus no seu celular',
    ios: {
      name: 'iPhone',
      steps: [
        <>Abrir {APP} no <strong>Safari</strong>.</>,
        <>Tocar em <strong>Compartilhar</strong> <LuShare className="rp-install__inline-icon" aria-hidden="true" />, na barra de baixo.</>,
        <>Escolher <strong>Adicionar à Tela de Início</strong>.</>,
        <>Tocar em <strong>Adicionar</strong> para confirmar.</>,
      ],
    },
    android: {
      name: 'Android',
      steps: [
        <>Abrir {APP} no <strong>Chrome</strong>.</>,
        <>Tocar no menu <strong>⋮</strong> no canto superior direito.</>,
        <>Escolher <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</>,
        <>Tocar em <strong>Instalar</strong> para confirmar.</>,
      ],
    },
  },

  credits: {
    lead: 'Fotos',
    via: 'via Wikimedia Commons',
    photos: [
      'Talhões do pampa vistos do avião, Murray Foubister',
      'Plantação de soja na Argentina, Alfonso',
      'Milho em plantio direto, Tiago Firmino Boaventura',
      'Milho com estresse por seca, CraneStation',
      'Pulverizador sobre soja, United Soybean Board / Soybean Checkoff',
    ],
  },

  footer: {
    email: 'E-mail',
    emailAria: 'Enviar e-mail para inforindeplus@gmail.com',
    instagram: 'Instagram',
    instagramAria: 'Abrir o Instagram da Rinde Plus',
    whatsapp: 'WhatsApp',
    whatsappAria: 'Abrir conversa no WhatsApp',
    officeAria: 'Ver localização no Google Maps',
    rights: 'Todos os direitos reservados.',
    made: 'Feito com dados e critério agronômico',
    legalNav: 'Informações legais',
    privacy: 'Política de privacidade',
  },
};

export default pt;

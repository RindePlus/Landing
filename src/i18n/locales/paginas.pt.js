// Página Educação (português do Brasil). Mesma estrutura de
// paginas.es.js.

const paginas = {
  educacion: {
    meta: {
      title: 'Educação · Rinde Plus',
      description:
        'Nove conceitos agronômicos explicados: ambientes, lei de Liebig, água disponível, carryover, dose ótima, balanço hídrico, DPV, NDVI e lacuna.',
    },
    kicker: 'Educação',
    title: 'O que há por trás de cada número',
    comoSeLee: 'O que levar em conta',
    lecciones: [
      {
        id: 'ambientes',
        momento: 'planificar',
        termino: 'Ambientes',
        definicion: 'Zonas do talhão que se comportam de forma parecida pelo solo, relevo e histórico. Produzem diferente e pedem manejos diferentes.',
        lectura: 'Antes de comparar números, ver de que ambiente é cada um: uma produtividade baixa no ambiente baixo pode ser um bom resultado.',
        etiquetas: { alto: 'Alto', medio: 'Médio', bajo: 'Baixo' },
      },
      {
        id: 'ley-del-minimo',
        momento: 'planificar',
        termino: 'Lei de Liebig',
        definicion: 'A produtividade fica limitada pelo nutriente mais escasso, mesmo que os outros sobrem. E acima de todos está a água da safra.',
        lectura: 'Adubar um nutriente que não limita não aumenta a produtividade. O que importa é o mais curto.',
        demo: {
          ejemplo: 'Exemplo com milho',
          pista: 'Toque numa barra para adubar esse nutriente.',
          nutrientes: ['Nitrogênio', 'Fósforo', 'Potássio', 'Cálcio', 'Magnésio', 'Enxofre'],
          simbolos: ['N', 'P', 'K', 'Ca', 'Mg', 'S'],
          techo: 'Teto da água',
          rinde: 'Produtividade',
          limita: 'Limita',
          agua: 'a água',
          fertilizar: (n) => `Adubar com ${n}`,
          reiniciar: 'Começar de novo',
        },
      },
      {
        id: 'agua-util',
        momento: 'preparar',
        termino: 'Água disponível',
        definicion: 'A água do solo que a cultura consegue aproveitar: 0 % no ponto de murcha, 100 % na capacidade de campo.',
        lectura: 'Um 0 % não é solo seco: é água que a cultura já não pode usar. O que importa é quanto falta para o limiar da cultura.',
        etiquetas: { pmp: 'Ponto de murcha', cc: 'Capacidade de campo', umbral: 'Limiar', hoy: 'Hoje' },
      },
      {
        id: 'carry-over',
        momento: 'preparar',
        termino: 'Carryover de herbicidas',
        definicion: 'O que resta de um herbicida no solo e pode prejudicar a cultura seguinte. Degrada mais rápido com calor e chuva.',
        lectura: 'O que conta é o resíduo no dia da semeadura, não no da aplicação. Se na semeadura passa do limite da bula, é preciso esperar.',
        etiquetas: { aplicacion: 'Aplicação', siembra: 'Semeadura', limite: 'Limite da bula', espera: 'Dias de espera' },
      },
      {
        id: 'dosis-optima',
        momento: 'fertilizar',
        termino: 'Dose de máxima eficiência econômica',
        definicion: 'Cada quilo de fertilizante acrescenta menos produtividade que o anterior. A dose ótima é onde o último quilo ainda se paga com o grão que acrescenta.',
        lectura: 'Buscar a produtividade máxima quase nunca é negócio: os últimos quilos de fertilizante custam mais do que devolvem.',
        etiquetas: { dosis: 'Dose', rinde: 'Produtividade', optima: 'Ótima econômica', maximo: 'Máxima' },
      },
      {
        id: 'balance-hidrico',
        momento: 'acompanar',
        termino: 'Balanço hídrico e período crítico',
        definicion: 'A conta diária da água do solo: soma chuva e irrigação e desconta o que a cultura consome. O período crítico são os estádios em que a falta de água mais afeta a produtividade.',
        lectura: 'O mesmo déficit pesa muito mais no período crítico. Aí convém olhar a previsão das próximas duas semanas.',
        etiquetas: { umbral: 'Limiar', critico: 'Período crítico', hoy: 'Hoje', pronostico: 'Previsão' },
      },
      {
        id: 'dpv',
        momento: 'acompanar',
        termino: 'Déficit de pressão de vapor',
        definicion: 'O quão seco está o ar: a diferença entre o vapor que poderia ter e o que tem. Alto, exige água da cultura; baixo, favorece os fungos.',
        lectura: 'Um dia isolado fora da faixa a planta aguenta. O que pesa são vários dias seguidos.',
        etiquetas: { alto: 'Ar seco', sano: 'Zona saudável', bajo: 'Risco fúngico', dias: 'Dias' },
      },
      {
        id: 'ndvi',
        momento: 'acompanar',
        termino: 'NDVI',
        definicion: 'Um índice de satélite calculado com a luz vermelha e infravermelha que a cultura reflete. Mais alto, mais biomassa verde e ativa.',
        lectura: 'Serve para comparar: zonas do mesmo talhão ou o mesmo talhão em outra data. As nuvens e sua sombra o enganam.',
        etiquetas: { bajo: 'Baixo', alto: 'Alto', pixel: 'Cada quadro: 10 × 10 m' },
      },
      {
        id: 'brecha',
        momento: 'cerrar',
        termino: 'Produtividade potencial e lacuna',
        definicion: 'A potencial é o teto que a água da safra impõe. A lacuna é a distância entre esse teto e o que o talhão produz.',
        lectura: 'Uma lacuna grande com água de sobra costuma falar de nutrientes. Se a água é que limita, adubar mais não a fecha.',
        etiquetas: { potencial: 'Potencial', fertilizando: 'Adubando', base: 'Base', cosechado: 'Colhida', brecha: 'Lacuna' },
      },
    ],
    fuentes: {
      titulo: 'De onde vem a informação',
      corto: 'Fontes', // en la barra de secciones
      propios: [
        { titulo: 'Modelos da equipe agronômica', texto: 'Carryover, coeficientes de cultura e exigências de nutrientes, calibrados a partir das bulas e da experiência de campo.' },
        { titulo: 'Revisões com talhões reais', texto: 'Os cálculos são comparados com dados de campo e ajustados quando não coincidem.' },
        { titulo: 'Os ensaios de cada talhão', texto: 'As curvas de resposta usam as faixas e os ambientes que cada produtor carrega.' },
      ],
      terceros: 'Bibliografia',
      ver: 'Fonte',
      datos: 'Dados',
      datosTexto: 'Solo de referência próprio, com GeoINTA, IDECOR e SoilGrids, ajustado com a análise de cada talhão. Clima de vários provedores meteorológicos selecionados. Imagens Sentinel-2: contém dados modificados do Copernicus Sentinel.',
    },
  },
};

export default paginas;

// Textos das peças da plataforma mostradas na landing (PlataformaUI.jsx) e
// do mosaico de ferramentas da home. As peças copiam como a Rinde Plus é
// (rótulos, estados, formato do aviso de WhatsApp); os dados são exemplo.
export default {
  ui: {
    ventana: 'cloud.rindeplus.com',
    // Gráficos da safra no mosaico (Graficos.jsx): o título do cartão da
    // plataforma onde aparecem e o que cada um mede.
    graficos: {
      carryover: {
        titulo: 'Herbicidas',
        lote: 'Talhão 3',
        proximo: 'Próxima cultura: soja',
        siembra: 'Semeadura',
        activos: ['Atrazina', 'Picloram', 'Metsulfurom'],
      },
      brecha: {
        titulo: 'Lacunas de produtividade',
        cultivo: 'Milho',
        lote: 'Talhão 9',
        brecha: 'Lacuna',
        unidad: 'kg/ha',
        rindes: ['Potencial', 'Adubada', 'Colhida', 'Base'],
      },
    },
    agua: {
      titulo: 'Balanço hídrico',
      etiqueta: 'Água útil',
      estado: 'Alerta',
      ambientes: 'Água útil por ambiente',
      zonas: [
        { nombre: 'Alto', valor: 62, nivel: 'ok' },
        { nombre: 'Médio', valor: 48, nivel: 'alerta' },
        { nombre: 'Baixo', valor: 31, nivel: 'critico' },
      ],
      pie: 'Faltam 12 dias para o início do Período Crítico',
    },
    alertas: {
      titulo: 'Alertas',
      accion: 'Ação recomendada:',
      items: [
        { nivel: 'critico', rotulo: 'Crítico', titulo: 'Estresse hídrico alto', lote: 'Talhão 14 · La Esperanza', texto: 'aplicar um bioinsumo para manejo de estresse.', seccion: 'Balanço hídrico' },
        { nivel: 'alerta', rotulo: 'Alerta', titulo: 'Período crítico próximo', lote: 'Talhão 9 · San Carlos', texto: 'revisar a água útil antes da floração.', seccion: 'Ciclo' },
        { nivel: 'info', rotulo: 'Info', titulo: 'Risco de carry-over', lote: 'Talhão 3 · Santa Rosa', texto: 'esperar mais 15 dias para semear.', seccion: 'Herbicidas' },
      ],
    },
    whatsapp: {
      contacto: 'RindePlus',
      hora: '7:02',
      saludo: 'Olá 👋 Compartilhamos o estado atual dos seus talhões:',
      campo: 'Em *La Esperanza*:',
      lineas: [
        'Previsão de 42,5 mm em 14 dias',
        'Temperatura máxima: 33 °C em 12/11',
        'DPV alto: de 10/11 a 12/11',
      ],
      cierre: 'Há alertas de estresse hídrico e carry-over em 3 talhões. Quer saber mais?',
      boton: 'Ver detalhe',
      // La respuesta: quien recibe toca el botón y llega el detalle.
      respuesta: 'Ver detalhe',
      detalle: {
        titulo: '*Alertas por talhão*',
        lote: '_Talhão 14_ · La Esperanza (Soja)',
        lineas: [
        'Estresse hídrico: água útil 31 % (limiar 50 %)',
        'Risco de carry-over: esperar mais 15 dias para semear',
        ],
        hora: '7:03',
      },
    },
    mapa: {
      titulo: 'Mapas do talhão',
      capa: 'NDVI',
      fecha: '28 nov',
      escala: ['Absoluta', 'Relativa'],
      bajo: 'Baixo',
      alto: 'Alto',
    },
    suelo: {
      titulo: 'Análise de solo',
      muestra: 'Talhão 14 · 0–20 cm',
      filas: [
        { rotulo: 'Matéria orgânica', valor: '2,8 %', nivel: 'alerta', estado: 'Médio' },
        { rotulo: 'Fósforo (Bray)', valor: '9 ppm', nivel: 'critico', estado: 'Baixo' },
        { rotulo: 'pH', valor: '6,1', nivel: 'ok', estado: 'Adequado' },
        { rotulo: 'Nitratos', valor: '14 ppm', nivel: 'alerta', estado: 'Médio' },
      ],
    },
    clima: {
      titulo: 'Clima',
      lluvia: 'Chuva',
      dias: [
        { dia: 'Hoje', cielo: 'sol', max: 31, min: 17, mm: 0 },
        { dia: 'Qui', cielo: 'nubes-sol', max: 29, min: 16, mm: 0 },
        { dia: 'Sex', cielo: 'lluvia', max: 24, min: 15, mm: 18 },
        { dia: 'Sáb', cielo: 'lluvia', max: 22, min: 13, mm: 12 },
        { dia: 'Dom', cielo: 'nubes', max: 25, min: 12, mm: 0 },
        { dia: 'Seg', cielo: 'sol', max: 28, min: 14, mm: 0 },
      ],
    },
    fert: {
      titulo: 'Análise econômica da adubação',
      resumen: 'Resumo do talhão',
      filas: [
        { rotulo: 'Resposta estimada', valor: '0,8 t/ha' },
        { rotulo: 'Receita extra', valor: 'USD 152/ha' },
        { rotulo: 'Custo', valor: 'USD 96/ha' },
      ],
      ganancia: { rotulo: 'Lucro estimado', valor: 'USD 56/ha' },
    },
    monitoreo: {
      titulo: 'Monitoramento',
      lotes: [
        { lote: 'Talhão 14', campo: 'La Esperanza · Soja', nivel: 'critico', estado: 'Pede aplicação', visita: 'Última visita 27/11 · R3', bloques: [{ nivel: 'critico', texto: 'Plantas daninhas · Aplicar' }, { nivel: 'alerta', texto: 'Pragas · Ver em 2-3 dias' }] },
        { lote: 'Talhão 9', campo: 'San Carlos · Milho', nivel: 'info', estado: 'Para revisar', visita: 'Última visita 26/11 · V6', bloques: [{ nivel: 'ok', texto: 'Pragas · Sem problemas' }] },
      ],
    },
  },
  mosaico: {
    titulo: 'Todo o talhão, em um só lugar',
    bajada: 'Clima, solo, mapas e margem de cada talhão, cruzados do planejamento ao fechamento da safra.',
    cta: 'Ver todas as ferramentas',
    tarjetas: {
      carryover: { rotulo: 'Carryover de herbicidas', texto: 'O resíduo que resta conforme chuva, irrigação e data, e o risco para a próxima cultura.' },
      brecha: { rotulo: 'Potencial e lacuna', texto: 'Quanto cada ambiente pode produzir e quanto produziu: onde se perdeu produtividade.' },
      agua: { rotulo: 'Balanço hídrico', texto: 'A água útil de cada talhão e de cada ambiente, com o limiar da sua fase.' },
      whatsapp: { rotulo: 'Aviso por WhatsApp', texto: 'Um resumo diário dos talhões, que pode ser respondido para pedir o detalhe.' },
      alertas: { rotulo: 'Alertas', texto: 'Qual talhão precisa de atenção hoje e o que convém fazer.' },
      mapa: { rotulo: 'Mapas do talhão', texto: 'Índices de satélite e ambientes na mesma visão.' },
      clima: { rotulo: 'Clima', texto: 'Chuva, temperatura e previsão na localização do talhão.' },
      fert: { rotulo: 'Análise econômica', texto: 'Se a dose se paga, com os preços cadastrados no talhão.' },
      monitoreo: { rotulo: 'Monitoramento', texto: 'As visitas a campo de cada talhão e se pedem aplicação.' },
    },
  },
};

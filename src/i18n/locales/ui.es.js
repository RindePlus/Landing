// Textos de las piezas de la plataforma que se ven en la landing
// (PlataformaUI.jsx) y del mosaico de herramientas de la home. Las piezas
// copian cómo se ve Rinde Plus (rótulos, estados, formato del aviso de
// WhatsApp); los datos son de ejemplo.
export default {
  ui: {
    ventana: 'cloud.rindeplus.com',
    // Gráficos de la campaña del mosaico (Graficos.jsx): el título de la
    // tarjeta de la plataforma donde se ven y lo que mide cada uno.
    graficos: {
      carryover: {
        titulo: 'Herbicidas',
        lote: 'Lote 3',
        proximo: 'Próximo cultivo: soja',
        siembra: 'Siembra',
        activos: ['Atrazina', 'Picloram', 'Metsulfurón'],
      },
      brecha: {
        titulo: 'Brechas de rendimiento',
        cultivo: 'Maíz',
        lote: 'Lote 9',
        brecha: 'Brecha',
        unidad: 'kg/ha',
        rindes: ['Potencial', 'Fertilizando', 'Cosechado', 'Base'],
      },
    },
    agua: {
      titulo: 'Balance hídrico',
      etiqueta: 'Agua útil',
      estado: 'Alerta',
      ambientes: 'Agua útil por ambiente',
      zonas: [
        { nombre: 'Alto', valor: 62, nivel: 'ok' },
        { nombre: 'Medio', valor: 48, nivel: 'alerta' },
        { nombre: 'Bajo', valor: 31, nivel: 'critico' },
      ],
      pie: 'Faltan 12 días para el inicio del Período Crítico',
    },
    alertas: {
      titulo: 'Alertas',
      accion: 'Acción recomendada:',
      items: [
        { nivel: 'critico', rotulo: 'Crítico', titulo: 'Estrés hídrico alto', lote: 'Lote 14 · La Esperanza', texto: 'aplicar un bioinsumo de manejo de estrés.', seccion: 'Balance hídrico' },
        { nivel: 'alerta', rotulo: 'Alerta', titulo: 'Período crítico próximo', lote: 'Lote 9 · San Carlos', texto: 'revisar el agua útil antes de la floración.', seccion: 'Ciclo' },
        { nivel: 'info', rotulo: 'Info', titulo: 'Riesgo de carry-over', lote: 'Lote 3 · Santa Rosa', texto: 'esperar 15 días más para sembrar.', seccion: 'Herbicidas' },
      ],
    },
    whatsapp: {
      contacto: 'RindePlus',
      hora: '7:02',
      saludo: 'Hola 👋 Te compartimos el estado actual de tus lotes:',
      campo: 'En *La Esperanza*:',
      lineas: [
        'Se esperan 42,5 mm en 14 días',
        'Temperatura máxima: 33 °C el 12/11',
        'DPV alto: del 10/11 al 12/11',
      ],
      cierre: 'Tenés alertas de estrés hídrico y carry-over en 3 lotes. ¿Querés saber más?',
      boton: 'Ver detalle',
      // La respuesta: quien recibe toca el botón y llega el detalle.
      respuesta: 'Ver detalle',
      detalle: {
        titulo: '*Alertas por lote*',
        lote: '_Lote 14_ · La Esperanza (Soja)',
        lineas: [
        'Estrés hídrico: agua útil 31 % (umbral 50 %)',
        'Riesgo de carry-over: esperar 15 días más para sembrar',
        ],
        hora: '7:03',
      },
    },
    mapa: {
      titulo: 'Mapas del lote',
      capa: 'NDVI',
      fecha: '28 nov',
      escala: ['Absoluta', 'Relativa'],
      bajo: 'Bajo',
      alto: 'Alto',
    },
    suelo: {
      titulo: 'Análisis de suelo',
      muestra: 'Lote 14 · 0–20 cm',
      filas: [
        { rotulo: 'Materia orgánica', valor: '2,8 %', nivel: 'alerta', estado: 'Medio' },
        { rotulo: 'Fósforo (Bray)', valor: '9 ppm', nivel: 'critico', estado: 'Bajo' },
        { rotulo: 'pH', valor: '6,1', nivel: 'ok', estado: 'Adecuado' },
        { rotulo: 'Nitratos', valor: '14 ppm', nivel: 'alerta', estado: 'Medio' },
      ],
    },
    clima: {
      titulo: 'Clima',
      lluvia: 'Lluvia',
      dias: [
        { dia: 'Hoy', cielo: 'sol', max: 31, min: 17, mm: 0 },
        { dia: 'Jue', cielo: 'nubes-sol', max: 29, min: 16, mm: 0 },
        { dia: 'Vie', cielo: 'lluvia', max: 24, min: 15, mm: 18 },
        { dia: 'Sáb', cielo: 'lluvia', max: 22, min: 13, mm: 12 },
        { dia: 'Dom', cielo: 'nubes', max: 25, min: 12, mm: 0 },
        { dia: 'Lun', cielo: 'sol', max: 28, min: 14, mm: 0 },
      ],
    },
    fert: {
      titulo: 'Análisis económico de la fertilización',
      resumen: 'Resumen del lote',
      filas: [
        { rotulo: 'Respuesta estimada', valor: '0,8 tn/ha' },
        { rotulo: 'Ingreso extra', valor: 'USD 152/ha' },
        { rotulo: 'Gasto', valor: 'USD 96/ha' },
      ],
      ganancia: { rotulo: 'Ganancia estimada', valor: 'USD 56/ha' },
    },
    // Monitoreo: las últimas visitas de la pantalla de monitoreo de la
    // plataforma (estado del lote y el diagnóstico de cada bloque).
    monitoreo: {
      titulo: 'Monitoreo',
      lotes: [
        { lote: 'Lote 14', campo: 'La Esperanza · Soja', nivel: 'critico', estado: 'Pide aplicar', visita: 'Última visita 27/11 · R3', bloques: [{ nivel: 'critico', texto: 'Malezas · Aplicar' }, { nivel: 'alerta', texto: 'Plagas · Ver en 2-3 días' }] },
        { lote: 'Lote 9', campo: 'San Carlos · Maíz', nivel: 'info', estado: 'Por revisar', visita: 'Última visita 26/11 · V6', bloques: [{ nivel: 'ok', texto: 'Plagas · Sin problemas' }] },
      ],
    },
  },
  mosaico: {
    titulo: 'Todo el lote, en un solo lugar',
    bajada: 'Clima, suelo, mapas y margen de cada lote, cruzados del plan al cierre de campaña.',
    cta: 'Ver todas las herramientas',
    tarjetas: {
      carryover: { rotulo: 'Carry-over de herbicidas', texto: 'El residuo que queda según lluvia, riego y fecha, y el riesgo para el próximo cultivo.' },
      brecha: { rotulo: 'Rinde potencial y brecha', texto: 'Cuánto puede rendir cada ambiente y cuánto rindió: dónde se perdió rinde.' },
      agua: { rotulo: 'Balance hídrico', texto: 'El agua útil de cada lote y de cada ambiente, con el umbral de su etapa.' },
      whatsapp: { rotulo: 'Aviso por WhatsApp', texto: 'Un resumen diario de los lotes, que se puede responder para pedir el detalle.' },
      alertas: { rotulo: 'Alertas', texto: 'Qué lote necesita atención hoy y qué conviene hacer.' },
      mapa: { rotulo: 'Mapas del lote', texto: 'Índices satelitales y ambientes en una misma vista.' },
      clima: { rotulo: 'Clima', texto: 'Lluvia, temperatura y pronóstico en la ubicación del lote.' },
      fert: { rotulo: 'Análisis económico', texto: 'Si la dosis se paga, con los precios cargados en el lote.' },
      monitoreo: { rotulo: 'Monitoreo', texto: 'Las recorridas de cada lote y si piden aplicar.' },
    },
  },
};

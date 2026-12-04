// Copy for the platform pieces shown on the landing (PlataformaUI.jsx) and
// the home tools mosaic. The pieces copy how Rinde Plus looks (labels,
// states, the WhatsApp alert format); the data is an example.
export default {
  ui: {
    ventana: 'cloud.rindeplus.com',
    // Season charts in the mosaic (Graficos.jsx): the platform card they
    // appear in and what each one measures.
    graficos: {
      carryover: {
        titulo: 'Herbicides',
        lote: 'Field 3',
        proximo: 'Next crop: soybean',
        siembra: 'Planting',
        activos: ['Atrazine', 'Picloram', 'Metsulfuron'],
      },
      brecha: {
        titulo: 'Yield gaps',
        cultivo: 'Corn',
        lote: 'Field 9',
        brecha: 'Gap',
        unidad: 'kg/ha',
        rindes: ['Potential', 'Fertilized', 'Harvested', 'Base'],
      },
    },
    agua: {
      titulo: 'Water balance',
      etiqueta: 'Available water',
      estado: 'Alert',
      ambientes: 'Available water by zone',
      zonas: [
        { nombre: 'High', valor: 62, nivel: 'ok' },
        { nombre: 'Medium', valor: 48, nivel: 'alerta' },
        { nombre: 'Low', valor: 31, nivel: 'critico' },
      ],
      pie: '12 days until the Critical Period starts',
    },
    alertas: {
      titulo: 'Alerts',
      accion: 'Recommended action:',
      items: [
        { nivel: 'critico', rotulo: 'Critical', titulo: 'High water stress', lote: 'Field 14 · La Esperanza', texto: 'apply a biological for stress management.', seccion: 'Water balance' },
        { nivel: 'alerta', rotulo: 'Alert', titulo: 'Critical period ahead', lote: 'Field 9 · San Carlos', texto: 'check available water before flowering.', seccion: 'Cycle' },
        { nivel: 'info', rotulo: 'Info', titulo: 'Carry-over risk', lote: 'Field 3 · Santa Rosa', texto: 'wait 15 more days before planting.', seccion: 'Herbicides' },
      ],
    },
    whatsapp: {
      contacto: 'RindePlus',
      hora: '7:02',
      saludo: 'Hi 👋 Here is the current status of your fields:',
      campo: 'At *La Esperanza*:',
      lineas: [
        '42.5 mm expected in 14 days',
        'Maximum temperature: 33 °C on 11/12',
        'High VPD: from 11/10 to 11/12',
      ],
      cierre: 'You have water stress and carry-over alerts in 3 fields. Want to know more?',
      boton: 'See details',
      // La respuesta: quien recibe toca el botón y llega el detalle.
      respuesta: 'See details',
      detalle: {
        titulo: '*Alerts by field*',
        lote: '_Field 14_ · La Esperanza (Soybean)',
        lineas: [
        'Water stress: available water 31 % (threshold 50 %)',
        'Carry-over risk: wait 15 more days before planting',
        ],
        hora: '7:03',
      },
    },
    mapa: {
      titulo: 'Field maps',
      capa: 'NDVI',
      fecha: 'Nov 28',
      escala: ['Absolute', 'Relative'],
      bajo: 'Low',
      alto: 'High',
    },
    suelo: {
      titulo: 'Soil analysis',
      muestra: 'Field 14 · 0–20 cm',
      filas: [
        { rotulo: 'Organic matter', valor: '2.8 %', nivel: 'alerta', estado: 'Medium' },
        { rotulo: 'Phosphorus (Bray)', valor: '9 ppm', nivel: 'critico', estado: 'Low' },
        { rotulo: 'pH', valor: '6.1', nivel: 'ok', estado: 'Adequate' },
        { rotulo: 'Nitrates', valor: '14 ppm', nivel: 'alerta', estado: 'Medium' },
      ],
    },
    clima: {
      titulo: 'Weather',
      lluvia: 'Rain',
      dias: [
        { dia: 'Today', cielo: 'sol', max: 31, min: 17, mm: 0 },
        { dia: 'Thu', cielo: 'nubes-sol', max: 29, min: 16, mm: 0 },
        { dia: 'Fri', cielo: 'lluvia', max: 24, min: 15, mm: 18 },
        { dia: 'Sat', cielo: 'lluvia', max: 22, min: 13, mm: 12 },
        { dia: 'Sun', cielo: 'nubes', max: 25, min: 12, mm: 0 },
        { dia: 'Mon', cielo: 'sol', max: 28, min: 14, mm: 0 },
      ],
    },
    fert: {
      titulo: 'Fertilization economics',
      resumen: 'Field summary',
      filas: [
        { rotulo: 'Estimated response', valor: '0.8 t/ha' },
        { rotulo: 'Extra income', valor: 'USD 152/ha' },
        { rotulo: 'Cost', valor: 'USD 96/ha' },
      ],
      ganancia: { rotulo: 'Estimated profit', valor: 'USD 56/ha' },
    },
    monitoreo: {
      titulo: 'Scouting',
      lotes: [
        { lote: 'Field 14', campo: 'La Esperanza · Soybean', nivel: 'critico', estado: 'Needs spraying', visita: 'Last visit 11/27 · R3', bloques: [{ nivel: 'critico', texto: 'Weeds · Spray' }, { nivel: 'alerta', texto: 'Pests · Check in 2-3 days' }] },
        { lote: 'Field 9', campo: 'San Carlos · Corn', nivel: 'info', estado: 'To review', visita: 'Last visit 11/26 · V6', bloques: [{ nivel: 'ok', texto: 'Pests · No issues' }] },
      ],
    },
  },
  mosaico: {
    titulo: 'The whole field, in one place',
    bajada: 'Weather, soil, maps and margin for each field, brought together from plan to season close.',
    cta: 'See all tools',
    tarjetas: {
      carryover: { rotulo: 'Herbicide carryover', texto: 'The residue left after rain, irrigation and time, and the risk for the next crop.' },
      brecha: { rotulo: 'Potential yield and gap', texto: 'How much each zone can yield and how much it did: where yield was lost.' },
      agua: { rotulo: 'Water balance', texto: 'Available water for each field and each zone, against its stage threshold.' },
      whatsapp: { rotulo: 'WhatsApp alert', texto: 'A daily summary of the fields, which can be answered to ask for details.' },
      alertas: { rotulo: 'Alerts', texto: 'Which field needs attention today and what to do.' },
      mapa: { rotulo: 'Field maps', texto: 'Satellite indices and zones in the same view.' },
      clima: { rotulo: 'Weather', texto: 'Rain, temperature and forecast at the field location.' },
      fert: { rotulo: 'Economic analysis', texto: 'Whether the rate pays off, with the prices loaded for the field.' },
      monitoreo: { rotulo: 'Scouting', texto: 'The scouting visits of each field and whether they call for spraying.' },
    },
  },
};

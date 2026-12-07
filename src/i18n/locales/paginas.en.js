// Learn page (English, US). Same structure as paginas.es.js.

const paginas = {
  educacion: {
    meta: {
      title: 'Learn · Rinde Plus',
      description:
        'Nine agronomy concepts, explained: management zones, Liebig’s law, plant available water, carryover, optimum rate, water balance, VPD, NDVI and yield gap.',
    },
    kicker: 'Learn',
    title: 'What’s behind every number',
    comoSeLee: 'What to keep in mind',
    lecciones: [
      {
        id: 'ambientes',
        momento: 'planificar',
        termino: 'Management zones',
        definicion: 'Areas of a field that behave alike because of their soil, relief and history. They yield differently and call for different management.',
        lectura: 'Before comparing numbers, check which zone each one comes from: a low yield in the low zone can be a good result.',
        etiquetas: { alto: 'High', medio: 'Medium', bajo: 'Low' },
      },
      {
        id: 'ley-del-minimo',
        momento: 'planificar',
        termino: 'Liebig’s law',
        definicion: 'Yield is limited by the scarcest nutrient, even when the others are plentiful. And the season’s water sits above them all.',
        lectura: 'Fertilizing a nutrient that isn’t limiting adds no yield. The one that matters is the shortest.',
        demo: {
          ejemplo: 'Corn example',
          pista: 'Tap a bar to fertilize that nutrient.',
          nutrientes: ['Nitrogen', 'Phosphorus', 'Potassium', 'Calcium', 'Magnesium', 'Sulfur'],
          simbolos: ['N', 'P', 'K', 'Ca', 'Mg', 'S'],
          techo: 'Water ceiling',
          rinde: 'Yield',
          limita: 'Limited by',
          agua: 'water',
          fertilizar: (n) => `Fertilize with ${n}`,
          reiniciar: 'Start over',
        },
      },
      {
        id: 'agua-util',
        momento: 'preparar',
        termino: 'Plant available water',
        definicion: 'Soil water the crop can use: 0% at the wilting point, 100% at field capacity.',
        lectura: '0% doesn’t mean dry soil: it means water the crop can no longer use. What matters is how far it is from the crop’s threshold.',
        etiquetas: { pmp: 'Wilting point', cc: 'Field capacity', umbral: 'Threshold', hoy: 'Today' },
      },
      {
        id: 'carry-over',
        momento: 'preparar',
        termino: 'Herbicide carryover',
        definicion: 'What remains of a herbicide in the soil and can injure the next crop. It breaks down faster with heat and rain.',
        lectura: 'What counts is the residue on planting day, not on application day. If it is above the label limit at planting, you have to wait.',
        etiquetas: { aplicacion: 'Application', siembra: 'Planting', limite: 'Label limit', espera: 'Waiting days' },
      },
      {
        id: 'dosis-optima',
        momento: 'fertilizar',
        termino: 'Economic optimum rate',
        definicion: 'Each pound of fertilizer adds less yield than the one before. The economic optimum is where the last pound still pays for itself in grain.',
        lectura: 'Chasing maximum yield is rarely good business: the last pounds of fertilizer cost more than they return.',
        etiquetas: { dosis: 'Rate', rinde: 'Yield', optima: 'Economic optimum', maximo: 'Maximum' },
      },
      {
        id: 'balance-hidrico',
        momento: 'acompanar',
        termino: 'Water balance and critical period',
        definicion: 'A daily account of soil water: rain and irrigation in, crop use out. The critical period is the stages when a shortage hurts yield the most.',
        lectura: 'The same deficit weighs much more in the critical period. That’s when the next two weeks of forecast matter most.',
        etiquetas: { umbral: 'Threshold', critico: 'Critical period', hoy: 'Today', pronostico: 'Forecast' },
      },
      {
        id: 'dpv',
        momento: 'acompanar',
        termino: 'Vapor pressure deficit',
        definicion: 'How dry the air is: the gap between the vapor it could hold and what it holds. High, it pulls water from the crop; low, it favors fungi.',
        lectura: 'A single day out of range the plant can handle. What weighs is several days in a row.',
        etiquetas: { alto: 'Dry air', sano: 'Healthy zone', bajo: 'Fungal risk', dias: 'Days' },
      },
      {
        id: 'ndvi',
        momento: 'acompanar',
        termino: 'NDVI',
        definicion: 'A satellite index calculated from the red and near-infrared light the crop reflects. Higher means more green, active biomass.',
        lectura: 'It’s for comparing: areas of the same field, or the same field on another date. Clouds and their shadows fool it.',
        etiquetas: { bajo: 'Low', alto: 'High', pixel: 'Each square: 10 × 10 m' },
      },
      {
        id: 'brecha',
        momento: 'cerrar',
        termino: 'Yield potential and yield gap',
        definicion: 'Potential is the ceiling set by the season’s water. The gap is the distance between that ceiling and what the field yields.',
        lectura: 'A large gap with plenty of water usually points to nutrients. If water is what limits, more fertilizer won’t close it.',
        etiquetas: { potencial: 'Potential', fertilizando: 'Fertilized', base: 'Base', cosechado: 'Harvested', brecha: 'Gap' },
      },
    ],
    fuentes: {
      titulo: 'Where the information comes from',
      corto: 'Sources', // en la barra de secciones
      propios: [
        { titulo: 'Models from the agronomy team', texto: 'Carryover, crop coefficients and nutrient requirements, calibrated from product labels and field experience.' },
        { titulo: 'Reviews with real fields', texto: 'Calculations are checked against field data and adjusted when they don’t match.' },
        { titulo: 'Each field’s own trials', texto: 'Response curves use the strips and zones each grower loads.' },
      ],
      terceros: 'Literature',
      ver: 'Source',
      datos: 'Data',
      datosTexto: 'Our own reference soil data, with GeoINTA, IDECOR and SoilGrids, adjusted with each field’s soil test. Weather from several selected providers. Sentinel-2 imagery: contains modified Copernicus Sentinel data.',
    },
  },
};

export default paginas;

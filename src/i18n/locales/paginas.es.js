// Textos de la página Educación (español). Mismas reglas que es.jsx: tono
// neutro, sin segunda persona, solo lo que la plataforma hace hoy. No
// repite la home (cifras, ventajas, funciones, clientes): enseña los
// conceptos. Las definiciones salen de la documentación del equipo (repo
// RindePlus, backend/rag_corpus): si cambia un cálculo allá, se revisa acá.

const paginas = {
  educacion: {
    meta: {
      title: 'Educación · Rinde Plus',
      description:
        'Nueve conceptos agronómicos y cómo se ven en Rinde Plus: ambientes, ley del mínimo, agua útil, carry-over, dosis óptima, balance hídrico, DPV, NDVI y brecha.',
    },
    kicker: 'Educación',
    title: 'Lo que hay detrás de cada número',
    enPlataforma: 'En Rinde Plus',
    comoSeLee: 'Cómo se lee',
    lecciones: [
      {
        id: 'ambientes',
        momento: 'planificar',
        termino: 'Ambientes',
        definicion: 'Zonas del lote que se comportan parecido por su suelo, su relieve y su historia. Rinden distinto y piden manejos distintos.',
        lectura: 'Antes de comparar números, mirar de qué ambiente es cada uno: un rinde bajo en el ambiente bajo puede ser un buen resultado.',
        plataforma: { donde: 'Ambientes y ensayos', texto: 'Cada ambiente tiene su color, y los gráficos y las tablas del lote se separan por ambiente.' },
        etiquetas: { alto: 'Alto', medio: 'Medio', bajo: 'Bajo' },
      },
      {
        id: 'ley-del-minimo',
        momento: 'planificar',
        termino: 'Ley del mínimo',
        definicion: 'El rinde queda limitado por el nutriente más escaso, aunque los demás sobren. Y por encima de todos está el agua del ciclo.',
        lectura: 'Fertilizar un nutriente que no limita no suma rinde. El que importa es el más corto.',
        plataforma: { donde: 'Brechas de rendimiento', texto: 'El rinde base de cada ambiente, con el nutriente que pone el techo: por ejemplo, «Limitación por nitrógeno (N)».' },
        demo: {
          ejemplo: 'Ejemplo con maíz',
          pista: 'Tocar una barra para fertilizar ese nutriente.',
          nutrientes: ['Nitrógeno', 'Fósforo', 'Potasio', 'Calcio', 'Magnesio', 'Azufre'],
          simbolos: ['N', 'P', 'K', 'Ca', 'Mg', 'S'],
          techo: 'Techo del agua',
          rinde: 'Rinde',
          limita: 'Limita',
          agua: 'el agua',
          fertilizar: (n) => `Fertilizar con ${n}`,
          reiniciar: 'Volver a empezar',
        },
      },
      {
        id: 'agua-util',
        momento: 'preparar',
        termino: 'Agua útil',
        definicion: 'El agua del suelo que el cultivo puede aprovechar: 0 % en el punto de marchitez, 100 % en la capacidad de campo.',
        lectura: 'Un 0 % no es suelo seco: es agua que el cultivo ya no puede usar. Lo que importa es cuánto falta para el umbral del cultivo.',
        plataforma: { donde: 'Balance hídrico', texto: 'Un indicador en verde, amarillo o rojo según la distancia al umbral de estrés, por ambiente y capa por capa.' },
        etiquetas: { pmp: 'Punto de marchitez', cc: 'Capacidad de campo', umbral: 'Umbral', hoy: 'Hoy' },
      },
      {
        id: 'carry-over',
        momento: 'preparar',
        termino: 'Carry-over de herbicidas',
        definicion: 'Lo que queda de un herbicida en el suelo y puede dañar al cultivo siguiente. Se degrada más rápido con calor y lluvia.',
        lectura: 'Lo que cuenta es el residuo el día de la siembra, no el de la aplicación. Si a la siembra supera el límite del marbete, hay que esperar.',
        plataforma: { donde: 'Herbicidas', texto: 'La curva del residuo de cada herbicida, los días de espera y una alerta según lo que tolera el próximo cultivo.' },
        etiquetas: { aplicacion: 'Aplicación', siembra: 'Siembra', limite: 'Límite del marbete', espera: 'Días de espera' },
      },
      {
        id: 'dosis-optima',
        momento: 'fertilizar',
        termino: 'Dosis óptima económica',
        definicion: 'Cada kilo de fertilizante suma menos rinde que el anterior. La dosis óptima es donde el último kilo todavía se paga con el grano que agrega.',
        lectura: 'Ir por el rinde máximo casi nunca es negocio: los últimos kilos de fertilizante cuestan más de lo que devuelven.',
        plataforma: { donde: 'Curvas de respuesta', texto: 'Cada dosis contra el rinde que logró, por ambiente, con la tendencia que muestra dónde se aplana la respuesta.' },
        etiquetas: { dosis: 'Dosis', rinde: 'Rinde', optima: 'Óptima económica', maximo: 'Máximo' },
      },
      {
        id: 'balance-hidrico',
        momento: 'acompanar',
        termino: 'Balance hídrico y período crítico',
        definicion: 'La cuenta diaria del agua del suelo: suma lluvia y riego y resta lo que consume el cultivo. El período crítico son las etapas en las que la falta de agua más afecta al rinde.',
        lectura: 'El mismo déficit pesa mucho más en el período crítico. Ahí conviene mirar el pronóstico de las dos semanas que vienen.',
        plataforma: { donde: 'Balance hídrico', texto: 'Un gráfico diario desde la siembra, con el umbral, las lluvias y el período crítico marcado.' },
        etiquetas: { umbral: 'Umbral', critico: 'Período crítico', hoy: 'Hoy', pronostico: 'Pronóstico' },
      },
      {
        id: 'dpv',
        momento: 'acompanar',
        termino: 'Déficit de presión de vapor',
        definicion: 'Qué tan seco está el aire: la diferencia entre el vapor que podría tener y el que tiene. Alto, le exige agua al cultivo; bajo, favorece a los hongos.',
        lectura: 'Un día suelto fuera de rango la planta lo aguanta. Lo que pesa son varios días seguidos.',
        plataforma: { donde: 'Balance hídrico y clima de la campaña', texto: 'Un indicador en kPa y el estado de cada día; los días de DPV alto llegan también por WhatsApp.' },
        etiquetas: { alto: 'Aire seco', sano: 'Zona sana', bajo: 'Riesgo fúngico', dias: 'Días' },
      },
      {
        id: 'ndvi',
        momento: 'acompanar',
        termino: 'NDVI',
        definicion: 'Un índice satelital calculado con la luz roja e infrarroja que refleja el cultivo. Más alto, más biomasa verde y activa.',
        lectura: 'Sirve para comparar: zonas del mismo lote o el mismo lote en otra fecha. Las nubes y su sombra lo engañan.',
        plataforma: { donde: 'Mapas del lote', texto: 'La imagen sobre el lote, en escala de 0 a 1, con el valor de cada punto al pasar el cursor.' },
        etiquetas: { bajo: 'Bajo', alto: 'Alto', pixel: 'Cada cuadro: 10 × 10 m' },
      },
      {
        id: 'brecha',
        momento: 'cerrar',
        termino: 'Rinde potencial y brecha',
        definicion: 'El potencial es el techo que pone el agua del ciclo. La brecha es la distancia entre ese techo y lo que rinde el lote.',
        lectura: 'Una brecha grande con agua de sobra suele hablar de nutrientes. Si el agua es la que limita, fertilizar más no la cierra.',
        plataforma: { donde: 'Brechas de rendimiento', texto: 'Rinde base, fertilizando, potencial y cosechado, por ambiente y lado a lado.' },
        etiquetas: { potencial: 'Potencial', fertilizando: 'Fertilizando', base: 'Base', cosechado: 'Cosechado', brecha: 'Brecha' },
      },
    ],
    fuentes: {
      titulo: 'De dónde sale la información',
      corto: 'Fuentes', // en la barra de secciones
      propio: 'Cómo lo ajustamos',
      propios: [
        { titulo: 'Modelos del equipo agronómico', texto: 'Carry-over, coeficientes de cultivo y requerimientos de nutrientes, calibrados a partir de los marbetes y la experiencia de campo.' },
        { titulo: 'Revisiones con lotes reales', texto: 'Los cálculos se contrastan con datos de campo y se ajustan cuando no coinciden.' },
        { titulo: 'Los ensayos de cada lote', texto: 'Las curvas de respuesta usan las franjas y los ambientes que carga cada productor.' },
      ],
      terceros: 'Bibliografía',
      ver: 'Ver',
      datos: 'Datos',
      datosTexto: 'Suelo de referencia propio, con GeoINTA, IDECOR y SoilGrids, ajustado con el análisis de cada lote. Clima de varios proveedores meteorológicos seleccionados. Imágenes Sentinel-2: contiene datos modificados de Copernicus Sentinel.',
    },
  },
};

export default paginas;

/**
 * WebCreatorIA - Configuración Módulo Buscador de Imágenes
 * 
 * Parámetros por defecto para búsqueda, límites de resultados.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();

/**
 * Configuración del módulo buscador de imágenes
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más fuentes de imágenes,
 * filtros avanzados, o integraciones con servicios de edición.
 */
const configModuloBuscador = {
  // =================================================================
  // FUENTES DE IMÁGENES
  // =================================================================
  fuentes: {
    disponibles: ['unsplash', 'pexels'],
    predeterminada: 'unsplash',
    
    // PUNTO DE EXPANSIÓN: Agregar más fuentes
    // - Pixabay
    // - Shutterstock (pago)
    // - Adobe Stock (pago)
    // - Imágenes locales/subidas por usuario
  },

  // =================================================================
  // PARÁMETROS DE BÚSQUEDA POR DEFECTO
  // =================================================================
  busqueda: {
    // Resultados por página
    porPagina: 12,
    
    // Máximo de resultados por página
    maximoPorPagina: 30,
    
    // Mínimo de resultados por página
    minimoPorPagina: 1,
    
    // Orientación predeterminada
    orientacionPredeterminada: 'landscape',
    
    // Orientaciones disponibles
    orientaciones: ['landscape', 'portrait', 'squarish'],
    
    // PUNTO DE EXPANSIÓN: Agregar más parámetros
    // - Filtros por color
    // - Filtros por fecha
    // - Filtros por popularidad
  },

  // =================================================================
  // LÍMITES Y PAGINACIÓN
  // =================================================================
  limites: {
    // Máximo de páginas a devolver
    maximoPaginas: 10,
    
    // Máximo total de resultados
    maximoResultados: 300,
    
    // Tiempo de espera para búsqueda
    timeout: 10000,
    
    // Número de reintentos
    reintentos: 3
  },

  // =================================================================
  // TAMAÑOS DE IMAGEN SOPORTADOS
  // =================================================================
  tamanos: {
    unsplash: ['original', 'regular', 'small', 'thumb', 'profile'],
    pexels: ['original', 'large2x', 'large', 'medium', 'small', 'portrait', 'landscape', 'thumbnail']
  },

  // =================================================================
  // CACHE DE IMÁGENES
  // =================================================================
  cache: {
    // Habilitar caché
    habilitado: true,
    
    // Tiempo de vida del caché (en segundos)
    ttl: 3600, // 1 hora
    
    // Máximo de elementos en caché
    maximoElementos: 1000,
    
    // PUNTO DE EXPANSIÓN: Usar Redis para caché distribuido
    // - Configurar cliente Redis
    // - Claves personalizadas
    // - Invalidación automática
  },

  // =================================================================
  // FILTROS DE SEGURIDAD
  // =================================================================
  seguridad: {
    // Términos prohibidos en búsquedas
    terminosProhibidos: [
      'desnudo', 'nude', 'nudez', 'violencia', 'violence',
      'odio', 'hate', 'ilegal', 'illegal'
    ],
    
    // Validar URLs de imágenes
    validarURLs: true,
    
    // Solo permitir HTTPS
    soloHTTPS: true,
    
    // PUNTO DE EXPANSIÓN: Integrar con servicios de moderación
    // - AWS Rekognition
    // - Google Vision API
    // - Azure Content Moderator
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Valida un término de búsqueda
   * @param {string} termino - Término a validar
   * @returns {Object} Resultado de la validación
   */
  validarTermino(termino) {
    if (!termino || termino.trim().length < 2) {
      return { valido: false, error: 'El término de búsqueda debe tener al menos 2 caracteres' };
    }
    
    if (termino.trim().length > 100) {
      return { valido: false, error: 'El término de búsqueda es demasiado largo' };
    }
    
    const terminoLimpio = termino.toLowerCase().trim();
    if (this.seguridad.terminosProhibidos.some(prohibido => terminoLimpio.includes(prohibido))) {
      return { valido: false, error: 'Término de búsqueda no permitido' };
    }
    
    return { valido: true, termino: terminoLimpio };
  },

  /**
   * Obtiene los parámetros de paginación validados
   * @param {number} pagina - Número de página
   * @param {number} porPagina - Resultados por página
   * @returns {Object} Parámetros validados
   */
  obtenerPaginacionValidada(pagina, porPagina) {
    const paginaValida = Math.max(1, parseInt(pagina) || 1);
    const porPaginaValido = Math.min(
      this.busqueda.maximoPorPagina,
      Math.max(this.busqueda.minimoPorPagina, parseInt(porPagina) || this.busqueda.porPagina)
    );
    
    return {
      pagina: paginaValida,
      porPagina: porPaginaValido,
      offset: (paginaValida - 1) * porPaginaValido
    };
  }
};

module.exports = configModuloBuscador;
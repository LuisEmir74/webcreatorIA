/**
 * WebCreatorIA - Sistema de Logging
 * 
 * Módulo de logging estructurado para toda la aplicación.
 * Permite diferentes niveles de log y salida consistente.
 * 
 * @module utils/logger
 * @author WebCreatorIA Team
 */

// =====================================================
// CONFIGURACIÓN DEL LOGGER
// =====================================================

/**
 * Niveles de log disponibles
 * @constant {Object}
 */
const NIVELES = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3
};

/**
 * Nivel de log actual (desde variables de entorno)
 * @constant {number}
 */
const NIVEL_ACTUAL = NIVELES[process.env.NIVEL_LOG || 'info'] || NIVELES.info;

/**
 * Colores para consola (solo en desarrollo)
 * @constant {Object}
 */
const COLORES = {
  reset: '\x1b[0m',
  rojo: '\x1b[31m',
  amarillo: '\x1b[33m',
  verde: '\x1b[32m',
  azul: '\x1b[34m',
  gris: '\x1b[90m'
};

/**
 * Formatea un mensaje de log con timestamp y nivel
 * 
 * @param {string} nivel - Nivel del log (error, warn, info, debug)
 * @param {string} mensaje - Mensaje a loguear
 * @param {Object} [metadatos={}] - Metadatos adicionales
 * @returns {string} Mensaje formateado
 */
const formatearMensaje = (nivel, mensaje, metadatos = {}) => {
  const timestamp = new Date().toISOString();
  const servicio = 'WebCreatorIA';
  
  let mensajeFormateado = `[${timestamp}] [${nivel.toUpperCase()}] [${servicio}] ${mensaje}`;
  
  if (Object.keys(metadatos).length > 0) {
    mensajeFormateado += ` | ${JSON.stringify(metadatos)}`;
  }
  
  return mensajeFormateado;
};

/**
 * Aplica color al mensaje según el nivel (solo en consola)
 * 
 * @param {string} nivel - Nivel del log
 * @param {string} mensaje - Mensaje a colorear
 * @returns {string} Mensaje con color
 */
const aplicarColor = (nivel, mensaje) => {
  if (process.env.NODO_ENTORNO !== 'development') {
    return mensaje;
  }
  
  switch (nivel) {
    case 'error':
      return `${COLORES.rojo}${mensaje}${COLORES.reset}`;
    case 'warn':
      return `${COLORES.amarillo}${mensaje}${COLORES.reset}`;
    case 'info':
      return `${COLORES.verde}${mensaje}${COLORES.reset}`;
    case 'debug':
      return `${COLORES.azul}${mensaje}${COLORES.reset}`;
    default:
      return mensaje;
  }
};

// =====================================================
// MÉTODOS DE LOGGING
// =====================================================

/**
 * Logger principal con todos los métodos
 * @object
 */
const logger = {
  /**
   * Log de nivel ERROR - Para errores críticos
   * 
   * @param {string} mensaje - Mensaje de error
   * @param {Object} [metadatos={}] - Metadatos adicionales
   */
  error: (mensaje, metadatos = {}) => {
    if (NIVEL_ACTUAL >= NIVELES.error) {
      const mensajeFormateado = formatearMensaje('error', mensaje, metadatos);
      console.error(aplicarColor('error', mensajeFormateado));
    }
  },

  /**
   * Log de nivel WARN - Para advertencias
   * 
   * @param {string} mensaje - Mensaje de advertencia
   * @param {Object} [metadatos={}] - Metadatos adicionales
   */
  warn: (mensaje, metadatos = {}) => {
    if (NIVEL_ACTUAL >= NIVELES.warn) {
      const mensajeFormateado = formatearMensaje('warn', mensaje, metadatos);
      console.warn(aplicarColor('warn', mensajeFormateado));
    }
  },

  /**
   * Log de nivel INFO - Para información general
   * 
   * @param {string} mensaje - Mensaje informativo
   * @param {Object} [metadatos={}] - Metadatos adicionales
   */
  info: (mensaje, metadatos = {}) => {
    if (NIVEL_ACTUAL >= NIVELES.info) {
      const mensajeFormateado = formatearMensaje('info', mensaje, metadatos);
      console.info(aplicarColor('info', mensajeFormateado));
    }
  },

  /**
   * Log de nivel DEBUG - Para debugging detallado
   * 
   * @param {string} mensaje - Mensaje de debug
   * @param {Object} [metadatos={}] - Metadatos adicionales
   */
  debug: (mensaje, metadatos = {}) => {
    if (NIVEL_ACTUAL >= NIVELES.debug) {
      const mensajeFormateado = formatearMensaje('debug', mensaje, metadatos);
      console.debug(aplicarColor('debug', mensajeFormateado));
    }
  },

  /**
   * Log de solicitud HTTP - Especial para peticiones
   * 
   * @param {Object} peticion - Objeto de petición Express
   * @param {Object} respuesta - Objeto de respuesta Express
   * @param {number} duracion - Duración de la petición en ms
   */
  solicitudHTTP: (peticion, respuesta, duracion) => {
    if (NIVEL_ACTUAL >= NIVELES.info) {
      const metadatos = {
        metodo: peticion.method,
        ruta: peticion.originalUrl,
        estado: respuesta.statusCode,
        duracion_ms: duracion,
        ip: peticion.ip
      };
      
      const mensaje = `${peticion.method} ${peticion.originalUrl} - ${respuesta.statusCode}`;
      logger.info(mensaje, metadatos);
    }
  }
};

/**
 * Crea un logger hijo con un prefijo específico
 * 
 * @param {string} prefijo - Prefijo para identificar el logger
 * @returns {Object} Logger con prefijo
 */
const crearLoggerHijo = (prefijo) => {
  return {
    error: (mensaje, metadatos = {}) => logger.error(`[${prefijo}] ${mensaje}`, metadatos),
    warn: (mensaje, metadatos = {}) => logger.warn(`[${prefijo}] ${mensaje}`, metadatos),
    info: (mensaje, metadatos = {}) => logger.info(`[${prefijo}] ${mensaje}`, metadatos),
    debug: (mensaje, metadatos = {}) => logger.debug(`[${prefijo}] ${mensaje}`, metadatos)
  };
};

module.exports = {
  logger,
  crearLoggerHijo,
  NIVELES
};
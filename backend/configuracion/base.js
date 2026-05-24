/**
 * WebCreatorIA - Configuración Base
 * 
 * Configuración global de la aplicación: puerto, entorno, directorios base.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();
const path = require('path');

/**
 * Configuración base de la aplicación
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más configuraciones globales
 * como límites de tasa, timeouts, o configuraciones específicas por entorno.
 */
const configBase = {
  // Puerto del servidor
  puerto: process.env.PUERTO || 5000,

  // Entorno de ejecución
  entorno: process.env.NODE_ENV || 'development',

  // Indicador de si es entorno de producción
  esProduccion: process.env.NODE_ENV === 'production',

  // URLs base
  urls: {
    frontend: process.env.FRONTEND_URL || 'http://localhost:3000',
    backend: process.env.BACKEND_URL || 'http://localhost:5000',
    api: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api`
  },

  // Directorios base (rutas absolutas)
  directorios: {
    raiz: path.resolve(__dirname, '..'),
    temp: path.resolve(process.env.TEMP_DIR || './backend/temp'),
    uploads: path.resolve(process.env.UPLOAD_DIR || './backend/uploads'),
    output: path.resolve(process.env.OUTPUT_DIR || './backend/output'),
    plantillas: path.resolve(process.env.PLANTILLAS_DIR || './backend/plantillas'),
    logs: path.resolve(__dirname, '../logs')
  },

  // Configuración de CORS
  cors: {
    origins: (process.env.CORS_ORIGINS || 'http://localhost:3000').split(','),
    metodos: (process.env.CORS_METHODS || 'GET,POST,PUT,DELETE,PATCH,OPTIONS').split(','),
    cabecerasPermitidas: (process.env.CORS_ALLOWED_HEADERS || 'Content-Type,Authorization,X-Requested-With').split(','),
    credenciales: true,
    opcionesMaxAge: 86400 // 24 horas
  },

  // Rate limiting
  rateLimit: {
    ventanaMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutos
    maxSolicitudes: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    mensaje: 'Demasiadas solicitudes, por favor intente de nuevo más tarde.'
  },

  // Configuración de logs
  logs: {
    nivel: process.env.LOG_LEVEL || 'info',
    formato: process.env.LOG_FORMAT || 'json',
    directorio: path.resolve(__dirname, '../logs')
  },

  // PUNTO DE EXPANSIÓN: Configuraciones adicionales por entorno
  // Aquí se pueden agregar configuraciones específicas para desarrollo,
  // staging o producción que no estén cubiertas por las variables de entorno.
  configuracionesEspeciales: {
    desarrollo: {
      // Configuraciones solo para desarrollo
      depuracion: true,
      stackTrazas: true
    },
    produccion: {
      // Configuraciones solo para producción
      depuracion: false,
      stackTrazas: false
    }
  },

  /**
   * Obtiene la configuración específica para el entorno actual
   * @returns {Object} Configuración específica del entorno
   */
  obtenerConfiguracionEntorno() {
    return this.esProduccion 
      ? this.configuracionesEspeciales.produccion 
      : this.configuracionesEspeciales.desarrollo;
  },

  /**
   * Valida que los directorios necesarios existan
   * PUNTO DE EXPANSIÓN: Agregar más validaciones de directorios si es necesario
   */
  validarDirectorios() {
    const fs = require('fs');
    const directoriosRequeridos = ['temp', 'uploads', 'output', 'logs'];
    
    directoriosRequeridos.forEach(dir => {
      const ruta = this.directorios[dir];
      if (!fs.existsSync(ruta)) {
        fs.mkdirSync(ruta, { recursive: true });
        console.log(`Directorio creado: ${ruta}`);
      }
    });
  }
};

module.exports = configBase;
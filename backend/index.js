/**
 * WebCreatorIA - Servidor Principal
 * 
 * Este archivo configura y arranca el servidor Express para la API REST
 * de la plataforma WebCreatorIA.
 * 
 * @module index
 * @author WebCreatorIA Team
 */

// =====================================================
// IMPORTACIÓN DE DEPENDENCIAS
// =====================================================
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const path = require('path');

// =====================================================
// CARGA DE VARIABLES DE ENTORNO
// =====================================================
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// =====================================================
// IMPORTACIÓN DE MÓDULOS INTERNOS
// =====================================================
const { conectarMongoDB } = require('./configuracion/base_datos');
const rutasExtractor = require('./rutas/extractor');
const rutasDatosEmpresa = require('./rutas/datos_empresa');
const rutasDisenos = require('./rutas/disenos');
const rutasImagenes = require('./rutas/imagenes');
const rutasGenerador = require('./rutas/generador');
const rutasIACreativa = require('./rutas/ia_creativa');
const { logger } = require('./utils/logger');

// =====================================================
// CONFIGURACIÓN DE LA APLICACIÓN
// =====================================================
const app = express();
const PUERTO = process.env.PUERTO || 3000;

// Middleware de seguridad
app.use(helmet());

// Configuración de CORS
app.use(cors({
  origin: process.env.CORS_ORIGEN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Limitador de tasa para prevenir abuso
const limitador = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message: {
    error: true,
    mensaje: 'Demasiadas solicitudes, por favor intente de nuevo más tarde'
  }
});
app.use('/api/', limitador);

// Middlewares de procesamiento de datos
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging de solicitudes HTTP
if (process.env.NODO_ENTORNO === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', { stream: { write: (mensaje) => logger.info(mensaje.trim()) } }));
}

// =====================================================
// CONFIGURACIÓN DE ARCHIVOS ESTÁTICOS
// =====================================================
// Servir archivos estáticos del frontend en producción
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

// =====================================================
// REGISTRO DE RUTAS API
// =====================================================

/**
 * Ruta de prueba - Verifica que la API esté funcionando
 * @route GET /api/
 */
app.get('/api/', (peticion, respuesta) => {
  respuesta.json({
    nombre: 'WebCreatorIA API',
    version: '1.0.0',
    estado: 'activo',
    modulos: [
      { nombre: 'Extractor de Código', ruta: '/api/extractor', estado: 'activo' },
      { nombre: 'Datos Empresa/Persona', ruta: '/api/datos-empresa', estado: 'activo' },
      { nombre: 'Diseños Predeterminados', ruta: '/api/disenos', estado: 'activo' },
      { nombre: 'Buscador de Imágenes', ruta: '/api/imagenes', estado: 'activo' },
      { nombre: 'Generador de Proyectos', ruta: '/api/generador', estado: 'activo' },
      { nombre: 'IA Creativa', ruta: '/api/ia-creativa', estado: 'activo' }
    ]
  });
});

// Módulo 1: Extractor de Código
app.use('/api/extractor', rutasExtractor);

// Módulo 2: Carga de Datos Empresa/Persona
app.use('/api/datos-empresa', rutasDatosEmpresa);

// Módulo 3: Diseños Predeterminados
app.use('/api/disenos', rutasDisenos);

// Módulo 4: Buscador de Imágenes
app.use('/api/imagenes', rutasImagenes);

// Módulo 5: Motor de Generación Automática
app.use('/api/generador', rutasGenerador);

// Módulo 6: IA Creativa
app.use('/api/ia-creativa', rutasIACreativa);

// =====================================================
// MANEJO DE RUTAS NO ENCONTRADAS
// =====================================================
app.use((peticion, respuesta) => {
  respuesta.status(404).json({
    error: true,
    mensaje: 'Ruta no encontrada',
    ruta_solicitada: peticion.originalUrl
  });
});

// =====================================================
// MANEJADOR GLOBAL DE ERRORES
// =====================================================
app.use((error, peticion, respuesta, siguiente) => {
  logger.error(`Error no manejado: ${error.message}`, {
    stack: error.stack,
    ruta: peticion.originalUrl,
    metodo: peticion.method
  });

  respuesta.status(error.estado || 500).json({
    error: true,
    mensaje: process.env.NODO_ENTORNO === 'development' ? error.message : 'Error interno del servidor',
    ...(process.env.NODO_ENTORNO === 'development' && { stack: error.stack })
  });
});

// =====================================================
// INICIO DEL SERVIDOR
// =====================================================
const iniciarServidor = async () => {
  try {
    // Conexión a MongoDB
    await conectarMongoDB();
    
    app.listen(PUERTO, () => {
      logger.info(`🚀 Servidor WebCreatorIA iniciado en puerto ${PUERTO}`);
      logger.info(`📡 API disponible en http://localhost:${PUERTO}/api/`);
      logger.info(`🌍 Entorno: ${process.env.NODO_ENTORNO || 'development'}`);
    });
  } catch (error) {
    logger.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejo de señales para cierre graceful
process.on('SIGTERM', () => {
  logger.info('📡 Señal SIGTERM recibida, cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('📡 Señal SIGINT recibida, cerrando servidor...');
  process.exit(0);
});

// Iniciar servidor
iniciarServidor();

// =====================================================
// EXPORTACIÓN PARA TESTS
// =====================================================
module.exports = app;
/**
 * WebCreatorIA - Configuración de Base de Datos MongoDB
 * 
 * Este módulo gestiona la conexión a MongoDB utilizando Mongoose.
 * Incluye reconexión automática y manejo de errores.
 * 
 * @module configuracion/base_datos
 * @author WebCreatorIA Team
 */

const mongoose = require('mongoose');
const { logger } = require('../utils/logger');
const Usuario = require('../modelos/Usuario');

/**
 * Configura y establece la conexión a MongoDB
 * 
 * @async
 * @function conectarMongoDB
 * @returns {Promise<void>}
 * 
 * @throws {Error} Si falla la conexión a la base de datos
 */
const conectarMongoDB = async () => {
  try {
    const uriMongoDB = process.env.MONGODB_URI || 'mongodb://localhost:27017/webcreatorIA';
    
    // Configuración de Mongoose
    const configuracionMongoose = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    // Conexión a MongoDB
    await mongoose.connect(uriMongoDB, configuracionMongoose);
    
    console.log('✅ Conectado a MongoDB');
    
    // Insertar documento de prueba
    const usuarioPrueba = { nombre: "Luis Emir", rol: "Administrador", activo: true };
    const usuarioExistente = await Usuario.findOne({ nombre: "Luis Emir" });
    if (!usuarioExistente) {
      await Usuario.create(usuarioPrueba);
      console.log('📝 Usuario de prueba insertado:', usuarioPrueba);
    } else {
      console.log('ℹ️ Usuario de prueba ya existe');
    }
    
    // Manejadores de eventos de conexión
    mongoose.connection.on('disconnected', () => {
      logger.warn('⚠️  MongoDB desconectado. Intentando reconectar...');
    });
    
    mongoose.connection.on('reconnected', () => {
      logger.info('✅ MongoDB reconectado exitosamente');
    });
    
    mongoose.connection.on('error', (error) => {
      logger.error(`❌ Error de MongoDB: ${error.message}`);
    });
    
  } catch (error) {
    logger.error(`❌ Error fatal al conectar a MongoDB: ${error.message}`);
    throw error;
  }
};

/**
 * Cierra la conexión a MongoDB de manera controlada
 * 
 * @async
 * @function cerrarMongoDB
 * @returns {Promise<void>}
 */
const cerrarMongoDB = async () => {
  try {
    await mongoose.connection.close();
    logger.info('📡 Conexión a MongoDB cerrada correctamente');
  } catch (error) {
    logger.error(`❌ Error al cerrar MongoDB: ${error.message}`);
    throw error;
  }
};

/**
 * Verifica el estado de la conexión a MongoDB
 * 
 * @function verificarConexion
 * @returns {Object} Estado de la conexión
 */
const verificarConexion = () => {
  return {
    conectado: mongoose.connection.readyState === 1,
    host: mongoose.connection.host,
    nombre: mongoose.connection.name,
    puerto: mongoose.connection.port
  };
};

module.exports = {
  conectarMongoDB,
  cerrarMongoDB,
  verificarConexion
};
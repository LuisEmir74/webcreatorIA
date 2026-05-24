/**
 * WebCreatorIA - Configuración de Base de Datos
 * 
 * Configuración de conexión y opciones de MongoDB.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();

/**
 * Configuración de MongoDB
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar configuraciones adicionales
 * como réplicas, sharding, o pools de conexiones para alta disponibilidad.
 */
const configDatabase = {
  // URI de conexión a MongoDB
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/webcreatoria',

  // Nombre de la base de datos
  nombre: process.env.MONGODB_DB_NAME || 'webcreatoria',

  // Credenciales (opcionales, si no están en la URI)
  credenciales: {
    usuario: process.env.MONGODB_USERNAME || null,
    password: process.env.MONGODB_PASSWORD || null
  },

  // Tiempo de espera de conexión en milisegundos
  timeoutConexion: parseInt(process.env.MONGODB_CONNECT_TIMEOUT) || 30000,

  // Opciones de conexión para Mongoose
  opcionesConexion: {
    // Usar el nuevo parser de URLs
    useNewUrlParser: true,
    
    // Usar el nuevo motor de topología de servidor
    useUnifiedTopology: true,
    
    // Crear índices automáticamente
    autoIndex: true,
    
    // Crear colección si no existe
    autoCreate: true,
    
    // Tiempo de espera para operaciones de búfer
    bufferCommands: true,
    bufferMaxEntries: 10000,
    bufferTimeoutMS: 10000,
    
    // Número máximo de reintentos de conexión
    reconnectTries: 30,
    
    // Intervalo entre reintentos en milisegundos
    reconnectInterval: 1000,
    
    // Tamaño del pool de conexiones
    poolSize: 10,
    
    // Tiempo de espera para socket en milisegundos
    socketTimeoutMS: 45000,
    
    // Tiempo de espera para conexión en milisegundos
    connectTimeoutMS: 30000,
    
    // Intentar establecer conexión inicial
    serverSelectionTimeoutMS: 5000,
    
    // Heartbeat frequency en milisegundos
    heartbeatFrequencyMS: 10000,
    
    // Intervalo entre heartbeats en milisegundos
    localThresholdMS: 15
  },

  // PUNTO DE EXPANSIÓN: Configuraciones de réplica (para producción)
  // Descomentar y configurar cuando se use un cluster de MongoDB con réplicas
  replicaSet: {
    // nombre: process.env.MONGODB_REPLICA_SET_NAME || null,
    // readPreference: 'secondaryPreferred',
    // maxStalenessSeconds: 120
  },

  // PUNTO DE EXPANSIÓN: Configuraciones de sharding (para grandes volúmenes)
  sharding: {
    // habilitado: false,
    // claveSharding: '_id',
    // numChunkas: 2
  },

  // Colecciones por defecto del sistema
  coleccionesSistema: {
    datosEmpresa: 'datos_empresa',
    disenos: 'disenos',
    extracciones: 'extracciones',
    proyectos: 'proyectos',
    usuarios: 'usuarios',
    sesiones: 'sesiones'
  },

  /**
   * Obtiene las opciones de conexión combinadas
   * @returns {Object} Opciones completas de conexión
   */
  obtenerOpcionesConexion() {
    const opciones = { ...this.opcionesConexion };
    
    // Agregar credenciales si existen
    if (this.credenciales.usuario && this.credenciales.password) {
      opciones.user = this.credenciales.usuario;
      opciones.pass = this.credenciales.password;
    }
    
    // Agregar configuración de réplica si existe
    if (this.replicaSet.nombre) {
      opciones.replicaSet = this.replicaSet.nombre;
      opciones.readPreference = this.replicaSet.readPreference;
      opciones.maxStalenessSeconds = this.replicaSet.maxStalenessSeconds;
    }
    
    return opciones;
  },

  /**
   * Valida la configuración de la base de datos
   * @returns {Object} Resultado de la validación
   */
  validarConfiguracion() {
    const errores = [];
    
    if (!this.uri || this.uri === 'mongodb://localhost:27017/webcreatoria') {
      console.warn('⚠️  Usando URI de MongoDB por defecto - configurar MONGODB_URI en .env');
    }
    
    // PUNTO DE EXPANSIÓN: Agregar más validaciones según sea necesario
    // - Validar formato de URI
    // - Validar que las credenciales no estén vacías si se requieren
    // - Validar timeouts razonables
    
    return {
      valido: errores.length === 0,
      errores
    };
  }
};

module.exports = configDatabase;
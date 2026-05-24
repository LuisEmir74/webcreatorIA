/**
 * WebCreatorIA - Índice de Configuraciones
 * 
 * Centraliza y exporta todas las configuraciones del sistema.
 * 
 * @author WebCreatorIA Team
 */

// Importar todas las configuraciones modulares
const base = require('./base');
const database = require('./database');
const apis = require('./apis');
const moduloExtractor = require('./moduloExtractor');
const moduloCarga = require('./moduloCarga');
const moduloDiseños = require('./moduloDiseños');
const moduloBuscador = require('./moduloBuscador');
const moduloGeneracion = require('./moduloGeneracion');
const moduloIA = require('./moduloIA');

/**
 * Objeto central de configuraciones
 * 
 * Proporciona acceso unificado a todas las configuraciones del sistema.
 * 
 * @example
 * const config = require('./configuracion');
 * console.log(config.base.puerto);
 * console.log(config.apis.unsplash.accessKey);
 */
const config = {
  // Configuración base (puerto, entorno, directorios, CORS, etc.)
  base,
  
  // Configuración de base de datos (MongoDB)
  database,
  
  // Configuración de APIs externas (Unsplash, Pexels, OpenAI, Anthropic)
  apis,
  
  // Módulos específicos
  modulos: {
    // Módulo 1: Extractor de código
    extractor: moduloExtractor,
    
    // Módulo 2: Carga de datos empresa/persona
    carga: moduloCarga,
    
    // Módulo 3: Diseños predeterminados
    diseños: moduloDiseños,
    
    // Módulo 4: Buscador de imágenes
    buscador: moduloBuscador,
    
    // Módulo 5: Generación de proyectos
    generacion: moduloGeneracion,
    
    // Módulo 6: IA creativa
    ia: moduloIA
  },
  
  /**
   * Ejecuta validaciones de todas las configuraciones
   * @returns {Object} Resultado de validaciones
   */
  validarTodo() {
    const resultados = {
      base: true,
      database: database.validarConfiguracion(),
      apis: apis.validarConfiguracion(),
      modulos: {}
    };
    
    // Validar cada módulo
    resultados.modulos.carga = true; // No tiene método validarConfiguracion
    resultados.modulos.extractor = true;
    resultados.modulos.disenos = true;
    resultados.modulos.buscador = true;
    resultados.modulos.generacion = true;
    resultados.modulos.ia = true;
    
    // Determinar si todo es válido
    resultados.valido = Object.values(resultados).every(r => 
      typeof r === 'boolean' ? r : r.valido
    );
    
    return resultados;
  },
  
  /**
   * Imprime un resumen de la configuración actual
   */
  imprimirResumen() {
    console.log('═══════════════════════════════════════════════════════════');
    console.log('  WEBCREATORIA - Configuración del Sistema');
    console.log('═══════════════════════════════════════════════════════════');
    console.log(`  Entorno: ${base.entorno}`);
    console.log(`  Puerto: ${base.puerto}`);
    console.log(`  MongoDB: ${database.uri ? 'Configurado' : 'No configurado'}`);
    console.log(`  Unsplash: ${apis.unsplash.accessKey ? 'Configurado' : 'No configurado'}`);
    console.log(`  Pexels: ${apis.pexels.apiKey ? 'Configurado' : 'No configurado'}`);
    console.log(`  OpenAI: ${apis.openai.apiKey ? 'Configurado' : 'No configurado'}`);
    console.log(`  Anthropic: ${apis.anthropic.apiKey ? 'Configurado' : 'No configurado'}`);
    console.log('═══════════════════════════════════════════════════════════');
  }
};

// Exportar configuraciones individualmente para acceso directo
module.exports = config;
module.exports.base = base;
module.exports.database = database;
module.exports.apis = apis;
module.exports.modulos = config.modulos;

// Imprimir resumen al cargar (solo en desarrollo)
if (base.entorno === 'development') {
  config.imprimirResumen();
}
/**
 * WebCreatorIA - Configuración de APIs Externas
 * 
 * Credenciales y endpoints de Unsplash, Pexels, OpenAI y otras APIs.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();

/**
 * Configuración de APIs externas
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más APIs externas como:
 * - Google Fonts API
 * - Stripe para pagos
 * - SendGrid para emails
 * - Cloudinary para manejo de imágenes
 */
const configApis = {
  // =================================================================
  // UNSPLASH API (Búsqueda de imágenes)
  // =================================================================
  unsplash: {
    // Claves de API
    accessKey: process.env.UNSPLASH_ACCESS_KEY || '',
    secretKey: process.env.UNSPLASH_SECRET_KEY || '',
    
    // URL base de la API
    baseUrl: process.env.UNSPLASH_API_URL || 'https://api.unsplash.com',
    
    // Versión de la API
    version: 'v1',
    
    // Configuración de solicitudes
    timeout: 10000, // 10 segundos
    reintentos: 3,
    
    // Límites por defecto
    limites: {
      porPagina: 12,
      maximoPorPagina: 30,
      minimoPorPagina: 1
    },
    
    // Orientaciones soportadas
    orientaciones: ['landscape', 'portrait', 'squarish'],
    
    // PUNTO DE EXPANSIÓN: Agregar más configuraciones de Unsplash
    // - Filtros por color
    // - Filtros por colección
    // - Ordenamiento personalizado
  },

  // =================================================================
  // PEXELS API (Búsqueda de imágenes)
  // =================================================================
  pexels: {
    // Clave de API
    apiKey: process.env.PEXELS_API_KEY || '',
    
    // URL base de la API
    baseUrl: process.env.PEXELS_API_URL || 'https://api.pexels.com',
    
    // Versión de la API
    version: 'v1',
    
    // Configuración de solicitudes
    timeout: 10000, // 10 segundos
    reintentos: 3,
    
    // Límites por defecto
    limites: {
      porPagina: 15,
      maximoPorPagina: 80,
      minimoPorPagina: 1
    },
    
    // Tamaños de fotos soportados
    tamanos: ['original', 'large2x', 'large', 'medium', 'small', 'portrait', 'landscape', 'thumbnail'],
    
    // PUNTO DE EXPANSIÓN: Agregar más configuraciones de Pexels
    // - Búsqueda por color dominante
    // - Búsqueda por orientación
    // - Filtros avanzados
  },

  // =================================================================
  // OPENAI API (IA Creativa)
  // =================================================================
  openai: {
    // Clave de API
    apiKey: process.env.OPENAI_API_KEY || '',
    
    // Modelo predeterminado
    modelo: process.env.OPENAI_MODEL || 'gpt-4',
    
    // Temperatura para generación (0.0 a 2.0)
    temperatura: parseFloat(process.env.OPENAI_TEMPERATURE) || 0.7,
    
    // Máximo de tokens
    maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS) || 2000,
    
    // Timeout para solicitudes
    timeout: 60000, // 60 segundos
    
    // Modelos disponibles
    modelosDisponibles: {
      'gpt-4': { maxTokens: 8192, costo: 0.03 },
      'gpt-4-turbo': { maxTokens: 128000, costo: 0.01 },
      'gpt-3.5-turbo': { maxTokens: 4096, costo: 0.002 }
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más configuraciones de OpenAI
    // - Funciones/tool use
    // - JSON mode
    // - System prompts personalizados
  },

  // =================================================================
  // ANTHROPIC CLAUDE API (Alternativa para IA Creativa)
  // =================================================================
  anthropic: {
    // Clave de API
    apiKey: process.env.ANTHROPIC_API_KEY || '',
    
    // Modelo predeterminado
    modelo: process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229',
    
    // Temperatura para generación
    temperatura: 0.7,
    
    // Máximo de tokens
    maxTokens: 4096,
    
    // Timeout para solicitudes
    timeout: 60000, // 60 segundos
    
    // Modelos disponibles
    modelosDisponibles: {
      'claude-3-opus-20240229': { maxTokens: 4096, costo: 0.015 },
      'claude-3-sonnet-20240229': { maxTokens: 4096, costo: 0.003 },
      'claude-3-haiku-20240307': { maxTokens: 4096, costo: 0.00025 }
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más configuraciones de Anthropic
    // - System prompts
    // - Tool use
    // - Vision capabilities
  },

  // =================================================================
  // CONFIGURACIÓN GENERAL DE IA
  // =================================================================
  ia: {
    // Proveedor predeterminado (openai, anthropic, local)
    proveedorPredeterminado: process.env.IA_PROVEEDOR || 'openai',
    
    // Temperatura predeterminada
    temperaturaPredeterminada: parseFloat(process.env.IA_TEMPERATURA) || 0.7,
    
    // Máximo de tokens predeterminado
    maxTokensPredeterminado: parseInt(process.env.IA_MAX_TOKENS) || 2000,
    
    // Timeout predeterminado
    timeoutPredeterminado: parseInt(process.env.IA_TIMEOUT) || 60,
    
    // PUNTO DE EXPANSIÓN: Agregar más proveedores de IA
    // - Google Gemini
    // - Cohere
    // - Hugging Face
    // - Modelos locales (Llama, Mistral)
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Valida que las APIs estén configuradas correctamente
   * @returns {Object} Resultado de la validación
   */
  validarConfiguracion() {
    const errores = [];
    const advertencias = [];
    
    // Validar Unsplash
    if (!this.unsplash.accessKey) {
      advertencias.push('Unsplash: No hay access key configurada - la búsqueda de imágenes no funcionará');
    }
    
    // Validar Pexels
    if (!this.pexels.apiKey) {
      advertencias.push('Pexels: No hay API key configurada - la búsqueda de imágenes no funcionará');
    }
    
    // Validar OpenAI
    if (!this.openai.apiKey) {
      advertencias.push('OpenAI: No hay API key configurada - la IA creativa no funcionará con OpenAI');
    }
    
    // Validar Anthropic
    if (!this.anthropic.apiKey) {
      advertencias.push('Anthropic: No hay API key configurada - la IA creativa no funcionará con Claude');
    }
    
    return {
      valido: errores.length === 0,
      errores,
      advertencias
    };
  },

  /**
   * Obtiene la configuración de un proveedor específico
   * @param {string} proveedor - Nombre del proveedor (unsplash, pexels, openai, anthropic)
   * @returns {Object} Configuración del proveedor
   */
  obtenerProveedor(proveedor) {
    return this[proveedor] || null;
  },

  /**
   * Obtiene los headers de autenticación para una API
   * @param {string} proveedor - Nombre del proveedor
   * @returns {Object} Headers de autenticación
   */
  obtenerHeaders(proveedor) {
    const headers = {
      'Content-Type': 'application/json',
      'User-Agent': 'WebCreatorIA/1.0'
    };
    
    switch (proveedor) {
      case 'unsplash':
        headers['Authorization'] = `Bearer ${this.unsplash.accessKey}`;
        break;
      case 'pexels':
        headers['Authorization'] = this.pexels.apiKey;
        break;
      case 'openai':
        headers['Authorization'] = `Bearer ${this.openai.apiKey}`;
        break;
      case 'anthropic':
        headers['x-api-key'] = this.anthropic.apiKey;
        headers['anthropic-version'] = '2023-06-01';
        break;
    }
    
    return headers;
  }
};

module.exports = configApis;
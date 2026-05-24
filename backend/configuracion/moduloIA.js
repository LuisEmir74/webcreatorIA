/**
 * WebCreatorIA - Configuración Módulo IA Creativa
 * 
 * Puntos de integración, parámetros de prompts, endpoints de servicios de IA.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();

/**
 * Configuración del módulo de IA creativa
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más modelos de IA,
 * prompts personalizados por industria, o integraciones con APIs especializadas.
 */
const configModuloIA = {
  // =================================================================
  // PROVEEDORES DE IA SOPORTADOS
  // =================================================================
  proveedores: {
    disponibles: ['openai', 'anthropic', 'local'],
    predeterminado: process.env.IA_PROVEEDOR || 'openai',
    
    // PUNTO DE EXPANSIÓN: Agregar más proveedores
    // - Google Gemini
    // - Cohere
    // - Hugging Face
    // - Azure OpenAI
  },

  // =================================================================
  // CONFIGURACIÓN DE OPENAI
  // =================================================================
  openai: {
    // Modelo predeterminado
    modelo: process.env.OPENAI_MODEL || 'gpt-4',
    
    // Temperatura (0.0 a 2.0)
    temperatura: parseFloat(process.env.OPENAI_TEMPERATURE) || 0.7,
    
    // Máximo de tokens
    maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS) || 2000,
    
    // Top P
    topP: 1.0,
    
    // Frecuencia de penalización
    frecuenciaPenalizacion: 0.0,
    
    // Penalización por presencia
    presenciaPenalizacion: 0.0,
    
    // Modelos disponibles
    modelosDisponibles: {
      'gpt-4': { maxTokens: 8192, costo: 0.03 },
      'gpt-4-turbo': { maxTokens: 128000, costo: 0.01 },
      'gpt-3.5-turbo': { maxTokens: 4096, costo: 0.002 }
    }
  },

  // =================================================================
  // CONFIGURACIÓN DE ANTHROPIC CLAUDE
  // =================================================================
  anthropic: {
    // Modelo predeterminado
    modelo: process.env.ANTHROPIC_MODEL || 'claude-3-sonnet-20240229',
    
    // Temperatura
    temperatura: 0.7,
    
    // Máximo de tokens
    maxTokens: 4096,
    
    // Top K
    topK: 250,
    
    // Top P
    topP: 0.999,
    
    // Modelos disponibles
    modelosDisponibles: {
      'claude-3-opus-20240229': { maxTokens: 4096, costo: 0.015 },
      'claude-3-sonnet-20240229': { maxTokens: 4096, costo: 0.003 },
      'claude-3-haiku-20240307': { maxTokens: 4096, costo: 0.00025 }
    }
  },

  // =================================================================
  // PROMPTS PREDEFINIDOS
  // =================================================================
  prompts: {
    // System prompts por tipo de generación
    systemPrompts: {
      estructuraPagina: `Eres un experto diseñador web y arquitecto de información. 
      Genera estructuras de páginas web optimizadas para conversión y experiencia de usuario.`,
      
      contenidoTexto: `Eres un copywriter profesional especializado en contenido web.
      Crea textos persuasivos, claros y optimizados para SEO.`,
      
      metaDescripciones: `Eres un especialista en SEO técnico.
      Genera meta descripciones optimizadas que mejoren el CTR en resultados de búsqueda.`,
      
      titulos: `Eres un experto en headlines y titularización.
      Crea títulos atractivos, claros y optimizados para engagement.`,
      
      llamadasAccion: `Eres un especialista en conversión y UX writing.
      Genera CTAs persuasivos que impulsen a la acción.`
    },
    
    // Templates de prompts por industria
    templatesIndustria: {
      tecnologia: {
        tono: 'profesional, innovador, técnico pero accesible',
        enfoque: 'soluciones, innovación, transformación digital',
        palabrasClave: ['tecnología', 'innovación', 'digital', 'soluciones', 'futuro']
      },
      salud: {
        tono: 'empático, profesional, confiable',
        enfoque: 'cuidado, bienestar, experiencia, confianza',
        palabrasClave: ['salud', 'bienestar', 'cuidado', 'profesional', 'experiencia']
      },
      restaurante: {
        tono: 'cálido, apetitoso, acogedor',
        enfoque: 'experiencia culinaria, ingredientes, ambiente',
        palabrasClave: ['sabor', 'experiencia', 'ingredientes', 'tradición', 'calidad']
      },
      // PUNTO DE EXPANSIÓN: Agregar más industrias
      // - Educación
      // - Legal
      // - Finanzas
      // - Entretenimiento
    }
  },

  // =================================================================
  // LÍMITES Y CONFIGURACIONES DE SOLICITUDES
  // =================================================================
  limites: {
    // Tiempo de espera para solicitudes (en ms)
    timeout: parseInt(process.env.IA_TIMEOUT) || 60000,
    
    // Máximo de reintentos
    maximoReintentos: 3,
    
    // Espera entre reintentos (en ms)
    esperaReintento: 1000,
    
    // Máximo de solicitudes por minuto (rate limiting)
    maximoSolicitudesPorMinuto: 60,
    
    // PUNTO DE EXPANSIÓN: Agregar más límites
    // - Límite de tokens por día
    // - Límite de costo mensual
    // - Circuit breaker para fallos
  },

  // =================================================================
  // OPCIONES DE GENERACIÓN
  // =================================================================
  opcionesGeneracion: {
    // Longitud de respuesta
    longitud: {
      corta: { maxTokens: 100, descripcion: 'Respuestas breves (1-2 frases)' },
      media: { maxTokens: 500, descripcion: 'Párrafos moderados' },
      larga: { maxTokens: 2000, descripcion: 'Contenido extenso y detallado' }
    },
    
    // Estilos de escritura
    estilos: ['formal', 'informal', 'profesional', 'amigable', 'técnico', 'creativo'],
    
    // Idiomas soportados
    idiomas: ['es', 'en', 'pt', 'fr', 'de', 'it'],
    idiomaPredeterminado: 'es',
    
    // PUNTO DE EXPANSIÓN: Agregar más opciones
    // - Control de creatividad
    // - Control de consistencia
    // - Personalización de voz de marca
  },

  // =================================================================
  // CACHE DE RESPUESTAS IA
  // =================================================================
  cache: {
    // Habilitar caché
    habilitado: true,
    
    // Tiempo de vida del caché (en segundos)
    ttl: 86400, // 24 horas
    
    // Máximo de elementos en caché
    maximoElementos: 5000,
    
    // Claves para generar hash de caché
    clavesHash: ['tipo', 'industria', 'datos', 'preferencias'],
    
    // PUNTO DE EXPANSIÓN: Usar Redis para caché distribuido
    // - Configurar cliente Redis
    // - Invalidación por eventos
    // - Cache warming
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Obtiene la configuración de un proveedor
   * @param {string} proveedor - Nombre del proveedor
   * @returns {Object} Configuración del proveedor
   */
  obtenerConfigProveedor(proveedor) {
    return this[proveedor] || null;
  },

  /**
   * Obtiene el system prompt para un tipo de generación
   * @param {string} tipo - Tipo de generación
   * @returns {string} System prompt
   */
  obtenerSystemPrompt(tipo) {
    return this.prompts.systemPrompts[tipo] || this.prompts.systemPrompts.contenidoTexto;
  },

  /**
   * Obtiene el template de industria
   * @param {string} industria - Nombre de la industria
   * @returns {Object} Template de industria
   */
  obtenerTemplateIndustria(industria) {
    return this.prompts.templatesIndustria[industria] || null;
  },

  /**
   * Genera un prompt personalizado basado en datos
   * @param {string} tipo - Tipo de generación
   * @param {Object} datos - Datos para personalizar el prompt
   * @returns {string} Prompt personalizado
   */
  generarPromptPersonalizado(tipo, datos) {
    const template = this.obtenerTemplateIndustria(datos.industria);
    const basePrompt = this.obtenerSystemPrompt(tipo);
    
    let prompt = basePrompt;
    
    if (template) {
      prompt += `\n\nContexto específico:\n`;
      prompt += `- Industria: ${datos.industria}\n`;
      prompt += `- Tono: ${template.tono}\n`;
      prompt += `- Enfoque: ${template.enfoque}\n`;
    }
    
    if (datos.nombre) {
      prompt += `\n- Nombre: ${datos.nombre}\n`;
    }
    
    if (datos.descripcion) {
      prompt += `- Descripción: ${datos.descripcion}\n`;
    }
    
    // PUNTO DE EXPANSIÓN: Agregar más personalizaciones
    // - Incluir ejemplos de estilo
    // - Incluir restricciones específicas
    // - Incluir keywords obligatorias
    
    return prompt;
  },

  /**
   * Valida los parámetros de generación
   * @param {Object} params - Parámetros a validar
   * @returns {Object} Resultado de la validación
   */
  validarParametros(params) {
    const errores = [];
    
    if (params.temperatura !== undefined) {
      if (params.temperatura < 0 || params.temperatura > 2) {
        errores.push('La temperatura debe estar entre 0 y 2');
      }
    }
    
    if (params.maxTokens !== undefined) {
      if (params.maxTokens < 1 || params.maxTokens > 8192) {
        errores.push('El máximo de tokens debe estar entre 1 y 8192');
      }
    }
    
    return {
      valido: errores.length === 0,
      errores
    };
  }
};

module.exports = configModuloIA;
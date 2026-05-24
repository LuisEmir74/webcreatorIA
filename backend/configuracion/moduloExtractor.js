/**
 * WebCreatorIA - Configuración Módulo Extractor
 * 
 * Constantes y configuración para Puppeteer y scraping.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();

/**
 * Configuración del módulo extractor de código
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más selectores CSS personalizados,
 * configuraciones de proxies, o reglas de filtrado de contenido.
 */
const configModuloExtractor = {
  // =================================================================
  // PUPPETEER
  // =================================================================
  puppeteer: {
    // Ruta al ejecutable de Chrome/Chromium
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    
    // Usar Chrome incluido con Puppeteer
    usarChromeIncluido: true,
    
    // Tiempo de espera en milisegundos
    timeout: parseInt(process.env.PUPPETEER_TIMEOUT) || 30000,
    
    // Argumentos para el navegador
    args: (process.env.PUPPETEER_ARGS || '--no-sandbox,--disable-setuid-sandbox').split(','),
    
    // Opciones adicionales
    opciones: {
      headless: true,
      ignoreHTTPSErrors: true,
      slowMo: 0,
      defaultViewport: {
        width: 1920,
        height: 1080
      }
    },
    
    // PUNTO DE EXPANSIÓN: Configuraciones avanzadas de Puppeteer
    // - Proxy settings
    // - User agent personalizado
    // - Cookies y headers personalizados
  },

  // =================================================================
  // SELECTORES CSS PARA EXTRACCIÓN
  // =================================================================
  selectores: {
    // Elementos principales
    principales: {
      header: ['header', '.header', '#header', 'nav', '.navbar'],
      footer: ['footer', '.footer', '#footer'],
      main: ['main', '.main', '#main', '.content', '#content'],
      sidebar: ['aside', '.sidebar', '#sidebar', '.aside']
    },
    
    // Elementos de navegación
    navegacion: {
      menu: ['nav', '.nav', '.menu', '.navbar', '#nav', '#menu'],
      enlaces: ['a', '.nav-link', '.menu-item'],
      dropdown: ['.dropdown', '.dropdown-menu']
    },
    
    // Elementos de contenido
    contenido: {
      titulos: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      parrafos: ['p', '.text', '.content-text'],
      imagenes: ['img', '.image', '.photo'],
      videos: ['video', 'iframe[src*="youtube"]', 'iframe[src*="vimeo"]'],
      botones: ['button', '.btn', '.button', 'a.btn']
    },
    
    // Elementos de formularios
    formularios: {
      formulario: ['form', '.form'],
      inputs: ['input', 'textarea', 'select'],
      labels: ['label', '.label']
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más selectores personalizados
    // - Selectores específicos por industria
    // - Selectores para frameworks específicos (React, Vue, etc.)
    personalizados: []
  },

  // =================================================================
  // REGLAS DE EXTRACCIÓN
  // =================================================================
  reglas: {
    // Atributos a extraer de cada elemento
    atributosExtraer: ['class', 'id', 'style', 'src', 'href', 'alt', 'title', 'data-*'],
    
    // Tipos de elementos a ignorar
    elementosIgnorar: ['script', 'style', 'meta', 'link[rel="stylesheet"]', 'noscript'],
    
    // Clases a ignorar
    clasesIgnorar: ['hidden', 'invisible', 'd-none', 'ads', 'advertisement', 'ad-banner'],
    
    // Límites de extracción
    limites: {
      maximoElementos: 10000,
      maximoProfundidad: 10,
      maximoCaracteresTexto: 100000
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más reglas de filtrado
    // - Reglas específicas por dominio
    // - Reglas para contenido dinámico
    // - Reglas para lazy loading
  },

  // =================================================================
  // OPCIONES DE SCRAPING
  // =================================================================
  scraping: {
    // Esperar a que la página esté completamente cargada
    esperarCargaCompleta: true,
    
    // Esperar redes en calma (sin solicitudes pendientes)
    esperarRedCalma: true,
    
    // Tiempo de espera para redes en calma
    timeoutRedCalma: 5000,
    
    // Ejecutar JavaScript
    ejecutarJavaScript: true,
    
    // Bloquear recursos innecesarios
    bloquearRecursos: {
      imagenes: false, // Mantener imágenes para extraer URLs
      css: false,
      fuentes: true,
      medios: true
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más opciones de scraping
    // - Scroll automático para lazy loading
    // - Click en elementos para cargar más contenido
    // - Manejo de cookies y consentimientos
  },

  // =================================================================
  // FORMATOS DE SALIDA
  // =================================================================
  formatosSalida: {
    // Incluir en el output
    incluirHTML: true,
    incluirCSS: true,
    incluirJavaScript: true,
    incluirImagenes: true,
    
    // Formatear código
    formatearCodigo: true,
    indentacion: 2,
    
    // PUNTO DE EXPANSIÓN: Agregar más formatos de salida
    // - JSON estructurado
    // - Markdown
    // - XML
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Valida una URL antes de extraer
   * @param {string} url - URL a validar
   * @returns {Object} Resultado de la validación
   */
  validarURL(url) {
    try {
      const urlObj = new URL(url);
      
      // Solo permitir HTTP y HTTPS
      if (!['http:', 'https:'].includes(urlObj.protocol)) {
        return { valido: false, error: 'Protocolo no soportado. Use HTTP o HTTPS.' };
      }
      
      // PUNTO DE EXPANSIÓN: Agregar más validaciones
      // - Lista negra de dominios
      // - Validar que no sea una IP privada
      // - Validar longitud máxima
      
      return { valido: true, url: urlObj };
    } catch (error) {
      return { valido: false, error: 'URL inválida.' };
    }
  },

  /**
   * Obtiene los selectores combinados para un tipo
   * @param {string} tipo - Tipo de selector (principales, navegacion, contenido, formularios)
   * @returns {string} Selector CSS combinado
   */
  obtenerSelectorCombinado(tipo) {
    const selectores = this.selectores[tipo];
    if (!selectores) return '';
    
    return Object.values(selectores).flat().join(', ');
  },

  /**
   * Obtiene la configuración de Puppeteer lista para usar
   * @returns {Object} Configuración completa de Puppeteer
   */
  obtenerConfigPuppeteer() {
    const config = {
      headless: this.puppeteer.opciones.headless,
      ignoreHTTPSErrors: this.puppeteer.opciones.ignoreHTTPSErrors,
      slowMo: this.puppeteer.opciones.slowMo,
      defaultViewport: this.puppeteer.opciones.defaultViewport,
      timeout: this.puppeteer.timeout,
      args: this.puppeteer.args
    };
    
    // Agregar executablePath si está configurado
    if (this.puppeteer.executablePath) {
      config.executablePath = this.puppeteer.executablePath;
    }
    
    return config;
  }
};

module.exports = configModuloExtractor;
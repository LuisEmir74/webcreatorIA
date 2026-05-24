/**
 * WebCreatorIA - Configuración Módulo Diseños Predeterminados
 * 
 * Rutas de plantillas, assets, y configuración de compilación.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();
const path = require('path');
const baseConfig = require('./base');

/**
 * Configuración del módulo de diseños predeterminados
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más plantillas,
 * sistemas de temas, o integraciones con constructores visuales.
 */
const configModuloDiseños = {
  // =================================================================
  // RUTAS DE PLANTILLAS
  // =================================================================
  rutas: {
    // Directorio base de plantillas
    base: baseConfig.directorios.plantillas,
    
    // Subdirectorios
    subdirectorios: {
      html: 'html',
      css: 'css',
      js: 'js',
      assets: 'assets',
      componentes: 'componentes'
    },
    
    // Extensiones soportadas
    extensiones: {
      html: ['.html', '.htm'],
      css: ['.css', '.scss', '.sass', '.less'],
      js: ['.js', '.mjs'],
      imagenes: ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif']
    }
  },

  // =================================================================
  // CATEGORÍAS DE DISEÑOS
  // =================================================================
  categorias: [
    'landing', 'corporativo', 'portafolio', 'tienda', 'blog',
    'restaurante', 'servicios', 'educacion', 'salud', 'tecnologia'
  ],

  // =================================================================
  // ESTILOS DE DISEÑO
  // =================================================================
  estilos: [
    'moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante',
    'clasico', 'futurista', 'retro', 'elegante', 'divertido'
  ],

  // =================================================================
  // PALETAS DE COLORES PREDEFINIDAS
  // =================================================================
  paletasColores: {
    moderno: {
      primario: '#3B82F6',
      secundario: '#10B981',
      fondo: '#FFFFFF',
      texto: '#1F2937',
      acento: '#F59E0B'
    },
    minimalista: {
      primario: '#000000',
      secundario: '#6B7280',
      fondo: '#FFFFFF',
      texto: '#111827',
      acento: '#EF4444'
    },
    corporativo: {
      primario: '#1E3A8A',
      secundario: '#3B82F6',
      fondo: '#F9FAFB',
      texto: '#1F2937',
      acento: '#10B981'
    },
    vibrante: {
      primario: '#EC4899',
      secundario: '#8B5CF6',
      fondo: '#FFFFFF',
      texto: '#1F2937',
      acento: '#F59E0B'
    }
  },

  // =================================================================
  // FUENTES PREDEFINIDAS
  // =================================================================
  fuentes: {
    principales: ['Inter', 'Roboto', 'Open Sans', 'Lato', 'Poppins'],
    display: ['Playfair Display', 'Montserrat', 'Oswald', 'Raleway'],
    monospace: ['Fira Code', 'JetBrains Mono', 'Source Code Pro']
  },

  // =================================================================
  // CONFIGURACIÓN DE COMPILACIÓN
  // =================================================================
  compilacion: {
    // Minificar CSS/JS
    minificar: true,
    
    // Combinar archivos
    combinarArchivos: true,
    
    // Generar source maps
    sourceMaps: false,
    
    // Prefijos para vendor
    vendorPrefixes: true,
    
    // PUNTO DE EXPANSIÓN: Agregar más opciones de build
    // - Tree shaking
    // - Code splitting
    // - Lazy loading de assets
  },

  // =================================================================
  // COMPONENTES REUTILIZABLES
  // =================================================================
  componentes: {
    header: ['header-basico', 'header-mega-menu', 'header-transparente'],
    footer: ['footer-simple', 'footer-multi-columna', 'footer-minimalista'],
    hero: ['hero-fullscreen', 'hero-split', 'hero-video', 'hero-slider'],
    secciones: ['servicios', 'testimonios', 'equipo', 'precios', 'faq', 'contacto'],
    tarjetas: ['card-producto', 'card-servicio', 'card-equipo', 'card-testimonio']
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Obtiene la ruta completa de una plantilla
   * @param {string} nombre - Nombre de la plantilla
   * @returns {string} Ruta completa
   */
  obtenerRutaPlantilla(nombre) {
    return path.join(this.rutas.base, nombre);
  },

  /**
   * Obtiene una paleta de colores
   * @param {string} nombre - Nombre del estilo
   * @returns {Object} Paleta de colores
   */
  obtenerPaleta(nombre) {
    return this.paletasColores[nombre] || this.paletasColores.moderno;
  }
};

module.exports = configModuloDiseños;
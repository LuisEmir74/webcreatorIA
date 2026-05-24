/**
 * WebCreatorIA - Configuración Módulo Generación de Proyectos
 * 
 * Opciones de compresión ZIP, rutas de output, configuración de generación.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();
const path = require('path');
const baseConfig = require('./base');

/**
 * Configuración del módulo generador de proyectos
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más formatos de exportación,
 * integraciones con servicios de hosting, o generación de documentación.
 */
const configModuloGeneracion = {
  // =================================================================
  // RUTAS DE SALIDA
  // =================================================================
  rutas: {
    // Directorio base de output
    base: baseConfig.directorios.output,
    
    // Subdirectorios
    subdirectorios: {
      proyectos: 'proyectos',
      temporales: 'temp',
      plantillas: 'plantillas'
    },
    
    // Tiempo de vida de archivos temporales (en ms)
    temporalVida: 3600000 // 1 hora
  },

  // =================================================================
  // CONFIGURACIÓN DE COMPRESIÓN ZIP
  // =================================================================
  compresion: {
    // Nivel de compresión (0-9)
    nivel: parseInt(process.env.ZIP_COMPRESSION_LEVEL) || 6,
    
    // Método de compresión
    metodo: 'deflate', // deflate, store
    
    // Tamaño de buffer
    tamanoBuffer: 1024 * 1024, // 1MB
    
    // PUNTO DE EXPANSIÓN: Agregar más formatos
    // - TAR.GZ
    // - 7Z
    // - RAR
  },

  // =================================================================
  // ESTRUCTURA DE PROYECTO GENERADO
  // =================================================================
  estructuraProyecto: {
    // Archivos y carpetas por defecto
    carpetas: ['css', 'js', 'imagenes', 'fuentes', 'assets'],
    
    // Archivos base
    archivosBase: ['index.html', 'favicon.ico', 'robots.txt', 'sitemap.xml'],
    
    // Archivos de configuración
    archivosConfig: ['package.json', 'README.md', '.gitignore'],
    
    // PUNTO DE EXPANSIÓN: Agregar más archivos/configuraciones
    // - Dockerfile
    // - .env.example
    // - Configuración de CI/CD
  },

  // =================================================================
  // OPCIONES DE GENERACIÓN
  // =================================================================
  generacion: {
    // Incluir mapa del sitio
    incluirSitemap: true,
    
    // Incluir robots.txt
    incluirRobots: true,
    
    // Incluir favicon por defecto
    incluirFavicon: true,
    
    // Generar versiones minificadas
    minificar: {
      html: true,
      css: true,
      js: true
    },
    
    // Optimizar imágenes
    optimizarImagenes: true,
    
    // Incluir metadatos SEO
    incluirSEO: true,
    
    // PUNTO DE EXPANSIÓN: Agregar más opciones
    // - Generar PWA (manifest.json, service worker)
    // - Incluir analytics
    // - Generar Open Graph tags
  },

  // =================================================================
  // LÍMITES DE GENERACIÓN
  // =================================================================
  limites: {
    // Tamaño máximo del proyecto (en bytes)
    tamanoMaximoProyecto: 100 * 1024 * 1024, // 100MB
    
    // Máximo de archivos
    maximoArchivos: 1000,
    
    // Máximo de imágenes
    maximoImagenes: 100,
    
    // Tiempo máximo de generación (en ms)
    tiempoMaximo: 300000 // 5 minutos
  },

  // =================================================================
  // METADATOS DEL PROYECTO
  // =================================================================
  metadatos: {
    // Incluir información de generación
    incluirInfoGeneracion: true,
    
    // Campos de metadatos
    campos: ['nombre', 'version', 'descripcion', 'autor', 'fecha', 'industria']
  },

  // =================================================================
  // PLANTILLAS DE PROYECTO
  // =================================================================
  plantillas: {
    // Plantilla por defecto
    predeterminada: 'basico',
    
    // Tipos de plantillas disponibles
    disponibles: ['basico', 'landing', 'corporativo', 'tienda', 'portafolio', 'blog'],
    
    // Estructura de cada plantilla
    estructuras: {
      basico: {
        paginas: ['index.html'],
        carpetas: ['css', 'js', 'imagenes']
      },
      landing: {
        paginas: ['index.html'],
        carpetas: ['css', 'js', 'imagenes']
      },
      corporativo: {
        paginas: ['index.html', 'nosotros.html', 'servicios.html', 'contacto.html'],
        carpetas: ['css', 'js', 'imagenes']
      },
      tienda: {
        paginas: ['index.html', 'productos.html', 'producto.html', 'carrito.html', 'contacto.html'],
        carpetas: ['css', 'js', 'imagenes']
      },
      portafolio: {
        paginas: ['index.html', 'proyectos.html', 'sobre-mi.html', 'contacto.html'],
        carpetas: ['css', 'js', 'imagenes']
      },
      blog: {
        paginas: ['index.html', 'blog.html', 'entrada.html', 'sobre-mi.html', 'contacto.html'],
        carpetas: ['css', 'js', 'imagenes']
      }
    }
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Genera un nombre de archivo ZIP seguro
   * @param {string} nombreProyecto - Nombre del proyecto
   * @returns {string} Nombre de archivo seguro
   */
  generarNombreArchivo(nombreProyecto) {
    const timestamp = Date.now();
    const nombreLimpio = nombreProyecto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    
    return `${nombreLimpio}_${timestamp}.zip`;
  },

  /**
   * Obtiene la ruta completa para un proyecto
   * @param {string} idProyecto - ID del proyecto
   * @returns {string} Ruta completa
   */
  obtenerRutaProyecto(idProyecto) {
    return path.join(this.rutas.base, this.rutas.subdirectorios.proyectos, idProyecto);
  },

  /**
   * Valida los límites de generación
   * @param {Object} datos - Datos del proyecto a generar
   * @returns {Object} Resultado de la validación
   */
  validarLimites(datos) {
    const errores = [];
    
    // Validar tamaño (estimado)
    const tamanoEstimado = JSON.stringify(datos).length;
    if (tamanoEstimado > this.limites.tamanoMaximoProyecto) {
      errores.push('El proyecto excede el tamaño máximo permitido');
    }
    
    // PUNTO DE EXPANSIÓN: Agregar más validaciones
    // - Contar archivos
    // - Validar tipos de archivo
    // - Verificar espacio en disco
    
    return {
      valido: errores.length === 0,
      errores
    };
  }
};

module.exports = configModuloGeneracion;
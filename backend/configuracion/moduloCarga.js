/**
 * WebCreatorIA - Configuración Módulo Carga de Datos
 * 
 * Validación de esquemas, límites de archivo, configuración de almacenamiento.
 * 
 * @author WebCreatorIA Team
 */

require('dotenv').config();
const baseConfig = require('./base');

/**
 * Configuración del módulo de carga de datos empresa/persona
 * 
 * PUNTO DE EXPANSIÓN: Aquí se pueden agregar más validaciones personalizadas,
 * esquemas adicionales, o integraciones con servicios de validación externos.
 */
const configModuloCarga = {
  // =================================================================
  // LÍMITES DE ARCHIVOS
  // =================================================================
  archivos: {
    // Tamaño máximo en bytes (por defecto 10MB)
    tamanoMaximo: (parseInt(process.env.MAX_FILE_SIZE_MB) || 10) * 1024 * 1024,
    
    // Tipos de archivo permitidos
    tiposPermitidos: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/svg+xml',
      'application/pdf',
      'text/plain',
      'application/json'
    ],
    
    // Extensiones permitidas
    extensionesPermitidas: ['.jpg', '.jpeg', '.png', '.webp', '.svg', '.pdf', '.txt', '.json'],
    
    // Directorio de uploads
    directorioUploads: baseConfig.directorios.uploads,
    
    // PUNTO DE EXPANSIÓN: Agregar más configuraciones de archivos
    // - Compresión automática de imágenes
    // - Redimensionamiento
    // - Generación de thumbnails
  },

  // =================================================================
  // ESQUEMAS DE VALIDACIÓN
  // =================================================================
  esquemas: {
    // Campos requeridos para empresa
    empresa: {
      requeridos: ['nombre', 'email', 'industria'],
      opcionales: [
        'nombreComercial', 'telefono', 'direccion', 'ciudad', 'pais',
        'descripcion', 'sitioWeb', 'redesSociales', 'logo',
        'coloresPreferidos', 'estiloPreferido', 'fuentesPreferidas'
      ],
      tipos: {
        nombre: 'string',
        nombreComercial: 'string',
        email: 'email',
        telefono: 'string',
        industria: 'string',
        descripcion: 'string',
        sitioWeb: 'url',
        redesSociales: 'object'
      }
    },
    
    // Campos requeridos para persona
    persona: {
      requeridos: ['nombre', 'email', 'tipoServicio'],
      opcionales: [
        'telefono', 'profesion', 'experiencia', 'ubicacion',
        'descripcion', 'portafolio', 'redesSociales', 'foto',
        'tarifas', 'disponibilidad'
      ],
      tipos: {
        nombre: 'string',
        email: 'email',
        telefono: 'string',
        profesion: 'string',
        tipoServicio: 'string',
        descripcion: 'string',
        redesSociales: 'object'
      }
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más esquemas para otros tipos de cliente
    // - emprendimiento
    // - organizacion-sin-animo-lucro
    // - gobierno
  },

  // =================================================================
  // VALIDACIONES ESPECÍFICAS
  // =================================================================
  validaciones: {
    // Email
    email: {
      patron: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      mensaje: 'El email no es válido'
    },
    
    // Teléfono (formato internacional)
    telefono: {
      patron: /^\+?[\d\s\-()]{8,15}$/,
      mensaje: 'El teléfono no tiene un formato válido'
    },
    
    // URL/Sitio web
    url: {
      patron: /^https?:\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/,
      mensaje: 'La URL no es válida'
    },
    
    // Nombre (solo letras, espacios y algunos caracteres especiales)
    nombre: {
      patron: /^[\p{L}\s\-'.]+$/u,
      mensaje: 'El nombre solo puede contener letras, espacios, guiones y apóstrofes'
    },
    
    // PUNTO DE EXPANSIÓN: Agregar más validaciones
    // - NIT/RUT para empresas
    // - Redes sociales específicas
    // - Códigos postales por país
  },

  // =================================================================
  // INDUSTRIAS/TIPOS DE SERVICIO SOPORTADOS
  // =================================================================
  catalogos: {
    // Industrias para empresas
    industrias: [
      'tecnologia', 'salud', 'educacion', 'restaurante', 'tienda',
      'servicios', 'construccion', 'arte', 'deportes', 'viajes',
      'finanzas', 'inmobiliaria', 'automotriz', 'moda', 'belleza',
      'entretenimiento', 'medios', 'consultoria', 'legal', 'manufactura'
    ],
    
    // Tipos de servicio para personas
    tiposServicio: [
      'desarrollador', 'disenador', 'consultor', 'fotografo',
      'escritor', 'coach', 'abogado', 'contador', 'arquitecto',
      'ingeniero', 'medico', 'profesor', 'chef', 'asesor'
    ],
    
    // Estilos de diseño preferidos
    estilosDiseno: [
      'moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante',
      'clasico', 'futurista', 'retro', 'elegante', 'divertido'
    ],
    
    // PUNTO DE EXPANSIÓN: Agregar más catálogos
    // - Países y ciudades
    // - Monedas
    // - Idiomas
  },

  // =================================================================
  // CONFIGURACIÓN DE ALMACENAMIENTO
  // =================================================================
  almacenamiento: {
    // Estrategia de nombres de archivo
    estrategiaNombres: 'timestamp-aleatorio', // timestamp-aleatorio, uuid, original
    
    // Subdirectorios por tipo
    subdirectorios: {
      logos: 'logos',
      fotos: 'fotos',
      documentos: 'documentos',
      portafolios: 'portafolios'
    },
    
    // Limpieza automática
    limpieza: {
      habilitada: true,
      frecuencia: 86400000, // 24 horas
      antiguedadMaxima: 604800000 // 7 días para archivos temporales
    },
    
    // PUNTO DE EXPANSIÓN: Integración con servicios en la nube
    // - AWS S3
    // - Google Cloud Storage
    // - Azure Blob Storage
  },

  // =================================================================
  // CONFIGURACIÓN DE MULTER (uploads)
  // =================================================================
  multer: {
    // Límite de tamaño
    limits: {
      fileSize: (parseInt(process.env.MAX_FILE_SIZE_MB) || 10) * 1024 * 1024,
      files: 5, // Máximo de archivos por solicitud
      fieldNameSize: 100,
      fieldSize: 1048576, // 1MB por campo
      fields: 10,
      headerPairs: 2000
    },
    
    // Almacenamiento
    storage: {
      destino: baseConfig.directorios.uploads,
      nombreArchivo: (req, file, cb) => {
        const nombreUnico = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        const extension = file.originalname.split('.').pop();
        cb(null, `${nombreUnico}.${extension}`);
      }
    },
    
    // Filtro de archivos
    filtroArchivos: (req, file, cb) => {
      const extensiones = configModuloCarga.archivos.extensionesPermitidas;
      const extension = file.originalname.split('.').pop().toLowerCase();
      
      if (extensiones.includes(`.${extension}`)) {
        cb(null, true);
      } else {
        cb(new Error(`Extensión .${extension} no permitida`), false);
      }
    }
  },

  // =================================================================
  // MÉTODOS DE UTILIDAD
  // =================================================================
  
  /**
   * Valida un campo específico
   * @param {string} campo - Nombre del campo
   * @param {any} valor - Valor a validar
   * @returns {Object} Resultado de la validación
   */
  validarCampo(campo, valor) {
    const validacion = this.validaciones[campo];
    if (!validacion) return { valido: true }; // Sin validación específica
    
    if (!valor || !validacion.patron.test(valor)) {
      return { valido: false, error: validacion.mensaje };
    }
    
    return { valido: true };
  },

  /**
   * Valida un esquema completo
   * @param {string} tipo - Tipo de esquema (empresa, persona)
   * @param {Object} datos - Datos a validar
   * @returns {Object} Resultado de la validación
   */
  validarEsquema(tipo, datos) {
    const esquema = this.esquemas[tipo];
    if (!esquema) return { valido: false, error: `Esquema '${tipo}' no encontrado` };
    
    const errores = [];
    
    // Validar campos requeridos
    esquema.requeridos.forEach(campo => {
      if (!datos[campo]) {
        errores.push(`El campo '${campo}' es requerido`);
      }
    });
    
    // Validar tipos de campos
    Object.entries(esquema.tipos).forEach(([campo, tipoEsperado]) => {
      if (datos[campo] !== undefined) {
        const validacion = this.validarCampo(campo, datos[campo]);
        if (!validacion.valido) {
          errores.push(`${campo}: ${validacion.error}`);
        }
      }
    });
    
    return {
      valido: errores.length === 0,
      errores
    };
  },

  /**
   * Obtiene un catálogo completo
   * @param {string} nombre - Nombre del catálogo
   * @returns {Array} Elementos del catálogo
   */
  obtenerCatalogo(nombre) {
    return this.catalogos[nombre] || [];
  }
};

module.exports = configModuloCarga;
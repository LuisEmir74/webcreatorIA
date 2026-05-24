/**
 * WebCreatorIA - Modelo de Diseños Predeterminados
 * 
 * Esquema de MongoDB para almacenar plantillas HTML/CSS reutilizables
 * que sirven como base para la generación de sitios web.
 * 
 * @module modelos/Diseno
 * @author WebCreatorIA Team
 */

const mongoose = require('mongoose');
const Joi = require('joi');

// =====================================================
// ESQUEMA DE MONGODB
// =====================================================

/**
 * Esquema para diseños/plantillas predeterminadas
 * @constant {mongoose.Schema}
 */
const EsquemaDiseno = new mongoose.Schema({
  // Información básica
  nombre: {
    type: String,
    required: [true, 'El nombre del diseño es requerido'],
    trim: true,
    unique: true,
    maxlength: 100
  },

  descripcion: {
    type: String,
    trim: true,
    maxlength: 500
  },

  // Categorización
  categoria: {
    type: String,
    enum: [
      'landing', 'corporativo', 'portafolio', 'tienda', 'blog',
      'restaurante', 'servicios', 'educacion', 'salud', 'tecnologia'
    ],
    required: true,
    index: true
  },

  etiquetas: [{
    type: String,
    trim: true,
    lowercase: true
  }],

  // Estilo del diseño
  estilo: {
    type: String,
    enum: ['moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante', 'clasico', 'futurista', 'retro'],
    default: 'moderno'
  },

  // Estructura del diseño
  estructura: {
    tipoLayout: {
      type: String,
      enum: ['una-columna', 'dos-columnas', 'tres-columnas', 'grid', 'flexible'],
      default: 'flexible'
    },
    secciones: [{
      nombre: { type: String, required: true },
      tipo: { 
        type: String, 
        enum: ['header', 'hero', 'servicios', 'about', 'testimonios', 'galeria', 'contacto', 'footer', 'custom']
      },
      orden: { type: Number, default: 0 },
      configuracion: { type: Object, default: {} }
    }]
  },

  // Colores predeterminados
  paletaColores: {
    primario: { type: String, default: '#3B82F6' },
    secundario: { type: String, default: '#10B981' },
    fondo: { type: String, default: '#FFFFFF' },
    texto: { type: String, default: '#1F2937' },
    acento: { type: String, default: '#F59E0B' },
    gradientes: [{
      nombre: String,
      colores: [String]
    }]
  },

  // Tipografía
  tipografia: {
    fuentePrincipal: { type: String, default: 'Inter' },
    fuenteSecundaria: { type: String },
    fuenteTitulos: { type: String },
    tamanos: {
      h1: { type: String, default: '3rem' },
      h2: { type: String, default: '2.25rem' },
      h3: { type: String, default: '1.5rem' },
      h4: { type: String, default: '1.25rem' },
      parrafo: { type: String, default: '1rem' }
    }
  },

  // Componentes incluidos
  componentes: [{
    nombre: { type: String, required: true },
    descripcion: String,
    codigo: { type: String, required: true },
    estilos: String,
    configuracion: Object
  }],

  // Código HTML/CSS base
  codigoBase: {
    html: {
      type: String,
      required: true
    },
    css: {
      type: String,
      required: true
    },
    js: {
      type: String,
      default: ''
    }
  },

  // Variantes del diseño
  variantes: [{
    nombre: String,
    descripcion: String,
    modificaciones: Object,
    vistaPrevia: String
  }],

  // Configuración responsive
  responsive: {
    breakpoints: {
      movil: { type: Number, default: 640 },
      tablet: { type: Number, default: 1024 },
      escritorio: { type: Number, default: 1280 }
    },
    adaptaciones: {
      movil: { type: Object },
      tablet: { type: Object }
    }
  },

  // Metadatos de uso
  popularidad: {
    vistas: { type: Number, default: 0 },
    usos: { type: Number, default: 0 },
    calificacion: { type: Number, default: 0, min: 0, max: 5 }
  },

  // Estado y visibilidad
  estado: {
    type: String,
    enum: ['activo', 'inactivo', 'borrador', 'archivado'],
    default: 'activo'
  },

  esPremium: {
    type: Boolean,
    default: false
  },

  esPersonalizable: {
    type: Boolean,
    default: true
  },

  // Imágenes de vista previa
  vistaPrevia: {
    miniatura: String,
    completa: String,
    movil: String,
    tablet: String
  },

  // Metadatos del sistema
  version: {
    type: String,
    default: '1.0.0'
  },

  creadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },

  tags: [{
    type: String,
    lowercase: true
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// =====================================================
// ÍNDICES
// =====================================================

EsquemaDiseno.index({ nombre: 'text', descripcion: 'text', etiquetas: 'text' });
EsquemaDiseno.index({ categoria: 1, estilo: 1, estado: 1 });
EsquemaDiseno.index({ 'popularidad.usos': -1 });

// =====================================================
// MÉTODOS DEL ESQUEMA
// =====================================================

/**
 * Incrementa el contador de vistas
 */
EsquemaDiseno.methods.incrementarVistas = async function() {
  this.popularidad.vistas += 1;
  await this.save();
};

/**
 * Incrementa el contador de usos
 */
EsquemaDiseno.methods.incrementarUsos = async function() {
  this.popularidad.usos += 1;
  await this.save();
};

/**
 * Obtiene un resumen del diseño
 */
EsquemaDiseno.methods.obtenerResumen = function() {
  return {
    id: this._id,
    nombre: this.nombre,
    descripcion: this.descripcion,
    categoria: this.categoria,
    estilo: this.estilo,
    etiquetas: this.etiquetas,
    vistaPrevia: this.vistaPrevia,
    popularidad: this.popularidad,
    esPremium: this.esPremium
  };
};

// =====================================================
// VIRTUALES
// =====================================================

/**
 * Virtual para calcular nivel de popularidad
 */
EsquemaDiseno.virtual('nivelPopularidad').get(function() {
  const score = this.popularidad.vistas * 0.3 + this.popularidad.usos * 0.7;
  if (score > 1000) return 'muy-popular';
  if (score > 500) return 'popular';
  if (score > 100) return 'moderado';
  return 'nuevo';
});

// =====================================================
// VALIDACIÓN CON JOI
// =====================================================

const esquemaValidacionCrear = Joi.object({
  nombre: Joi.string().min(3).max(100).required(),
  descripcion: Joi.string().max(500).optional(),
  categoria: Joi.string().valid(
    'landing', 'corporativo', 'portafolio', 'tienda', 'blog',
    'restaurante', 'servicios', 'educacion', 'salud', 'tecnologia'
  ).required(),
  estilo: Joi.string().valid('moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante', 'clasico', 'futurista', 'retro').optional(),
  etiquetas: Joi.array().items(Joi.string()).optional(),
  paletaColores: Joi.object().optional(),
  tipografia: Joi.object().optional()
});

// =====================================================
// MODELO
// =====================================================

const Diseno = mongoose.model('Diseno', EsquemaDiseno);

module.exports = {
  Diseno,
  esquemaValidacionCrear
};
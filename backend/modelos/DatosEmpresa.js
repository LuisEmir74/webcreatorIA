/**
 * WebCreatorIA - Modelo de Datos de Empresa/Persona
 * 
 * Esquema de MongoDB para almacenar la información de empresas
 * o personas que utilizan la plataforma para crear sus sitios web.
 * 
 * @module modelos/DatosEmpresa
 * @author WebCreatorIA Team
 */

const mongoose = require('mongoose');
const Joi = require('joi');

// =====================================================
// ESQUEMA DE MONGODB
// =====================================================

/**
 * Esquema para los datos de empresa/persona
 * @constant {mongoose.Schema}
 */
const EsquemaDatosEmpresa = new mongoose.Schema({
  // Información básica
  tipoCliente: {
    type: String,
    enum: ['empresa', 'persona', 'emprendimiento'],
    required: [true, 'El tipo de cliente es requerido'],
    index: true
  },

  // Datos de identificación
  nombre: {
    type: String,
    required: [true, 'El nombre es requerido'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [200, 'El nombre no puede exceder 200 caracteres']
  },

  nombreComercial: {
    type: String,
    trim: true,
    maxlength: 200
  },

  // Información de contacto
  email: {
    type: String,
    required: [true, 'El email es requerido'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'El email no es válido']
  },

  telefono: {
    type: String,
    trim: true,
    match: [/^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{3,6}[-\s\.]?[0-9]{3,6}$/, 'El teléfono no es válido']
  },

  // Ubicación
  direccion: {
    calle: { type: String, trim: true },
    ciudad: { type: String, trim: true },
    estado: { type: String, trim: true },
    codigoPostal: { type: String, trim: true },
    pais: { type: String, trim: true, default: 'México' }
  },

  // Redes sociales
  redesSociales: {
    facebook: { type: String, trim: true },
    instagram: { type: String, trim: true },
    twitter: { type: String, trim: true },
    linkedin: { type: String, trim: true },
    youtube: { type: String, trim: true },
    tiktok: { type: String, trim: true }
  },

  // Información del negocio
  industria: {
    type: String,
    trim: true,
    enum: [
      'tecnologia', 'salud', 'educacion', 'restaurante', 'tienda',
      'servicios', 'construccion', 'arte', 'deportes', 'viajes',
      'belleza', 'automotriz', 'inmobiliaria', 'finanzas', 'legal',
      'medio-ambiente', 'entretenimiento', 'otro'
    ]
  },

  descripcion: {
    type: String,
    trim: true,
    maxlength: [2000, 'La descripción no puede exceder 2000 caracteres']
  },

  mision: {
    type: String,
    trim: true,
    maxlength: 2000
  },

  vision: {
    type: String,
    trim: true,
    maxlength: 2000
  },

  valores: [{
    type: String,
    trim: true
  }],

  // Información del sitio web
  sitioWebExistente: {
    type: String,
    trim: true,
    match: [/^https?:\/\/.+/, 'La URL no es válida']
  },

  // Preferencias de diseño
  preferenciasDiseno: {
    coloresPreferidos: [{
      type: String,
      match: [/^#[0-9A-Fa-f]{6}$/, 'El color debe estar en formato hexadecimal']
    }],
    coloresNoDeseados: [{
      type: String,
      match: [/^#[0-9A-Fa-f]{6}$/, 'El color debe estar en formato hexadecimal']
    }],
    estiloPreferido: {
      type: String,
      enum: ['moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante', 'clasico', 'futurista']
    },
    fuentesPreferidas: [{
      type: String,
      trim: true
    }]
  },

  // Sitios de referencia (inspiración)
  sitiosReferencia: [{
    url: { type: String, trim: true },
    razon: { type: String, trim: true },
    elementosGustados: [{ type: String, trim: true }]
  }],

  // Estado y metadatos
  estado: {
    type: String,
    enum: ['activo', 'inactivo', 'completado', 'archivado'],
    default: 'activo'
  },

  // Relación con proyectos generados
  proyectosGenerados: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Proyecto'
  }],

  // Metadatos del sistema
  creadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },

  modificadoPor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// =====================================================
// ÍNDICES
// =====================================================

// Índice compuesto para búsquedas
EsquemaDatosEmpresa.index({ nombre: 'text', descripcion: 'text', industria: 'text' });
EsquemaDatosEmpresa.index({ email: 1 }, { unique: true });
EsquemaDatosEmpresa.index({ tipoCliente: 1, industria: 1 });

// =====================================================
// MÉTODOS DEL ESQUEMA
// =====================================================

/**
 * Obtiene un resumen de la empresa/persona
 * @returns {Object} Resumen de la empresa
 */
EsquemaDatosEmpresa.methods.obtenerResumen = function() {
  return {
    id: this._id,
    nombre: this.nombre,
    nombreComercial: this.nombreComercial || this.nombre,
    tipoCliente: this.tipoCliente,
    industria: this.industria,
    email: this.email,
    telefono: this.telefono,
    sitioWeb: this.sitioWebExistente,
    redesSociales: this.redesSociales,
    descripcion: this.descripcion,
    estiloPreferido: this.preferenciasDiseno?.estiloPreferido
  };
};

/**
 * Verifica si la empresa tiene redes sociales configuradas
 * @returns {boolean} True si tiene al menos una red social
 */
EsquemaDatosEmpresa.methods.tieneRedesSociales = function() {
  const redes = this.redesSociales || {};
  return Object.values(redes).some(valor => valor && valor.trim() !== '');
};

// =====================================================
// VIRTUALES
// =====================================================

/**
 * Virtual para obtener el nombre completo comercial
 */
EsquemaDatosEmpresa.virtual('nombreCompleto').get(function() {
  return this.nombreComercial || this.nombre;
});

/**
 * Virtual para contar redes sociales activas
 */
EsquemaDatosEmpresa.virtual('cantidadRedesSociales').get(function() {
  if (!this.redesSociales) return 0;
  return Object.values(this.redesSociales).filter(valor => valor && valor.trim() !== '').length;
});

// =====================================================
// VALIDACIÓN CON JOI
// =====================================================

/**
 * Esquema de validación Joi para crear empresa/persona
 * @constant {Joi.ObjectSchema}
 */
const esquemaValidacionCrear = Joi.object({
  tipoCliente: Joi.string().valid('empresa', 'persona', 'emprendimiento').required(),
  nombre: Joi.string().min(2).max(200).required(),
  nombreComercial: Joi.string().max(200).optional(),
  email: Joi.string().email().required(),
  telefono: Joi.string().pattern(/^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{3,6}[-\s\.]?[0-9]{3,6}$/).optional(),
  industria: Joi.string().valid(
    'tecnologia', 'salud', 'educacion', 'restaurante', 'tienda',
    'servicios', 'construccion', 'arte', 'deportes', 'viajes',
    'belleza', 'automotriz', 'inmobiliaria', 'finanzas', 'legal',
    'medio-ambiente', 'entretenimiento', 'otro'
  ).optional(),
  descripcion: Joi.string().max(2000).optional()
});

/**
 * Esquema de validación Joi para actualizar empresa/persona
 * @constant {Joi.ObjectSchema}
 */
const esquemaValidacionActualizar = Joi.object({
  nombre: Joi.string().min(2).max(200).optional(),
  nombreComercial: Joi.string().max(200).optional(),
  email: Joi.string().email().optional(),
  telefono: Joi.string().optional(),
  industria: Joi.string().optional(),
  descripcion: Joi.string().max(2000).optional()
});

// =====================================================
// MODELO
// =====================================================

const DatosEmpresa = mongoose.model('DatosEmpresa', EsquemaDatosEmpresa);

module.exports = {
  DatosEmpresa,
  esquemaValidacionCrear,
  esquemaValidacionActualizar
};
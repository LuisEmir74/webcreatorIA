/**
 * WebCreatorIA - Modelo de Usuario
 * 
 * Define el esquema y modelo de Usuario para MongoDB.
 * 
 * @module modelos/Usuario
 * @author WebCreatorIA Team
 */

const mongoose = require('mongoose');

/**
 * Esquema de Usuario
 * 
 * @typedef {Object} UsuarioSchema
 * @property {string} nombre - Nombre del usuario
 * @property {string} rol - Rol del usuario (ej: Administrador, Editor, etc.)
 * @property {boolean} activo - Estado activo del usuario
 */
const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es requerido'],
    trim: true
  },
  rol: {
    type: String,
    required: [true, 'El rol es requerido'],
    trim: true
  },
  activo: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

/**
 * Modelo de Usuario
 * 
 * @type {mongoose.Model<UsuarioSchema>}
 */
const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
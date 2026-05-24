/**
 * WebCreatorIA - Servicio de Datos de Empresa/Persona
 * 
 * Módulo 2: Gestiona el almacenamiento y recuperación de datos
 * de empresas/personas en MongoDB.
 * 
 * @module servicios/datosEmpresa
 * @author WebCreatorIA Team
 */

const { DatosEmpresa, esquemaValidacionCrear, esquemaValidacionActualizar } = require('../modelos/DatosEmpresa');
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('DatosEmpresa');

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Crea un nuevo registro de empresa/persona
 * 
 * @async
 * @function crearDatosEmpresa
 * @param {Object} datos - Datos de la empresa/persona
 * @returns {Promise<Object>} Empresa/persona creada
 * 
 * @throws {Error} Si los datos son inválidos o hay error en la creación
 */
const crearDatosEmpresa = async (datos) => {
  try {
    // Validar datos con Joi
    const { error, value } = esquemaValidacionCrear.validate(datos, { abortEarly: false });
    
    if (error) {
      const errores = error.details.map(detalle => detalle.message);
      throw new Error(`Error de validación: ${errores.join(', ')}`);
    }

    // Verificar si el email ya existe
    const existente = await DatosEmpresa.findOne({ email: value.email });
    if (existente) {
      throw new Error('Ya existe una empresa/persona registrada con este email');
    }

    // Crear nueva empresa/persona
    const nuevaEmpresa = new DatosEmpresa(value);
    await nuevaEmpresa.guardar();

    log.info(`Empresa/persona creada: ${nuevaEmpresa.nombre} (${nuevaEmpresa.email})`);

    return nuevaEmpresa;
  } catch (error) {
    if (error.message.startsWith('Error de validación') || error.message.startsWith('Ya existe')) {
      throw error;
    }
    log.error(`Error al crear empresa/persona: ${error.message}`);
    throw new Error('Error al crear la empresa/persona');
  }
};

/**
 * Obtiene una empresa/persona por su ID
 * 
 * @async
 * @function obtenerDatosEmpresaPorId
 * @param {string} id - ID de la empresa/persona
 * @returns {Promise<Object|null>} Empresa/persona encontrada
 */
const obtenerDatosEmpresaPorId = async (id) => {
  try {
    const empresa = await DatosEmpresa.findById(id).populate('proyectosGenerados');
    
    if (!empresa) {
      return null;
    }

    log.debug(`Empresa/persona obtenida: ${empresa.nombre}`);

    return empresa;
  } catch (error) {
    log.error(`Error al obtener empresa/persona: ${error.message}`);
    throw new Error('Error al obtener la empresa/persona');
  }
};

/**
 * Obtiene una empresa/persona por su email
 * 
 * @async
 * @function obtenerDatosEmpresaPorEmail
 * @param {string} email - Email de la empresa/persona
 * @returns {Promise<Object|null>} Empresa/persona encontrada
 */
const obtenerDatosEmpresaPorEmail = async (email) => {
  try {
    const empresa = await DatosEmpresa.findOne({ email: email.toLowerCase() });
    
    if (!empresa) {
      return null;
    }

    log.debug(`Empresa/persona obtenida por email: ${empresa.email}`);

    return empresa;
  } catch (error) {
    log.error(`Error al obtener empresa/persona por email: ${error.message}`);
    throw new Error('Error al obtener la empresa/persona');
  }
};

/**
 * Lista empresas/personas con paginación y filtros
 * 
 * @async
 * @function listarDatosEmpresa
 * @param {Object} filtros - Filtros de búsqueda
 * @param {number} [pagina=1] - Número de página
 * @param {number} [limite=10] - Límite de resultados por página
 * @returns {Promise<Object>} Resultados paginados
 */
const listarDatosEmpresa = async (filtros = {}, pagina = 1, limite = 10) => {
  try {
    const paginaActual = Math.max(1, parseInt(pagina));
    const limitePagina = Math.min(100, Math.max(1, parseInt(limite)));
    const saltar = (paginaActual - 1) * limitePagina;

    // Construir consulta
    const consulta = {};
    
    if (filtros.tipoCliente) {
      consulta.tipoCliente = filtros.tipoCliente;
    }
    
    if (filtros.industria) {
      consulta.industria = filtros.industria;
    }
    
    if (filtros.estado) {
      consulta.estado = filtros.estado;
    }
    
    if (filtros.busqueda) {
      consulta.$text = { $search: filtros.busqueda };
    }

    // Ejecutar consulta con paginación
    const [empresas, total] = await Promise.all([
      DatosEmpresa.find(consulta)
        .sort({ createdAt: -1 })
        .skip(saltar)
        .limit(limitePagina)
        .select('-__v'),
      DatosEmpresa.countDocuments(consulta)
    ]);

    const totalPaginas = Math.ceil(total / limitePagina);

    log.debug(`Listado de empresas/personas: página ${paginaActual} de ${totalPaginas}`);

    return {
      datos: empresas,
      paginacion: {
        paginaActual,
        limitePagina,
        totalElementos: total,
        totalPaginas,
        paginaAnterior: paginaActual > 1 ? paginaActual - 1 : null,
        paginaSiguiente: paginaActual < totalPaginas ? paginaActual + 1 : null
      }
    };
  } catch (error) {
    log.error(`Error al listar empresas/personas: ${error.message}`);
    throw new Error('Error al listar empresas/personas');
  }
};

/**
 * Actualiza los datos de una empresa/persona
 * 
 * @async
 * @function actualizarDatosEmpresa
 * @param {string} id - ID de la empresa/persona
 * @param {Object} datosActualizar - Datos a actualizar
 * @returns {Promise<Object|null>} Empresa/persona actualizada
 */
const actualizarDatosEmpresa = async (id, datosActualizar) => {
  try {
    // Validar datos con Joi
    const { error } = esquemaValidacionActualizar.validate(datosActualizar, { abortEarly: false });
    
    if (error) {
      const errores = error.details.map(detalle => detalle.message);
      throw new Error(`Error de validación: ${errores.join(', ')}`);
    }

    // Verificar que el email no esté en uso por otra empresa
    if (datosActualizar.email) {
      const existente = await DatosEmpresa.findOne({
        email: datosActualizar.email.toLowerCase(),
        _id: { $ne: id }
      });
      
      if (existente) {
        throw new Error('El email ya está en uso por otra empresa/persona');
      }
    }

    // Actualizar empresa
    const empresaActualizada = await DatosEmpresa.findByIdAndUpdate(
      id,
      { $set: datosActualizar },
      { new: true, runValidators: true }
    );

    if (!empresaActualizada) {
      return null;
    }

    log.info(`Empresa/persona actualizada: ${empresaActualizada.nombre}`);

    return empresaActualizada;
  } catch (error) {
    if (error.message.startsWith('Error de validación') || error.message.startsWith('El email')) {
      throw error;
    }
    log.error(`Error al actualizar empresa/persona: ${error.message}`);
    throw new Error('Error al actualizar la empresa/persona');
  }
};

/**
 * Elimina una empresa/persona (soft delete)
 * 
 * @async
 * @function eliminarDatosEmpresa
 * @param {string} id - ID de la empresa/persona
 * @returns {Promise<boolean>} True si se eliminó, false si no existe
 */
const eliminarDatosEmpresa = async (id) => {
  try {
    // Soft delete - cambiar estado a archivado
    const resultado = await DatosEmpresa.findByIdAndUpdate(
      id,
      { $set: { estado: 'archivado' } },
      { new: true }
    );

    if (!resultado) {
      return false;
    }

    log.info(`Empresa/persona archivada: ${resultado.nombre}`);

    return true;
  } catch (error) {
    log.error(`Error al archivar empresa/persona: ${error.message}`);
    throw new Error('Error al archivar la empresa/persona');
  }
};

/**
 * Elimina permanentemente una empresa/persona
 * 
 * @async
 * @function eliminarPermanentementeDatosEmpresa
 * @param {string} id - ID de la empresa/persona
 * @returns {Promise<boolean>} True si se eliminó, false si no existe
 */
const eliminarPermanentementeDatosEmpresa = async (id) => {
  try {
    const resultado = await DatosEmpresa.findByIdAndDelete(id);

    if (!resultado) {
      return false;
    }

    log.info(`Empresa/persona eliminada permanentemente: ${resultado.nombre}`);

    return true;
  } catch (error) {
    log.error(`Error al eliminar permanentemente empresa/persona: ${error.message}`);
    throw new Error('Error al eliminar permanentemente la empresa/persona');
  }
};

/**
 * Obtiene estadísticas de empresas/personas
 * 
 * @async
 * @function obtenerEstadisticas
 * @returns {Promise<Object>} Estadísticas
 */
const obtenerEstadisticas = async () => {
  try {
    const [total, porTipoCliente, porIndustria, porEstado] = await Promise.all([
      DatosEmpresa.countDocuments(),
      DatosEmpresa.aggregate([
        { $group: { _id: '$tipoCliente', cantidad: { $sum: 1 } } }
      ]),
      DatosEmpresa.aggregate([
        { $group: { _id: '$industria', cantidad: { $sum: 1 } } },
        { $sort: { cantidad: -1 } },
        { $limit: 10 }
      ]),
      DatosEmpresa.aggregate([
        { $group: { _id: '$estado', cantidad: { $sum: 1 } } }
      ])
    ]);

    return {
      total,
      porTipoCliente,
      porIndustria,
      porEstado,
      fechaConsulta: new Date().toISOString()
    };
  } catch (error) {
    log.error(`Error al obtener estadísticas: ${error.message}`);
    throw new Error('Error al obtener estadísticas');
  }
};

/**
 * Busca empresas/personas por texto
 * 
 * @async
 * @function buscarDatosEmpresa
 * @param {string} termino - Término de búsqueda
 * @param {number} [limite=10] - Límite de resultados
 * @returns {Promise<Array>} Resultados de búsqueda
 */
const buscarDatosEmpresa = async (termino, limite = 10) => {
  try {
    if (!termino || termino.trim().length < 2) {
      throw new Error('El término de búsqueda debe tener al menos 2 caracteres');
    }

    const resultados = await DatosEmpresa.find({
      $text: { $search: termino }
    })
    .limit(limite)
    .select('nombre nombreComercial industria email');

    log.debug(`Búsqueda de empresas/personas: "${termino}" - ${resultados.length} resultados`);

    return resultados;
  } catch (error) {
    log.error(`Error al buscar empresas/personas: ${error.message}`);
    throw new Error('Error al buscar empresas/personas');
  }
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  crearDatosEmpresa,
  obtenerDatosEmpresaPorId,
  obtenerDatosEmpresaPorEmail,
  listarDatosEmpresa,
  actualizarDatosEmpresa,
  eliminarDatosEmpresa,
  eliminarPermanentementeDatosEmpresa,
  obtenerEstadisticas,
  buscarDatosEmpresa
};
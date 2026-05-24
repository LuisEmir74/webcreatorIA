/**
 * WebCreatorIA - Controlador de Datos de Empresa/Persona
 * 
 * Maneja las peticiones HTTP relacionadas con el CRUD
 * de empresas/personas.
 * 
 * @module controladores/datosEmpresa
 * @author WebCreatorIA Team
 */

const datosEmpresaServicio = require('../servicios/datosEmpresa');
const { logger } = require('../utils/logger');

// =====================================================
// CONTROLADORES
// =====================================================

/**
 * Crea una nueva empresa/persona
 * 
 * @async
 * @function crearEmpresa
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const crearEmpresa = async (peticion, respuesta) => {
  try {
    const datosEmpresa = peticion.body;

    logger.info(`Solicitud de creación de empresa/persona recibida: ${datosEmpresa.nombre}`);

    const empresaCreada = await datosEmpresaServicio.crearDatosEmpresa(datosEmpresa);

    return respuesta.status(201).json({
      exito: true,
      mensaje: 'Empresa/persona creada exitosamente',
      datos: empresaCreada
    });

  } catch (error) {
    logger.error(`Error en controlador crearEmpresa: ${error.message}`);
    
    const estado = error.message.includes('validación') || error.message.includes('email') ? 400 : 500;
    
    return respuesta.status(estado).json({
      error: true,
      mensaje: 'Error al crear empresa/persona',
      detalle: error.message
    });
  }
};

/**
 * Obtiene una empresa/persona por su ID
 * 
 * @async
 * @function obtenerEmpresa
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const obtenerEmpresa = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;

    logger.info(`Solicitud de obtención de empresa/persona: ${id}`);

    const empresa = await datosEmpresaServicio.obtenerDatosEmpresaPorId(id);

    if (!empresa) {
      return respuesta.status(404).json({
        error: true,
        mensaje: 'Empresa/persona no encontrada'
      });
    }

    return respuesta.status(200).json({
      exito: true,
      datos: empresa
    });

  } catch (error) {
    logger.error(`Error en controlador obtenerEmpresa: ${error.message}`);
    
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al obtener empresa/persona',
      detalle: error.message
    });
  }
};

/**
 * Lista empresas/personas con paginación
 * 
 * @async
 * @function listarEmpresas
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const listarEmpresas = async (peticion, respuesta) => {
  try {
    const { pagina = 1, limite = 10, tipoCliente, industria, estado, busqueda } = peticion.query;

    const filtros = {
      tipoCliente,
      industria,
      estado,
      busqueda
    };

    // Eliminar filtros undefined
    Object.keys(filtros).forEach(clave => {
      if (filtros[clave] === undefined) delete filtros[clave];
    });

    logger.info(`Solicitud de listado de empresas/personas - Página: ${pagina}, Límite: ${limite}`);

    const resultado = await datosEmpresaServicio.listarDatosEmpresa(filtros, pagina, limite);

    return respuesta.status(200).json({
      exito: true,
      datos: resultado.datos,
      paginacion: resultado.paginacion
    });

  } catch (error) {
    logger.error(`Error en controlador listarEmpresas: ${error.message}`);
    
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al listar empresas/personas',
      detalle: error.message
    });
  }
};

/**
 * Actualiza una empresa/persona
 * 
 * @async
 * @function actualizarEmpresa
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const actualizarEmpresa = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;
    const datosActualizar = peticion.body;

    logger.info(`Solicitud de actualización de empresa/persona: ${id}`);

    const empresaActualizada = await datosEmpresaServicio.actualizarDatosEmpresa(id, datosActualizar);

    if (!empresaActualizada) {
      return respuesta.status(404).json({
        error: true,
        mensaje: 'Empresa/persona no encontrada'
      });
    }

    return respuesta.status(200).json({
      exito: true,
      mensaje: 'Empresa/persona actualizada exitosamente',
      datos: empresaActualizada
    });

  } catch (error) {
    logger.error(`Error en controlador actualizarEmpresa: ${error.message}`);
    
    const estado = error.message.includes('validación') || error.message.includes('email') ? 400 : 500;
    
    return respuesta.status(estado).json({
      error: true,
      mensaje: 'Error al actualizar empresa/persona',
      detalle: error.message
    });
  }
};

/**
 * Elimina una empresa/persona (soft delete)
 * 
 * @async
 * @function eliminarEmpresa
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const eliminarEmpresa = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;

    logger.info(`Solicitud de eliminación de empresa/persona: ${id}`);

    const eliminado = await datosEmpresaServicio.eliminarDatosEmpresa(id);

    if (!eliminado) {
      return respuesta.status(404).json({
        error: true,
        mensaje: 'Empresa/persona no encontrada'
      });
    }

    return respuesta.status(200).json({
      exito: true,
      mensaje: 'Empresa/persona archivada exitosamente'
    });

  } catch (error) {
    logger.error(`Error en controlador eliminarEmpresa: ${error.message}`);
    
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al eliminar empresa/persona',
      detalle: error.message
    });
  }
};

/**
 * Obtiene estadísticas de empresas/personas
 * 
 * @async
 * @function obtenerEstadisticas
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const obtenerEstadisticas = async (peticion, respuesta) => {
  try {
    logger.info('Solicitud de estadísticas de empresas/personas');

    const estadisticas = await datosEmpresaServicio.obtenerEstadisticas();

    return respuesta.status(200).json({
      exito: true,
      datos: estadisticas
    });

  } catch (error) {
    logger.error(`Error en controlador obtenerEstadisticas: ${error.message}`);
    
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al obtener estadísticas',
      detalle: error.message
    });
  }
};

/**
 * Busca empresas/personas por término
 * 
 * @async
 * @function buscarEmpresas
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const buscarEmpresas = async (peticion, respuesta) => {
  try {
    const { termino } = peticion.query;
    const { limite = 10 } = peticion.query;

    if (!termino) {
      return respuesta.status(400).json({
        error: true,
        mensaje: 'El término de búsqueda es requerido'
      });
    }

    logger.info(`Solicitud de búsqueda de empresas/personas: "${termino}"`);

    const resultados = await datosEmpresaServicio.buscarDatosEmpresa(termino, limite);

    return respuesta.status(200).json({
      exito: true,
      datos: resultados,
      total: resultados.length
    });

  } catch (error) {
    logger.error(`Error en controlador buscarEmpresas: ${error.message}`);
    
    const estado = error.message.includes('2 caracteres') ? 400 : 500;
    
    return respuesta.status(estado).json({
      error: true,
      mensaje: 'Error al buscar empresas/personas',
      detalle: error.message
    });
  }
};

// =====================================================
// EXPORTACIÓN DE CONTROLADORES
// =====================================================
module.exports = {
  crearEmpresa,
  obtenerEmpresa,
  listarEmpresas,
  actualizarEmpresa,
  eliminarEmpresa,
  obtenerEstadisticas,
  buscarEmpresas
};
/**
 * WebCreatorIA - Servicio de Diseños Predeterminados
 * 
 * Módulo 3: Gestiona la biblioteca de plantillas HTML/CSS reutilizables.
 * 
 * @module servicios/disenos
 * @author WebCreatorIA Team
 */

const { Diseno, esquemaValidacionCrear } = require('../modelos/Diseno');
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('Disenos');

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Crea un nuevo diseño/plantilla
 * 
 * @async
 * @function crearDiseno
 * @param {Object} datos - Datos del diseño
 * @returns {Promise<Object>} Diseño creado
 */
const crearDiseno = async (datos) => {
  try {
    // Validar datos con Joi
    const { error, value } = esquemaValidacionCrear.validate(datos, { abortEarly: false });
    
    if (error) {
      const errores = error.details.map(detalle => detalle.message);
      throw new Error(`Error de validación: ${errores.join(', ')}`);
    }

    // Verificar si el nombre ya existe
    const existente = await Diseno.findOne({ nombre: value.nombre });
    if (existente) {
      throw new Error('Ya existe un diseño con este nombre');
    }

    // Crear nuevo diseño
    const nuevoDiseno = new Diseno(value);
    await nuevoDiseno.save();

    log.info(`Diseño creado: ${nuevoDiseno.nombre}`);

    return nuevoDiseno;
  } catch (error) {
    if (error.message.startsWith('Error de validación') || error.message.startsWith('Ya existe')) {
      throw error;
    }
    log.error(`Error al crear diseño: ${error.message}`);
    throw new Error('Error al crear el diseño');
  }
};

/**
 * Obtiene un diseño por su ID
 * 
 * @async
 * @function obtenerDisenoPorId
 * @param {string} id - ID del diseño
 * @returns {Promise<Object|null>} Diseño encontrado
 */
const obtenerDisenoPorId = async (id) => {
  try {
    const diseno = await Diseno.findById(id);
    
    if (!diseno) {
      return null;
    }

    // Incrementar vistas
    await diseno.incrementarVistas();

    log.debug(`Diseño obtenido: ${diseno.nombre}`);

    return diseno;
  } catch (error) {
    log.error(`Error al obtener diseño: ${error.message}`);
    throw new Error('Error al obtener el diseño');
  }
};

/**
 * Lista diseños con paginación y filtros
 * 
 * @async
 * @function listarDisenos
 * @param {Object} filtros - Filtros de búsqueda
 * @param {number} [pagina=1] - Número de página
 * @param {number} [limite=12] - Límite de resultados por página
 * @returns {Promise<Object>} Resultados paginados
 */
const listarDisenos = async (filtros = {}, pagina = 1, limite = 12) => {
  try {
    const paginaActual = Math.max(1, parseInt(pagina));
    const limitePagina = Math.min(50, Math.max(1, parseInt(limite)));
    const saltar = (paginaActual - 1) * limitePagina;

    // Construir consulta
    const consulta = { estado: 'activo' };
    
    if (filtros.categoria) {
      consulta.categoria = filtros.categoria;
    }
    
    if (filtros.estilo) {
      consulta.estilo = filtros.estilo;
    }
    
    if (filtros.etiquetas) {
      consulta.etiquetas = { $in: filtros.etiquetas };
    }
    
    if (filtros.busqueda) {
      consulta.$text = { $search: filtros.busqueda };
    }
    
    if (filtros.esPremium !== undefined) {
      consulta.esPremium = filtros.esPremium;
    }

    // Ordenamiento
    let orden = { createdAt: -1 };
    if (filtros.ordenarPor === 'popularidad') {
      orden = { 'popularidad.usos': -1, 'popularidad.vistas': -1 };
    } else if (filtros.ordenarPor === 'nombre') {
      orden = { nombre: 1 };
    } else if (filtros.ordenarPor === 'calificacion') {
      orden = { 'popularidad.calificacion': -1 };
    }

    // Ejecutar consulta con paginación
    const [disenos, total] = await Promise.all([
      Diseno.find(consulta)
        .sort(orden)
        .skip(saltar)
        .limit(limitePagina)
        .select('-codigoBase -componentes -__v'),
      Diseno.countDocuments(consulta)
    ]);

    const totalPaginas = Math.ceil(total / limitePagina);

    log.debug(`Listado de diseños: página ${paginaActual} de ${totalPaginas}`);

    return {
      datos: disenos,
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
    log.error(`Error al listar diseños: ${error.message}`);
    throw new Error('Error al listar diseños');
  }
};

/**
 * Actualiza un diseño
 * 
 * @async
 * @function actualizarDiseno
 * @param {string} id - ID del diseño
 * @param {Object} datosActualizar - Datos a actualizar
 * @returns {Promise<Object|null>} Diseño actualizado
 */
const actualizarDiseno = async (id, datosActualizar) => {
  try {
    // Verificar que el nombre no esté en uso por otro diseño
    if (datosActualizar.nombre) {
      const existente = await Diseno.findOne({
        nombre: datosActualizar.nombre,
        _id: { $ne: id }
      });
      
      if (existente) {
        throw new Error('El nombre ya está en uso por otro diseño');
      }
    }

    const disenoActualizado = await Diseno.findByIdAndUpdate(
      id,
      { $set: datosActualizar },
      { new: true, runValidators: true }
    );

    if (!disenoActualizado) {
      return null;
    }

    log.info(`Diseño actualizado: ${disenoActualizado.nombre}`);

    return disenoActualizado;
  } catch (error) {
    if (error.message.startsWith('El nombre')) {
      throw error;
    }
    log.error(`Error al actualizar diseño: ${error.message}`);
    throw new Error('Error al actualizar el diseño');
  }
};

/**
 * Elimina un diseño (soft delete)
 * 
 * @async
 * @function eliminarDiseno
 * @param {string} id - ID del diseño
 * @returns {Promise<boolean>} True si se eliminó, false si no existe
 */
const eliminarDiseno = async (id) => {
  try {
    const resultado = await Diseno.findByIdAndUpdate(
      id,
      { $set: { estado: 'archivado' } },
      { new: true }
    );

    if (!resultado) {
      return false;
    }

    log.info(`Diseño archivado: ${resultado.nombre}`);

    return true;
  } catch (error) {
    log.error(`Error al archivar diseño: ${error.message}`);
    throw new Error('Error al archivar el diseño');
  }
};

/**
 * Obtiene diseños por categoría
 * 
 * @async
 * @function obtenerDisenosPorCategoria
 * @param {string} categoria - Categoría del diseño
 * @param {number} [limite=10] - Límite de resultados
 * @returns {Promise<Array>} Diseños encontrados
 */
const obtenerDisenosPorCategoria = async (categoria, limite = 10) => {
  try {
    const disenos = await Diseno.find({
      categoria,
      estado: 'activo'
    })
    .sort({ 'popularidad.usos': -1 })
    .limit(limite)
    .select('-codigoBase -componentes');

    log.debug(`Diseños por categoría "${categoria}": ${disenos.length} resultados`);

    return disenos;
  } catch (error) {
    log.error(`Error al obtener diseños por categoría: ${error.message}`);
    throw new Error('Error al obtener diseños por categoría');
  }
};

/**
 * Obtiene diseños recomendados basados en preferencias
 * 
 * @async
 * @function obtenerDisenosRecomendados
 * @param {Object} preferencias - Preferencias del usuario
 * @param {number} [limite=6] - Límite de resultados
 * @returns {Promise<Array>} Diseños recomendados
 */
const obtenerDisenosRecomendados = async (preferencias = {}, limite = 6) => {
  try {
    const consulta = { estado: 'activo' };
    
    if (preferencias.categoria) {
      consulta.categoria = preferencias.categoria;
    }
    
    if (preferencias.estilo) {
      consulta.estilo = preferencias.estilo;
    }

    // Buscar diseños que coincidan con las preferencias
    const disenos = await Diseno.find(consulta)
      .sort({ 'popularidad.usos': -1, 'popularidad.calificacion': -1 })
      .limit(limite)
      .select('-codigoBase -componentes');

    log.debug(`Diseños recomendados: ${disenos.length} resultados`);

    return disenos;
  } catch (error) {
    log.error(`Error al obtener diseños recomendados: ${error.message}`);
    throw new Error('Error al obtener diseños recomendados');
  }
};

/**
 * Busca diseños por término
 * 
 * @async
 * @function buscarDisenos
 * @param {string} termino - Término de búsqueda
 * @param {number} [limite=10] - Límite de resultados
 * @returns {Promise<Array>} Resultados de búsqueda
 */
const buscarDisenos = async (termino, limite = 10) => {
  try {
    if (!termino || termino.trim().length < 2) {
      throw new Error('El término de búsqueda debe tener al menos 2 caracteres');
    }

    const resultados = await Diseno.find({
      $text: { $search: termino },
      estado: 'activo'
    })
    .limit(limite)
    .select('-codigoBase -componentes');

    log.debug(`Búsqueda de diseños: "${termino}" - ${resultados.length} resultados`);

    return resultados;
  } catch (error) {
    if (error.message.startsWith('El término')) {
      throw error;
    }
    log.error(`Error al buscar diseños: ${error.message}`);
    throw new Error('Error al buscar diseños');
  }
};

/**
 * Obtiene estadísticas de diseños
 * 
 * @async
 * @function obtenerEstadisticasDisenos
 * @returns {Promise<Object>} Estadísticas
 */
const obtenerEstadisticasDisenos = async () => {
  try {
    const [total, porCategoria, porEstilo, masUsados] = await Promise.all([
      Diseno.countDocuments({ estado: 'activo' }),
      Diseno.aggregate([
        { $match: { estado: 'activo' } },
        { $group: { _id: '$categoria', cantidad: { $sum: 1 } } },
        { $sort: { cantidad: -1 } }
      ]),
      Diseno.aggregate([
        { $match: { estado: 'activo' } },
        { $group: { _id: '$estilo', cantidad: { $sum: 1 } } }
      ]),
      Diseno.find({ estado: 'activo' })
        .sort({ 'popularidad.usos': -1 })
        .limit(10)
        .select('nombre categoria popularidad')
    ]);

    return {
      total,
      porCategoria,
      porEstilo,
      masUsados,
      fechaConsulta: new Date().toISOString()
    };
  } catch (error) {
    log.error(`Error al obtener estadísticas de diseños: ${error.message}`);
    throw new Error('Error al obtener estadísticas de diseños');
  }
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  crearDiseno,
  obtenerDisenoPorId,
  listarDisenos,
  actualizarDiseno,
  eliminarDiseno,
  obtenerDisenosPorCategoria,
  obtenerDisenosRecomendados,
  buscarDisenos,
  obtenerEstadisticasDisenos
};
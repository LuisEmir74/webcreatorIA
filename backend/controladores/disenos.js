/**
 * WebCreatorIA - Controlador de Diseños Predeterminados
 * 
 * Maneja las peticiones HTTP relacionadas con diseños/plantillas.
 * 
 * @module controladores/disenos
 * @author WebCreatorIA Team
 */

const disenosServicio = require('../servicios/disenos');
const { logger } = require('../utils/logger');

const crearDiseno = async (peticion, respuesta) => {
  try {
    const datosDiseno = peticion.body;
    logger.info(`Solicitud de creación de diseño: ${datosDiseno.nombre}`);
    const disenoCreado = await disenosServicio.crearDiseno(datosDiseno);
    return respuesta.status(201).json({ exito: true, mensaje: 'Diseño creado exitosamente', datos: disenoCreado });
  } catch (error) {
    logger.error(`Error en controlador crearDiseno: ${error.message}`);
    const estado = error.message.includes('validación') || error.message.includes('nombre') ? 400 : 500;
    return respuesta.status(estado).json({ error: true, mensaje: 'Error al crear diseño', detalle: error.message });
  }
};

const obtenerDiseno = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;
    logger.info(`Solicitud de obtención de diseño: ${id}`);
    const diseno = await disenosServicio.obtenerDisenoPorId(id);
    if (!diseno) return respuesta.status(404).json({ error: true, mensaje: 'Diseño no encontrado' });
    return respuesta.status(200).json({ exito: true, datos: diseno });
  } catch (error) {
    logger.error(`Error en controlador obtenerDiseno: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al obtener diseño', detalle: error.message });
  }
};

const listarDisenos = async (peticion, respuesta) => {
  try {
    const { pagina = 1, limite = 12, categoria, estilo, busqueda, ordenarPor, esPremium } = peticion.query;
    const filtros = { categoria, estilo, busqueda, ordenarPor };
    if (esPremium !== undefined) filtros.esPremium = esPremium === 'true';
    Object.keys(filtros).forEach(clave => { if (filtros[clave] === undefined) delete filtros[clave]; });
    logger.info(`Solicitud de listado de diseños - Página: ${pagina}`);
    const resultado = await disenosServicio.listarDisenos(filtros, pagina, limite);
    return respuesta.status(200).json({ exito: true, datos: resultado.datos, paginacion: resultado.paginacion });
  } catch (error) {
    logger.error(`Error en controlador listarDisenos: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al listar diseños', detalle: error.message });
  }
};

const actualizarDiseno = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;
    const datosActualizar = peticion.body;
    logger.info(`Solicitud de actualización de diseño: ${id}`);
    const disenoActualizado = await disenosServicio.actualizarDiseno(id, datosActualizar);
    if (!disenoActualizado) return respuesta.status(404).json({ error: true, mensaje: 'Diseño no encontrado' });
    return respuesta.status(200).json({ exito: true, mensaje: 'Diseño actualizado exitosamente', datos: disenoActualizado });
  } catch (error) {
    logger.error(`Error en controlador actualizarDiseno: ${error.message}`);
    return respuesta.status(error.message.includes('nombre') ? 400 : 500).json({ error: true, mensaje: 'Error al actualizar diseño', detalle: error.message });
  }
};

const eliminarDiseno = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;
    logger.info(`Solicitud de eliminación de diseño: ${id}`);
    const eliminado = await disenosServicio.eliminarDiseno(id);
    if (!eliminado) return respuesta.status(404).json({ error: true, mensaje: 'Diseño no encontrado' });
    return respuesta.status(200).json({ exito: true, mensaje: 'Diseño archivado exitosamente' });
  } catch (error) {
    logger.error(`Error en controlador eliminarDiseno: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al eliminar diseño', detalle: error.message });
  }
};

const buscarDisenos = async (peticion, respuesta) => {
  try {
    const { termino, limite = 10 } = peticion.query;
    if (!termino) return respuesta.status(400).json({ error: true, mensaje: 'El término de búsqueda es requerido' });
    logger.info(`Solicitud de búsqueda de diseños: "${termino}"`);
    const resultados = await disenosServicio.buscarDisenos(termino, limite);
    return respuesta.status(200).json({ exito: true, datos: resultados, total: resultados.length });
  } catch (error) {
    logger.error(`Error en controlador buscarDisenos: ${error.message}`);
    return respuesta.status(error.message.includes('2 caracteres') ? 400 : 500).json({ error: true, mensaje: 'Error al buscar diseños', detalle: error.message });
  }
};

const obtenerRecomendados = async (peticion, respuesta) => {
  try {
    const { categoria, estilo, limite = 6 } = peticion.query;
    const preferencias = { categoria, estilo };
    Object.keys(preferencias).forEach(clave => { if (!preferencias[clave]) delete preferencias[clave]; });
    logger.info(`Solicitud de diseños recomendados`);
    const resultados = await disenosServicio.obtenerDisenosRecomendados(preferencias, limite);
    return respuesta.status(200).json({ exito: true, datos: resultados });
  } catch (error) {
    logger.error(`Error en controlador obtenerRecomendados: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al obtener recomendados', detalle: error.message });
  }
};

const obtenerEstadisticas = async (peticion, respuesta) => {
  try {
    logger.info('Solicitud de estadísticas de diseños');
    const estadisticas = await disenosServicio.obtenerEstadisticasDisenos();
    return respuesta.status(200).json({ exito: true, datos: estadisticas });
  } catch (error) {
    logger.error(`Error en controlador obtenerEstadisticas: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al obtener estadísticas', detalle: error.message });
  }
};

module.exports = {
  crearDiseno, obtenerDiseno, listarDisenos, actualizarDiseno, eliminarDiseno,
  buscarDisenos, obtenerRecomendados, obtenerEstadisticas
};
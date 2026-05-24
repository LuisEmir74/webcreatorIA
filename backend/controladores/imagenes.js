/**
 * WebCreatorIA - Controlador del Buscador de Imágenes
 * 
 * Maneja las peticiones HTTP relacionadas con búsqueda de imágenes.
 * 
 * @module controladores/imagenes
 * @author WebCreatorIA Team
 */

const imagenesServicio = require('../servicios/imagenes');
const { logger } = require('../utils/logger');

const buscarImagenes = async (peticion, respuesta) => {
  try {
    const { termino, pagina = 1, porPagina = 12, orientacion = 'landscape', fuente = 'todas' } = peticion.query;
    if (!termino) return respuesta.status(400).json({ error: true, mensaje: 'El término de búsqueda es requerido' });
    
    logger.info(`Solicitud de búsqueda de imágenes: "${termino}"`);
    const resultados = await imagenesServicio.buscarImagenes(termino, { pagina, porPagina, orientacion, fuente });
    
    return respuesta.status(200).json({ exito: true, datos: resultados });
  } catch (error) {
    logger.error(`Error en controlador buscarImagenes: ${error.message}`);
    return respuesta.status(400).json({ error: true, mensaje: 'Error al buscar imágenes', detalle: error.message });
  }
};

const obtenerDetalle = async (peticion, respuesta) => {
  try {
    const { id } = peticion.params;
    const { fuente } = peticion.query;
    if (!fuente) return respuesta.status(400).json({ error: true, mensaje: 'La fuente es requerida' });
    
    logger.info(`Solicitud de detalle de imagen: ${id} (${fuente})`);
    const detalle = await imagenesServicio.obtenerDetalleImagen(id, fuente);
    
    return respuesta.status(200).json({ exito: true, datos: detalle });
  } catch (error) {
    logger.error(`Error en controlador obtenerDetalle: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al obtener detalle', detalle: error.message });
  }
};

const descargarImagen = async (peticion, respuesta) => {
  try {
    const { url } = peticion.query;
    if (!url) return respuesta.status(400).json({ error: true, mensaje: 'La URL es requerida' });
    
    logger.info(`Solicitud de descarga de imagen: ${url}`);
    const buffer = await imagenesServicio.descargarImagen(url);
    
    respuesta.set('Content-Type', 'image/jpeg');
    respuesta.set('Content-Disposition', `attachment; filename="imagen_${Date.now()}.jpg"`);
    return respuesta.send(buffer);
  } catch (error) {
    logger.error(`Error en controlador descargarImagen: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al descargar imagen', detalle: error.message });
  }
};

const obtenerAleatorias = async (peticion, respuesta) => {
  try {
    const { cantidad = 10 } = peticion.query;
    logger.info(`Solicitud de imágenes aleatorias: ${cantidad}`);
    const imagenes = await imagenesServicio.obtenerAleatoriasUnsplash(cantidad);
    
    return respuesta.status(200).json({ exito: true, datos: imagenes });
  } catch (error) {
    logger.error(`Error en controlador obtenerAleatorias: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al obtener imágenes aleatorias', detalle: error.message });
  }
};

const obtenerEstado = (peticion, respuesta) => {
  return respuesta.status(200).json({
    exito: true,
    mensaje: 'Buscador de imágenes disponible',
    fuentes: ['unsplash', 'pexels'],
    capacidades: ['Búsqueda por término', 'Filtrado por orientación', 'Búsqueda combinada', 'Descarga de imágenes']
  });
};

module.exports = { buscarImagenes, obtenerDetalle, descargarImagen, obtenerAleatorias, obtenerEstado };
/**
 * WebCreatorIA - Controlador del Generador de Proyectos
 * 
 * Maneja las peticiones HTTP relacionadas con generación de proyectos.
 * 
 * @module controladores/generador
 * @author WebCreatorIA Team
 */

const generadorServicio = require('../servicios/generador');
const { logger } = require('../utils/logger');
const fs = require('fs');
const path = require('path');

const generarProyecto = async (peticion, respuesta) => {
  try {
    const configuracion = peticion.body;
    if (!configuracion.nombreProyecto) {
      return respuesta.status(400).json({ error: true, mensaje: 'El nombre del proyecto es requerido' });
    }

    logger.info(`Solicitud de generación de proyecto: ${configuracion.nombreProyecto}`);
    const resultado = await generadorServicio.generarProyectoZIP(configuracion);

    return respuesta.status(200).json({
      exito: true,
      mensaje: 'Proyecto generado exitosamente',
      datos: resultado
    });
  } catch (error) {
    logger.error(`Error en controlador generarProyecto: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al generar proyecto', detalle: error.message });
  }
};

const descargarProyecto = async (peticion, respuesta) => {
  try {
    const { nombreArchivo } = peticion.params;
    const rutaArchivo = path.join(process.env.RUTA_PROYECTOS || './proyectos_generados', nombreArchivo);

    if (!fs.existsSync(rutaArchivo)) {
      return respuesta.status(404).json({ error: true, mensaje: 'Archivo no encontrado' });
    }

    logger.info(`Descargando proyecto: ${nombreArchivo}`);
    respuesta.download(rutaArchivo);
  } catch (error) {
    logger.error(`Error en controlador descargarProyecto: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al descargar proyecto', detalle: error.message });
  }
};

const obtenerEstado = (peticion, respuesta) => {
  return respuesta.status(200).json({
    exito: true,
    mensaje: 'Generador de proyectos disponible',
    capacidades: [
      'Generación de sitios web completos',
      'Exportación en formato ZIP',
      'Personalización con datos de empresa',
      'Integración con diseños predeterminados',
      'Contenido generado por IA'
    ]
  });
};

module.exports = { generarProyecto, descargarProyecto, obtenerEstado };
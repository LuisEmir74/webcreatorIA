/**
 * WebCreatorIA - Controlador del Extractor de Código
 * 
 * Maneja las peticiones HTTP relacionadas con la extracción
 * de código de sitios web.
 * 
 * @module controladores/extractor
 * @author WebCreatorIA Team
 */

const extractorServicio = require('../servicios/extractor');
const { logger } = require('../utils/logger');

// =====================================================
// CONTROLADORES
// =====================================================

/**
 * Extrae el código HTML/CSS de una URL proporcionada
 * 
 * @async
 * @function extraerCodigo
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 * @param {Function} siguiente - Función next de Express
 */
const extraerCodigo = async (peticion, respuesta, siguiente) => {
  try {
    const { url, opciones = {} } = peticion.body;

    if (!url) {
      return respuesta.status(400).json({
        error: true,
        mensaje: 'La URL es requerida'
      });
    }

    logger.info(`Solicitud de extracción recibida: ${url}`);

    const resultado = await extractorServicio.extraerCodigoURL(url, opciones);

    return respuesta.status(200).json({
      exito: true,
      mensaje: 'Código extraído exitosamente',
      datos: resultado
    });

  } catch (error) {
    logger.error(`Error en controlador extraerCodigo: ${error.message}`);
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al extraer el código',
      detalle: error.message
    });
  }
};

/**
 * Captura una captura de pantalla de una URL
 * 
 * @async
 * @function capturarPantalla
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 * @param {Function} siguiente - Función next de Express
 */
const capturarPantalla = async (peticion, respuesta, siguiente) => {
  try {
    const { url, opciones = {} } = peticion.body;

    if (!url) {
      return respuesta.status(400).json({
        error: true,
        mensaje: 'La URL es requerida'
      });
    }

    logger.info(`Solicitud de captura recibida: ${url}`);

    const imagenBuffer = await extractorServicio.capturarPantalla(url, opciones);

    // Enviar como imagen
    respuesta.set('Content-Type', 'image/png');
    respuesta.set('Content-Disposition', `attachment; filename="captura_${Date.now()}.png"`);
    
    return respuesta.send(imagenBuffer);

  } catch (error) {
    logger.error(`Error en controlador capturarPantalla: ${error.message}`);
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al capturar pantalla',
      detalle: error.message
    });
  }
};

/**
 * Analiza el diseño y paleta de colores de una URL
 * 
 * @async
 * @function analizarDiseno
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 * @param {Function} siguiente - Función next de Express
 */
const analizarDiseno = async (peticion, respuesta, siguiente) => {
  try {
    const { url } = peticion.body;

    if (!url) {
      return respuesta.status(400).json({
        error: true,
        mensaje: 'La URL es requerida'
      });
    }

    logger.info(`Solicitud de análisis de diseño recibida: ${url}`);

    const analisis = await extractorServicio.analizarDiseno(url);

    return respuesta.status(200).json({
      exito: true,
      mensaje: 'Diseño analizado exitosamente',
      datos: analisis
    });

  } catch (error) {
    logger.error(`Error en controlador analizarDiseno: ${error.message}`);
    return respuesta.status(500).json({
      error: true,
      mensaje: 'Error al analizar diseño',
      detalle: error.message
    });
  }
};

/**
 * Obtiene información sobre el estado del extractor
 * 
 * @async
 * @function obtenerEstado
 * @param {Object} peticion - Objeto de petición Express
 * @param {Object} respuesta - Objeto de respuesta Express
 */
const obtenerEstado = (peticion, respuesta) => {
  return respuesta.status(200).json({
    exito: true,
    mensaje: 'Extractor de código disponible',
    version: '1.0.0',
    capacidades: [
      'Extracción de HTML/CSS',
      'Captura de pantallas',
      'Análisis de diseño y paleta de colores',
      'Extracción de estructura de secciones'
    ],
    limitaciones: [
      'Tiempo máximo de espera: 30 segundos',
      'Solo URLs accesibles públicamente',
      'No se soportan sitios con CAPTCHA'
    ]
  });
};

// =====================================================
// EXPORTACIÓN DE CONTROLADORES
// =====================================================
module.exports = {
  extraerCodigo,
  capturarPantalla,
  analizarDiseno,
  obtenerEstado
};
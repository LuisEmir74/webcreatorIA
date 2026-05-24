/**
 * WebCreatorIA - Controlador de IA Creativa
 * 
 * Maneja las peticiones HTTP relacionadas con generación de contenido por IA.
 * 
 * @module controladores/iaCreativa
 * @author WebCreatorIA Team
 */

const iaCreativaServicio = require('../servicios/iaCreativa');
const { logger } = require('../utils/logger');

const generarHero = async (peticion, respuesta) => {
  try {
    const { nombre, industria, descripcion } = peticion.body;
    if (!nombre || !industria) {
      return respuesta.status(400).json({ error: true, mensaje: 'Nombre e industria son requeridos' });
    }
    logger.info(`Generando hero para: ${nombre}`);
    const resultado = await iaCreativaServicio.generarHero({ nombre, industria, descripcion });
    return respuesta.status(200).json({ exito: true, datos: resultado });
  } catch (error) {
    logger.error(`Error en controlador generarHero: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al generar hero', detalle: error.message });
  }
};

const generarServicios = async (peticion, respuesta) => {
  try {
    const { industria } = peticion.body;
    if (!industria) return respuesta.status(400).json({ error: true, mensaje: 'La industria es requerida' });
    logger.info(`Generando servicios para: ${industria}`);
    const servicios = await iaCreativaServicio.generarServicios({ industria });
    return respuesta.status(200).json({ exito: true, datos: servicios });
  } catch (error) {
    logger.error(`Error en controlador generarServicios: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al generar servicios', detalle: error.message });
  }
};

const generarEstructura = async (peticion, respuesta) => {
  try {
    const { tipoSitio, industria } = peticion.body;
    if (!tipoSitio || !industria) return respuesta.status(400).json({ error: true, mensaje: 'Tipo de sitio e industria son requeridos' });
    logger.info(`Generando estructura para: ${tipoSitio} - ${industria}`);
    const estructura = await iaCreativaServicio.generarEstructuraPagina(tipoSitio, industria);
    return respuesta.status(200).json({ exito: true, datos: estructura });
  } catch (error) {
    logger.error(`Error en controlador generarEstructura: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al generar estructura', detalle: error.message });
  }
};

const generarContenidoCompleto = async (peticion, respuesta) => {
  try {
    const configuracion = peticion.body;
    if (!configuracion.datosEmpresa?.nombre) {
      return respuesta.status(400).json({ error: true, mensaje: 'Los datos de empresa son requeridos' });
    }
    logger.info(`Generando contenido completo para: ${configuracion.datosEmpresa.nombre}`);
    const contenido = await iaCreativaServicio.generarContenidoCompleto(configuracion);
    return respuesta.status(200).json(contenido);
  } catch (error) {
    logger.error(`Error en controlador generarContenidoCompleto: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al generar contenido', detalle: error.message });
  }
};

const recomendarColores = async (peticion, respuesta) => {
  try {
    const { industria, estilo } = peticion.body;
    if (!industria) return respuesta.status(400).json({ error: true, mensaje: 'La industria es requerida' });
    logger.info(`Recomendando colores para: ${industria}`);
    const paleta = await iaCreativaServicio.recomendarPaletaColores(industria, estilo);
    return respuesta.status(200).json({ exito: true, datos: paleta });
  } catch (error) {
    logger.error(`Error en controlador recomendarColores: ${error.message}`);
    return respuesta.status(500).json({ error: true, mensaje: 'Error al recomendar colores', detalle: error.message });
  }
};

const obtenerEstado = (peticion, respuesta) => {
  const openaiConfigurada = !!process.env.OPENAI_API_KEY;
  return respuesta.status(200).json({
    exito: true,
    mensaje: 'IA Creativa disponible',
    openaiConfigurada,
    capacidades: [
      'Generación de títulos y subtítulos',
      'Creación de descripciones de servicios',
      'Estructura de páginas recomendada',
      'Meta descripciones SEO',
      'Recomendación de paletas de colores'
    ],
    puntosIntegracion: [
      'Generación de contenido para secciones (hero, about, servicios)',
      'Creación de estructura de páginas basada en tipo de negocio',
      'Generación de meta descripciones y títulos SEO',
      'Sugerencias de paletas de colores basadas en la industria',
      'Recomendaciones de diseño basadas en tendencias'
    ]
  });
};

module.exports = {
  generarHero, generarServicios, generarEstructura,
  generarContenidoCompleto, recomendarColores, obtenerEstado
};
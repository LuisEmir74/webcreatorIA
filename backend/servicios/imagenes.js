/**
 * WebCreatorIA - Servicio Buscador de Imágenes
 * 
 * Módulo 4: Integración con APIs de Unsplash y Pexels para búsqueda
 * y descarga de imágenes libres de derechos.
 * 
 * @module servicios/imagenes
 * @author WebCreatorIA Team
 */

const axios = require('axios');
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('Imagenes');

// =====================================================
// CONFIGURACIÓN DE APIS
// =====================================================

const CONFIG_UNPLASH = {
  baseUrl: 'https://api.unsplash.com',
  headers: {
    'Authorization': `Bearer ${process.env.UNSPLASH_ACCESS_KEY}`,
    'Accept-Version': 'v1'
  }
};

const CONFIG_PEXELS = {
  baseUrl: 'https://api.pexels.com/v1',
  headers: {
    'Authorization': process.env.PEXELS_API_KEY
  }
};

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Busca imágenes en Unsplash
 * 
 * @async
 * @function buscarUnsplash
 * @param {string} termino - Término de búsqueda
 * @param {Object} [opciones={}] - Opciones de búsqueda
 * @returns {Promise<Object>} Resultados de búsqueda
 */
const buscarUnsplash = async (termino, opciones = {}) => {
  try {
    const {
      pagina = 1,
      porPagina = 12,
      orientacion = 'landscape',
      ordenarPor = 'relevant'
    } = opciones;

    if (!termino || termino.trim().length < 2) {
      throw new Error('El término de búsqueda debe tener al menos 2 caracteres');
    }

    log.info(`Buscando en Unsplash: "${termino}"`);

    const respuesta = await axios.get(`${CONFIG_UNPLASH.baseUrl}/photos/search`, {
      headers: CONFIG_UNPLASH.headers,
      params: {
        query: termino,
        page: pagina,
        per_page: porPagina,
        orientation: orientacion,
        order_by: ordenarPor
      }
    });

    // Transformar resultados
    const resultados = respuesta.data.results.map(foto => ({
      id: foto.id,
      fuente: 'unsplash',
      titulo: foto.alt_description || foto.description || 'Imagen sin título',
      descripcion: foto.description,
      autor: foto.user?.name,
      urlOriginal: foto.urls?.raw,
      urlRegular: foto.urls?.regular,
      urlMiniatura: foto.urls?.thumb,
      ancho: foto.width,
      alto: foto.height,
      color: foto.color,
      likes: foto.likes,
      vistaPrevia: foto.links?.html
    }));

    return {
      exito: true,
      fuente: 'unsplash',
      resultados,
      total: respuesta.data.total,
      paginacion: {
        paginaActual: respuesta.data.current_page,
        totalPaginas: respuesta.data.total_pages
      }
    };
  } catch (error) {
    log.error(`Error en búsqueda Unsplash: ${error.message}`);
    throw new Error(`Error al buscar imágenes en Unsplash: ${error.message}`);
  }
};

/**
 * Busca imágenes en Pexels
 * 
 * @async
 * @function buscarPexels
 * @param {string} termino - Término de búsqueda
 * @param {Object} [opciones={}] - Opciones de búsqueda
 * @returns {Promise<Object>} Resultados de búsqueda
 */
const buscarPexels = async (termino, opciones = {}) => {
  try {
    const {
      pagina = 1,
      porPagina = 12,
      orientacion = 'landscape',
      tamanho = 'large'
    } = opciones;

    if (!termino || termino.trim().length < 2) {
      throw new Error('El término de búsqueda debe tener al menos 2 caracteres');
    }

    log.info(`Buscando en Pexels: "${termino}"`);

    const respuesta = await axios.get(`${CONFIG_PEXELS.baseUrl}/search`, {
      headers: CONFIG_PEXELS.headers,
      params: {
        query: termino,
        page: pagina,
        per_page: porPagina,
        orientation: orientacion,
        size: tamanho
      }
    });

    // Transformar resultados
    const resultados = respuesta.data.photos.map(foto => ({
      id: foto.id,
      fuente: 'pexels',
      titulo: foto.alt || 'Imagen sin título',
      descripcion: null,
      autor: foto.photographer,
      urlOriginal: foto.src?.original,
      urlRegular: foto.src?.large2x || foto.src?.large,
      urlMiniatura: foto.src?.medium,
      ancho: foto.width,
      alto: foto.height,
      color: foto.avg_color,
      likes: null,
      vistaPrevia: foto.url
    }));

    return {
      exito: true,
      fuente: 'pexels',
      resultados,
      total: respuesta.data.total,
      paginacion: {
        paginaActual: pagina,
        totalPaginas: Math.ceil(respuesta.data.total / porPagina)
      }
    };
  } catch (error) {
    log.error(`Error en búsqueda Pexels: ${error.message}`);
    throw new Error(`Error al buscar imágenes en Pexels: ${error.message}`);
  }
};

/**
 * Busca imágenes en ambas fuentes (Unsplash y Pexels)
 * 
 * @async
 * @function buscarImagenes
 * @param {string} termino - Término de búsqueda
 * @param {Object} [opciones={}] - Opciones de búsqueda
 * @returns {Promise<Object>} Resultados combinados
 */
const buscarImagenes = async (termino, opciones = {}) => {
  try {
    const { fuente = 'todas' } = opciones;

    log.info(`Búsqueda de imágenes: "${termino}" (fuente: ${fuente})`);

    let resultados = [];
    let total = 0;

    if (fuente === 'unsplash' || fuente === 'todas') {
      try {
        const unsplashResult = await buscarUnsplash(termino, opciones);
        resultados = [...resultados, ...unsplashResult.resultados];
        total += unsplashResult.total;
      } catch (error) {
        log.warn(`Error en Unsplash: ${error.message}`);
      }
    }

    if (fuente === 'pexels' || fuente === 'todas') {
      try {
        const pexelsResult = await buscarPexels(termino, opciones);
        resultados = [...resultados, ...pexelsResult.resultados];
        total += pexelsResult.total;
      } catch (error) {
        log.warn(`Error en Pexels: ${error.message}`);
      }
    }

    // Mezclar resultados si vienen de múltiples fuentes
    if (fuente === 'todas') {
      resultados = mezclarResultados(resultados);
    }

    return {
      exito: true,
      resultados,
      total,
      fuentes: fuente === 'todas' ? ['unsplash', 'pexels'] : [fuente]
    };
  } catch (error) {
    log.error(`Error en búsqueda combinada: ${error.message}`);
    throw new Error(`Error al buscar imágenes: ${error.message}`);
  }
};

/**
 * Mezcla resultados de diferentes fuentes
 * 
 * @function mezclarResultados
 * @param {Array} resultados - Array de resultados
 * @returns {Array} Resultados mezclados
 */
const mezclarResultados = (resultados) => {
  // Mezclar alternando entre fuentes
  const unsplash = resultados.filter(r => r.fuente === 'unsplash');
  const pexels = resultados.filter(r => r.fuente === 'pexels');
  
  const mezclados = [];
  const maximo = Math.max(unsplash.length, pexels.length);
  
  for (let i = 0; i < maximo; i++) {
    if (i < unsplash.length) mezclados.push(unsplash[i]);
    if (i < pexels.length) mezclados.push(pexels[i]);
  }
  
  return mezclados;
};

/**
 * Obtiene los detalles de una imagen específica
 * 
 * @async
 * @function obtenerDetalleImagen
 * @param {string} id - ID de la imagen
 * @param {string} fuente - Fuente (unsplash o pexels)
 * @returns {Promise<Object>} Detalles de la imagen
 */
const obtenerDetalleImagen = async (id, fuente) => {
  try {
    log.info(`Obteniendo detalles de imagen: ${id} (${fuente})`);

    if (fuente === 'unsplash') {
      const respuesta = await axios.get(`${CONFIG_UNPLASH.baseUrl}/photos/${id}`, {
        headers: CONFIG_UNPLASH.headers
      });
      
      const foto = respuesta.data;
      return {
        id: foto.id,
        fuente,
        titulo: foto.alt_description,
        descripcion: foto.description,
        autor: foto.user?.name,
        perfilAutor: foto.user?.links?.html,
        urls: foto.urls,
        dimensiones: { ancho: foto.width, alto: foto.height },
        estadisticas: { likes: foto.likes, vistas: foto.views, descargas: foto.downloads },
        colores: foto.color,
        tags: foto.tags?.map(tag => tag.title) || [],
        licencia: foto.license,
        fechaCreacion: foto.created_at
      };
    } else if (fuente === 'pexels') {
      const respuesta = await axios.get(`${CONFIG_PEXELS.baseUrl}/photos/${id}`, {
        headers: CONFIG_PEXELS.headers
      });
      
      const foto = respuesta.data;
      return {
        id: foto.id,
        fuente,
        titulo: foto.alt,
        autor: foto.photographer,
        perfilAutor: foto.photographer_url,
        urls: foto.src,
        dimensiones: { ancho: foto.width, alto: foto.height },
        color: foto.avg_color,
        fechaCreacion: null
      };
    }

    throw new Error('Fuente no válida');
  } catch (error) {
    log.error(`Error al obtener detalles de imagen: ${error.message}`);
    throw new Error(`Error al obtener detalles: ${error.message}`);
  }
};

/**
 * Descarga una imagen y devuelve el buffer
 * 
 * @async
 * @function descargarImagen
 * @param {string} url - URL de la imagen
 * @returns {Promise<Buffer>} Buffer de la imagen
 */
const descargarImagen = async (url) => {
  try {
    log.info(`Descargando imagen: ${url}`);

    const respuesta = await axios.get(url, {
      responseType: 'arraybuffer',
      timeout: 30000
    });

    return Buffer.from(respuesta.data);
  } catch (error) {
    log.error(`Error al descargar imagen: ${error.message}`);
    throw new Error(`Error al descargar imagen: ${error.message}`);
  }
};

/**
 * Obtiene imágenes aleatorias de Unsplash
 * 
 * @async
 * @function obtenerAleatoriasUnsplash
 * @param {number} [cantidad=10] - Cantidad de imágenes
 * @returns {Promise<Array>} Imágenes aleatorias
 */
const obtenerAleatoriasUnsplash = async (cantidad = 10) => {
  try {
    log.info(`Obteniendo ${cantidad} imágenes aleatorias de Unsplash`);

    const respuesta = await axios.get(`${CONFIG_UNPLASH.baseUrl}/photos/random`, {
      headers: CONFIG_UNPLASH.headers,
      params: { count: cantidad }
    });

    return respuesta.data.map(foto => ({
      id: foto.id,
      fuente: 'unsplash',
      titulo: foto.alt_description,
      autor: foto.user?.name,
      urlMiniatura: foto.urls?.thumb,
      urlRegular: foto.urls?.regular
    }));
  } catch (error) {
    log.error(`Error al obtener imágenes aleatorias: ${error.message}`);
    throw new Error(`Error al obtener imágenes aleatorias: ${error.message}`);
  }
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  buscarUnsplash,
  buscarPexels,
  buscarImagenes,
  obtenerDetalleImagen,
  descargarImagen,
  obtenerAleatoriasUnsplash
};
/**
 * WebCreatorIA - Rutas del Buscador de Imágenes
 * 
 * Define los endpoints para el Módulo 4: Buscador de Imágenes.
 * 
 * Endpoints:
 * - GET / - Obtiene información del buscador
 * - GET /buscar - Busca imágenes por término
 * - GET /aleatorias - Obtiene imágenes aleatorias
 * - GET /:id - Obtiene detalles de una imagen
 * - GET /descargar - Descarga una imagen
 * 
 * @module rutas/imagenes
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const controladorImagenes = require('../controladores/imagenes');

router.get('/', controladorImagenes.obtenerEstado);
router.get('/buscar', controladorImagenes.buscarImagenes);
router.get('/aleatorias', controladorImagenes.obtenerAleatorias);
router.get('/:id', controladorImagenes.obtenerDetalle);
router.get('/descargar/imagen', controladorImagenes.descargarImagen);

// PUNTOS DE EXPANSIÓN FUTURA:
// - GET /colecciones - Listar colecciones de imágenes
// - GET /tendencias - Imágenes trending
// - POST /favoritos - Guardar imagen en favoritos
// - GET /relacionadas/:id - Imágenes relacionadas

module.exports = router;
/**
 * WebCreatorIA - Rutas de Diseños Predeterminados
 * 
 * Define los endpoints para el Módulo 3: Diseños Predeterminados.
 * 
 * Endpoints:
 * - GET / - Lista diseños con paginación
 * - GET /recomendados - Obtiene diseños recomendados
 * - GET /estadisticas - Obtiene estadísticas
 * - GET /buscar - Busca diseños por término
 * - GET /:id - Obtiene un diseño por ID
 * - POST / - Crea un nuevo diseño
 * - PUT /:id - Actualiza un diseño
 * - DELETE /:id - Elimina (archiva) un diseño
 * 
 * @module rutas/disenos
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const controladorDisenos = require('../controladores/disenos');

router.get('/', controladorDisenos.listarDisenos);
router.get('/recomendados', controladorDisenos.obtenerRecomendados);
router.get('/estadisticas', controladorDisenos.obtenerEstadisticas);
router.get('/buscar', controladorDisenos.buscarDisenos);
router.get('/:id', controladorDisenos.obtenerDiseno);
router.post('/', controladorDisenos.crearDiseno);
router.put('/:id', controladorDisenos.actualizarDiseno);
router.delete('/:id', controladorDisenos.eliminarDiseno);

// PUNTOS DE EXPANSIÓN FUTURA:
// - POST /:id/clonar - Clonar un diseño existente
// - GET /:id/componentes - Obtener componentes individuales
// - POST /:id/valorar - Calificar un diseño
// - GET /categorias - Listar categorías disponibles
// - GET /etiquetas - Listar etiquetas populares

module.exports = router;
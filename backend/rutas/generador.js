/**
 * WebCreatorIA - Rutas del Generador de Proyectos
 * 
 * Define los endpoints para el Módulo 5: Motor de Generación Automática.
 * 
 * Endpoints:
 * - GET / - Obtiene información del generador
 * - POST /generar - Genera un nuevo proyecto ZIP
 * - GET /descargar/:nombreArchivo - Descarga un proyecto generado
 * 
 * @module rutas/generador
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const controladorGenerador = require('../controladores/generador');

router.get('/', controladorGenerador.obtenerEstado);
router.post('/generar', controladorGenerador.generarProyecto);
router.get('/descargar/:nombreArchivo', controladorGenerador.descargarProyecto);

// PUNTOS DE EXPANSIÓN FUTURA:
// - GET /historial - Listar proyectos generados
// - DELETE /eliminar/:nombreArchivo - Eliminar proyecto generado
// - POST /previsualizar - Previsualizar sitio sin generar ZIP
// - GET /plantillas-disponibles - Listar plantillas disponibles

module.exports = router;
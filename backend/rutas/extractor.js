/**
 * WebCreatorIA - Rutas del Extractor de Código (Módulo 1)
 * 
 * Este archivo actúa como enrutador principal para el Módulo 1.
 * Importa y utiliza las rutas definidas en backend/extractor/routes.js
 * que incluyen las funcionalidades principales del extractor.
 * 
 * Endpoints disponibles:
 * - GET / - Obtiene información del extractor
 * - POST /extraer - Extrae HTML/CSS de una URL usando Puppeteer
 * - GET /descargar-zip - Descarga la carpeta de plantillas como ZIP
 * - GET /descargar-sh - Convierte y descarga start.bat como .sh
 * - GET /listar-archivos - Lista archivos en /plantillas/HTML-CSS/
 * - GET /cargar-archivo - Carga el contenido de un archivo específico
 * - POST /capturar - Captura screenshot de una URL
 * - POST /analizar - Analiza diseño y paleta de colores
 * 
 * @module rutas/extractor
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();

// =====================================================
// IMPORTAR RUTAS PRINCIPALES DEL EXTRACTOR
// =====================================================
// Las rutas principales están definidas en backend/extractor/routes.js
const rutasExtractor = require('../extractor/routes');

// =====================================================
// IMPORTAR CONTROLADOR PARA RUTAS ADICIONALES
// =====================================================
const controladorExtractor = require('../controladores/extractor');

// =====================================================
// USAR RUTAS PRINCIPALES
// =====================================================
// Todas las rutas del extractor se manejan a través del enrutador principal
router.use('/', rutasExtractor);

/**
 * @route GET /api/extractor/
 * @description Obtiene información sobre el extractor
 * @access Público
 */
router.get('/', controladorExtractor.obtenerEstado);

/**
 * @route POST /api/extractor/extraer
 * @description Extrae el código HTML/CSS de una URL
 * @body {string} url - URL del sitio a extraer
 * @body {Object} [opciones] - Opciones de extracción
 * @access Público
 */
router.post('/extraer', controladorExtractor.extraerCodigo);

/**
 * @route POST /api/extractor/capturar
 * @description Captura una screenshot de una URL
 * @body {string} url - URL del sitio a capturar
 * @body {Object} [opciones] - Opciones de captura
 * @access Público
 */
router.post('/capturar', controladorExtractor.capturarPantalla);

/**
 * @route POST /api/extractor/analizar
 * @description Analiza el diseño y paleta de colores de una URL
 * @body {string} url - URL del sitio a analizar
 * @access Público
 */
router.post('/analizar', controladorExtractor.analizarDiseno);

// =====================================================
// PUNTOS DE EXPANSIÓN FUTURA
// =====================================================
/**
 * TODO: Implementar las siguientes funcionalidades:
 * 
 * 1. Extracción de sitios con autenticación
 *    - POST /api/extractor/extraer-autenticado
 *    - Requiere credenciales en el body
 * 
 * 2. Extracción masiva de múltiples URLs
 *    - POST /api/extractor/extraer-lote
 *    - Array de URLs en el body
 *    - Devolver resultados en lote
 * 
 * 3. Extracción de sitios específicos (WordPress, Shopify, etc.)
 *    - POST /api/extractor/extraer-plataforma
 *    - Detectar plataforma automáticamente
 *    - Extraer elementos específicos de cada plataforma
 * 
 * 4. Extracción de contenido específico
 *    - POST /api/extractor/extraer-selectivo
 *    - Selectores CSS personalizados
 *    - Extraer solo elementos específicos
 * 
 * 5. Programación de extracciones
 *    - POST /api/extractor/programar
 *    - Extraer URLs periódicamente
 *    - Guardar historial de cambios
 */

module.exports = router;
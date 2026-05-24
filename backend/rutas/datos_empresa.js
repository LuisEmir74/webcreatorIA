/**
 * WebCreatorIA - Rutas de Datos de Empresa/Persona
 * 
 * Define los endpoints para el Módulo 2: Carga de Datos Empresa/Persona.
 * 
 * Endpoints:
 * - GET / - Lista empresas/personas con paginación
 * - GET /estadisticas - Obtiene estadísticas
 * - GET /buscar - Busca empresas/personas por término
 * - GET /:id - Obtiene una empresa/persona por ID
 * - POST / - Crea una nueva empresa/persona
 * - PUT /:id - Actualiza una empresa/persona
 * - DELETE /:id - Elimina (archiva) una empresa/persona
 * 
 * @module rutas/datos_empresa
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const controladorDatosEmpresa = require('../controladores/datosEmpresa');

/**
 * @route GET /api/datos-empresa/
 * @description Lista empresas/personas con paginación y filtros
 * @query {number} [pagina=1] - Número de página
 * @query {number} [limite=10] - Límite de resultados por página
 * @query {string} [tipoCliente] - Filtrar por tipo de cliente
 * @query {string} [industria] - Filtrar por industria
 * @query {string} [estado] - Filtrar por estado
 * @query {string} [busqueda] - Búsqueda de texto
 * @access Público
 */
router.get('/', controladorDatosEmpresa.listarEmpresas);

/**
 * @route GET /api/datos-empresa/estadisticas
 * @description Obtiene estadísticas de empresas/personas
 * @access Público
 */
router.get('/estadisticas', controladorDatosEmpresa.obtenerEstadisticas);

/**
 * @route GET /api/datos-empresa/buscar
 * @description Busca empresas/personas por término
 * @query {string} termino - Término de búsqueda
 * @query {number} [limite=10] - Límite de resultados
 * @access Público
 */
router.get('/buscar', controladorDatosEmpresa.buscarEmpresas);

/**
 * @route GET /api/datos-empresa/:id
 * @description Obtiene una empresa/persona por su ID
 * @param {string} id - ID de la empresa/persona
 * @access Público
 */
router.get('/:id', controladorDatosEmpresa.obtenerEmpresa);

/**
 * @route POST /api/datos-empresa/
 * @description Crea una nueva empresa/persona
 * @body {string} tipoCliente - Tipo de cliente (empresa, persona, emprendimiento)
 * @body {string} nombre - Nombre de la empresa/persona
 * @body {string} email - Email de contacto
 * @body {string} [nombreComercial] - Nombre comercial
 * @body {string} [telefono] - Teléfono de contacto
 * @body {string} [industria] - Industria o sector
 * @body {string} [descripcion] - Descripción de la empresa/persona
 * @access Público
 */
router.post('/', controladorDatosEmpresa.crearEmpresa);

/**
 * @route PUT /api/datos-empresa/:id
 * @description Actualiza una empresa/persona
 * @param {string} id - ID de la empresa/persona
 * @body {string} [nombre] - Nuevo nombre
 * @body {string} [email] - Nuevo email
 * @body {Object} [preferenciasDiseno] - Preferencias de diseño
 * @access Público
 */
router.put('/:id', controladorDatosEmpresa.actualizarEmpresa);

/**
 * @route DELETE /api/datos-empresa/:id
 * @description Elimina (archiva) una empresa/persona
 * @param {string} id - ID de la empresa/persona
 * @access Público
 */
router.delete('/:id', controladorDatosEmpresa.eliminarEmpresa);

// =====================================================
// PUNTOS DE EXPANSIÓN FUTURA
// =====================================================
/**
 * TODO: Implementar las siguientes funcionalidades:
 * 
 * 1. Importación masiva de empresas/personas
 *    - POST /api/datos-empresa/importar
 *    - Archivo CSV/Excel con múltiples registros
 *    - Validación y reporte de errores
 * 
 * 2. Exportación de datos
 *    - GET /api/datos-empresa/exportar
 *    - Exportar a CSV, Excel o JSON
 *    - Filtros aplicables
 * 
 * 3. Historial de cambios
 *    - GET /api/datos-empresa/:id/historial
 *    - Ver cambios realizados en el tiempo
 *    - Poder revertir a versiones anteriores
 * 
 * 4. Vinculación con proyectos
 *    - POST /api/datos-empresa/:id/proyectos
 *    - Asociar proyectos generados
 *    - Ver todos los proyectos de un cliente
 * 
 * 5. Notificaciones
 *    - POST /api/datos-empresa/:id/notificar
 *    - Enviar notificaciones al cliente
 *    - Recordatorios de actualización
 */

module.exports = router;
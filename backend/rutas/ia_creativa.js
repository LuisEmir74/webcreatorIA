/**
 * WebCreatorIA - Rutas de IA Creativa
 * 
 * Define los endpoints para el Módulo 6: IA Creativa.
 * 
 * Endpoints:
 * - GET / - Obtiene información del módulo IA
 * - POST /hero - Genera título y subtítulo para hero
 * - POST /servicios - Genera lista de servicios
 * - POST /estructura - Genera estructura de página recomendada
 * - POST /colores - Recomienda paleta de colores
 * - POST /contenido-completo - Genera todo el contenido del sitio
 * 
 * PUNTOS DE INTEGRACIÓN IA:
 * - Generación de contenido para secciones (hero, about, servicios)
 * - Creación de estructura de páginas basada en tipo de negocio
 * - Generación de meta descripciones y títulos SEO
 * - Sugerencias de paletas de colores basadas en la industria
 * - Recomendaciones de diseño basadas en tendencias
 * 
 * @module rutas/ia_creativa
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const controladorIACreativa = require('../controladores/iaCreativa');

router.get('/', controladorIACreativa.obtenerEstado);
router.post('/hero', controladorIACreativa.generarHero);
router.post('/servicios', controladorIACreativa.generarServicios);
router.post('/estructura', controladorIACreativa.generarEstructura);
router.post('/colores', controladorIACreativa.recomendarColores);
router.post('/contenido-completo', controladorIACreativa.generarContenidoCompleto);

// PUNTOS DE EXPANSIÓN FUTURA:
// - POST /meta-tags - Generar meta tags SEO completos
// - POST /blog - Generar artículos de blog
// - POST /emails - Generar plantillas de email
// - POST /redes-sociales - Generar contenido para redes
// - POST /traducir - Traducir contenido a otros idiomas

module.exports = router;
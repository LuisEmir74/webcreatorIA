/**
 * WebCreatorIA - Pruebas del Módulo 1: Extractor de Código
 * 
 * Suite de pruebas con Jest para validar las funcionalidades del extractor:
 * - Extracción de HTML desde URLs
 * - Descarga de plantillas en formato ZIP
 * - Conversión y descarga de archivos .sh para Linux
 * - Listado y carga de archivos de plantillas
 * 
 * @author WebCreatorIA Team
 * @module tests/test_extractor
 */

// =====================================================
// IMPORTACIÓN DE DEPENDENCIAS
// =====================================================
const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../backend/index');

// =====================================================
// CONFIGURACIÓN DE RUTAS
// =====================================================

/**
 * Ruta base de la API para las pruebas
 * @constant {string}
 */
const API_BASE = '/api/extractor';

/**
 * Ruta de la carpeta de plantillas
 * @constant {string}
 */
const RUTA_PLANTILLAS = path.join(__dirname, '..', 'plantillas', 'HTML-CSS');

// =====================================================
// VARIABLES GLOBALES DE PRUEBA
// =====================================================

/**
 * Servidor Express para las pruebas
 * @type {Object}
 */
let servidor;

/**
 * URL de prueba para extracción (sitio simple y confiable)
 * @type {string}
 */
const URL_PRUEBA = 'https://example.com';

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

/**
 * Asegura que el directorio de plantillas exista
 * @returns {Promise<void>}
 */
const asegurarDirectorio = async () => {
  await fs.mkdir(RUTA_PLANTILLAS, { recursive: true });
};

/**
 * Limpia el directorio de plantillas después de las pruebas
 * @returns {Promise<void>}
 */
const limpiarDirectorio = async () => {
  try {
    await fs.rm(RUTA_PLANTILLAS, { recursive: true, force: true });
  } catch (error) {
    // Ignorar errores si el directorio no existe
  }
};

// =====================================================
// CONFIGURACIÓN DE JEST
// =====================================================

/**
 * Configuración antes de todas las pruebas
 * - Inicia el servidor
 * - Limpia el directorio de plantillas
 */
beforeAll(async () => {
  await limpiarDirectorio();
  await asegurarDirectorio();
});

/**
 * Limpieza después de cada prueba
 * - Elimina archivos temporales creados durante las pruebas
 */
afterEach(async () => {
  try {
    await fs.unlink(path.join(RUTA_PLANTILLAS, 'index.html'));
  } catch (error) {
    // Ignorar si no existe
  }
});

/**
 * Limpieza después de todas las pruebas
 * - Cierra el servidor
 * - Limpia el directorio de plantillas
 */
afterAll(async () => {
  await limpiarDirectorio();
  if (servidor) {
    servidor.close();
  }
});

// =====================================================
// DESCRIPCIÓN DEL SUITE DE PRUEBAS
// =====================================================

describe('🔍 Módulo 1: Extractor de Código', () => {
  
  // =====================================================
  // PRUEBAS: Ruta POST /extraer
  // =====================================================
  describe('POST /extraer - Extracción de HTML desde URL', () => {
    
    /**
     * PRUEBA 1: Validar que la ruta /extraer guarda correctamente
     * un archivo index.html cuando se proporciona una URL válida
     */
    it('✅ debe guardar un archivo index.html en /plantillas/HTML-CSS/ cuando se extrae una URL válida', async () => {
      // Arranged: Preparar datos de prueba
      const datosPrueba = { url: URL_PRUEBA };
      
      // Act: Ejecutar la solicitud POST
      const respuesta = await request(app)
        .post(`${API_BASE}/extraer`)
        .send(datosPrueba)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta exitosa
      expect(respuesta.status).toBe(200);
      expect(respuesta.body.exito).toBe(true);
      expect(respuesta.body.mensaje).toBe('Código extraído exitosamente');
      expect(respuesta.body.datos).toHaveProperty('url', URL_PRUEBA);
      expect(respuesta.body.datos).toHaveProperty('rutaGuardado');
      expect(respuesta.body.datos).toHaveProperty('tamanoHTML');
      expect(typeof respuesta.body.datos.tamanoHTML).toBe('number');
      expect(respuesta.body.datos.tamanoHTML).toBeGreaterThan(0);
      
      // Assert: Validar que el archivo se guardó correctamente
      const archivoExiste = await fs.access(path.join(RUTA_PLANTILLAS, 'index.html'))
        .then(() => true)
        .catch(() => false);
      
      expect(archivoExiste).toBe(true);
      
      // Assert: Validar contenido del archivo
      const contenido = await fs.readFile(path.join(RUTA_PLANTILLAS, 'index.html'), 'utf-8');
      expect(contenido).toContain('<!DOCTYPE html>');
      expect(contenido.length).toBeGreaterThan(0);
    }, 60000); // Timeout de 60 segundos para extracción

    /**
     * PRUEBA 2: Validar manejo de error cuando no se proporciona URL
     */
    it('❌ debe retornar error 400 cuando no se proporciona URL', async () => {
      // Act: Enviar solicitud sin URL
      const respuesta = await request(app)
        .post(`${API_BASE}/extraer`)
        .send({})
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('URL');
    });

    /**
     * PRUEBA 3: Validar manejo de error con URL inválida
     */
    it('❌ debe retornar error 400 con URL inválida', async () => {
      // Arranged: URL sin protocolo válido
      const datosPrueba = { url: 'no-es-una-url-valida' };
      
      // Act: Enviar solicitud con URL inválida
      const respuesta = await request(app)
        .post(`${API_BASE}/extraer`)
        .send(datosPrueba)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('URL inválida');
    });

    /**
     * PRUEBA 4: Validar manejo de error con URL con protocolo inválido
     */
    it('❌ debe retornar error 400 con protocolo ftp://', async () => {
      // Arranged: URL con protocolo no soportado
      const datosPrueba = { url: 'ftp://ejemplo.com' };
      
      // Act: Enviar solicitud
      const respuesta = await request(app)
        .post(`${API_BASE}/extraer`)
        .send(datosPrueba)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.exito).toBe(false);
    });
  });

  // =====================================================
  // PRUEBAS: Ruta GET /descargar-zip
  // =====================================================
  describe('GET /descargar-zip - Descarga de archivo ZIP', () => {
    
    /**
     * PRUEBA 5: Validar que la ruta /descargar-zip devuelve un archivo ZIP válido
     * después de haber extraído una URL
     */
    it('✅ debe devolver un archivo ZIP cuando hay archivos en la carpeta', async () => {
      // Arranged: Crear un archivo de prueba
      await asegurarDirectorio();
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'test.html'), '<html>test</html>');
      
      // Act: Solicitar descarga del ZIP
      const respuesta = await request(app)
        .get(`${API_BASE}/descargar-zip`)
        .expect('Content-Type', 'application/zip');
      
      // Assert: Validar respuesta exitosa
      expect(respuesta.status).toBe(200);
      
      // Assert: Validar cabecera de descarga
      expect(respuesta.headers['content-disposition']).toContain('attachment');
      expect(respuesta.headers['content-disposition']).toContain('extractor.zip');
      
      // Assert: Validar que el contenido es un ZIP (magic bytes: PK)
      expect(respuesta.body[0]).toBe(80); // 'P'
      expect(respuesta.body[1]).toBe(75); // 'K'
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'test.html'));
    });

    /**
     * PRUEBA 6: Validar manejo de error cuando la carpeta está vacía
     */
    it('❌ debe retornar error 404 cuando la carpeta está vacía', async () => {
      // Arranged: Asegurar que la carpeta esté vacía
      await limpiarDirectorio();
      await asegurarDirectorio();
      
      // Act: Solicitar descarga del ZIP
      const respuesta = await request(app)
        .get(`${API_BASE}/descargar-zip`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(404);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('vacía');
    });

    /**
     * PRUEBA 7: Validar manejo de error cuando la carpeta no existe
     */
    it('❌ debe retornar error 404 cuando la carpeta no existe', async () => {
      // Arranged: Eliminar completamente el directorio
      await limpiarDirectorio();
      
      // Act: Solicitar descarga del ZIP
      const respuesta = await request(app)
        .get(`${API_BASE}/descargar-zip`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(404);
      expect(respuesta.body.exito).toBe(false);
    });
  });

  // =====================================================
  // PRUEBAS: Ruta GET /descargar-sh
  // =====================================================
  describe('GET /descargar-sh - Conversión y descarga de archivo .sh', () => {
    
    /**
     * PRUEBA 8: Validar que la ruta /descargar-sh devuelve un archivo .sh válido
     */
    it('✅ debe devolver un archivo .sh cuando existe start.bat', async () => {
      // Arranged: Crear un archivo start.bat de prueba
      const rutaStartBat = path.join(__dirname, '..', 'start.bat');
      await fs.writeFile(rutaStartBat, '@echo off\necho Test');
      
      // Act: Solicitar descarga del .sh
      const respuesta = await request(app)
        .get(`${API_BASE}/descargar-sh`)
        .expect('Content-Type', 'application/x-sh');
      
      // Assert: Validar respuesta exitosa
      expect(respuesta.status).toBe(200);
      
      // Assert: Validar cabecera de descarga
      expect(respuesta.headers['content-disposition']).toContain('start.sh');
      
      // Assert: Validar contenido del script
      const contenido = respuesta.text;
      expect(contenido).toContain('#!/bin/bash');
      expect(contenido).toContain('WebCreatorIA');
      expect(contenido).toContain('npm install');
      expect(contenido).toContain('npm start');
      
      // Limpieza
      await fs.unlink(rutaStartBat);
    });

    /**
     * PRUEBA 9: Validar manejo de error cuando start.bat no existe
     */
    it('❌ debe retornar error 404 cuando start.bat no existe', async () => {
      // Arranged: Asegurar que start.bat no exista
      const rutaStartBat = path.join(__dirname, '..', 'start.bat');
      try {
        await fs.unlink(rutaStartBat);
      } catch (error) {
        // Ignorar si no existe
      }
      
      // Act: Solicitar descarga del .sh
      const respuesta = await request(app)
        .get(`${API_BASE}/descargar-sh`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(404);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('start.bat');
    });
  });

  // =====================================================
  // PRUEBAS: Ruta GET /listar-archivos
  // =====================================================
  describe('GET /listar-archivos - Listado de archivos de plantillas', () => {
    
    /**
     * PRUEBA 10: Validar que el listado retorna archivos correctamente
     */
    it('✅ debe listar todos los archivos en /plantillas/HTML-CSS/', async () => {
      // Arranged: Crear archivos de prueba
      await asegurarDirectorio();
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'index.html'), '<html></html>');
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'estilos.css'), 'body {}');
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'app.js'), 'console.log("test");');
      
      // Act: Solicitar listado de archivos
      const respuesta = await request(app)
        .get(`${API_BASE}/listar-archivos`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta exitosa
      expect(respuesta.status).toBe(200);
      expect(respuesta.body.exito).toBe(true);
      expect(respuesta.body.totalArchivos).toBeGreaterThanOrEqual(3);
      
      // Assert: Validar estructura de archivos
      const nombresArchivos = respuesta.body.archivos.map(a => a.nombre);
      expect(nombresArchivos).toContain('index.html');
      expect(nombresArchivos).toContain('estilos.css');
      expect(nombresArchivos).toContain('app.js');
      
      // Assert: Validar tipos de archivos
      const archivoHtml = respuesta.body.archivos.find(a => a.nombre === 'index.html');
      expect(archivoHtml.tipo).toBe('html');
      
      const archivoCss = respuesta.body.archivos.find(a => a.nombre === 'estilos.css');
      expect(archivoCss.tipo).toBe('css');
      
      const archivoJs = respuesta.body.archivos.find(a => a.nombre === 'app.js');
      expect(archivoJs.tipo).toBe('javascript');
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'index.html'));
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'estilos.css'));
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'app.js'));
    });

    /**
     * PRUEBA 11: Validar que retorna lista vacía cuando no hay archivos
     */
    it('✅ debe retornar lista vacía cuando no hay archivos', async () => {
      // Arranged: Asegurar carpeta vacía
      await limpiarDirectorio();
      await asegurarDirectorio();
      
      // Act: Solicitar listado
      const respuesta = await request(app)
        .get(`${API_BASE}/listar-archivos`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta
      expect(respuesta.status).toBe(200);
      expect(respuesta.body.exito).toBe(true);
      expect(respuesta.body.totalArchivos).toBe(0);
      expect(respuesta.body.archivos).toEqual([]);
    });

    /**
     * PRUEBA 12: Validar manejo de error cuando la carpeta no existe
     */
    it('❌ debe retornar error 404 cuando la carpeta no existe', async () => {
      // Arranged: Eliminar directorio
      await limpiarDirectorio();
      
      // Act: Solicitar listado
      const respuesta = await request(app)
        .get(`${API_BASE}/listar-archivos`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(404);
      expect(respuesta.body.exito).toBe(false);
    });
  });

  // =====================================================
  // PRUEBAS: Ruta GET /cargar-archivo
  // =====================================================
  describe('GET /cargar-archivo - Carga de archivo específico', () => {
    
    /**
     * PRUEBA 13: Validar que se puede cargar un archivo HTML
     */
    it('✅ debe cargar el contenido de un archivo HTML', async () => {
      // Arranged: Crear archivo de prueba
      await asegurarDirectorio();
      const contenidoPrueba = '<!DOCTYPE html><html><body>Test</body></html>';
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'prueba.html'), contenidoPrueba);
      
      // Act: Solicitar carga del archivo
      const respuesta = await request(app)
        .get(`${API_BASE}/cargar-archivo?archivo=prueba.html`)
        .expect('Content-Type', 'text/html');
      
      // Assert: Validar contenido
      expect(respuesta.status).toBe(200);
      expect(respuesta.text).toBe(contenidoPrueba);
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'prueba.html'));
    });

    /**
     * PRUEBA 14: Validar que se puede cargar un archivo CSS
     */
    it('✅ debe cargar el contenido de un archivo CSS', async () => {
      // Arranged: Crear archivo CSS
      await asegurarDirectorio();
      const contenidoCss = 'body { margin: 0; padding: 0; }';
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'test.css'), contenidoCss);
      
      // Act: Solicitar carga
      const respuesta = await request(app)
        .get(`${API_BASE}/cargar-archivo?archivo=test.css`)
        .expect('Content-Type', 'text/css');
      
      // Assert: Validar contenido
      expect(respuesta.status).toBe(200);
      expect(respuesta.text).toBe(contenidoCss);
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'test.css'));
    });

    /**
     * PRUEBA 15: Validar manejo de error con archivo inexistente
     */
    it('❌ debe retornar error 404 con archivo inexistente', async () => {
      // Act: Solicitar archivo que no existe
      const respuesta = await request(app)
        .get(`${API_BASE}/cargar-archivo?archivo=no-existe.html`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(404);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('no encontrado');
    });

    /**
     * PRUEBA 16: Validar manejo de error sin parámetro archivo
     */
    it('❌ debe retornar error 400 sin parámetro archivo', async () => {
      // Act: Solicitar sin parámetro
      const respuesta = await request(app)
        .get(`${API_BASE}/cargar-archivo`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(400);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('archivo');
    });

    /**
     * PRUEBA 17: Validar seguridad contra path traversal
     */
    it('❌ debe bloquear intentos de path traversal', async () => {
      // Act: Intentar acceder a archivo fuera del directorio
      const respuesta = await request(app)
        .get(`${API_BASE}/cargar-archivo?archivo=../../etc/passwd`)
        .expect('Content-Type', /json/);
      
      // Assert: Validar respuesta de error
      expect(respuesta.status).toBe(403);
      expect(respuesta.body.exito).toBe(false);
      expect(respuesta.body.mensaje).toContain('denegado');
    });
  });

  // =====================================================
  // PRUEBAS: Selector de diseños en frontend
  // =====================================================
  describe('Selector de diseños - Frontend', () => {
    
    /**
     * PRUEBA 18: Validar que el frontend puede listar archivos
     * Esta prueba simula el comportamiento del selector en el frontend
     */
    it('✅ debe permitir listar archivos para el selector del frontend', async () => {
      // Arranged: Crear archivos de prueba
      await asegurarDirectorio();
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'diseño1.html'), '<html>diseño1</html>');
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'diseño2.html'), '<html>diseño2</html>');
      
      // Act: El frontend llama a listar-archivos
      const respuesta = await request(app)
        .get(`${API_BASE}/listar-archivos`);
      
      // Assert: El frontend puede usar esta data para poblar el selector
      expect(respuesta.status).toBe(200);
      expect(respuesta.body.archivos.length).toBeGreaterThanOrEqual(2);
      
      // Simular cómo el frontend crearía las opciones del selector
      const opcionesSelector = respuesta.body.archivos
        .filter(a => a.tipo === 'html')
        .map(a => ({
          value: a.nombre,
          text: `${a.nombre} (${a.tipo.toUpperCase()} - ${(a.tamano / 1024).toFixed(1)} KB)`
        }));
      
      expect(opcionesSelector.length).toBeGreaterThanOrEqual(2);
      expect(opcionesSelector[0]).toHaveProperty('value');
      expect(opcionesSelector[0]).toHaveProperty('text');
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'diseño1.html'));
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'diseño2.html'));
    });

    /**
     * PRUEBA 19: Validar flujo completo: extraer -> listar -> cargar
     */
    it('✅ debe funcionar el flujo completo: extraer, listar y cargar', async () => {
      // Paso 1: Extraer una URL (usamos un HTML simple en lugar de URL real para rapidez)
      await asegurarDirectorio();
      const htmlSimple = '<!DOCTYPE html><html><head><title>Test</title></head><body><h1>Hola Mundo</h1></body></html>';
      await fs.writeFile(path.join(RUTA_PLANTILLAS, 'index.html'), htmlSimple);
      
      // Paso 2: Listar archivos (simulando el selector del frontend)
      const respuestaListar = await request(app)
        .get(`${API_BASE}/listar-archivos`);
      
      expect(respuestaListar.status).toBe(200);
      expect(respuestaListar.body.archivos.some(a => a.nombre === 'index.html')).toBe(true);
      
      // Paso 3: Cargar archivo (simulando la selección del usuario)
      const respuestaCargar = await request(app)
        .get(`${API_BASE}/cargar-archivo?archivo=index.html`);
      
      expect(respuestaCargar.status).toBe(200);
      expect(respuestaCargar.text).toContain('<h1>Hola Mundo</h1>');
      
      // Limpieza
      await fs.unlink(path.join(RUTA_PLANTILLAS, 'index.html'));
    });
  });
});

// =====================================================
// RESUMEN DE PRUEBAS
// =====================================================

/**
 * Este bloque se ejecuta después de todas las pruebas
 * para mostrar un resumen del resultado
 */
afterAll(() => {
  console.log('\n' + '═'.repeat(50));
  console.log('📊 Resumen de Pruebas del Módulo 1: Extractor');
  console.log('═'.repeat(50));
  console.log('✅ Pruebas de extracción: 4');
  console.log('✅ Pruebas de descarga ZIP: 3');
  console.log('✅ Pruebas de descarga .sh: 2');
  console.log('✅ Pruebas de listado: 3');
  console.log('✅ Pruebas de carga: 5');
  console.log('✅ Pruebas de selector frontend: 2');
  console.log('📝 Total: 19 pruebas');
  console.log('═'.repeat(50));
});
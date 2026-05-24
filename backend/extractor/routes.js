/**
 * WebCreatorIA - Rutas del Módulo 1: Extractor de Código
 * 
 * Este archivo define las rutas específicas para el Módulo 1 - Extractor de Código.
 * Incluye funcionalidades para extraer HTML desde URLs, descargar plantillas en ZIP,
 * convertir archivos batch a Linux (.sh) y listar diseños disponibles.
 * 
 * Rutas disponibles:
 * - POST /extraer: Extrae HTML de una URL usando Puppeteer
 * - GET /descargar-zip: Descarga la carpeta de plantillas como ZIP
 * - GET /descargar-sh: Convierte y descarga start.bat como .sh
 * - GET /listar-archivos: Lista archivos en /plantillas/HTML-CSS/
 * 
 * @module extractor/routes
 * @author WebCreatorIA Team
 */

const express = require('express');
const router = express.Router();
const puppeteer = require('puppeteer');
const fs = require('fs').promises;
const path = require('path');
const archiver = require('archiver');

// =====================================================
// CONFIGURACIÓN DE RUTAS Y DIRECTORIOS
// =====================================================

/**
 * Ruta base donde se guardan las plantillas extraídas
 * @constant {string}
 */
const RUTA_PLANTILLAS = path.join(__dirname, '..', '..', 'plantillas', 'HTML-CSS');

/**
 * Ruta del archivo start.bat original en el proyecto
 * @constant {string}
 */
const RUTA_START_BAT = path.join(__dirname, '..', '..', 'start.bat');

// =====================================================
// FUNCIÓN AUXILIAR: ASEGURAR DIRECTORIO
// =====================================================

/**
 * Asegura que el directorio de plantillas exista.
 * Si no existe, lo crea recursivamente.
 * 
 * @async
 * @function asegurarDirectorio
 * @returns {Promise<void>}
 */
const asegurarDirectorio = async () => {
  try {
    await fs.mkdir(RUTA_PLANTILLAS, { recursive: true });
    console.log(`✅ Directorio de plantillas verificado: ${RUTA_PLANTILLAS}`);
  } catch (error) {
    console.error(`❌ Error al crear directorio: ${error.message}`);
    throw error;
  }
};

// =====================================================
// RUTA 1: POST /extraer
// =====================================================

/**
 * Extrae el código HTML completo de una URL utilizando Puppeteer.
 * 
 * Este endpoint recibe una URL en el cuerpo de la solicitud, abre un navegador
 * headless con Puppeteer, navega hasta la URL especificada y extrae el HTML
 * completo de la página. El contenido se guarda como index.html en la carpeta
 * /plantillas/HTML-CSS/.
 * 
 * @route POST /extraer
 * @body {string} url - La URL del sitio web a extraer
 * @returns {Object} Respuesta JSON con el resultado de la extracción
 * 
 * @example
 * POST /extraer
 * Content-Type: application/json
 * 
 * {
 *   "url": "https://ejemplo.com"
 * }
 */
router.post('/extraer', async (req, res) => {
  // Extraer URL del cuerpo de la solicitud
  const { url } = req.body;

  // =============================================
  // VALIDACIÓN DE PARÁMETROS
  // =============================================
  
  // Verificar que se proporcionó una URL
  if (!url) {
    return res.status(400).json({
      exito: false,
      mensaje: 'Error: Se requiere una URL para extraer el código',
      detalle: 'Por favor proporcione una URL válida en el cuerpo de la solicitud'
    });
  }

  // Validar formato de URL (debe comenzar con http:// o https://)
  const patronURL = /^https?:\/\/.+/;
  if (!patronURL.test(url)) {
    return res.status(400).json({
      exito: false,
      mensaje: 'Error: URL inválida',
      detalle: 'La URL debe comenzar con http:// o https://'
    });
  }

  let navegador = null;

  try {
    console.log(`🔍 Iniciando extracción de: ${url}`);

    // =============================================
    // ASEGURAR DIRECTORIO DE PLANTILLAS
    // =============================================
    await asegurarDirectorio();

    // =============================================
    // LANZAR PUPPETEER Y NAVEGAR A LA URL
    // =============================================
    
    // Configuración de Puppeteer para entorno de producción
    const configuracionPuppeteer = {
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--single-process',
        '--disable-gpu'
      ]
    };

    // Lanzar el navegador headless
    navegador = await puppeteer.launch(configuracionPuppeteer);
    const pagina = await navegador.newPage();

    // Configurar viewport para simulación de escritorio
    await pagina.setViewport({ width: 1920, height: 1080 });

    // Configurar cabeceras HTTP para simular navegador real
    await pagina.setExtraHTTPHeaders({
      'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });

    // =============================================
    // NAVEGACIÓN Y EXTRACCIÓN DEL HTML
    // =============================================
    
    // Navegar a la URL con tiempo de espera de 30 segundos
    const respuesta = await pagina.goto(url, {
      waitUntil: 'networkidle2', // Esperar hasta que no haya conexiones de red activas
      timeout: 30000
    });

    // Verificar que la página se cargó exitosamente
    if (!respuesta.ok()) {
      throw new Error(`Error HTTP ${respuesta.status()}: ${respuesta.statusText()}`);
    }

    // Extraer el HTML completo de la página
    const htmlCompleto = await pagina.content();

    // =============================================
    // GUARDAR HTML EN ARCHIVO
    // =============================================
    
    const rutaArchivo = path.join(RUTA_PLANTILLAS, 'index.html');
    await fs.writeFile(rutaArchivo, htmlCompleto, 'utf-8');

    console.log(`✅ HTML extraído y guardado en: ${rutaArchivo}`);

    // =============================================
    // RESPUESTA EXITOSA
    // =============================================
    
    res.status(200).json({
      exito: true,
      mensaje: 'Código extraído exitosamente',
      datos: {
        url: url,
        rutaGuardado: rutaArchivo,
        tamanoHTML: htmlCompleto.length,
        fechaExtraccion: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error(`❌ Error en extracción: ${error.message}`);
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error al extraer el código de la URL',
      detalle: error.message
    });

  } finally {
    // =============================================
    // CERRAR NAVEGADOR
    // =============================================
    if (navegador) {
      await navegador.close();
    }
  }
});

// =====================================================
// RUTA 2: GET /descargar-zip
// =====================================================

/**
 * Empaqueta la carpeta /plantillas/HTML-CSS/ en un archivo ZIP
 * y lo ofrece para descarga inmediata.
 * 
 * Esta ruta comprime todo el contenido de la carpeta de plantillas
 * (incluyendo index.html y cualquier otro archivo CSS, JS o recursos)
 * en un archivo extractor.zip que se descarga automáticamente.
 * 
 * @route GET /descargar-zip
 * @returns {Stream} Archivo ZIP para descarga
 * 
 * @example
 * GET /descargar-zip
 * // Descarga: extractor.zip
 */
router.get('/descargar-zip', async (req, res) => {
  try {
    console.log('📦 Preparando archivo ZIP para descarga...');

    // =============================================
    // VERIFICAR QUE LA CARPETA EXISTA
    // =============================================
    
    try {
      await fs.access(RUTA_PLANTILLAS);
    } catch (error) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Error: La carpeta de plantillas no existe',
        detalle: 'Primero debe extraer código usando la ruta POST /extraer'
      });
    }

    // =============================================
    // VERIFICAR QUE HAYA ARCHIVOS EN LA CARPETA
    // =============================================
    
    const archivos = await fs.readdir(RUTA_PLANTILLAS);
    
    if (archivos.length === 0) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Error: La carpeta de plantillas está vacía',
        detalle: 'Primero debe extraer código usando la ruta POST /extraer'
      });
    }

    console.log(`📁 Archivos encontrados: ${archivos.join(', ')}`);

    // =============================================
    // CONFIGURAR RESPUESTA PARA DESCARGA
    // =============================================
    
    // Establecer cabeceras para descarga de archivo ZIP
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename=extractor.zip');

    // =============================================
    // CREAR ARCHIVO ZIP CON ARCHIVER
    // =============================================
    
    // Inicializar archiver con compresión normal
    const archive = archiver('zip', {
      zlib: { level: 6 } // Nivel de compresión medio (0-9)
    });

    // Manejar errores del archive
    archive.on('error', (error) => {
      console.error(`❌ Error al crear ZIP: ${error.message}`);
      res.status(500).json({
        exito: false,
        mensaje: 'Error al crear el archivo ZIP',
        detalle: error.message
      });
    });

    // Conectar el archive a la respuesta
    archive.pipe(res);

    // =============================================
    // AÑADIR ARCHIVOS AL ZIP
    // =============================================
    
    // Añadir todo el contenido de la carpeta de plantillas
    archive.directory(RUTA_PLANTILLAS, false);

    // =============================================
    // FINALIZAR CREACIÓN DEL ZIP
    // =============================================
    
    await archive.finalize();
    console.log('✅ Archivo ZIP creado y enviado exitosamente');

  } catch (error) {
    console.error(`❌ Error en descargar-zip: ${error.message}`);
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error al preparar el archivo ZIP',
      detalle: error.message
    });
  }
});

// =====================================================
// RUTA 3: GET /descargar-sh
// =====================================================

/**
 * Convierte el archivo start.bat (Windows) a formato Linux (.sh)
 * y lo ofrece para descarga.
 * 
 * Esta ruta busca el archivo start.bat en la raíz del proyecto,
 * lo convierte a un script de shell de Linux con permisos ejecutables,
 * lo guarda en /plantillas/HTML-CSS/ y lo ofrece para descarga.
 * 
 * @route GET /descargar-sh
 * @returns {Stream} Archivo .sh para descarga
 * 
 * @example
 * GET /descargar-sh
 * // Descarga: start.sh
 */
router.get('/descargar-sh', async (req, res) => {
  try {
    console.log('🐧 Convirtiendo start.bat a formato Linux (.sh)...');

    // =============================================
    // VERIFICAR QUE start.bat EXISTA
    // =============================================
    
    let contenidoBat = '';
    
    try {
      // Leer el archivo start.bat
      contenidoBat = await fs.readFile(RUTA_START_BAT, 'utf-8');
      console.log(`📄 Archivo start.bat encontrado: ${RUTA_START_BAT}`);
    } catch (error) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Error: No se encontró el archivo start.bat',
        detalle: 'El archivo start.bat debe existir en la raíz del proyecto para convertirlo a .sh'
      });
    }

    // =============================================
    // CONVERTIR BAT A SCRIPT SHELL DE LINUX
    // =============================================
    
    // Crear contenido del script .sh
    // Se añade shebang y se adaptan los comandos de Windows a Linux
    const contenidoSh = `#!/bin/bash
# =====================================================
# Script de Inicio - WebCreatorIA
# =====================================================
# Este script fue convertido automáticamente desde start.bat
# Fecha de conversión: ${new Date().toISOString()}
# =====================================================

# Verificar que Node.js esté instalado
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js no está instalado"
    echo "Por favor instale Node.js desde https://nodejs.org/"
    exit 1
fi

# Verificar que npm esté instalado
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm no está instalado"
    echo "npm se instala junto con Node.js"
    exit 1
fi

echo "🚀 Iniciando WebCreatorIA..."
echo "=============================="

# Original start.bat content (comentado como referencia):
# ${contenidoBat.split('\n').map(line => '# ' + line).join('\n')}

# Instalar dependencias del backend
echo "📦 Instalando dependencias del backend..."
cd backend
npm install

# Regresar a la raíz
cd ..

# Instalar dependencias del frontend (si existe)
if [ -d "frontend" ]; then
    echo "📦 Instalando dependencias del frontend..."
    cd frontend
    npm install
    cd ..
fi

# Iniciar la aplicación
echo "🌐 Iniciando servidor..."
cd backend
npm start
`;

    // =============================================
    // ASEGURAR DIRECTORIO Y GUARDAR ARCHIVO .sh
    // =============================================
    
    await asegurarDirectorio();
    
    const rutaArchivoSh = path.join(RUTA_PLANTILLAS, 'start.sh');
    await fs.writeFile(rutaArchivoSh, contenidoSh, 'utf-8');

    // =============================================
    // ESTABLECER PERMISOS EJECUTABLES
    // =============================================
    
    // chmod +x para hacer el archivo ejecutable
    await fs.chmod(rutaArchivoSh, '755');

    console.log(`✅ Script .sh creado y guardado en: ${rutaArchivoSh}`);

    // =============================================
    // ENVIAR ARCHIVO PARA DESCARGA
    // =============================================
    
    res.setHeader('Content-Type', 'application/x-sh');
    res.setHeader('Content-Disposition', 'attachment; filename=start.sh');
    
    // Leer y enviar el archivo
    const archivoSh = await fs.readFile(rutaArchivoSh);
    res.send(archivoSh);

    console.log('✅ Archivo .sh enviado exitosamente');

  } catch (error) {
    console.error(`❌ Error en descargar-sh: ${error.message}`);
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error al convertir y descargar el archivo .sh',
      detalle: error.message
    });
  }
});

// =====================================================
// RUTA 4: GET /listar-archivos
// =====================================================

/**
 * Lista todos los archivos disponibles en la carpeta /plantillas/HTML-CSS/.
 * 
 * Esta ruta es útil para que el frontend pueda mostrar un selector
 * de diseños disponibles y permitir al usuario cargar un diseño específico.
 * 
 * @route GET /listar-archivos
 * @returns {Array} Lista de archivos con sus metadatos
 * 
 * @example
 * GET /listar-archivos
 * // Respuesta:
 * // [
 * //   { "nombre": "index.html", "tamano": 1024, "tipo": "html" },
 * //   { "nombre": "estilos.css", "tamano": 512, "tipo": "css" }
 * // ]
 */
router.get('/listar-archivos', async (req, res) => {
  try {
    console.log('📋 Listando archivos de plantillas...');

    // =============================================
    // VERIFICAR QUE LA CARPETA EXISTA
    // =============================================
    
    try {
      await fs.access(RUTA_PLANTILLAS);
    } catch (error) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Error: La carpeta de plantillas no existe',
        detalle: 'Primero debe extraer código usando la ruta POST /extraer'
      });
    }

    // =============================================
    // LEER CONTENIDO DE LA CARPETA
    // =============================================
    
    const archivos = await fs.readdir(RUTA_PLANTILLAS);

    // =============================================
    // OBTENER METADATOS DE CADA ARCHIVO
    // =============================================
    
    const archivosConMetadatos = await Promise.all(
      archivos.map(async (archivo) => {
        const rutaCompleta = path.join(RUTA_PLANTILLAS, archivo);
        const estadisticas = await fs.stat(rutaCompleta);
        
        // Determinar tipo de archivo por extensión
        const extension = path.extname(archivo).toLowerCase();
        let tipo = 'otro';
        
        if (['.html', '.htm'].includes(extension)) {
          tipo = 'html';
        } else if (['.css', '.scss', '.sass'].includes(extension)) {
          tipo = 'css';
        } else if (['.js', '.mjs'].includes(extension)) {
          tipo = 'javascript';
        } else if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(extension)) {
          tipo = 'imagen';
        } else if (['.json'].includes(extension)) {
          tipo = 'json';
        }

        return {
          nombre: archivo,
          tamano: estadisticas.size,
          tipo: tipo,
          fechaModificacion: estadisticas.mtime.toISOString(),
          ruta: rutaCompleta
        };
      })
    );

    // =============================================
    // ORDENAR ARCHIVOS (HTML primero, luego CSS, JS, etc.)
    // =============================================
    
    const ordenPrioridad = { html: 1, css: 2, javascript: 3, json: 4, imagen: 5, otro: 6 };
    
    archivosConMetadatos.sort((a, b) => {
      return (ordenPrioridad[a.tipo] || 6) - (ordenPrioridad[b.tipo] || 6);
    });

    console.log(`✅ Se encontraron ${archivosConMetadatos.length} archivos`);

    // =============================================
    // RESPONDER CON LISTA DE ARCHIVOS
    // =============================================
    
    res.status(200).json({
      exito: true,
      totalArchivos: archivosConMetadatos.length,
      archivos: archivosConMetadatos
    });

  } catch (error) {
    console.error(`❌ Error en listar-archivos: ${error.message}`);
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error al listar los archivos',
      detalle: error.message
    });
  }
});

// =====================================================
// RUTA 5: GET /cargar-archivo
// =====================================================

/**
 * Carga el contenido de un archivo específico de la carpeta de plantillas.
 * 
 * Esta ruta permite al frontend cargar el contenido de un archivo
 * seleccionado (por ejemplo, index.html) para mostrarlo en un editor.
 * 
 * @route GET /cargar-archivo
 * @query {string} archivo - Nombre del archivo a cargar
 * @returns {string} Contenido del archivo
 * 
 * @example
 * GET /cargar-archivo?archivo=index.html
 * // Devuelve el contenido HTML del archivo
 */
router.get('/cargar-archivo', async (req, res) => {
  const { archivo } = req.query;

  // =============================================
  // VALIDACIÓN DE PARÁMETROS
  // =============================================
  
  if (!archivo) {
    return res.status(400).json({
      exito: false,
      mensaje: 'Error: Se requiere especificar un archivo',
      detalle: 'Por favor proporcione el nombre del archivo como parámetro ?archivo='
    });
  }

  try {
    // =============================================
    // CONSTRUIR RUTA SEGURA DEL ARCHIVO
    // =============================================
    
    // Evitar path traversal (ataques de seguridad)
    const rutaSegura = path.normalize(archivo);
    const rutaCompleta = path.join(RUTA_PLANTILLAS, rutaSegura);

    // Verificar que la ruta esté dentro del directorio de plantillas
    if (!rutaCompleta.startsWith(RUTA_PLANTILLAS)) {
      return res.status(403).json({
        exito: false,
        mensaje: 'Error: Acceso denegado',
        detalle: 'No se permite acceder a archivos fuera del directorio de plantillas'
      });
    }

    // =============================================
    // VERIFICAR QUE EL ARCHIVO EXISTA
    // =============================================
    
    try {
      await fs.access(rutaCompleta);
    } catch (error) {
      return res.status(404).json({
        exito: false,
        mensaje: 'Error: Archivo no encontrado',
        detalle: `El archivo "${archivo}" no existe en la carpeta de plantillas`
      });
    }

    // =============================================
    // LEER Y DEVOLVER CONTENIDO DEL ARCHIVO
    // =============================================
    
    const contenido = await fs.readFile(rutaCompleta, 'utf-8');
    
    // Determinar tipo MIME según extensión
    const extension = path.extname(archivo).toLowerCase();
    let contentType = 'text/plain';
    
    if (['.html', '.htm'].includes(extension)) {
      contentType = 'text/html';
    } else if (['.css', '.scss', '.sass'].includes(extension)) {
      contentType = 'text/css';
    } else if (['.js', '.mjs'].includes(extension)) {
      contentType = 'application/javascript';
    } else if (['.json'].includes(extension)) {
      contentType = 'application/json';
    }

    res.setHeader('Content-Type', contentType);
    res.send(contenido);

    console.log(`✅ Archivo cargado: ${archivo}`);

  } catch (error) {
    console.error(`❌ Error en cargar-archivo: ${error.message}`);
    
    res.status(500).json({
      exito: false,
      mensaje: 'Error al cargar el archivo',
      detalle: error.message
    });
  }
});

// =====================================================
// EXPORTAR RUTAS
// =====================================================

module.exports = router;
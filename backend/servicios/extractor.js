/**
 * WebCreatorIA - Servicio Extractor de Código
 * 
 * Módulo 1: Scraper con Puppeteer que captura HTML/CSS de sitios web.
 * Permite extraer la estructura, estilos y contenido de páginas web
 * para usar como referencia en la generación de nuevos diseños.
 * 
 * @module servicios/extractor
 * @author WebCreatorIA Team
 */

const puppeteer = require('puppeteer');
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('Extractor');

// =====================================================
// CONFIGURACIÓN DE PUPPETEER
// =====================================================

/**
 * Configuración por defecto para el lanzamiento de Puppeteer
 * @constant {Object}
 */
const CONFIGURACION_PUPPETEER = {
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

/**
 * Tiempo de espera por defecto para navegación (en ms)
 * @constant {number}
 */
const TIEMPO_ESPERA_NAVEGACION = 30000;

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Extrae el código HTML y CSS de una URL dada
 * 
 * @async
 * @function extraerCodigoURL
 * @param {string} url - URL del sitio web a extraer
 * @param {Object} [opciones={}] - Opciones de extracción
 * @param {boolean} [opciones.incluirCSS=true] - Si se debe extraer el CSS
 * @param {boolean} [opciones.incluirJS=false] - Si se debe extraer el JS
 * @param {boolean} [opciones.esperarRenderizado=true] - Si se debe esperar el renderizado completo
 * @param {number} [opciones.tiempoEspera=30000] - Tiempo de espera para navegación
 * @returns {Promise<Object>} Objeto con el código extraído
 * 
 * @throws {Error} Si la URL es inválida o no se puede acceder
 */
const extraerCodigoURL = async (url, opciones = {}) => {
  const {
    incluirCSS = true,
    incluirJS = false,
    esperarRenderizado = true,
    tiempoEspera = TIEMPO_ESPERA_NAVEGACION
  } = opciones;

  // Validación de URL
  if (!url || !url.match(/^https?:\/\/.+/)) {
    throw new Error('URL inválida. Debe comenzar con http:// o https://');
  }

  let navegador = null;

  try {
    log.info(`Iniciando extracción de: ${url}`);
    
    // Lanzar navegador
    navegador = await puppeteer.launch(CONFIGURACION_PUPPETEER);
    const pagina = await navegador.newPage();

    // Configurar viewport
    await pagina.setViewport({ width: 1920, height: 1080 });

    // Configurar cabeceras para simular navegador real
    await pagina.setExtraHTTPHeaders({
      'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });

    // Navegar a la URL
    const respuesta = await pagina.goto(url, {
      waitUntil: esperarRenderizado ? 'networkidle2' : 'domcontentloaded',
      timeout: tiempoEspera
    });

    // Verificar estado de la respuesta
    if (!respuesta.ok()) {
      throw new Error(`Error al cargar la página: ${respuesta.status()} ${respuesta.statusText()}`);
    }

    // Extraer HTML completo
    const html = await pagina.content();

    // Extraer CSS
    let css = '';
    if (incluirCSS) {
      css = await extraerCSS(pagina);
    }

    // Extraer JS (opcional)
    let js = '';
    if (incluirJS) {
      js = await extraerJS(pagina);
    }

    // Extraer metadatos
    const metadatos = await pagina.evaluate(() => {
      return {
        titulo: document.title,
        descripcion: document.querySelector('meta[name="description"]')?.content || '',
        palabrasClave: document.querySelector('meta[name="keywords"]')?.content || '',
        autor: document.querySelector('meta[name="author"]')?.content || '',
        ogImagen: document.querySelector('meta[property="og:image"]')?.content || '',
        canonical: document.querySelector('link[rel="canonical"]')?.href || '',
        lenguaje: document.documentElement.lang || 'es'
      };
    });

    // Extraer estructura de secciones
    const estructura = await extraerEstructura(pagina);

    log.info(`Extracción completada: ${url}`);

    return {
      exito: true,
      url,
      html,
      css,
      js,
      metadatos,
      estructura,
      fechaExtraccion: new Date().toISOString()
    };

  } catch (error) {
    log.error(`Error al extraer ${url}: ${error.message}`);
    throw error;
  } finally {
    if (navegador) {
      await navegador.close();
    }
  }
};

/**
 * Extrae todo el CSS de la página (inline y externo)
 * 
 * @async
 * @function extraerCSS
 * @param {Object} pagina - Página de Puppeteer
 * @returns {Promise<string>} CSS extraído
 */
const extraerCSS = async (pagina) => {
  try {
    // Obtener CSS computado de todos los elementos
    const cssComputado = await pagina.evaluate(() => {
      const estilos = [];
      const hojasEstilo = document.styleSheets;
      
      for (let i = 0; i < hojasEstilo.length; i++) {
        try {
          const reglas = hojasEstilo[i].cssRules || hojasEstilo[i].rules;
          for (let j = 0; j < reglas.length; j++) {
            estilos.push(reglas[j].cssText);
          }
        } catch (e) {
          // Las hojas de estilo cross-origin pueden lanzar error
          console.warn(`No se pudo acceder a la hoja de estilo ${i}: ${e.message}`);
        }
      }
      
      return estilos.join('\n');
    });

    return cssComputado;
  } catch (error) {
    log.warn(`Error al extraer CSS: ${error.message}`);
    return '/* Error al extraer CSS */';
  }
};

/**
 * Extrae los scripts JavaScript de la página
 * 
 * @async
 * @function extraerJS
 * @param {Object} pagina - Página de Puppeteer
 * @returns {Promise<string>} JavaScript extraído
 */
const extraerJS = async (pagina) => {
  try {
    const scripts = await pagina.evaluate(() => {
      const scriptsInline = Array.from(document.querySelectorAll('script:not([src])'))
        .map(script => script.textContent);
      
      const scriptsExternos = Array.from(document.querySelectorAll('script[src]'))
        .map(script => ({
          src: script.src,
          tipo: script.type || 'text/javascript',
          async: script.async,
          defer: script.defer
        }));

      return {
        inline: scriptsInline,
        externos: scriptsExternos
      };
    });

    return JSON.stringify(scripts, null, 2);
  } catch (error) {
    log.warn(`Error al extraer JS: ${error.message}`);
    return '/* Error al extraer JavaScript */';
  }
};

/**
 * Extrae la estructura de secciones de la página
 * 
 * @async
 * @function extraerEstructura
 * @param {Object} pagina - Página de Puppeteer
 * @returns {Promise<Array>} Array con la estructura de secciones
 */
const extraerEstructura = async (pagina) => {
  try {
    const estructura = await pagina.evaluate(() => {
      const elementos = [];
      const selectores = ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'div'];
      
      document.querySelectorAll(selectores.join(', ')).forEach((el, index) => {
        // Solo elementos de primer nivel o con clases/IDs significativos
        if (el.parentElement?.tagName === 'BODY' || el.id || el.className) {
          elementos.push({
            etiqueta: el.tagName.toLowerCase(),
            id: el.id || null,
            clases: el.className ? el.className.split(' ') : [],
            texto: el.textContent?.trim().substring(0, 100) || '',
            hijos: el.children.length,
            atributos: Array.from(el.attributes)
              .filter(attr => !['class', 'id', 'style'].includes(attr.name))
              .map(attr => ({ nombre: attr.name, valor: attr.value }))
              .slice(0, 5) // Máximo 5 atributos
        });
        }
      });

      return elementos.slice(0, 50); // Máximo 50 elementos
    });

    return estructura;
  } catch (error) {
    log.warn(`Error al extraer estructura: ${error.message}`);
    return [];
  }
};

/**
 * Captura una captura de pantalla de la página
 * 
 * @async
 * @function capturarPantalla
 * @param {string} url - URL de la página
 * @param {Object} [opciones={}] - Opciones de captura
 * @returns {Promise<Buffer>} Buffer con la imagen PNG
 */
const capturarPantalla = async (url, opciones = {}) => {
  const {
    ancho = 1920,
    alto = 1080,
    pantallaCompleta = true,
    formato = 'png',
    calidad = 90
  } = opciones;

  let navegador = null;

  try {
    log.info(`Capturando pantalla de: ${url}`);
    
    navegador = await puppeteer.launch(CONFIGURACION_PUPPETEER);
    const pagina = await navegador.newPage();

    await pagina.setViewport({ width: ancho, height: alto });
    await pagina.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    const opcionesCaptura = {
      type: formato,
      fullPage: pantallaCompleta
    };

    if (formato === 'jpeg') {
      opcionesCaptura.quality = calidad;
    }

    const captura = await pagina.screenshot(opcionesCaptura);
    log.info(`Captura completada: ${url}`);
    
    return captura;
  } catch (error) {
    log.error(`Error al capturar pantalla de ${url}: ${error.message}`);
    throw error;
  } finally {
    if (navegador) {
      await navegador.close();
    }
  }
};

/**
 * Analiza el diseño y la paleta de colores de una página
 * 
 * @async
 * @function analizarDiseno
 * @param {string} url - URL de la página
 * @returns {Promise<Object>} Objeto con el análisis del diseño
 */
const analizarDiseno = async (url) => {
  let navegador = null;

  try {
    log.info(`Analizando diseño de: ${url}`);
    
    navegador = await puppeteer.launch(CONFIGURACION_PUPPETEER);
    const pagina = await navegador.newPage();

    await pagina.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    // Extraer paleta de colores
    const analisis = await pagina.evaluate(() => {
      // Función para convertir RGB a HEX
      const rgbAHex = (rgb) => {
        const match = rgb.match(/\d+/g);
        if (!match || match.length < 3) return null;
        return '#' + match.slice(0, 3).map(x => {
          const hex = parseInt(x).toString(16);
          return hex.length === 1 ? '0' + hex : hex;
        }).join('');
      };

      // Obtener colores computados
      const elementos = document.querySelectorAll('*');
      const colores = {
        fondo: new Set(),
        texto: new Set(),
        principal: new Set(),
        borde: new Set()
      };

      elementos.forEach(el => {
        const estilo = window.getComputedStyle(el);
        
        const colorFondo = estilo.backgroundColor;
        if (colorFondo && colorFondo !== 'rgba(0, 0, 0, 0)' && colorFondo !== 'transparent') {
          const hex = rgbAHex(colorFondo);
          if (hex) colores.fondo.add(hex);
        }

        const colorTexto = estilo.color;
        if (colorTexto) {
          const hex = rgbAHex(colorTexto);
          if (hex) colores.texto.add(hex);
        }

        const colorBorde = estilo.borderColor;
        if (colorBorde && colorBorde !== 'rgba(0, 0, 0, 0)' && colorBorde !== 'transparent') {
          const hex = rgbAHex(colorBorde);
          if (hex) colores.borde.add(hex);
        }
      });

      // Obtener fuentes
      const fuentes = new Set();
      elementos.forEach(el => {
        const familiaFuente = window.getComputedStyle(el).fontFamily;
        if (familiaFuente) {
          fuentes.add(familiaFuente.split(',')[0].trim().replace(/['"]/g, ''));
        }
      });

      return {
        paletaColores: {
          fondo: Array.from(colores.fondo).slice(0, 10),
          texto: Array.from(colores.texto).slice(0, 10),
          borde: Array.from(colores.borde).slice(0, 10)
        },
        fuentes: Array.from(fuentes).slice(0, 5),
        tamanoVentana: {
          ancho: window.innerWidth,
          alto: window.innerHeight
        }
      };
    });

    log.info(`Análisis completado: ${url}`);
    return analisis;
  } catch (error) {
    log.error(`Error al analizar diseño de ${url}: ${error.message}`);
    throw error;
  } finally {
    if (navegador) {
      await navegador.close();
    }
  }
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  extraerCodigoURL,
  extraerCSS,
  extraerJS,
  extraerEstructura,
  capturarPantalla,
  analizarDiseno
};
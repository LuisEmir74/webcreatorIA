/**
 * WebCreatorIA - Servicio Generador de Proyectos
 * 
 * Módulo 5: Compilador que genera archivos ZIP con el proyecto completo
 * incluyendo HTML, CSS, JS y assets.
 * 
 * @module servicios/generador
 * @author WebCreatorIA Team
 */

const archiver = require('archiver');
const fs = require('fs').promises;
const path = require('path');
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('Generador');

// =====================================================
// CONFIGURACIÓN
// =====================================================

const DIRECTORIO_PROYECTOS = process.env.RUTA_PROYECTOS || './proyectos_generados';

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Genera un proyecto web completo en formato ZIP
 * 
 * @async
 * @function generarProyectoZIP
 * @param {Object} configuracion - Configuración del proyecto
 * @returns {Promise<Object>} Información del proyecto generado
 */
const generarProyectoZIP = async (configuracion) => {
  try {
    const {
      nombreProyecto = 'mi-sitio-web',
      datosEmpresa = {},
      diseno = {},
      imagenes = [],
      contenidoIA = {}
    } = configuracion;

    log.info(`Generando proyecto: ${nombreProyecto}`);

    // Crear directorio de proyectos si no existe
    await fs.mkdir(DIRECTORIO_PROYECTOS, { recursive: true });

    // Nombre del archivo ZIP
    const nombreArchivo = `${nombreProyecto.replace(/[^a-z0-9]/gi, '-').toLowerCase()}_${Date.now()}.zip`;
    const rutaArchivo = path.join(DIRECTORIO_PROYECTOS, nombreArchivo);

    // Crear el archivo ZIP
    const archivo = fs.createWriteStream(rutaArchivo);
    const zip = archiver('zip', { zlib: { level: 9 } });

    return new Promise((resolver, rechazar) => {
      archivo.on('close', () => {
        log.info(`Proyecto generado: ${rutaArchivo} (${zip.pointer()} bytes)`);
        resolver({
          exito: true,
          nombreArchivo,
          rutaArchivo,
          tamano: zip.pointer(),
          fechaGeneracion: new Date().toISOString()
        });
      });

      zip.on('error', (error) => {
        log.error(`Error al generar ZIP: ${error.message}`);
        rechazar(error);
      });

      zip.pipe(archivo);

      // Agregar estructura de carpetas
      zip.directory('css/', false);
      zip.directory('js/', false);
      zip.directory('imagenes/', false);
      zip.directory('assets/', false);

      // Generar y agregar HTML principal
      const html = generarHTML(configuracion);
      zip.append(html, { name: 'index.html' });

      // Generar y agregar CSS
      const css = generarCSS(configuracion);
      zip.append(css, { name: 'css/estilos.css' });

      // Generar y agregar JS
      const js = generarJavaScript(configuracion);
      zip.append(js, { name: 'js/script.js' });

      // Agregar página de contacto si está configurada
      if (configuracion.incluirContacto !== false) {
        const htmlContacto = generarHTMLContacto(configuracion);
        zip.append(htmlContacto, { name: 'contacto.html' });
      }

      // Agregar README
      const readme = generarREADME(configuracion);
      zip.append(readme, { name: 'README.md' });

      // Finalizar ZIP
      zip.finalize();
    });
  } catch (error) {
    log.error(`Error al generar proyecto ZIP: ${error.message}`);
    throw new Error(`Error al generar proyecto: ${error.message}`);
  }
};

/**
 * Genera el HTML principal del sitio
 * 
 * @function generarHTML
 * @param {Object} configuracion - Configuración del proyecto
 * @returns {string} HTML generado
 */
const generarHTML = (configuracion) => {
  const { datosEmpresa = {}, diseno = {}, contenidoIA = {} } = configuracion;
  const nombreSitio = datosEmpresa.nombreComercial || datosEmpresa.nombre || 'Mi Sitio Web';

  return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${datosEmpresa.descripcion || ''}">
    <meta name="author" content="${datosEmpresa.nombre || ''}">
    <title>${nombreSitio}</title>
    <link rel="stylesheet" href="css/estilos.css">
    <!-- PUNTO DE EXPANSIÓN: Agregar fuentes de Google Fonts -->
    <!-- <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet"> -->
</head>
<body>
    <!-- Header -->
    <header class="header">
        <nav class="nav-container">
            <div class="logo">
                <a href="index.html">${nombreSitio}</a>
            </div>
            <ul class="nav-menu">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#servicios">Servicios</a></li>
                <li><a href="#nosotros">Nosotros</a></li>
                <li><a href="contacto.html">Contacto</a></li>
            </ul>
            <button class="nav-toggle" aria-label="Abrir menú">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    </header>

    <!-- Hero Section -->
    <section id="inicio" class="hero">
        <div class="hero-content">
            <h1>${contenidoIA.tituloHero || `Bienvenidos a ${nombreSitio}`}</h1>
            <p class="hero-subtitle">${contenidoIA.subtituloHero || datosEmpresa.descripcion || 'Creamos soluciones digitales innovadoras'}</p>
            <a href="contacto.html" class="btn btn-primary">Contáctanos</a>
        </div>
    </section>

    <!-- Servicios -->
    <section id="servicios" class="servicios">
        <div class="container">
            <h2 class="section-title">Nuestros Servicios</h2>
            <div class="servicios-grid">
                ${generarServiciosHTML(configuracion)}
            </div>
        </div>
    </section>

    <!-- Nosotros -->
    <section id="nosotros" class="nosotros">
        <div class="container">
            <h2 class="section-title">Sobre Nosotros</h2>
            <div class="nosotros-content">
                <div class="nosotros-texto">
                    <p>${contenidoIA.sobreNosotros || datosEmpresa.descripcion || 'Somos una empresa dedicada a ofrecer soluciones de calidad.'}</p>
                </div>
                ${datosEmpresa.valores ? `
                <div class="valores">
                    <h3>Nuestros Valores</h3>
                    <ul>
                        ${datosEmpresa.valores.map(valor => `<li>${valor}</li>`).join('')}
                    </ul>
                </div>` : ''}
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-info">
                    <h3>${nombreSitio}</h3>
                    <p>${datosEmpresa.descripcion || ''}</p>
                </div>
                <div class="footer-contacto">
                    <h4>Contacto</h4>
                    <p>${datosEmpresa.email || ''}</p>
                    <p>${datosEmpresa.telefono || ''}</p>
                </div>
                ${datosEmpresa.redesSociales ? `
                <div class="footer-redes">
                    <h4>Síguenos</h4>
                    ${generarRedesSocialesHTML(datosEmpresa.redesSociales)}
                </div>` : ''}
            </div>
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} ${nombreSitio}. Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>`;
};

/**
 * Genera el HTML de la página de contacto
 */
const generarHTMLContacto = (configuracion) => {
  const { datosEmpresa = {} } = configuracion;
  const nombreSitio = datosEmpresa.nombreComercial || datosEmpresa.nombre || 'Mi Sitio Web';

  return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contacto - ${nombreSitio}</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>
    <header class="header">
        <nav class="nav-container">
            <div class="logo">
                <a href="index.html">${nombreSitio}</a>
            </div>
            <ul class="nav-menu">
                <li><a href="index.html">Inicio</a></li>
                <li><a href="index.html#servicios">Servicios</a></li>
                <li><a href="index.html#nosotros">Nosotros</a></li>
                <li><a href="contacto.html" class="active">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <main class="contacto-page">
        <section class="container">
            <h1 class="page-title">Contacto</h1>
            <div class="contacto-content">
                <form class="formulario-contacto" action="#" method="POST">
                    <div class="form-group">
                        <label for="nombre">Nombre</label>
                        <input type="text" id="nombre" name="nombre" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="mensaje">Mensaje</label>
                        <textarea id="mensaje" name="mensaje" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Enviar Mensaje</button>
                </form>

                <div class="contacto-info">
                    <h3>Información de Contacto</h3>
                    <p><strong>Email:</strong> ${datosEmpresa.email || 'info@ejemplo.com'}</p>
                    <p><strong>Teléfono:</strong> ${datosEmpresa.telefono || '+00 000 000 000'}</p>
                    <p><strong>Dirección:</strong> ${datosEmpresa.direccion ? `${datosEmpresa.direccion.calle}, ${datosEmpresa.direccion.ciudad}` : 'Dirección no disponible'}</p>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; ${new Date().getFullYear()} ${nombreSitio}. Todos los derechos reservados.</p>
        </div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>`;
};

/**
 * Genera el CSS del sitio
 */
const generarCSS = (configuracion) => {
  const { diseno = {} } = configuracion;
  const { paletaColores = {}, tipografia = {} } = diseno;

  const colores = {
    primario: paletaColores.primario || '#3B82F6',
    secundario: paletaColores.secundario || '#10B981',
    fondo: paletaColores.fondo || '#FFFFFF',
    texto: paletaColores.texto || '#1F2937',
    acento: paletaColores.acento || '#F59E0B'
  };

  const fuentes = {
    principal: tipografia.fuentePrincipal || 'Inter, system-ui, sans-serif',
    titulos: tipografia.fuenteTitulos || tipografia.fuentePrincipal || 'Inter, system-ui, sans-serif'
  };

  return `/* Estilos generados por WebCreatorIA */

/* Variables CSS */
:root {
    --color-primario: ${colores.primario};
    --color-secundario: ${colores.secundario};
    --color-fondo: ${colores.fondo};
    --color-texto: ${colores.texto};
    --color-acento: ${colores.acento};
    --fuente-principal: ${fuentes.principal};
    --fuente-titulos: ${fuentes.titulos};
    --ancho-maximo: 1200px;
    --espaciado: 1rem;
}

/* Reset */
*, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: var(--fuente-principal);
    font-size: 16px;
    line-height: 1.6;
    color: var(--color-texto);
    background-color: var(--color-fondo);
}

/* Contenedores */
.container {
    max-width: var(--ancho-maximo);
    margin: 0 auto;
    padding: 0 var(--espaciado);
}

/* Header */
.header {
    background-color: var(--color-fondo);
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.nav-container {
    max-width: var(--ancho-maximo);
    margin: 0 auto;
    padding: 1rem var(--espaciado);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo a {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-primario);
    text-decoration: none;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    color: var(--color-texto);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
}

.nav-menu a:hover,
.nav-menu a.active {
    color: var(--color-primario);
}

.nav-toggle {
    display: none;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
}

.nav-toggle span {
    width: 25px;
    height: 3px;
    background-color: var(--color-texto);
    transition: 0.3s;
}

/* Hero Section */
.hero {
    background: linear-gradient(135deg, var(--color-primario), var(--color-secundario));
    color: white;
    padding: 6rem 1rem;
    text-align: center;
}

.hero-content h1 {
    font-family: var(--fuente-titulos);
    font-size: 3rem;
    margin-bottom: 1rem;
}

.hero-subtitle {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

/* Botones */
.btn {
    display: inline-block;
    padding: 0.75rem 2rem;
    border-radius: 0.5rem;
    text-decoration: none;
    font-weight: 600;
    transition: transform 0.3s, box-shadow 0.3s;
    border: none;
    cursor: pointer;
}

.btn-primary {
    background-color: var(--color-acento);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

/* Secciones */
.section-title {
    font-family: var(--fuente-titulos);
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: 3rem;
    color: var(--color-primario);
}

.servicios {
    padding: 5rem 0;
}

.servicios-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.servicio-card {
    background: white;
    padding: 2rem;
    border-radius: 1rem;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    text-align: center;
    transition: transform 0.3s;
}

.servicio-card:hover {
    transform: translateY(-5px);
}

.servicio-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

/* Nosotros */
.nosotros {
    padding: 5rem 0;
    background-color: #f9fafb;
}

.nosotros-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
}

/* Footer */
.footer {
    background-color: var(--color-texto);
    color: white;
    padding: 3rem 0 1rem;
}

.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
}

.footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255,255,255,0.1);
}

/* Formulario de contacto */
.formulario-contacto {
    max-width: 500px;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
}

.form-group input,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    font-family: inherit;
    font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--color-primario);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Responsive */
@media (max-width: 768px) {
    .nav-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background-color: var(--color-fondo);
        flex-direction: column;
        padding: 1rem;
        gap: 1rem;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .nav-menu.active {
        display: flex;
    }

    .nav-toggle {
        display: flex;
    }

    .hero-content h1 {
        font-size: 2rem;
    }

    .nosotros-content {
        grid-template-columns: 1fr;
    }
}

/* PUNTO DE EXPANSIÓN: Agregar más estilos personalizados aquí */
`;
};

/**
 * Genera el JavaScript del sitio
 */
const generarJavaScript = () => {
  return `/**
 * Script principal del sitio web
 * Generado por WebCreatorIA
 */

document.addEventListener('DOMContentLoaded', function() {
    // Menú responsive
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer click en un enlace
        navMenu.querySelectorAll('a').forEach(enlace => {
            enlace.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(ancla => {
        ancla.addEventListener('click', function(e) {
            e.preventDefault();
            const objetivo = document.querySelector(this.getAttribute('href'));
            if (objetivo) {
                objetivo.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Formulario de contacto (prevención de envío)
    const formulario = document.querySelector('.formulario-contacto');
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
            this.reset();
        });
    }

    console.log('Sitio web cargado correctamente - Generado por WebCreatorIA');
});

// PUNTO DE EXPANSIÓN: Agregar más funcionalidades JavaScript aquí
`;
};

/**
 * Genera HTML para la sección de servicios
 */
const generarServiciosHTML = (configuracion) => {
  const { contenidoIA = {} } = configuracion;
  const servicios = contenidoIA.servicios || [
    { titulo: 'Servicio 1', descripcion: 'Descripción del servicio', icono: '🚀' },
    { titulo: 'Servicio 2', descripcion: 'Descripción del servicio', icono: '💡' },
    { titulo: 'Servicio 3', descripcion: 'Descripción del servicio', icono: '⚡' }
  ];

  return servicios.map(servicio => `
    <div class="servicio-card">
        <div class="servicio-icon">${servicio.icono || '⭐'}</div>
        <h3>${servicio.titulo}</h3>
        <p>${servicio.descripcion}</p>
    </div>
  `).join('');
};

/**
 * Genera HTML para redes sociales
 */
const generarRedesSocialesHTML = (redes) => {
  const iconos = {
    facebook: '📘',
    instagram: '📷',
    twitter: '🐦',
    linkedin: '💼',
    youtube: '🎬',
    tiktok: '🎵'
  };

  return Object.entries(redes)
    .filter(([_, url]) => url)
    .map(([red, url]) => `
      <a href="${url}" target="_blank" rel="noopener noreferrer">
        ${iconos[red] || '🔗'} ${red.charAt(0).toUpperCase() + red.slice(1)}
      </a>
    `).join('');
};

/**
 * Genera README para el proyecto
 */
const generarREADME = (configuracion) => {
  const { datosEmpresa = {}, nombreProyecto = 'mi-sitio' } = configuracion;
  const nombre = datosEmpresa.nombreComercial || datosEmpresa.nombre || nombreProyecto;

  return `# ${nombre}

Sitio web generado automáticamente por **WebCreatorIA**.

## Estructura del Proyecto

\`\`\`
/
├── index.html          # Página principal
├── contacto.html       # Página de contacto
├── css/
│   └── estilos.css     # Hoja de estilos principal
├── js/
│   └── script.js       # JavaScript principal
├── imagenes/           # Carpeta para imágenes
└── assets/             # Otros recursos
\`\`\`

## Cómo Usar

1. Sube los archivos a tu servidor web
2. Personaliza el contenido según tus necesidades
3. Reemplaza las imágenes de ejemplo con las tuyas

## Personalización

- Edita \`css/estilos.css\` para cambiar colores y estilos
- Edita \`index.html\` para modificar el contenido
- Agrega tus propias imágenes en la carpeta \`imagenes/\`

## Tecnologías

- HTML5
- CSS3 (con variables CSS)
- JavaScript (vanilla)

---

*Generado el ${new Date().toLocaleDateString('es-ES')} por WebCreatorIA*
`;
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  generarProyectoZIP,
  generarHTML,
  generarCSS,
  generarJavaScript,
  generarREADME
};
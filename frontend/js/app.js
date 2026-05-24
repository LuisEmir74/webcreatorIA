/**
 * WebCreatorIA - Aplicación Frontend
 * 
 * JavaScript principal para la interfaz de usuario.
 * Maneja interacciones, formularios y comunicación con la API.
 * 
 * @author WebCreatorIA Team
 */

// =====================================================
// CONFIGURACIÓN
// =====================================================

const API_BASE_URL = process.env.API_URL || 'http://localhost:3000/api';

// =====================================================
// UTILIDADES
// =====================================================

/**
 * Muestra una notificación toast
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de notificación (success, error, info)
 */
function mostrarNotificacion(mensaje, tipo = 'info') {
  // Eliminar notificaciones previas
  const notificacionesPrevias = document.querySelectorAll('.notificacion');
  notificacionesPrevias.forEach(n => n.remove());

  const notificacion = document.createElement('div');
  notificacion.className = `notificacion notificacion-${tipo}`;
  notificacion.innerHTML = `
    <span class="notificacion-icon">${tipo === 'success' ? '✅' : tipo === 'error' ? '❌' : 'ℹ️'}</span>
    <span>${mensaje}</span>
    <button class="notificacion-cerrar" onclick="this.parentElement.remove()">×</button>
  `;

  // Estilos inline para la notificación
  notificacion.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background-color: ${tipo === 'success' ? '#10B981' : tipo === 'error' ? '#EF4444' : '#3B82F6'};
    color: white;
    border-radius: 0.5rem;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;

  const btnCerrar = notificacion.querySelector('.notificacion-cerrar');
  btnCerrar.style.cssText = 'background: none; border: none; color: white; font-size: 1.25rem; cursor: pointer; margin-left: 0.5rem;';

  document.body.appendChild(notificacion);

  // Auto-eliminar después de 5 segundos
  setTimeout(() => {
    if (notificacion.parentElement) {
      notificacion.remove();
    }
  }, 5000);
}

/**
 * Realiza una petición fetch con manejo de errores
 * @param {string} url - URL de la petición
 * @param {Object} opciones - Opciones de fetch
 * @returns {Promise<any>} Respuesta de la petición
 */
async function peticionFetch(url, opciones = {}) {
  try {
    const respuesta = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...opciones.headers
      },
      ...opciones
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.detalle || datos.mensaje || 'Error en la petición');
    }

    return datos;
  } catch (error) {
    console.error('Error en petición:', error);
    throw error;
  }
}

// =====================================================
// NAVEGACIÓN
// =====================================================

/**
 * Inicializa el menú responsive
 */
function inicializarMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace
    navMenu.querySelectorAll('a').forEach(enlace => {
      enlace.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }
}

/**
 * Inicializa el smooth scroll para enlaces internos
 */
function inicializarSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(ancla => {
    ancla.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const objetivo = document.querySelector(href);
      if (objetivo) {
        objetivo.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// =====================================================
// FORMULARIO DEMO
// =====================================================

/**
 * Maneja el envío del formulario de demo
 * @param {Event} e - Evento de submit
 */
async function manejarEnvioDemo(e) {
  e.preventDefault();

  const formulario = e.target;
  const boton = formulario.querySelector('button[type="submit"]');
  const resultado = document.getElementById('resultado-demo');

  // Obtener datos del formulario
  const datos = {
    nombreProyecto: formulario.nombre.value,
    datosEmpresa: {
      nombre: formulario.nombre.value,
      industria: formulario.industria.value,
      email: formulario.email.value,
      descripcion: formulario.descripcion.value
    },
    tipoSitio: formulario.tipoSitio.value,
    estilo: formulario.estilo.value
  };

  // Validaciones básicas
  if (!datos.nombreProyecto || !datos.datosEmpresa.industria || !datos.datosEmpresa.email) {
    mostrarNotificacion('Por favor completa todos los campos requeridos', 'error');
    return;
  }

  // Mostrar estado de carga
  boton.disabled = true;
  boton.innerHTML = '<span class="btn-icon">⏳</span> Generando...';
  resultado.style.display = 'block';
  resultado.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>🤖 La IA está generando tu sitio web...</p>
      <p style="color: #6B7280; font-size: 0.9rem; margin-top: 0.5rem;">Esto puede tomar unos segundos</p>
    </div>
  `;

  try {
    // Paso 1: Generar contenido con IA
    resultado.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <p>✨ Generando contenido con IA...</p>
      </div>
    `;

    const contenidoIA = await peticionFetch(`${API_BASE_URL}/ia-creativa/contenido-completo`, {
      method: 'POST',
      body: JSON.stringify(datos)
    });

    // Paso 2: Generar el proyecto ZIP
    resultado.innerHTML = `
      <div class="loading">
        <div class="spinner"></div>
        <p>📦 Empaquetando tu sitio web...</p>
      </div>
    `;

    const proyectoGenerado = await peticionFetch(`${API_BASE_URL}/generador/generar`, {
      method: 'POST',
      body: JSON.stringify({
        ...datos,
        contenidoIA: contenidoIA.datos
      })
    });

    // Mostrar éxito
    resultado.innerHTML = `
      <div class="exito">
        <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
        <h3 style="margin-bottom: 0.5rem;">¡Sitio web generado con éxito!</h3>
        <p style="color: #6B7280; margin-bottom: 1.5rem;">Tu proyecto está listo para descargar</p>
        <a href="${API_BASE_URL}/generador/descargar/${proyectoGenerado.datos.nombreArchivo}" 
           class="btn btn-primary" 
           download>
          📥 Descargar Proyecto
        </a>
      </div>
    `;

    mostrarNotificacion('¡Tu sitio web ha sido generado exitosamente!', 'success');

  } catch (error) {
    console.error('Error al generar proyecto:', error);
    
    // Mostrar error
    resultado.innerHTML = `
      <div class="error">
        <div style="font-size: 4rem; margin-bottom: 1rem;">😕</div>
        <h3 style="margin-bottom: 0.5rem;">Ocurrió un error</h3>
        <p style="color: #6B7280; margin-bottom: 1.5rem;">${error.message || 'No se pudo generar el sitio web'}</p>
        <button class="btn btn-primary" onclick="document.getElementById('resultado-demo').style.display='none'">
          Intentar de nuevo
        </button>
      </div>
    `;

    mostrarNotificacion('Error al generar el sitio web', 'error');
  } finally {
    boton.disabled = false;
    boton.innerHTML = '<span class="btn-icon">✨</span> Generar Sitio con IA';
  }
}

// =====================================================
// EFECTOS VISUALES
// =====================================================

/**
 * Efecto de aparición al hacer scroll
 */
function inicializarScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Animar tarjetas de módulos
  document.querySelectorAll('.modulo-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // Animar características
  document.querySelectorAll('.caracteristica').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
}

/**
 * Efecto de código tipewriter en el hero
 */
function inicializarTypewriter() {
  const codeElement = document.querySelector('.code-content');
  if (!codeElement) return;

  const code = codeElement.textContent;
  codeElement.textContent = '';
  
  let i = 0;
  function typeWriter() {
    if (i < code.length) {
      codeElement.textContent += code.charAt(i);
      i++;
      setTimeout(typeWriter, 30);
    }
  }

  // Iniciar cuando el elemento sea visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && i === 0) {
        typeWriter();
      }
    });
  });

  observer.observe(codeElement);
}

// =====================================================
// INICIALIZACIÓN
// =====================================================

/**
 * Función principal de inicialización
 */
function inicializarApp() {
  console.log('🚀 WebCreatorIA - Aplicación inicializada');

  // Inicializar componentes
  inicializarMenu();
  inicializarSmoothScroll();
  inicializarScrollAnimations();
  inicializarTypewriter();

  // Inicializar formulario de demo
  const formularioDemo = document.getElementById('formulario-demo');
  if (formularioDemo) {
    formularioDemo.addEventListener('submit', manejarEnvioDemo);
  }

  // Agregar estilos para notificaciones
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    .exito {
      text-align: center;
      padding: 2rem;
      background-color: #F0FDF4;
      border-radius: 0.75rem;
      border: 1px solid #10B981;
    }
    
    .error {
      text-align: center;
      padding: 2rem;
      background-color: #FEF2F2;
      border-radius: 0.75rem;
      border: 1px solid #EF4444;
    }
  `;
  document.head.appendChild(style);
}

// =====================================================
// EJECUTAR AL CARGAR DOM
// =====================================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializarApp);
} else {
  inicializarApp();
}

// PUNTO DE EXPANSIÓN: Agregar más funcionalidades JavaScript aquí
// - Integración con WebSocket para actualizaciones en tiempo real
// - Validación de formularios más robusta
// - Historial de proyectos generados
// - Exportación a diferentes formatos
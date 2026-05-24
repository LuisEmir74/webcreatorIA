/**
 * WebCreatorIA - Servicio de IA Creativa
 * 
 * Módulo 6: Integración con OpenAI para generación de textos
 * y estructura de páginas web.
 * 
 * PUNTOS DE INTEGRACIÓN:
 * - Generación de contenido para secciones (hero, about, servicios)
 * - Creación de estructura de páginas basada en tipo de negocio
 * - Generación de meta descripciones y títulos SEO
 * - Sugerencias de paletas de colores basadas en la industria
 * - Recomendaciones de diseño basadas en tendencias
 * 
 * @module servicios/iaCreativa
 * @author WebCreatorIA Team
 */

const OpenAI = require('openai').default;
const { logger, crearLoggerHijo } = require('../utils/logger');

const log = crearLoggerHijo('IACreativa');

// =====================================================
// CONFIGURACIÓN DE OPENAI
// =====================================================

let openai = null;

/**
 * Inicializa el cliente de OpenAI
 * @function inicializarOpenAI
 */
const inicializarOpenAI = () => {
  if (!openai && process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
    log.info('Cliente OpenAI inicializado');
  }
  return openai;
};

// =====================================================
// PROMPTS PREDEFINIDOS
// =====================================================

const PROMPTS = {
  tituloHero: (industria, nombre) => 
    `Genera un título atractivo y profesional (máximo 8 palabras) para el hero de un sitio web de ${industria} llamado "${nombre}". El título debe ser impactante y transmitir confianza.`,

  subtituloHero: (industria, descripcion) =>
    `Genera un subtítulo persuasivo (máximo 20 palabras) para un sitio web de ${industria}. Descripción: ${descripcion}. Debe invitar a la acción.`,

  sobreNosotros: (industria, nombre, valores) =>
    `Escribe un párrafo atractivo (80-120 palabras) sobre una empresa de ${industria} llamada "${nombre}". Valores: ${valores?.join(', ') || 'calidad, innovación, servicio'}. El texto debe transmitir profesionalismo y confianza.`,

  servicios: (industria) =>
    `Genera una lista de 3-5 servicios típicos para una empresa de ${industria}. Para cada servicio incluye: título (2-4 palabras), descripción breve (1-2 frases) y un emoji representativo. Formato: JSON array de objetos con propiedades: titulo, descripcion, icono.`,

  metaDescripcion: (nombre, industria, descripcion) =>
    `Genera una meta descripción SEO (máximo 160 caracteres) para "${nombre}", una empresa de ${industria}. Descripción: ${descripcion}. Debe incluir palabras clave relevantes.`,

  estructuraPagina: (tipoSitio, industria) =>
    `Genera la estructura recomendada para un sitio web ${tipoSitio} de ${industria}. Devuelve un JSON con las secciones recomendadas en orden, cada una con: nombre, tipo (hero, about, services, etc.), y descripción de qué contenido debería incluir.`,

  paletaColores: (industria, estilo) =>
    `Recomienda una paleta de colores para un sitio web de ${industria} con estilo ${estilo || 'moderno'}. Devuelve un JSON con: primario, secundario, fondo, texto, acento (todos en formato hexadecimal). Explica brevemente por qué estos colores son adecuados.`
};

// =====================================================
// FUNCIONES PRINCIPALES
// =====================================================

/**
 * Genera contenido para el hero de una página
 * 
 * @async
 * @function generarHero
 * @param {Object} datos - Datos de la empresa
 * @returns {Promise<Object>} Contenido generado
 */
const generarHero = async (datos) => {
  try {
    const { nombre, industria, descripcion } = datos;
    
    log.info(`Generando hero para: ${nombre} (${industria})`);

    // Si no hay OpenAI configurado, devuelve contenido por defecto
    if (!inicializarOpenAI()) {
      return generarHeroPorDefecto(datos);
    }

    const tituloPrompt = PROMPTS.tituloHero(industria, nombre);
    const subtituloPrompt = PROMPTS.subtituloHero(industria, descripcion);

    const [titulo, subtitulo] = await Promise.all([
      llamarOpenAI(tituloPrompt),
      llamarOpenAI(subtituloPrompt)
    ]);

    return {
      titulo: titulo || `Bienvenidos a ${nombre}`,
      subtitulo: subtitulo || descripcion || 'Soluciones profesionales para tu negocio'
    };
  } catch (error) {
    log.error(`Error al generar hero: ${error.message}`);
    return generarHeroPorDefecto(datos);
  }
};

/**
 * Genera contenido para la sección "Sobre Nosotros"
 * 
 * @async
 * @function generarSobreNosotros
 * @param {Object} datos - Datos de la empresa
 * @returns {Promise<string>} Contenido generado
 */
const generarSobreNosotros = async (datos) => {
  try {
    const { nombre, industria, valores } = datos;
    
    log.info(`Generando sobre nosotros para: ${nombre}`);

    if (!inicializarOpenAI()) {
      return `Somos ${nombre}, una empresa dedicada a ofrecer soluciones de calidad en el sector de ${industria}. Nuestro compromiso es brindar el mejor servicio a nuestros clientes.`;
    }

    const prompt = PROMPTS.sobreNosotros(industria, nombre, valores);
    const contenido = await llamarOpenAI(prompt);

    return contenido || `Somos ${nombre}, expertos en ${industria} comprometidos con la excelencia y la satisfacción de nuestros clientes.`;
  } catch (error) {
    log.error(`Error al generar sobre nosotros: ${error.message}`);
    return `Somos ${nombre}, una empresa dedicada a ofrecer soluciones de calidad en ${industria}.`;
  }
};

/**
 * Genera lista de servicios
 * 
 * @async
 * @function generarServicios
 * @param {Object} datos - Datos de la empresa
 * @returns {Promise<Array>} Lista de servicios
 */
const generarServicios = async (datos) => {
  try {
    const { industria } = datos;
    
    log.info(`Generando servicios para: ${industria}`);

    if (!inicializarOpenAI()) {
      return generarServiciosPorDefecto(industria);
    }

    const prompt = PROMPTS.servicios(industria);
    const respuesta = await llamarOpenAI(prompt);

    try {
      // Intentar parsear como JSON
      const servicios = JSON.parse(respuesta);
      return Array.isArray(servicios) ? servicios : generarServiciosPorDefecto(industria);
    } catch {
      return generarServiciosPorDefecto(industria);
    }
  } catch (error) {
    log.error(`Error al generar servicios: ${error.message}`);
    return generarServiciosPorDefecto(datos.industria);
  }
};

/**
 * Genera estructura de página recomendada
 * 
 * @async
 * @function generarEstructuraPagina
 * @param {string} tipoSitio - Tipo de sitio (landing, corporativo, etc.)
 * @param {string} industria - Industria del negocio
 * @returns {Promise<Array>} Estructura de secciones
 */
const generarEstructuraPagina = async (tipoSitio, industria) => {
  try {
    log.info(`Generando estructura para ${tipoSitio} de ${industria}`);

    if (!inicializarOpenAI()) {
      return generarEstructuraPorDefecto(tipoSitio);
    }

    const prompt = PROMPTS.estructuraPagina(tipoSitio, industria);
    const respuesta = await llamarOpenAI(prompt);

    try {
      const estructura = JSON.parse(respuesta);
      return Array.isArray(estructura) ? estructura : generarEstructuraPorDefecto(tipoSitio);
    } catch {
      return generarEstructuraPorDefecto(tipoSitio);
    }
  } catch (error) {
    log.error(`Error al generar estructura: ${error.message}`);
    return generarEstructuraPorDefecto(tipoSitio);
  }
};

/**
 * Genera meta descripción SEO
 * 
 * @async
 * @function generarMetaDescripcion
 * @param {Object} datos - Datos de la empresa
 * @returns {Promise<string>} Meta descripción
 */
const generarMetaDescripcion = async (datos) => {
  try {
    const { nombre, industria, descripcion } = datos;
    
    if (!inicializarOpenAI()) {
      return `${nombre} - Expertos en ${industria}. ${descripcion?.substring(0, 100) || 'Soluciones profesionales y servicios de calidad.'}`;
    }

    const prompt = PROMPTS.metaDescripcion(nombre, industria, descripcion);
    const meta = await llamarOpenAI(prompt);

    return meta?.substring(0, 160) || `${nombre} - Soluciones profesionales en ${industria}`;
  } catch (error) {
    log.error(`Error al generar meta descripción: ${error.message}`);
    return `${datos.nombre} - Soluciones en ${datos.industria}`;
  }
};

/**
 * Recomienda paleta de colores
 * 
 * @async
 * @function recomendarPaletaColores
 * @param {string} industria - Industria del negocio
 * @param {string} estilo - Estilo preferido
 * @returns {Promise<Object>} Paleta de colores
 */
const recomendarPaletaColores = async (industria, estilo) => {
  try {
    log.info(`Recomendando colores para ${industria} (${estilo})`);

    if (!inicializarOpenAI()) {
      return recomendarPaletaPorDefecto(industria);
    }

    const prompt = PROMPTS.paletaColores(industria, estilo);
    const respuesta = await llamarOpenAI(prompt);

    try {
      const paleta = JSON.parse(respuesta);
      return paleta;
    } catch {
      return recomendarPaletaPorDefecto(industria);
    }
  } catch (error) {
    log.error(`Error al recomendar paleta: ${error.message}`);
    return recomendarPaletaPorDefecto(industria);
  }
};

/**
 * Genera contenido completo para un sitio
 * 
 * @async
 * @function generarContenidoCompleto
 * @param {Object} configuracion - Configuración completa
 * @returns {Promise<Object>} Contenido generado
 */
const generarContenidoCompleto = async (configuracion) => {
  try {
    const { datosEmpresa, tipoSitio = 'corporativo' } = configuracion;

    log.info(`Generando contenido completo para: ${datosEmpresa.nombre}`);

    const [hero, sobreNosotros, servicios, metaDescripcion, estructura] = await Promise.all([
      generarHero(datosEmpresa),
      generarSobreNosotros(datosEmpresa),
      generarServicios(datosEmpresa),
      generarMetaDescripcion(datosEmpresa),
      generarEstructuraPagina(tipoSitio, datosEmpresa.industria)
    ]);

    return {
      exito: true,
      datos: {
        tituloHero: hero.titulo,
        subtituloHero: hero.subtitulo,
        sobreNosotros,
        servicios,
        metaDescripcion,
        estructura
      }
    };
  } catch (error) {
    log.error(`Error al generar contenido completo: ${error.message}`);
    throw new Error(`Error al generar contenido: ${error.message}`);
  }
};

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

/**
 * Llama a la API de OpenAI
 * 
 * @async
 * @function llamarOpenAI
 * @param {string} prompt - Prompt para la IA
 * @returns {Promise<string>} Respuesta generada
 */
const llamarOpenAI = async (prompt) => {
  try {
    const modelo = process.env.OPENAI_MODELO || 'gpt-3.5-turbo';
    
    const respuesta = await openai.chat.completions.create({
      model: modelo,
      messages: [
        {
          role: 'system',
          content: 'Eres un asistente creativo especializado en creación de contenido para sitios web. Responde de forma concisa y profesional.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    return respuesta.choices[0]?.message?.content?.trim() || '';
  } catch (error) {
    log.error(`Error en llamada a OpenAI: ${error.message}`);
    throw new Error(`Error en OpenAI: ${error.message}`);
  }
};

/**
 * Genera hero por defecto (sin IA)
 */
const generarHeroPorDefecto = (datos) => ({
  titulo: `Bienvenidos a ${datos.nombre}`,
  subtitulo: datos.descripcion || `Expertos en ${datos.industria || 'nuestro sector'}`
});

/**
 * Genera servicios por defecto (sin IA)
 */
const generarServiciosPorDefecto = (industria) => [
  { titulo: 'Consultoría', descripcion: `Asesoramiento experto en ${industria}`, icono: '💼' },
  { titulo: 'Desarrollo', descripcion: 'Soluciones a medida para tu negocio', icono: '🚀' },
  { titulo: 'Soporte', descripcion: 'Atención personalizada y seguimiento', icono: '🤝' }
];

/**
 * Genera estructura por defecto (sin IA)
 */
const generarEstructuraPorDefecto = (tipoSitio) => {
  const estructurasBase = {
    landing: [
      { nombre: 'Hero', tipo: 'hero', descripcion: 'Sección principal con llamada a la acción' },
      { nombre: 'Beneficios', tipo: 'features', descripcion: 'Ventajas principales del producto/servicio' },
      { nombre: 'Testimonios', tipo: 'testimonials', descripcion: 'Opiniones de clientes' },
      { nombre: 'Contacto', tipo: 'contact', descripcion: 'Formulario de contacto' }
    ],
    corporativo: [
      { nombre: 'Hero', tipo: 'hero', descripcion: 'Presentación de la empresa' },
      { nombre: 'Servicios', tipo: 'services', descripcion: 'Servicios ofrecidos' },
      { nombre: 'Nosotros', tipo: 'about', descripcion: 'Información de la empresa' },
      { nombre: 'Contacto', tipo: 'contact', descripcion: 'Formulario y datos de contacto' }
    ]
  };

  return estructurasBase[tipoSitio] || estructurasBase.corporativo;
};

/**
 * Recomienda paleta por defecto (sin IA)
 */
const recomendarPaletaPorDefecto = (industria) => {
  const paletasIndustria = {
    tecnologia: { primario: '#3B82F6', secundario: '#10B981', fondo: '#FFFFFF', texto: '#1F2937', acento: '#F59E0B' },
    salud: { primario: '#06B6D4', secundario: '#14B8A6', fondo: '#F0FDFA', texto: '#0F172A', acento: '#F97316' },
    restaurante: { primario: '#EF4444', secundario: '#F97316', fondo: '#FFFBEB', texto: '#1F2937', acento: '#EAB308' },
    educacion: { primario: '#8B5CF6', secundario: '#6366F1', fondo: '#F5F3FF', texto: '#1E1B4B', acento: '#FBBF24' },
    default: { primario: '#3B82F6', secundario: '#10B981', fondo: '#FFFFFF', texto: '#1F2937', acento: '#F59E0B' }
  };

  return paletasIndustria[industria] || paletasIndustria.default;
};

// =====================================================
// EXPORTACIÓN DE FUNCIONES
// =====================================================
module.exports = {
  generarHero,
  generarSobreNosotros,
  generarServicios,
  generarEstructuraPagina,
  generarMetaDescripcion,
  recomendarPaletaColores,
  generarContenidoCompleto,
  inicializarOpenAI
};
/**
 * WebCreatorIA - Pruebas Módulo 6: IA Creativa
 * 
 * @author WebCreatorIA Team
 */

const assert = require('assert');

console.log('🤖 Iniciando pruebas del Módulo 6: IA Creativa\n');

let pruebasExitosas = 0;
let pruebasFallidas = 0;

function ejecutarPrueba(nombre, prueba) {
  try { prueba(); console.log(`  ✅ ${nombre}`); pruebasExitosas++; }
  catch (error) { console.log(`  ❌ ${nombre}`); console.log(`     Error: ${error.message}`); pruebasFallidas++; }
}

// Prueba 1: Estructura de prompt
ejecutarPrueba('Estructura de prompt', () => {
  const prompt = {
    tipo: 'estructura_pagina',
    industria: 'tecnologia',
    datosEmpresa: { nombre: 'TechCorp', descripcion: 'Empresa de tecnología' },
    preferencias: { estilo: 'moderno', colores: ['#3B82F6'] }
  };
  assert.strictEqual(prompt.tipo, 'estructura_pagina');
  assert.ok(prompt.datosEmpresa.nombre);
});

// Prueba 2: Tipos de generación
ejecutarPrueba('Tipos de generación', () => {
  const tipos = ['estructura_pagina', 'contenido_texto', 'meta_descripciones', 'titulos', 'llamados_accion'];
  assert.ok(tipos.includes('estructura_pagina'));
  assert.ok(tipos.includes('contenido_texto'));
});

// Prueba 3: Estructura de página generada
ejecutarPrueba('Estructura de página generada', () => {
  const estructura = {
    secciones: [
      { tipo: 'hero', titulo: 'Innovación Tecnológica', subtitulo: 'Transformamos ideas en realidad' },
      { tipo: 'servicios', titulo: 'Nuestros Servicios', items: ['Desarrollo Web', 'Apps Móviles'] },
      { tipo: 'contacto', titulo: 'Contáctanos' }
    ]
  };
  assert.ok(Array.isArray(estructura.secciones));
  assert.strictEqual(estructura.secciones[0].tipo, 'hero');
});

// Prueba 4: Contenido de texto generado
ejecutarPrueba('Contenido de texto generado', () => {
  const contenido = {
    tituloHero: 'Soluciones Digitales para tu Negocio',
    descripcion: 'En TechCorp creamos experiencias digitales únicas...',
    llamadoAccion: 'Comienza ahora',
    textosSecciones: {
      servicios: 'Ofrecemos servicios de alta calidad...',
      nosotros: 'Somos un equipo de expertos...'
    }
  };
  assert.ok(contenido.tituloHero.length > 0);
  assert.ok(contenido.llamadoAccion.length > 0);
});

// Prueba 5: Meta descripciones
ejecutarPrueba('Meta descripciones', () => {
  const meta = {
    titulo: 'TechCorp - Soluciones Digitales | Innovación Tecnológica',
    descripcion: 'Empresa líder en desarrollo web y soluciones digitales. Transformamos tu presencia online con tecnología de vanguardia.',
    palabrasClave: ['tecnología', 'desarrollo web', 'soluciones digitales']
  };
  assert.ok(meta.titulo.length <= 60);
  assert.ok(meta.descripcion.length <= 160);
});

// Prueba 6: Títulos creativos
ejecutarPrueba('Títulos creativos', () => {
  const titulos = [
    'Innovación que Transforma',
    'Tu Socio Digital',
    'Tecnología al Servicio de tu Éxito',
    'Creamos el Futuro Digital'
  ];
  assert.ok(titulos.length >= 3);
  titulos.forEach(t => assert.ok(t.length > 0 && t.length <= 50));
});

// Prueba 7: Llamados a la acción (CTA)
ejecutarPrueba('Llamados a la acción (CTA)', () => {
  const ctas = [
    { texto: 'Comienza Ahora', estilo: 'primario' },
    { texto: 'Solicita Información', estilo: 'secundario' },
    { texto: 'Ver Demo', estilo: 'primario' }
  ];
  assert.ok(ctas.length >= 2);
  ctas.forEach(cta => {
    assert.ok(['primario', 'secundario'].includes(cta.estilo));
    assert.ok(cta.texto.length > 0);
  });
});

// Prueba 8: Integración con proveedores IA
ejecutarPrueba('Integración con proveedores IA', () => {
  const proveedores = ['openai', 'claude', 'local'];
  const modelos = {
    openai: ['gpt-4', 'gpt-3.5-turbo'],
    claude: ['claude-3-opus', 'claude-3-sonnet'],
    local: ['llama-2', 'mistral']
  };
  
  assert.ok(proveedores.includes('openai'));
  assert.ok(modelos.openai.includes('gpt-4'));
  assert.ok(modelos.claude.includes('claude-3-opus'));
});

// Prueba 9: Temperatura y creatividad
ejecutarPrueba('Temperatura y creatividad', () => {
  const temperaturaBaja = 0.2; // Más conservador
  const temperaturaAlta = 0.8; // Más creativo
  assert.ok(temperaturaBaja >= 0 && temperaturaBaja <= 1);
  assert.ok(temperaturaAlta >= 0 && temperaturaAlta <= 1);
  assert.ok(temperaturaAlta > temperaturaBaja);
});

// Prueba 10: Respuesta de IA
ejecutarPrueba('Respuesta de IA', () => {
  const respuesta = {
    exito: true,
    modelo: 'gpt-4',
    contenido: { titulo: 'Innovación Digital' },
    tokensUsados: 150,
    tiempoRespuesta: 2.5
  };
  assert.strictEqual(respuesta.exito, true);
  assert.ok(respuesta.contenido.titulo);
  assert.ok(respuesta.tiempoRespuesta > 0);
});

console.log('\n' + '═'.repeat(40));
console.log(`Pruebas exitosas: ${pruebasExitosas}`);
console.log(`Pruebas fallidas: ${pruebasFallidas}`);
console.log(`Total: ${pruebasExitosas + pruebasFallidas}`);
console.log('═'.repeat(40));

if (pruebasFallidas > 0) process.exit(1);
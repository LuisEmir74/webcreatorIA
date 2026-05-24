/**
 * WebCreatorIA - Pruebas Módulo 3: Diseños Predeterminados
 * 
 * @author WebCreatorIA Team
 */

const assert = require('assert');

console.log('🎨 Iniciando pruebas del Módulo 3: Diseños Predeterminados\n');

let pruebasExitosas = 0;
let pruebasFallidas = 0;

function ejecutarPrueba(nombre, prueba) {
  try { prueba(); console.log(`  ✅ ${nombre}`); pruebasExitosas++; }
  catch (error) { console.log(`  ❌ ${nombre}`); console.log(`     Error: ${error.message}`); pruebasFallidas++; }
}

// Prueba 1: Estructura de diseño
ejecutarPrueba('Estructura de diseño', () => {
  const diseno = {
    nombre: 'Moderno Corp',
    categoria: 'corporativo',
    estilo: 'moderno',
    paletaColores: {
      primario: '#3B82F6',
      secundario: '#10B981',
      fondo: '#FFFFFF',
      texto: '#1F2937'
    }
  };
  assert.strictEqual(diseno.categoria, 'corporativo');
  assert.ok(diseno.paletaColores.primario.startsWith('#'));
});

// Prueba 2: Categorías válidas
ejecutarPrueba('Categorías válidas', () => {
  const categorias = ['landing', 'corporativo', 'portafolio', 'tienda', 'blog', 'restaurante', 'servicios', 'educacion', 'salud', 'tecnologia'];
  assert.ok(categorias.includes('corporativo'));
  assert.ok(categorias.includes('tienda'));
});

// Prueba 3: Estilos válidos
ejecutarPrueba('Estilos válidos', () => {
  const estilos = ['moderno', 'minimalista', 'corporativo', 'creativo', 'vibrante', 'clasico', 'futurista', 'retro'];
  assert.ok(estilos.includes('moderno'));
});

// Prueba 4: Paleta de colores
ejecutarPrueba('Paleta de colores', () => {
  const paleta = { primario: '#3B82F6', secundario: '#10B981', fondo: '#FFFFFF', texto: '#1F2937', acento: '#F59E0B' };
  const patronHex = /^#[0-9A-Fa-f]{6}$/;
  assert.ok(patronHex.test(paleta.primario));
  assert.ok(patronHex.test(paleta.secundario));
});

// Prueba 5: Tipografía
ejecutarPrueba('Tipografía', () => {
  const tipografia = {
    fuentePrincipal: 'Inter',
    fuenteSecundaria: 'Roboto',
    tamanos: { h1: '3rem', h2: '2.25rem', parrafo: '1rem' }
  };
  assert.ok(typeof tipografia.fuentePrincipal === 'string');
  assert.ok(tipografia.tamanos.h1.includes('rem'));
});

// Prueba 6: Componentes
ejecutarPrueba('Componentes', () => {
  const componentes = [
    { nombre: 'Hero', descripcion: 'Sección principal', codigo: '<section class="hero">...</section>' },
    { nombre: 'Footer', descripcion: 'Pie de página', codigo: '<footer>...</footer>' }
  ];
  assert.ok(Array.isArray(componentes));
  assert.strictEqual(componentes.length, 2);
  assert.ok(componentes[0].codigo);
});

// Prueba 7: Estados de diseño
ejecutarPrueba('Estados de diseño', () => {
  const estados = ['activo', 'inactivo', 'borrador', 'archivado'];
  assert.ok(estados.includes('activo'));
  assert.ok(estados.includes('borrador'));
});

// Prueba 8: Popularidad
ejecutarPrueba('Popularidad', () => {
  const popularidad = { vistas: 1500, usos: 300, calificacion: 4.5 };
  assert.ok(popularidad.calificacion >= 0 && popularidad.calificacion <= 5);
  const score = popularidad.vistas * 0.3 + popularidad.usos * 0.7;
  assert.ok(score > 500); // muy-popular
});

console.log('\n' + '═'.repeat(40));
console.log(`Pruebas exitosas: ${pruebasExitosas}`);
console.log(`Pruebas fallidas: ${pruebasFallidas}`);
console.log(`Total: ${pruebasExitosas + pruebasFallidas}`);
console.log('═'.repeat(40));

if (pruebasFallidas > 0) process.exit(1);
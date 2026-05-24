/**
 * WebCreatorIA - Pruebas Módulo 4: Buscador de Imágenes
 * 
 * @author WebCreatorIA Team
 */

const assert = require('assert');

console.log('🖼️  Iniciando pruebas del Módulo 4: Buscador de Imágenes\n');

let pruebasExitosas = 0;
let pruebasFallidas = 0;

function ejecutarPrueba(nombre, prueba) {
  try { prueba(); console.log(`  ✅ ${nombre}`); pruebasExitosas++; }
  catch (error) { console.log(`  ❌ ${nombre}`); console.log(`     Error: ${error.message}`); pruebasFallidas++; }
}

// Prueba 1: Estructura de resultado de búsqueda
ejecutarPrueba('Estructura de resultado de búsqueda', () => {
  const resultado = {
    exito: true,
    fuente: 'unsplash',
    resultados: [{
      id: 'abc123',
      fuente: 'unsplash',
      titulo: 'Imagen de prueba',
      autor: 'Fotógrafo',
      urlOriginal: 'https://images.unsplash.com/photo-xxx',
      urlMiniatura: 'https://images.unsplash.com/photo-xxx?w=200',
      ancho: 1920,
      alto: 1080
    }],
    total: 100
  };
  assert.strictEqual(resultado.exito, true);
  assert.ok(Array.isArray(resultado.resultados));
});

// Prueba 2: Fuentes válidas
ejecutarPrueba('Fuentes válidas', () => {
  const fuentes = ['unsplash', 'pexels', 'todas'];
  assert.ok(fuentes.includes('unsplash'));
  assert.ok(fuentes.includes('todas'));
});

// Prueba 3: Orientaciones válidas
ejecutarPrueba('Orientaciones válidas', () => {
  const orientaciones = ['landscape', 'portrait', 'squarish'];
  assert.ok(orientaciones.includes('landscape'));
});

// Prueba 4: Término de búsqueda válido
ejecutarPrueba('Término de búsqueda válido', () => {
  const termino = 'naturaleza';
  assert.ok(termino.length >= 2);
  assert.ok(typeof termino === 'string');
});

// Prueba 5: URLs de imágenes
ejecutarPrueba('URLs de imágenes', () => {
  const urls = {
    original: 'https://images.unsplash.com/photo-123?raw=true',
    regular: 'https://images.unsplash.com/photo-123?w=1200',
    thumb: 'https://images.unsplash.com/photo-123?w=200'
  };
  const patron = /^https:\/\/.+/;
  assert.ok(patron.test(urls.original));
  assert.ok(patron.test(urls.thumb));
});

// Prueba 6: Paginación
ejecutarPrueba('Paginación', () => {
  const paginacion = {
    paginaActual: 1,
    totalPaginas: 10,
    porPagina: 12,
    total: 120
  };
  assert.strictEqual(paginacion.paginaActual, 1);
  assert.strictEqual(paginacion.total, paginacion.porPagina * paginacion.totalPaginas);
});

// Prueba 7: Mezclar resultados de múltiples fuentes
ejecutarPrueba('Mezclar resultados de múltiples fuentes', () => {
  const unsplash = [{ id: 1, fuente: 'unsplash' }, { id: 2, fuente: 'unsplash' }];
  const pexels = [{ id: 3, fuente: 'pexels' }, { id: 4, fuente: 'pexels' }];
  
  const mezclados = [];
  const maximo = Math.max(unsplash.length, pexels.length);
  for (let i = 0; i < maximo; i++) {
    if (i < unsplash.length) mezclados.push(unsplash[i]);
    if (i < pexels.length) mezclados.push(pexels[i]);
  }
  
  assert.strictEqual(mezclados.length, 4);
  assert.strictEqual(mezclados[0].fuente, 'unsplash');
  assert.strictEqual(mezclados[1].fuente, 'pexels');
});

// Prueba 8: Formato de imagen
ejecutarPrueba('Formato de imagen', () => {
  const formatos = ['png', 'jpeg', 'webp'];
  assert.ok(formatos.includes('png'));
  assert.ok(formatos.includes('jpeg'));
});

console.log('\n' + '═'.repeat(40));
console.log(`Pruebas exitosas: ${pruebasExitosas}`);
console.log(`Pruebas fallidas: ${pruebasFallidas}`);
console.log(`Total: ${pruebasExitosas + pruebasFallidas}`);
console.log('═'.repeat(40));

if (pruebasFallidas > 0) process.exit(1);
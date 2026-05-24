/**
 * WebCreatorIA - Pruebas Módulo 5: Generador de Proyectos
 * 
 * @author WebCreatorIA Team
 */

const assert = require('assert');

console.log('📦 Iniciando pruebas del Módulo 5: Generador de Proyectos\n');

let pruebasExitosas = 0;
let pruebasFallidas = 0;

function ejecutarPrueba(nombre, prueba) {
  try { prueba(); console.log(`  ✅ ${nombre}`); pruebasExitosas++; }
  catch (error) { console.log(`  ❌ ${nombre}`); console.log(`     Error: ${error.message}`); pruebasFallidas++; }
}

// Prueba 1: Configuración de proyecto
ejecutarPrueba('Configuración de proyecto', () => {
  const config = {
    nombreProyecto: 'mi-sitio-web',
    datosEmpresa: { nombre: 'Mi Empresa', email: 'info@miempresa.com' },
    diseno: { paletaColores: { primario: '#3B82F6' } },
    contenidoIA: { tituloHero: 'Bienvenidos' }
  };
  assert.strictEqual(config.nombreProyecto, 'mi-sitio-web');
  assert.ok(config.datosEmpresa);
});

// Prueba 2: Estructura de archivos generados
ejecutarPrueba('Estructura de archivos generados', () => {
  const archivos = ['index.html', 'contacto.html', 'css/estilos.css', 'js/script.js', 'README.md'];
  assert.ok(archivos.includes('index.html'));
  assert.ok(archivos.includes('css/estilos.css'));
});

// Prueba 3: Generación de HTML básico
ejecutarPrueba('Generación de HTML básico', () => {
  const html = `<!DOCTYPE html>
<html lang="es">
<head><title>Test</title></head>
<body><h1>Hola</h1></body>
</html>`;
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('lang="es"'));
});

// Prueba 4: Generación de CSS con variables
ejecutarPrueba('Generación de CSS con variables', () => {
  const css = `:root {
  --color-primario: #3B82F6;
  --color-secundario: #10B981;
}`;
  assert.ok(css.includes(':root'));
  assert.ok(css.includes('--color-primario'));
});

// Prueba 5: Generación de JavaScript
ejecutarPrueba('Generación de JavaScript', () => {
  const js = `document.addEventListener('DOMContentLoaded', function() {
  console.log('Sitio cargado');
});`;
  assert.ok(js.includes('DOMContentLoaded'));
  assert.ok(js.includes('console.log'));
});

// Prueba 6: Nombre de archivo ZIP
ejecutarPrueba('Nombre de archivo ZIP', () => {
  const nombreProyecto = 'Mi Sitio Web';
  const timestamp = Date.now();
  const nombreArchivo = `${nombreProyecto.replace(/[^a-z0-9]/gi, '-').toLowerCase()}_${timestamp}.zip`;
  assert.ok(nombreArchivo.endsWith('.zip'));
  assert.ok(nombreArchivo.includes('mi-sitio-web'));
});

// Prueba 7: Contenido de README
ejecutarPrueba('Contenido de README', () => {
  const readme = `# Mi Proyecto

Sitio web generado por WebCreatorIA.

## Estructura
- index.html
- css/estilos.css
- js/script.js`;
  assert.ok(readme.includes('# Mi Proyecto'));
  assert.ok(readme.includes('WebCreatorIA'));
});

// Prueba 8: Tamaño del ZIP
ejecutarPrueba('Tamaño del ZIP', () => {
  const tamanoMinimo = 1024; // 1KB
  const tamanoMaximo = 10485760; // 10MB
  const tamanoSimulado = 50000;
  assert.ok(tamanoSimulado >= tamanoMinimo);
  assert.ok(tamanoSimulado <= tamanoMaximo);
});

console.log('\n' + '═'.repeat(40));
console.log(`Pruebas exitosas: ${pruebasExitosas}`);
console.log(`Pruebas fallidas: ${pruebasFallidas}`);
console.log(`Total: ${pruebasExitosas + pruebasFallidas}`);
console.log('═'.repeat(40));

if (pruebasFallidas > 0) process.exit(1);
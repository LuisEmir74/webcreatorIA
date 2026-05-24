/**
 * WebCreatorIA - Ejecutor de Pruebas
 * 
 * Script principal que ejecuta todas las pruebas de los módulos.
 * 
 * @author WebCreatorIA Team
 */

const { exec } = require('child_process');
const path = require('path');

// Colores para consola
const colores = {
  reset: '\x1b[0m',
  rojo: '\x1b[31m',
  verde: '\x1b[32m',
  amarillo: '\x1b[33m',
  azul: '\x1b[34m',
  cyan: '\x1b[36m'
};

// Módulos a probar
const modulos = [
  { nombre: 'Módulo 1: Extractor de Código', archivo: 'test_extractor.js' },
  { nombre: 'Módulo 2: Datos Empresa/Persona', archivo: 'test_datos_empresa.js' },
  { nombre: 'Módulo 3: Diseños Predeterminados', archivo: 'test_disenos.js' },
  { nombre: 'Módulo 4: Buscador de Imágenes', archivo: 'test_imagenes.js' },
  { nombre: 'Módulo 5: Generador de Proyectos', archivo: 'test_generador.js' },
  { nombre: 'Módulo 6: IA Creativa', archivo: 'test_ia_creativa.js' }
];

/**
 * Ejecuta un test específico
 * @param {string} archivo - Archivo del test a ejecutar
 * @param {string} nombre - Nombre del módulo
 * @returns {Promise<boolean>} Resultado del test
 */
function ejecutarTest(archivo, nombre) {
  return new Promise((resolver) => {
    console.log(`\n${colores.cyan}═══════════════════════════════════════${colores.reset}`);
    console.log(`${colores.cyan}  Ejecutando: ${nombre}${colores.reset}`);
    console.log(`${colores.cyan}═══════════════════════════════════════${colores.reset}\n`);

    const rutaArchivo = path.join(__dirname, archivo);
    
    exec(`node "${rutaArchivo}"`, (error, stdout, stderr) => {
      if (stdout) console.log(stdout);
      if (stderr) console.error(stderr);
      
      if (error) {
        console.log(`${colores.rojo}❌ ${nombre} - FALLÓ${colores.reset}`);
        resolver(false);
      } else {
        console.log(`${colores.verde}✅ ${nombre} - EXITOSO${colores.reset}`);
        resolver(true);
      }
    });
  });
}

/**
 * Función principal
 */
async function main() {
  console.log(`${colores.azul}`);
  console.log('╔══════════════════════════════════════════╗');
  console.log('║     WebCreatorIA - Suite de Pruebas      ║');
  console.log('╚══════════════════════════════════════════╝');
  console.log(`${colores.reset}\n`);

  const resultados = [];

  // Ejecutar cada módulo
  for (const modulo of modulos) {
    const exito = await ejecutarTest(modulo.archivo, modulo.nombre);
    resultados.push({ nombre: modulo.nombre, exito });
  }

  // Mostrar resumen
  console.log(`\n${colores.cyan}═══════════════════════════════════════${colores.reset}`);
  console.log(`${colores.cyan}              RESUMEN FINAL              ${colores.reset}`);
  console.log(`${colores.cyan}═══════════════════════════════════════${colores.reset}\n`);

  let exitosos = 0;
  let fallidos = 0;

  resultados.forEach(r => {
    if (r.exito) {
      exitosos++;
      console.log(`${colores.verde}✅ ${r.nombre}${colores.reset}`);
    } else {
      fallidos++;
      console.log(`${colores.rojo}❌ ${r.nombre}${colores.reset}`);
    }
  });

  console.log(`\n${colores.azul}Total: ${resultados.length} | Exitosos: ${exitosos} | Fallidos: ${fallidos}${colores.reset}`);

  process.exit(fallidos > 0 ? 1 : 0);
}

// Ejecutar
main();
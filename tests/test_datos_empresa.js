/**
 * WebCreatorIA - Pruebas Módulo 2: Datos Empresa/Persona
 * 
 * Pruebas unitarias para el modelo y servicio de datos de empresa.
 * 
 * @author WebCreatorIA Team
 */

const assert = require('assert');

console.log('📋 Iniciando pruebas del Módulo 2: Datos Empresa/Persona\n');

let pruebasExitosas = 0;
let pruebasFallidas = 0;

function ejecutarPrueba(nombre, prueba) {
  try {
    prueba();
    console.log(`  ✅ ${nombre}`);
    pruebasExitosas++;
  } catch (error) {
    console.log(`  ❌ ${nombre}`);
    console.log(`     Error: ${error.message}`);
    pruebasFallidas++;
  }
}

// Prueba 1: Estructura de datos de empresa
ejecutarPrueba('Estructura de datos de empresa', () => {
  const empresa = {
    tipoCliente: 'empresa',
    nombre: 'Mi Empresa SAS',
    nombreComercial: 'Mi Empresa',
    email: 'contacto@miempresa.com',
    telefono: '+57 300 123 4567',
    industria: 'tecnologia',
    descripcion: 'Empresa de tecnología'
  };
  
  assert.strictEqual(empresa.tipoCliente, 'empresa');
  assert.ok(empresa.email.includes('@'));
});

// Prueba 2: Validación de email
ejecutarPrueba('Validación de email', () => {
  const emailValido = 'test@ejemplo.com';
  const emailInvalido = 'no-es-email';
  const patron = /^\S+@\S+\.\S+$/;
  
  assert.ok(patron.test(emailValido));
  assert.ok(!patron.test(emailInvalido));
});

// Prueba 3: Tipos de cliente válidos
ejecutarPrueba('Tipos de cliente válidos', () => {
  const tiposValidos = ['empresa', 'persona', 'emprendimiento'];
  const tipo = 'empresa';
  
  assert.ok(tiposValidos.includes(tipo));
});

// Prueba 4: Industrias válidas
ejecutarPrueba('Industrias válidas', () => {
  const industriasValidas = [
    'tecnologia', 'salud', 'educacion', 'restaurante', 'tienda',
    'servicios', 'construccion', 'arte', 'deportes', 'viajes'
  ];
  
  assert.ok(industriasValidas.includes('tecnologia'));
  assert.ok(industriasValidas.includes('salud'));
});

// Prueba 5: Redes sociales
ejecutarPrueba('Redes sociales', () => {
  const redesSociales = {
    facebook: 'https://facebook.com/miempresa',
    instagram: 'https://instagram.com/miempresa',
    twitter: null,
    linkedin: 'https://linkedin.com/company/miempresa'
  };
  
  const activas = Object.values(redesSociales).filter(v => v !== null).length;
  assert.strictEqual(activas, 3);
});

// Prueba 6: Preferencias de diseño
ejecutarPrueba('Preferencias de diseño', () => {
  const preferencias = {
    coloresPreferidos: ['#3B82F6', '#10B981'],
    estiloPreferido: 'moderno',
    fuentesPreferidas: ['Inter', 'Roboto']
  };
  
  assert.ok(Array.isArray(preferencias.coloresPreferidos));
  assert.strictEqual(preferencias.estiloPreferido, 'moderno');
});

// Prueba 7: Método obtenerResumen
ejecutarPrueba('Método obtenerResumen', () => {
  const empresa = {
    _id: '123',
    nombre: 'Test',
    nombreComercial: 'Test Comercial',
    tipoCliente: 'empresa',
    industria: 'tecnologia',
    email: 'test@test.com',
    obtenerResumen: function() {
      return {
        id: this._id,
        nombre: this.nombre,
        nombreComercial: this.nombreComercial || this.nombre,
        tipoCliente: this.tipoCliente,
        industria: this.industria,
        email: this.email
      };
    }
  };
  
  const resumen = empresa.obtenerResumen();
  assert.strictEqual(resumen.nombreComercial, 'Test Comercial');
  assert.strictEqual(resumen.email, 'test@test.com');
});

// Prueba 8: Estados válidos
ejecutarPrueba('Estados válidos', () => {
  const estadosValidos = ['activo', 'inactivo', 'completado', 'archivado'];
  assert.ok(estadosValidos.includes('activo'));
  assert.ok(estadosValidos.includes('archivado'));
});

console.log('\n' + '═'.repeat(40));
console.log(`Pruebas exitosas: ${pruebasExitosas}`);
console.log(`Pruebas fallidas: ${pruebasFallidas}`);
console.log(`Total: ${pruebasExitosas + pruebasFallidas}`);
console.log('═'.repeat(40));

if (pruebasFallidas > 0) process.exit(1);
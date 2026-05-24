# WebCreatorIA - Guía de Configuración

Esta guía explica cómo configurar y utilizar el sistema de configuración modular de WebCreatorIA.

## 📁 Estructura de Configuración

El sistema de configuración está centralizado en `/backend/configuracion/` e incluye:

### Archivos Base
- **`base.js`** - Configuración global (puerto, entorno, directorios, CORS, rate limiting)
- **`database.js`** - Conexión y opciones de MongoDB
- **`apis.js`** - Credenciales y endpoints de APIs externas (Unsplash, Pexels, OpenAI, Anthropic)

### Configuraciones por Módulo
- **`moduloExtractor.js`** - Puppeteer y scraping (selectores, timeouts, reglas)
- **`moduloCarga.js`** - Validación de esquemas, límites de archivos, multer
- **`moduloDiseños.js`** - Plantillas, paletas de colores, componentes
- **`moduloBuscador.js`** - Búsqueda de imágenes, filtros, cache
- **`moduloGeneracion.js`** - Compresión ZIP, estructura de proyectos, plantillas
- **`moduloIA.js`** - Proveedores de IA, prompts, parámetros de generación

### Índice Central
- **`index.js`** - Centraliza y exporta todas las configuraciones

## 🚀 Uso Básico

### 1. Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales reales
nano .env
```

### 2. Instalar Dependencias

```bash
# Desde la raíz del proyecto
npm run install:all
```

### 3. Iniciar la Aplicación

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

## 📖 Uso Programático

### Importar Configuración en tu Código

```javascript
// Importar configuración completa
const config = require('./backend/configuracion');

// Acceder a configuraciones específicas
console.log(config.base.puerto); // 5000
console.log(config.apis.unsplash.accessKey);
console.log(config.modulos.ia.openai.modelo);

// Validar toda la configuración
const validacion = config.validarTodo();
if (!validacion.valido) {
  console.error('Errores de configuración:', validacion.errores);
}
```

### Ejemplo: Usar Configuración en un Servicio

```javascript
const config = require('../configuracion');

class MiServicio {
  async procesar() {
    // Usar configuración del módulo extractor
    const timeout = config.modulos.extractor.puppeteer.timeout;
    
    // Usar configuración de IA
    const modelo = config.modulos.ia.openai.modelo;
    const temperatura = config.modulos.ia.openai.temperatura;
    
    // Usar configuración de directorios
    const outputDir = config.base.directorios.output;
  }
}
```

## 🔧 Personalización de Configuración

### Agregar Nueva Variable de Entorno

1. **Agregar a `.env.example`**:
```env
# Mi nueva variable
MI_NUEVA_VARIABLE=valor_por_defecto
```

2. **Usar en archivo de configuración**:
```javascript
// backend/configuracion/mi_config.js
const config = {
  miVariable: process.env.MI_NUEVA_VARIABLE || 'valor_por_defecto'
};
module.exports = config;
```

### Agregar Nuevo Módulo de Configuración

1. **Crear archivo** `backend/configuracion/moduloNuevo.js`:
```javascript
require('dotenv').config();

const configModuloNuevo = {
  // Tus configuraciones aquí
  opcion1: process.env.OPCION1 || 'default',
  
  validarConfiguracion() {
    // Lógica de validación
    return { valido: true, errores: [] };
  }
};

module.exports = configModuloNuevo;
```

2. **Registrar en** `backend/configuracion/index.js`:
```javascript
const moduloNuevo = require('./moduloNuevo');

const config = {
  // ... otras configuraciones
  modulos: {
    // ... otros módulos
    nuevo: moduloNuevo
  }
};
```

## 📊 Puntos de Expansión

Cada archivo de configuración incluye comentarios `PUNTO DE EXPANSIÓN` que indican dónde agregar funcionalidades futuras:

### Ejemplos de Expansión

**Módulo Extractor**:
- Agregar proxies para scraping
- Selectores específicos por industria
- Manejo de contenido dinámico avanzado

**Módulo IA**:
- Integrar Google Gemini, Cohere, Hugging Face
- Prompts personalizados por industria
- Cache distribuido con Redis

**Módulo Generación**:
- Más formatos de exportación (TAR.GZ, 7Z)
- Integración con servicios de hosting
- Generación de PWA

**Módulo Buscador**:
- Más fuentes de imágenes (Pixabay, Shutterstock)
- Filtros avanzados por color
- Integración con servicios de moderación

## 🔍 Validación de Configuración

El sistema incluye validación automática:

```javascript
const config = require('./backend/configuracion');

// Validar todo
const resultado = config.validarTodo();
console.log(resultado);
// {
//   valido: true/false,
//   database: { valido, errores, advertencias },
//   apis: { valido, errores, advertencias },
//   modulos: { ... }
// }
```

## 🛠️ Solución de Problemas

### La aplicación no inicia
1. Verificar que MongoDB esté corriendo
2. Revisar que el puerto no esté en uso
3. Ejecutar `config.validarTodo()` para ver errores

### APIs externas no funcionan
1. Verificar que las claves API estén configuradas en `.env`
2. Revisar que las URLs de las APIs sean correctas
3. Verificar límites de rate limiting

### Errores de configuración
1. Revisar que todas las variables en `.env` estén definidas
2. Verificar formato de URLs y credenciales
3. Ejecutar validación con `config.validarTodo()`

## 📚 Recursos Adicionales

- [Documentación Principal](./docs/README.md)
- [README del Proyecto](./README.md)
- [Variables de Entorno](./.env.example)

## 🤝 Contribución

Al agregar nuevas configuraciones:
1. Seguir el patrón existente de archivos
2. Incluir comentarios descriptivos en español
3. Marcar puntos de expansión con `PUNTO DE EXPANSIÓN`
4. Agregar validaciones apropiadas
5. Actualizar `index.js` para exportar la nueva configuración

---

**Nota**: Esta configuración está diseñada para ser flexible y escalable. Siempre consulta los comentarios en cada archivo para entender las opciones disponibles y los puntos de expansión futuros.
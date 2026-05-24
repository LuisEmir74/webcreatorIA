# WebCreatorIA - Guía de Módulos

Esta guía describe en detalle cada uno de los 6 módulos de la plataforma WebCreatorIA, su funcionamiento, uso y puntos de expansión.

---

## 📋 Índice

1. [Módulo 1: Extractor de Código](#módulo-1-extractor-de-código)
2. [Módulo 2: Carga de Datos Empresa/Persona](#módulo-2-carga-de-datos-empresapersona)
3. [Módulo 3: Diseños Predeterminados](#módulo-3-diseños-predeterminados)
4. [Módulo 4: Buscador de Imágenes](#módulo-4-buscador-de-imágenes)
5. [Módulo 5: Motor de Generación Automática](#módulo-5-motor-de-generación-automática)
6. [Módulo 6: IA Creativa](#módulo-6-ia-creativa)

---

## Módulo 1: Extractor de Código

### Descripción

El extractor de código utiliza Puppeteer para navegar a sitios web y extraer su HTML, CSS, estructura y metadatos. Permite analizar diseños existentes para usar como inspiración.

### Archivos Principales

```
backend/
├── servicios/extractor.js      # Lógica principal
├── controladores/extractor.js  # Manejo de peticiones
└── rutas/extractor.js          # Endpoints API
```

### Funciones Principales

#### `extraerCodigoURL(url, opciones)`

Extrae el código completo de una página web.

**Parámetros:**
- `url` (string): URL del sitio a extraer
- `opciones` (object): Configuración opcional
  - `incluirCSS` (boolean): Extraer estilos CSS
  - `incluirJS` (boolean): Extraer JavaScript
  - `esperarRenderizado` (boolean): Esperar carga completa
  - `tiempoEspera` (number): Timeout en milisegundos

**Retorna:**
```javascript
{
  exito: true,
  url: "https://ejemplo.com",
  html: "<!DOCTYPE html>...",
  css: "body { ... }",
  js: "...",
  metadatos: {
    titulo: "Título de la página",
    descripcion: "Descripción",
    palabrasClave: "palabras, clave",
    autor: "Autor"
  },
  estructura: [...],
  fechaExtraccion: "2024-01-15T10:30:00.000Z"
}
```

#### `analizarDiseno(url)`

Analiza la paleta de colores y fuentes de un sitio.

**Retorna:**
```javascript
{
  paletaColores: {
    fondo: ["#FFFFFF", "#F5F5F5"],
    texto: ["#333333"],
    borde: ["#DDDDDD"]
  },
  fuentes: ["Inter", "Arial"],
  tamanoVentana: { ancho: 1920, alto: 1080 }
}
```

#### `capturarPantalla(url, opciones)`

Toma una captura de pantalla del sitio.

### Ejemplo de Uso

```javascript
const extractor = require('./backend/servicios/extractor');

// Extraer código
const resultado = await extractor.extraerCodigoURL('https://ejemplo.com', {
  incluirCSS: true,
  esperarRenderizado: true
});

console.log(resultado.html);
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Implementar extracción de sitios con autenticación
// TODO: Agregar soporte para sitios SPA (Single Page Applications)
// TODO: Implementar extracción de sitios con infinite scroll
// TODO: Agregar análisis de accesibilidad (WCAG)
// TODO: Implementar detección de frameworks (React, Vue, Angular)
// TODO: Agregar extracción de sitemap y estructura de URLs
```

---

## Módulo 2: Carga de Datos Empresa/Persona

### Descripción

Gestiona el almacenamiento y recuperación de información de empresas o personas en MongoDB. Incluye validación y operaciones CRUD completas.

### Archivos Principales

```
backend/
├── modelos/DatosEmpresa.js     # Esquema MongoDB
├── servicios/datosEmpresa.js   # Lógica de negocio
├── controladores/datosEmpresa.js
└── rutas/datos_empresa.js
```

### Esquema de Datos

```javascript
{
  nombre: String,                    // Nombre de la empresa/persona
  industria: String,                 // Sector/industria
  email: String,                     // Email de contacto
  telefono: String,                  // Teléfono
  direccion: {
    calle: String,
    ciudad: String,
    pais: String,
    codigoPostal: String
  },
  descripcion: String,               // Descripción del negocio
  valores: [String],                 // Valores de la empresa
  redesSociales: {
    facebook: String,
    instagram: String,
    twitter: String,
    linkedin: String,
    youtube: String
  },
  preferenciasDiseno: {
    estilo: String,                  // moderno, minimalista, etc.
    coloresPreferidos: [String],
    fuentesPreferidas: [String]
  },
  fechaCreacion: Date,
  fechaActualizacion: Date
}
```

### Funciones Principales

#### `crearEmpresa(datos)`

Crea un nuevo registro de empresa.

**Parámetros:**
```javascript
{
  nombre: "Mi Empresa SAS",
  industria: "tecnologia",
  email: "contacto@miempresa.com",
  descripcion: "Empresa de tecnología"
}
```

#### `obtenerEmpresa(id)`

Obtiene una empresa por su ID.

#### `actualizarEmpresa(id, datos)`

Actualiza los datos de una empresa.

#### `eliminarEmpresa(id)`

Elimina una empresa.

### Ejemplo de Uso

```javascript
const datosEmpresa = require('./backend/servicios/datosEmpresa');

// Crear empresa
const empresa = await datosEmpresa.crearEmpresa({
  nombre: "TechCorp",
  industria: "tecnologia",
  email: "hola@techcorp.com",
  descripcion: "Soluciones tecnológicas"
});

// Obtener empresa
const empresaGuardada = await datosEmpresa.obtenerEmpresa(empresa._id);
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Implementar validación avanzada con express-validator
// TODO: Agregar autenticación JWT para proteger endpoints
// TODO: Implementar encriptación de datos sensibles
// TODO: Agregar historial de cambios (audit log)
// TODO: Implementar búsqueda avanzada con filtros
// TODO: Agregar subida de logo/imagen de perfil
// TODO: Implementar verificación de email
```

---

## Módulo 3: Diseños Predeterminados

### Descripción

Biblioteca de plantillas HTML/CSS predefinidas que sirven como base para la generación de sitios web.

### Archivos Principales

```
backend/
├── modelos/Diseno.js              # Esquema MongoDB
├── servicios/disenos.js            # Lógica de negocio
├── controladores/disenos.js
└── rutas/disenos.js
```

### Categorías de Plantillas

| Categoría | Descripción | Uso Típico |
|-----------|-------------|------------|
| `ecommerce` | Tienda online | Venta de productos |
| `portafolio` | Galería de trabajos | Freelancers, artistas |
| `blog` | Publicaciones | Blogs personales |
| `landing` | Página única | Campañas, productos |
| `servicios` | Empresa de servicios | Consultorías |

### Funciones Principales

#### `obtenerPlantilla(tipo)`

Obtiene una plantilla por categoría.

**Retorna:**
```javascript
{
  _id: "xyz",
  nombre: "Plantilla Moderna",
  categoria: "landing",
  estilo: "moderno",
  html: "<!DOCTYPE html>...",
  css: "body { ... }",
  js: "...",
  vistaPrevia: "url-imagen"
}
```

#### `listarPlantillas(filtros)`

Lista todas las plantillas con filtros opcionales.

#### `obtenerRecomendadas(industria)`

Recomienda plantillas basadas en la industria.

### Ejemplo de Uso

```javascript
const disenos = require('./backend/servicios/disenos');

// Obtener plantilla landing
const plantilla = await disenos.obtenerPlantilla('landing');

// Listar todas las plantillas modernas
const plantillas = await disenos.listarPlantillas({
  estilo: 'moderno'
});
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Agregar más plantillas (mínimo 5 por categoría)
// TODO: Implementar temas personalizados (dark mode, colores)
// TODO: Agregar animaciones CSS avanzadas
// TODO: Implementar previsualización en tiempo real
// TODO: Agregar plantillas por industria específica
// TODO: Implementar sistema de calificación de plantillas
// TODO: Agregar plantillas multi-idioma
```

---

## Módulo 4: Buscador de Imágenes

### Descripción

Integración con las APIs de Unsplash y Pexels para búsqueda y descarga de imágenes libres de derechos.

### Archivos Principales

```
backend/
├── servicios/imagenes.js           # Lógica de negocio
├── controladores/imagenes.js
└── rutas/imagenes.js
```

### APIs Soportadas

| API | Propósito | Configuración |
|-----|-----------|---------------|
| Unsplash | Búsqueda principal | `UNSPLASH_ACCESS_KEY` |
| Pexels | Alternativa | `PEXELS_API_KEY` |

### Funciones Principales

#### `buscarImagenes(termino, opciones)`

Busca imágenes por palabra clave.

**Parámetros:**
- `termino` (string): Palabra clave de búsqueda
- `opciones` (object):
  - `cantidad` (number): Número de imágenes (máx 50)
  - `orientacion` (string): `landscape`, `portrait`, `square`
  - `fuente` (string): `unsplash` o `pexels`

**Retorna:**
```javascript
{
  imagenes: [
    {
      id: "img123",
      url: "https://images.unsplash.com/photo-...",
      urlMiniatura: "https://images.unsplash.com/photo-...?w=200",
      ancho: 1920,
      alto: 1080,
      autor: "Nombre Autor",
      fuente: "unsplash"
    }
  ],
  total: 1000,
  pagina: 1
}
```

#### `obtenerImagenesAleatorias(cantidad)`

Obtiene imágenes aleatorias.

#### `descargarImagen(url, rutaDestino)`

Descarga y guarda una imagen localmente.

### Ejemplo de Uso

```javascript
const imagenes = require('./backend/servicios/imagenes');

// Buscar imágenes de tecnología
const resultados = await imagenes.buscarImagenes('tecnologia', {
  cantidad: 10,
  orientacion: 'landscape',
  fuente: 'unsplash'
});

console.log(resultados.imagenes);
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Implementar filtros avanzados (color, tamaño, categoría)
// TODO: Agregar caché inteligente de imágenes buscadas
// TODO: Implementar generación de imágenes con IA (DALL-E, Midjourney)
// TODO: Agregar optimización automática de imágenes (sharp)
// TODO: Implementar sistema de favoritos/colecciones
// TODO: Agregar búsqueda por imagen (reverse image search)
// TODO: Implementar CDN para servir imágenes
```

---

## Módulo 5: Motor de Generación Automática

### Descripción

Compilador que genera un proyecto web completo en formato ZIP, incluyendo HTML, CSS, JavaScript y estructura de carpetas.

### Archivos Principales

```
backend/
├── servicios/generador.js          # Lógica de generación
├── controladores/generador.js
└── rutas/generador.js
```

### Funciones Principales

#### `generarProyectoZIP(configuracion)`

Genera un archivo ZIP con el proyecto completo.

**Parámetros:**
```javascript
{
  nombreProyecto: "mi-sitio",
  datosEmpresa: { ... },
  diseno: { ... },
  imagenes: [...],
  contenidoIA: { ... }
}
```

**Retorna:**
```javascript
{
  exito: true,
  nombreArchivo: "mi-sitio_1234567890.zip",
  rutaArchivo: "./proyectos_generados/mi-sitio_1234567890.zip",
  tamano: 45678,
  fechaGeneracion: "2024-01-15T10:30:00.000Z"
}
```

#### `generarHTML(configuracion)`

Genera el HTML principal del sitio.

#### `generarCSS(configuracion)`

Genera la hoja de estilos CSS con variables personalizadas.

#### `generarJavaScript(configuracion)`

Genera el JavaScript para interacciones básicas.

### Estructura del Proyecto Generado

```
mi-sitio/
├── index.html              # Página principal
├── contacto.html           # Página de contacto
├── css/
│   └── estilos.css         # Hoja de estilos
├── js/
│   └── script.js           # JavaScript
├── imagenes/               # Carpeta para imágenes
├── assets/                 # Otros recursos
└── README.md               # Instrucciones
```

### Ejemplo de Uso

```javascript
const generador = require('./backend/servicios/generador');

const proyecto = await generador.generarProyectoZIP({
  nombreProyecto: "mi-empresa",
  datosEmpresa: {
    nombre: "Mi Empresa",
    industria: "tecnologia",
    email: "hola@miempresa.com"
  },
  diseno: {
    paletaColores: {
      primario: "#3B82F6",
      secundario: "#10B981"
    }
  },
  contenidoIA: {
    tituloHero: "Innovación Digital",
    servicios: [...]
  }
});

console.log(`Proyecto generado: ${proyecto.nombreArchivo}`);
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Implementar optimización de assets (minificación)
// TODO: Agregar compresión de imágenes automática
// TODO: Implementar generación de sitemap.xml
// TODO: Agregar generación de robots.txt
// TODO: Implementar múltiples páginas automáticas
// TODO: Agregar integración con Google Analytics
// TODO: Implementar generación de manifest.json (PWA)
// TODO: Agregar soporte para múltiples idiomas
```

---

## Módulo 6: IA Creativa

### Descripción

Integración con OpenAI (y alternativas como Anthropic Claude) para generar contenido textual y estructural de páginas web.

### Archivos Principales

```
backend/
├── servicios/iaCreativa.js         # Lógica de IA
├── controladores/iaCreativa.js
└── rutas/ia_creativa.js
```

### APIs Soportadas

| API | Propósito | Configuración |
|-----|-----------|---------------|
| OpenAI GPT | Principal | `OPENAI_API_KEY` |
| Anthropic Claude | Alternativa | `ANTHROPIC_API_KEY` |

### Funciones Principales

#### `generarHero(datos)`

Genera título y subtítulo para la sección hero.

**Parámetros:**
```javascript
{
  nombre: "Mi Empresa",
  industria: "tecnologia",
  descripcion: "Somos una empresa..."
}
```

**Retorna:**
```javascript
{
  titulo: "Innovación que Transforma tu Negocio",
  subtitulo: "Soluciones tecnológicas a medida..."
}
```

#### `generarSobreNosotros(datos)`

Genera contenido para la sección "Sobre Nosotros".

#### `generarServicios(datos)`

Genera lista de servicios basados en la industria.

#### `generarEstructuraPagina(tipoSitio, industria)`

Recomienda estructura de secciones.

#### `recomendarPaletaColores(industria, estilo)`

Sugiere paleta de colores basada en la industria.

#### `generarContenidoCompleto(configuracion)`

Genera todo el contenido de una vez.

### Ejemplo de Uso

```javascript
const iaCreativa = require('./backend/servicios/iaCreativa');

// Generar contenido completo
const contenido = await iaCreativa.generarContenidoCompleto({
  datosEmpresa: {
    nombre: "TechCorp",
    industria: "tecnologia",
    descripcion: "Empresa de software"
  },
  tipoSitio: "corporativo"
});

console.log(contenido.datos.tituloHero);
console.log(contenido.datos.servicios);
```

### Prompts Internos

El módulo utiliza prompts predefinidos para cada tipo de generación:

```javascript
const PROMPTS = {
  tituloHero: (industria, nombre) => 
    `Genera un título atractivo para un sitio web de ${industria}...`,
  
  servicios: (industria) =>
    `Genera una lista de servicios para ${industria}...`,
  
  // ... más prompts
};
```

### Puntos de Expansión (TODO)

```javascript
// TODO: Integrar con más modelos (Claude 3, Gemini, Llama)
// TODO: Implementar fine-tuning con datos específicos
// TODO: Agregar generación de contenido multi-idioma
// TODO: Implementar tonos personalizados (formal, casual, técnico)
// TODO: Agregar generación de meta tags SEO
// TODO: Implementar análisis de competencia con IA
// TODO: Agregar generación de contenido para redes sociales
// TODO: Implementar A/B testing de contenidos generados
```

---

## 🔗 Flujo de Trabajo entre Módulos

```
┌─────────────────┐     ┌─────────────────┐
│   Frontend      │────▶│  Datos Empresa  │
│   (index.html)  │     │   (Módulo 2)    │
└─────────────────┘     └────────┬────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
           ┌────────────┐ ┌────────────┐ ┌────────────┐
           │  Diseños   │ │  Imágenes  │ │ IA Creativa│
           │ (Módulo 3) │ │ (Módulo 4) │ │ (Módulo 6) │
           └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
                 │              │              │
                 └──────────────┼──────────────┘
                                │
                                ▼
                       ┌────────────────┐
                       │   Generador    │
                       │  (Módulo 5)    │
                       └────────┬───────┘
                                │
                                ▼
                       ┌────────────────┐
                       │   Archivo ZIP  │
                       │   Descargable  │
                       └────────────────┘
```

---

## 🧪 Ejecución de Pruebas

Cada módulo tiene su archivo de prueba correspondiente:

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar prueba de módulo específico
npm run test:modulo1   # Extractor
npm run test:modulo2   # Datos Empresa
npm run test:modulo3   # Diseños
npm run test:modulo4   # Imágenes
npm run test:modulo5   # Generador
npm run test:modulo6   # IA Creativa
```

---

*Guía de Módulos v1.0.0 - WebCreatorIA*
# WebCreatorIA - Documentación de API

Esta documentación describe todos los endpoints REST disponibles en la API de WebCreatorIA.

## 📋 Información General

- **URL Base**: `http://localhost:5000/api`
- **Versión**: 1.0.0
- **Formato**: JSON
- **Autenticación**: Opcional (según configuración)

---

## 🔗 Endpoints

### Endpoints Principales

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Información de la API |

---

## Módulo 1: Extractor de Código

### Extraer Código de URL

Extrae HTML, CSS y estructura de un sitio web.

```
POST /api/extractor/extraer
```

**Parámetros del Body:**
```json
{
  "url": "https://ejemplo.com",
  "opciones": {
    "incluirCSS": true,
    "incluirJS": false,
    "esperarRenderizado": true,
    "tiempoEspera": 30000
  }
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "url": "https://ejemplo.com",
    "html": "<!DOCTYPE html>...",
    "css": "body { ... }",
    "metadatos": {
      "titulo": "Ejemplo",
      "descripcion": "Sitio de ejemplo"
    },
    "estructura": []
  }
}
```

### Capturar Screenshot

Toma una captura de pantalla de un sitio web.

```
POST /api/extractor/capturar
```

**Parámetros del Body:**
```json
{
  "url": "https://ejemplo.com",
  "opciones": {
    "ancho": 1920,
    "alto": 1080,
    "pantallaCompleta": true,
    "formato": "png"
  }
}
```

**Respuesta:** Retorna la imagen en formato binario.

### Analizar Diseño

Analiza la paleta de colores y fuentes de un sitio.

```
POST /api/extractor/analizar
```

**Parámetros del Body:**
```json
{
  "url": "https://ejemplo.com"
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "paletaColores": {
      "fondo": ["#FFFFFF", "#F5F5F5"],
      "texto": ["#333333", "#666666"],
      "borde": ["#DDDDDD"]
    },
    "fuentes": ["Inter", "Arial"],
    "tamanoVentana": {
      "ancho": 1920,
      "alto": 1080
    }
  }
}
```

---

## Módulo 2: Datos Empresa/Persona

### Listar Empresas

```
GET /api/datos-empresa
```

**Parámetros Query:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| pagina | number | Número de página |
| limite | number | Elementos por página |

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "empresas": [...],
    "total": 10,
    "pagina": 1,
    "limite": 10
  }
}
```

### Obtener Empresa por ID

```
GET /api/datos-empresa/:id
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "_id": "abc123",
    "nombre": "Mi Empresa",
    "industria": "tecnologia",
    "email": "contacto@miempresa.com",
    "descripcion": "Descripción de la empresa"
  }
}
```

### Crear Empresa

```
POST /api/datos-empresa
```

**Body:**
```json
{
  "nombre": "Mi Empresa SAS",
  "industria": "tecnologia",
  "email": "contacto@miempresa.com",
  "telefono": "+57 300 123 4567",
  "direccion": {
    "calle": "Calle 123",
    "ciudad": "Bogotá",
    "pais": "Colombia"
  },
  "descripcion": "Somos una empresa de tecnología...",
  "redesSociales": {
    "facebook": "https://facebook.com/miempresa",
    "instagram": "https://instagram.com/miempresa"
  }
}
```

**Respuesta Exitosa (201):**
```json
{
  "exito": true,
  "mensaje": "Empresa creada exitosamente",
  "datos": {
    "_id": "abc123",
    "nombre": "Mi Empresa SAS",
    ...
  }
}
```

### Actualizar Empresa

```
PUT /api/datos-empresa/:id
```

**Body:** Mismo formato que crear empresa (solo campos a actualizar).

### Eliminar Empresa

```
DELETE /api/datos-empresa/:id
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "Empresa eliminada exitosamente"
}
```

---

## Módulo 3: Diseños Predeterminados

### Listar Diseños

```
GET /api/disenos
```

**Parámetros Query:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| categoria | string | Filtrar por categoría |
| estilo | string | Filtrar por estilo |

**Categorías disponibles:** `ecommerce`, `portafolio`, `blog`, `landing`, `servicios`

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "disenos": [
      {
        "_id": "xyz789",
        "nombre": "Plantilla Moderna",
        "categoria": "landing",
        "estilo": "moderno",
        "vistaPrevia": "url-de-imagen",
        "html": "<!DOCTYPE html>..."
      }
    ]
  }
}
```

### Obtener Diseño por ID

```
GET /api/disenos/:id
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "_id": "xyz789",
    "nombre": "Plantilla Moderna",
    "categoria": "landing",
    "estilo": "moderno",
    "html": "<!DOCTYPE html>...",
    "css": "body { ... }",
    "js": "..."
  }
}
```

### Obtener Diseños Recomendados

```
GET /api/disenos/recomendados?industria=tecnologia
```

**Parámetros Query:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| industria | string | Industria del negocio |
| estilo | string | Estilo preferido |

---

## Módulo 4: Buscador de Imágenes

### Buscar Imágenes

```
GET /api/imagenes/buscar?termino=naturaleza&cantidad=10
```

**Parámetros Query:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| termino | string | Palabra clave de búsqueda |
| cantidad | number | Número de imágenes (máx 50) |
| orientacion | string | `landscape`, `portrait`, `square` |
| fuente | string | `unsplash` o `pexels` |

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "imagenes": [
      {
        "id": "img123",
        "url": "https://images.unsplash.com/photo-...",
        "urlMiniatura": "https://images.unsplash.com/photo-...?w=200",
        "ancho": 1920,
        "alto": 1080,
        "autor": "Nombre del autor",
        "fuente": "unsplash"
      }
    ],
    "total": 1000,
    "pagina": 1
  }
}
```

### Obtener Imágenes Aleatorias

```
GET /api/imagenes/aleatorias?cantidad=5
```

**Parámetros Query:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| cantidad | number | Número de imágenes |
| categoria | string | Categoría opcional |

### Obtener Detalles de Imagen

```
GET /api/imagenes/:id
```

---

## Módulo 5: Motor de Generación Automática

### Generar Proyecto

```
POST /api/generador/generar
```

**Body:**
```json
{
  "nombreProyecto": "mi-sitio-web",
  "datosEmpresa": {
    "nombre": "Mi Empresa",
    "industria": "tecnologia",
    "email": "contacto@miempresa.com",
    "descripcion": "Descripción..."
  },
  "diseno": {
    "paletaColores": {
      "primario": "#3B82F6",
      "secundario": "#10B981"
    }
  },
  "contenidoIA": {
    "tituloHero": "Bienvenidos a Mi Empresa",
    "subtituloHero": "Soluciones innovadoras",
    "servicios": [...]
  }
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "Proyecto generado exitosamente",
  "datos": {
    "nombreArchivo": "mi-sitio-web_1234567890.zip",
    "rutaArchivo": "./proyectos_generados/mi-sitio-web_1234567890.zip",
    "tamano": 45678,
    "fechaGeneracion": "2024-01-15T10:30:00.000Z"
  }
}
```

### Descargar Proyecto

```
GET /api/generador/descargar/:archivo
```

**Respuesta:** Retorna el archivo ZIP para descarga.

---

## Módulo 6: IA Creativa

### Generar Contenido para Hero

```
POST /api/ia-creativa/hero
```

**Body:**
```json
{
  "nombre": "Mi Empresa",
  "industria": "tecnologia",
  "descripcion": "Somos una empresa de tecnología..."
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "titulo": "Innovación que Transforma tu Negocio",
    "subtitulo": "Soluciones tecnológicas a medida para impulsar tu empresa al siguiente nivel"
  }
}
```

### Generar Sección Sobre Nosotros

```
POST /api/ia-creativa/sobre-nosotros
```

**Body:**
```json
{
  "nombre": "Mi Empresa",
  "industria": "tecnologia",
  "valores": ["innovación", "calidad", "servicio"]
}
```

### Generar Lista de Servicios

```
POST /api/ia-creativa/servicios
```

**Body:**
```json
{
  "industria": "tecnologia"
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "servicios": [
      {
        "titulo": "Desarrollo Web",
        "descripcion": "Creamos sitios web modernos y responsivos",
        "icono": "🌐"
      },
      {
        "titulo": "Aplicaciones Móviles",
        "descripcion": "Desarrollo de apps para iOS y Android",
        "icono": "📱"
      }
    ]
  }
}
```

### Generar Estructura de Página

```
POST /api/ia-creativa/estructura
```

**Body:**
```json
{
  "tipoSitio": "landing",
  "industria": "tecnologia"
}
```

### Recomendar Paleta de Colores

```
POST /api/ia-creativa/colores
```

**Body:**
```json
{
  "industria": "tecnologia",
  "estilo": "moderno"
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "primario": "#3B82F6",
    "secundario": "#10B981",
    "fondo": "#FFFFFF",
    "texto": "#1F2937",
    "acento": "#F59E0B"
  }
}
```

### Generar Contenido Completo

```
POST /api/ia-creativa/contenido-completo
```

**Body:**
```json
{
  "datosEmpresa": {
    "nombre": "Mi Empresa",
    "industria": "tecnologia",
    "descripcion": "Somos una empresa..."
  },
  "tipoSitio": "corporativo"
}
```

**Respuesta Exitosa (200):**
```json
{
  "exito": true,
  "datos": {
    "tituloHero": "Innovación que Transforma",
    "subtituloHero": "Soluciones tecnológicas...",
    "sobreNosotros": "Somos una empresa...",
    "servicios": [...],
    "metaDescripcion": "Mi Empresa - Soluciones tecnológicas...",
    "estructura": [...]
  }
}
```

---

## 🚫 Códigos de Error

| Código | Descripción | Causas Comunes |
|--------|-------------|----------------|
| 200 | Éxito | Operación completada |
| 201 | Creado | Recurso creado exitosamente |
| 400 | Bad Request | Datos inválidos o faltantes |
| 404 | No Encontrado | Recurso no existe |
| 429 | Too Many Requests | Límite de tasa excedido |
| 500 | Error Interno | Error del servidor |

### Formato de Respuesta de Error

```json
{
  "error": true,
  "mensaje": "Descripción del error",
  "detalle": "Detalles adicionales (solo en desarrollo)"
}
```

---

## 🔒 Autenticación

Actualmente la API no requiere autenticación, pero se recomienda implementar JWT para producción.

**Headers opcionales:**
```
Authorization: Bearer <token_jwt>
```

---

## 📊 Rate Limiting

- **Límite**: 100 solicitudes por 15 minutos
- **Headers de respuesta:**
  - `X-RateLimit-Limit`: Límite máximo
  - `X-RateLimit-Remaining`: Solicitudes restantes
  - `X-RateLimit-Reset`: Tiempo de reseteo

---

## 🧪 Ejemplos de Uso

### Ejemplo con cURL

```bash
# Extraer código de un sitio
curl -X POST http://localhost:5000/api/extractor/extraer \
  -H "Content-Type: application/json" \
  -d '{"url": "https://ejemplo.com", "opciones": {"incluirCSS": true}}'

# Buscar imágenes
curl "http://localhost:5000/api/imagenes/buscar?termino=tecnologia&cantidad=5"

# Generar contenido con IA
curl -X POST http://localhost:5000/api/ia-creativa/hero \
  -H "Content-Type: application/json" \
  -d '{"nombre": "TechCorp", "industria": "tecnologia", "descripcion": "Empresa de software"}'
```

### Ejemplo con JavaScript (Fetch)

```javascript
// Generar proyecto completo
const respuesta = await fetch('http://localhost:5000/api/generador/generar', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nombreProyecto: 'mi-sitio',
    datosEmpresa: {
      nombre: 'Mi Empresa',
      industria: 'tecnologia',
      descripcion: 'Soluciones digitales'
    },
    contenidoIA: {
      tituloHero: 'Innovación Digital',
      subtituloHero: 'Transformamos ideas en realidad'
    }
  })
});

const datos = await respuesta.json();
console.log(datos);
```

---

*Documentación de API v1.0.0 - WebCreatorIA*
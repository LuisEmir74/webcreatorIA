# WebCreatorIA - Documentación Técnica

## 📋 Índice

1. [Descripción del Proyecto](#descripción-del-proyecto)
2. [Arquitectura](#arquitectura)
3. [Instalación](#instalación)
4. [Configuración](#configuración)
5. [Módulos](#módulos)
6. [API Reference](#api-reference)
7. [Ejecución de Pruebas](#ejecución-de-pruebas)
8. [Despliegue](#despliegue)
9. [Contribución](#contribución)

---

## Descripción del Proyecto

**WebCreatorIA** es una plataforma full-stack para la creación automática de páginas web utilizando Inteligencia Artificial. La plataforma combina 6 módulos principales que trabajan en conjunto para generar sitios web completos y personalizados.

### Características Principales

- 🤖 **Generación con IA**: Contenido automático usando OpenAI GPT
- 🎨 **Diseños Predeterminados**: Biblioteca de plantillas personalizables
- 🖼️ **Buscador de Imágenes**: Integración con Unsplash y Pexels
- 📦 **Exportación ZIP**: Descarga del proyecto completo listo para usar
- 🔍 **Extractor de Código**: Análisis de sitios web como inspiración
- 📱 **Responsive**: Diseños adaptados a todos los dispositivos

---

## Arquitectura

```
webcreatorIA/
├── frontend/               # Interfaz de usuario (HTML/CSS/JS)
│   ├── index.html
│   ├── css/
│   │   └── estilos.css
│   └── js/
│       └── app.js
├── backend/                # API REST (Node.js + Express)
│   ├── index.js           # Punto de entrada principal
│   ├── configuracion/
│   │   └── base_datos.js
│   ├── modelos/           # Esquemas MongoDB
│   ├── servicios/         # Lógica de negocio
│   ├── controladores/     # Manejo de peticiones
│   ├── rutas/             # Endpoints API
│   └── utils/             # Utilidades
├── docs/                  # Documentación
└── tests/                 # Pruebas unitarias
```

### Tecnologías Utilizadas

**Backend:**
- Node.js 18+
- Express.js 4.x
- MongoDB con Mongoose
- Puppeteer (web scraping)
- OpenAI API
- Archiver (generación ZIP)

**Frontend:**
- HTML5
- CSS3 (con variables CSS)
- JavaScript (ES6+)
- Fetch API

---

## Instalación

### Prerrequisitos

- Node.js 18 o superior
- MongoDB (local o Atlas)
- Git

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/webcreatorIA.git
cd webcreatorIA
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus credenciales
```

4. **Iniciar la base de datos**
```bash
# Si usas MongoDB local
mongod

# O configura MongoDB Atlas en .env
```

5. **Iniciar el servidor**
```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

6. **Acceder a la aplicación**
- API: http://localhost:3000/api
- Frontend: http://localhost:3000

---

## Configuración

### Variables de Entorno (.env)

```env
# Servidor
PUERTO=3000
NODO_ENTORNO=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/webcreatoria

# JWT
JWT_SECRETO=tu_secreto_jwt_muy_seguro
JWT_DURACION=24h

# OpenAI (Módulo 6)
OPENAI_API_KEY=tu_api_key_de_openai
OPENAI_MODELO=gpt-4

# Unsplash (Módulo 4)
UNSPLASH_ACCESS_KEY=tu_access_key

# Pexels (Módulo 4)
PEXELS_API_KEY=tu_api_key

# Archivos
RUTA_UPLOADS=./uploads
RUTA_PROYECTOS=./proyectos_generados
```

---

## Módulos

### Módulo 1: Extractor de Código

Scraper con Puppeteer que captura HTML/CSS de sitios web.

**Endpoints:**
- `POST /api/extractor/extraer` - Extraer código de una URL
- `POST /api/extractor/capturar` - Capturar screenshot
- `POST /api/extractor/analizar` - Analizar diseño y colores

**Ejemplo de uso:**
```javascript
fetch('/api/extractor/extraer', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    url: 'https://ejemplo.com',
    opciones: { incluirCSS: true }
  })
})
```

### Módulo 2: Carga de Datos Empresa/Persona

Formulario frontend + backend para almacenar información en MongoDB.

**Endpoints:**
- `GET /api/datos-empresa` - Listar empresas
- `GET /api/datos-empresa/:id` - Obtener empresa
- `POST /api/datos-empresa` - Crear empresa
- `PUT /api/datos-empresa/:id` - Actualizar empresa
- `DELETE /api/datos-empresa/:id` - Eliminar empresa

### Módulo 3: Diseños Predeterminados

Biblioteca de plantillas HTML/CSS reutilizables.

**Endpoints:**
- `GET /api/disenos` - Listar diseños
- `GET /api/disenos/:id` - Obtener diseño
- `GET /api/disenos/recomendados` - Diseños recomendados
- `POST /api/disenos` - Crear diseño

### Módulo 4: Buscador de Imágenes

Integración con APIs de Unsplash y Pexels.

**Endpoints:**
- `GET /api/imagenes/buscar?termino=naturaleza` - Buscar imágenes
- `GET /api/imagenes/aleatorias` - Imágenes aleatorias
- `GET /api/imagenes/:id` - Detalles de imagen

### Módulo 5: Motor de Generación Automática

Compilador que genera ZIP con proyecto completo.

**Endpoints:**
- `POST /api/generador/generar` - Generar proyecto
- `GET /api/generador/descargar/:archivo` - Descargar proyecto

### Módulo 6: IA Creativa

Integración con OpenAI para generar textos y estructura.

**Puntos de Integración:**
- Generación de contenido para secciones (hero, about, servicios)
- Creación de estructura de páginas basada en tipo de negocio
- Generación de meta descripciones y títulos SEO
- Sugerencias de paletas de colores basadas en la industria
- Recomendaciones de diseño basadas en tendencias

**Endpoints:**
- `POST /api/ia-creativa/hero` - Generar título/subtítulo
- `POST /api/ia-creativa/servicios` - Generar servicios
- `POST /api/ia-creativa/estructura` - Generar estructura
- `POST /api/ia-creativa/colores` - Recomendar colores
- `POST /api/ia-creativa/contenido-completo` - Generar todo

---

## API Reference

### Respuestas Estándar

**Éxito:**
```json
{
  "exito": true,
  "mensaje": "Operación exitosa",
  "datos": { ... }
}
```

**Error:**
```json
{
  "error": true,
  "mensaje": "Descripción del error",
  "detalle": "Detalles adicionales"
}
```

### Códigos de Estado

| Código | Descripción |
|--------|-------------|
| 200 | Éxito |
| 201 | Creado |
| 400 | Solicitud inválida |
| 404 | No encontrado |
| 500 | Error interno |

---

## Ejecución de Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar pruebas por módulo
```bash
npm run test:extractor    # Módulo 1
npm run test:datos        # Módulo 2
npm run test:disenos      # Módulo 3
npm run test:imagenes     # Módulo 4
npm run test:generador    # Módulo 5
npm run test:ia           # Módulo 6
```

---

## Despliegue

### Producción con Docker

```bash
# Construir imagen
docker build -t webcreatoria .

# Ejecutar contenedor
docker run -p 3000:3000 --env-file .env webcreatoria
```

### Variables para Producción

```env
NODO_ENTORNO=production
MONGODB_URI=mongodb+srv://...
```

---

## Contribución

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## Licencia

MIT License - ver archivo LICENSE para más detalles.

---

## Soporte

- Email: info@webcreatoria.com
- Documentación: https://docs.webcreatoria.com
- Issues: https://github.com/webcreatoria/issues

---

*Documentación generada para WebCreatorIA v1.0.0*
# WebCreatorIA - Plataforma de Creación de Páginas Web con IA

<div align="center">

![WebCreatorIA Logo](https://via.placeholder.com/200x200/3B82F6/FFFFFF?text=WC+IA)

**Crea sitios web profesionales en minutos con el poder de la Inteligencia Artificial**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-green.svg)](https://www.mongodb.com/)

[Documentación](./docs/README.md) • [Demo](#) • [Contribuir](#contribuir)

</div>

## 🚀 Características Principales

### 6 Módulos Principales

| Módulo | Descripción | Estado |
|--------|-------------|--------|
| 🔍 **Extractor de Código** | Scraper con Puppeteer que captura HTML/CSS de sitios web | ✅ Completado |
| 📋 **Datos Empresa/Persona** | Sistema de gestión de información del cliente | ✅ Completado |
| 🎨 **Diseños Predeterminados** | Biblioteca de plantillas HTML/CSS reutilizables | ✅ Completado |
| 🖼️ **Buscador de Imágenes** | Integración con APIs de Unsplash y Pexels | ✅ Completado |
| 📦 **Generador de Proyectos** | Compilador que genera ZIP con proyecto completo | ✅ Completado |
| 🤖 **IA Creativa** | Integración para generar textos y estructura de páginas | ✅ Completado |

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Puppeteer** - Automatización de navegador
- **Archiver** - Compresión de archivos ZIP

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Flexbox/Grid
- **JavaScript (ES6+)** - Interactividad
- **Diseño Responsivo** - Compatible con todos los dispositivos

### Herramientas de Desarrollo
- **ESLint** - Linter de código
- **Jest** - Framework de pruebas
- **Nodemon** - Reinicio automático del servidor

## 📦 Instalación Rápida

### Prerrequisitos
- Node.js 18+ instalado
- MongoDB ejecutándose localmente o en la nube
- Git instalado

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/webcreatoria.git
cd webcreatoria
```

2. **Instalar dependencias del backend**
```bash
cd backend
npm install
cd ..
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus credenciales
```

4. **Iniciar la aplicación**
```bash
# Desde la raíz del proyecto
npm run dev
```

5. **Acceder a la aplicación**
- Frontend: http://localhost:3000
- API: http://localhost:5000/api

## 📁 Estructura del Proyecto

```
webcreatorIA/
├── frontend/                    # Interfaz de usuario
│   ├── index.html              # Página principal
│   ├── css/
│   │   └── estilos.css         # Estilos globales
│   └── js/
│       └── app.js              # Lógica del frontend
│
├── backend/                     # API REST
│   ├── index.js                # Punto de entrada
│   ├── configuracion/
│   │   └── base_datos.js       # Configuración de MongoDB
│   ├── modelos/                # Esquemas de base de datos
│   │   ├── DatosEmpresa.js
│   │   └── Diseno.js
│   ├── servicios/              # Lógica de negocio
│   │   ├── extractor.js
│   │   ├── datosEmpresa.js
│   │   ├── disenos.js
│   │   ├── imagenes.js
│   │   ├── generador.js
│   │   └── iaCreativa.js
│   ├── controladores/          # Controladores de rutas
│   │   ├── extractor.js
│   │   ├── datosEmpresa.js
│   │   ├── disenos.js
│   │   ├── imagenes.js
│   │   ├── generador.js
│   │   └── iaCreativa.js
│   ├── rutas/                  # Definición de rutas API
│   │   ├── extractor.js
│   │   ├── datos_empresa.js
│   │   ├── disenos.js
│   │   ├── imagenes.js
│   │   ├── generador.js
│   │   └── ia_creativa.js
│   └── utils/
│       └── logger.js           # Sistema de logs
│
├── docs/                        # Documentación técnica
│   └── README.md               # Documentación completa
│
├── tests/                       # Scripts de prueba
│   ├── ejecutar_tests.js       # Script principal de pruebas
│   ├── test_extractor.js
│   ├── test_datos_empresa.js
│   ├── test_disenos.js
│   ├── test_imagenes.js
│   ├── test_generador.js
│   └── test_ia_creativa.js
│
├── .env.example                # Ejemplo de variables de entorno
├── package.json                # Dependencias del proyecto
└── README.md                   # Este archivo
```

## 🔌 Endpoints de la API

### Módulo 1: Extractor de Código
```
POST   /api/extractor/extraer       - Extraer código de una URL
GET    /api/extractor/historial     - Obtener historial de extracciones
```

### Módulo 2: Datos Empresa/Persona
```
POST   /api/datos-empresa           - Crear nuevo cliente
GET    /api/datos-empresa           - Listar todos los clientes
GET    /api/datos-empresa/:id       - Obtener cliente por ID
PUT    /api/datos-empresa/:id       - Actualizar cliente
DELETE /api/datos-empresa/:id       - Eliminar cliente
```

### Módulo 3: Diseños Predeterminados
```
GET    /api/diseno                  - Listar todos los diseños
GET    /api/diseno/:id              - Obtener diseño por ID
POST   /api/diseno                  - Crear nuevo diseño
PUT    /api/diseno/:id              - Actualizar diseño
DELETE /api/diseno/:id              - Eliminar diseño
GET    /api/diseno/categorias       - Listar categorías
```

### Módulo 4: Buscador de Imágenes
```
GET    /api/imagenes/buscar?q=...   - Buscar imágenes
GET    /api/imagenes/aleatorias     - Obtener imágenes aleatorias
```

### Módulo 5: Generador de Proyectos
```
POST   /api/generador/crear         - Generar proyecto completo
POST   /api/generador/vista-previa  - Vista previa del proyecto
GET    /api/generador/descargar/:id - Descargar proyecto ZIP
```

### Módulo 6: IA Creativa
```
POST   /api/ia/generar-texto        - Generar contenido de texto
POST   /api/ia/generar-estructura   - Generar estructura de página
POST   /api/ia/generar-meta         - Generar meta descripciones
POST   /api/ia/generar-ctas         - Generar llamados a la acción
```

## 🧪 Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas de un módulo específico
node tests/test_extractor.js
node tests/test_datos_empresa.js
node tests/test_disenos.js
node tests/test_imagenes.js
node tests/test_generador.js
node tests/test_ia_creativa.js
```

## 🌍 Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura:

```env
# Servidor
PUERTO=5000
FRONTEND_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/webcreatoria

# Unsplash API
UNSPLASH_ACCESS_KEY=tu_access_key
UNSPLASH_SECRET_KEY=tu_secret_key

# Pexels API
PEXELS_API_KEY=tu_api_key

# OpenAI API (para IA Creativa)
OPENAI_API_KEY=tu_api_key

# Configuración de IA
IA_PROVEEDOR=openai  # openai, claude, local
IA_MODELO=gpt-4
IA_TEMPERATURA=0.7
```

## 📚 Documentación

Para documentación detallada, consulta:
- [Documentación Técnica Completa](./docs/README.md)
- [Guía de Instalación](./docs/README.md#instalación)
- [Guía de Configuración](./docs/README.md#configuración)
- [API Reference](./docs/README.md#endpoints-de-la-api)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

- **Desarrollador Principal** - [Tu Nombre](https://github.com/tu-usuario)
- **Diseñador UI/UX** - [Nombre del Diseñador]
- **Arquitecto de Software** - [Nombre del Arquitecto]

## 🙏 Agradecimientos

- [Unsplash](https://unsplash.com/) por su API de imágenes gratuitas
- [Pexels](https://www.pexels.com/api/) por su API de imágenes
- [OpenAI](https://openai.com/) por sus modelos de IA
- La comunidad de MongoDB por su excelente documentación

## 📞 Contacto

- **Sitio Web**: [https://webcreatoria.com](https://webcreatoria.com)
- **Email**: contacto@webcreatoria.com
- **Twitter**: [@webcreatoria](https://twitter.com/webcreatoria)

---

<div align="center">

**Hecho con ❤️ por el equipo de WebCreatorIA**

⭐ Si te gusta este proyecto, ¡dale una estrella!

</div>
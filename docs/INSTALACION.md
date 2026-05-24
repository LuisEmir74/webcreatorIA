# WebCreatorIA - Guía de Instalación

Esta guía te ayudará a configurar y poner en funcionamiento la plataforma WebCreatorIA en tu entorno de desarrollo.

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalados los siguientes componentes:

### Software Requerido

| Componente | Versión Mínima | Descripción |
|------------|----------------|-------------|
| Node.js | 18.x | Entorno de ejecución JavaScript |
| npm | 9.x | Gestor de paquetes de Node.js |
| MongoDB | 6.x | Base de datos (local o MongoDB Atlas) |
| Git | 2.x | Sistema de control de versiones |

### Verificar Instalación

```bash
# Verificar Node.js
node --version

# Verificar npm
npm --version

# Verificar MongoDB (si es local)
mongod --version

# Verificar Git
git --version
```

---

## 🚀 Instalación Paso a Paso

### Paso 1: Clonar el Repositorio

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/webcreatoria.git

# Navegar al directorio del proyecto
cd webcreatoria
```

### Paso 2: Instalar Dependencias

```bash
# Instalar dependencias del proyecto raíz y backend
npm run install:all

# O instalar manualmente:
# 1. Dependencias del backend
cd backend
npm install

# 2. Volver al directorio raíz
cd ..
```

### Paso 3: Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar el archivo .env con tus credenciales
# Puedes usar cualquier editor de texto
code .env  # VS Code
# o
nano .env  # Terminal
```

#### Variables de Entorno Esenciales

```env
# Servidor
PUERTO=5000
NODE_ENV=development

# MongoDB (elige una opción)
# Opción 1: MongoDB Local
MONGODB_URI=mongodb://localhost:27017/webcreatoria

# Opción 2: MongoDB Atlas (nube)
# MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/webcreatoria

# OpenAI (para IA Creativa)
OPENAI_API_KEY=tu_api_key_de_openai
OPENAI_MODEL=gpt-3.5-turbo

# Unsplash (para buscador de imágenes)
UNSPLASH_ACCESS_KEY=tu_access_key

# Pexels (alternativa para imágenes)
PEXELS_API_KEY=tu_api_key
```

### Paso 4: Iniciar MongoDB (si usas MongoDB local)

```bash
# En Linux/Mac
sudo systemctl start mongod

# En Windows (ejecutar como servicio o manualmente)
# mongod --dbpath "C:\data\db"
```

### Paso 5: Iniciar el Servidor

```bash
# Modo desarrollo (con recarga automática)
npm run dev

# Modo producción
npm start
```

### Paso 6: Verificar Instalación

Abre tu navegador y visita:

- **API Backend**: http://localhost:5000/api/
- **Frontend**: http://localhost:3000 (si sirves el frontend)

Deberías ver una respuesta JSON con la información de la API:

```json
{
  "nombre": "WebCreatorIA API",
  "version": "1.0.0",
  "estado": "activo",
  "modulos": [...]
}
```

---

## 🔧 Configuración de Servicios Externos

### OpenAI API

1. Visita [OpenAI Platform](https://platform.openai.com/)
2. Inicia sesión o crea una cuenta
3. Ve a API Keys y genera una nueva clave
4. Copia la clave en tu archivo `.env`:

```env
OPENAI_API_KEY=sk-tu-clave-aqui
```

### Unsplash API

1. Visita [Unsplash Developers](https://unsplash.com/developers)
2. Regístrate como desarrollador
3. Crea una nueva aplicación
4. Copia el Access Key en tu `.env`:

```env
UNSPLASH_ACCESS_KEY=tu_access_key
```

### Pexels API

1. Visita [Pexels API](https://www.pexels.com/api/)
2. Regístrate y solicita una API Key
3. Copia la clave en tu `.env`:

```env
PEXELS_API_KEY=tu_api_key
```

---

## ✅ Verificación de Módulos

### Verificar Módulo 1: Extractor de Código

```bash
npm run test:modulo1
```

### Verificar Módulo 2: Datos Empresa

```bash
npm run test:modulo2
```

### Verificar Módulo 3: Diseños Predeterminados

```bash
npm run test:modulo3
```

### Verificar Módulo 4: Buscador de Imágenes

```bash
npm run test:modulo4
```

### Verificar Módulo 5: Generador de Proyectos

```bash
npm run test:modulo5
```

### Verificar Módulo 6: IA Creativa

```bash
npm run test:modulo6
```

---

## 🐛 Solución de Problemas Comunes

### Error: "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: MongoDB Connection Failed

```bash
# Verificar que MongoDB esté corriendo
# Linux/Mac
sudo systemctl status mongod

# Windows
# Verificar en Services.msc

# O usar MongoDB Atlas (nube)
```

### Error: Puppeteer no funciona

```bash
# En Linux, instalar dependencias de Chrome
sudo apt-get install -y \
    chromium-browser \
    libx11-xcb1 \
    libxcomposite1 \
    libxcursor1
```

### Error: Puerto ya en uso

```bash
# Cambiar puerto en .env
PUERTO=5001

# O matar proceso en el puerto
# Linux/Mac
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📁 Estructura del Proyecto

```
webcreatoria/
├── frontend/               # Interfaz de usuario
│   ├── index.html
│   ├── css/
│   │   └── estilos.css
│   ├── js/
│   │   └── app.js
│   └── extractor/          # Interfaz del extractor
├── backend/                # API REST
│   ├── index.js            # Punto de entrada
│   ├── configuracion/      # Archivos de configuración
│   ├── modelos/            # Esquemas MongoDB
│   ├── servicios/          # Lógica de negocio
│   ├── controladores/      # Manejo de peticiones
│   ├── rutas/              # Endpoints API
│   └── utils/              # Utilidades
├── docs/                   # Documentación
├── tests/                  # Pruebas unitarias
├── .env.example            # Ejemplo de variables
└── package.json            # Configuración del proyecto
```

---

## 🔄 Actualización del Proyecto

```bash
# Actualizar desde repositorio remoto
git pull origin main

# Reinstalar dependencias
npm run install:all

# Reiniciar servidor
npm run dev
```

---

## 📞 Soporte

Si encuentras problemas durante la instalación:

1. Revisa la documentación en `docs/README.md`
2. Verifica los logs de error en consola
3. Abre un issue en el repositorio de GitHub
4. Contacta al equipo de soporte

---

*Última actualización: Mayo 2024*
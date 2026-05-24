@echo off
REM =====================================================
REM Script de Inicio - WebCreatorIA
REM =====================================================
REM Este script inicia la aplicación WebCreatorIA
REM en sistemas Windows.
REM =====================================================

echo ==============================================
echo   WebCreatorIA - Plataforma de Creacion Web
echo ==============================================
echo.

REM Verificar que Node.js este instalado
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js no esta instalado
    echo Por favor instale Node.js desde https://nodejs.org/
    pause
    exit /b 1
)

REM Verificar que npm este instalado
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm no esta instalado
    echo npm se instala junto con Node.js
    pause
    exit /b 1
)

echo [1/4] Verificando dependencias... OK
echo.

REM Instalar dependencias del backend
echo [2/4] Instalando dependencias del backend...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Fallo la instalacion de dependencias del backend
    pause
    exit /b 1
)
cd ..
echo.

REM Instalar dependencias del frontend (si existe)
if exist "frontend" (
    echo [3/4] Instalando dependencias del frontend...
    cd frontend
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Fallo la instalacion de dependencias del frontend
        pause
        exit /b 1
    )
    cd ..
    echo.
) else (
    echo [3/4] Frontend no encontrado, saltando...
    echo.
)

REM Iniciar la aplicacion
echo [4/4] Iniciando servidor...
cd backend
call npm start

REM Mantener ventana abierta si hay error
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: El servidor fallo al iniciar
    pause
    exit /b 1
)
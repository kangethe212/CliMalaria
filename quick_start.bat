@echo off
echo ========================================
echo CliMalaria Quick Start
echo ========================================
echo.

REM Check if Docker is installed and running
echo Checking Docker installation...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not installed or not running!
    echo.
    echo Please install Docker Desktop from:
    echo https://www.docker.com/products/docker-desktop/
    echo.
    echo After installation, restart Docker Desktop and try again.
    pause
    exit /b 1
)

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo.
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo Docker is installed and running!
echo.

REM Navigate to project directory
cd /d "%~dp0v1_gcp_climalaria"

REM Check if docker-compose.yml exists
if not exist "docker-compose.yml" (
    echo ERROR: docker-compose.yml not found!
    echo Please ensure you're running this script from the project root.
    pause
    exit /b 1
)

echo ========================================
echo Starting CliMalaria Services
echo ========================================
echo.
echo This will start all services:
echo - Frontend (React): http://localhost:3000
echo - ML Service: http://localhost:8000
echo - Rasa Server: http://localhost:5005
echo - Rasa Actions: http://localhost:5055
echo.
echo Press Ctrl+C to stop all services
echo.

REM Start all services
docker-compose up --build

echo.
echo ========================================
echo Services stopped
echo ========================================
pause

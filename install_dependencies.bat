@echo off
echo ========================================
echo CliMalaria Dependencies Installation
echo ========================================
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    echo Recommended version: Node.js 18.x or 20.x LTS
    pause
    exit /b 1
)

REM Check if Python is installed
echo Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed!
    echo Please download and install Python from https://www.python.org/downloads/
    echo Recommended version: Python 3.9 or 3.10
    pause
    exit /b 1
)

REM Check if Docker is installed
echo Checking Docker installation...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: Docker is not installed!
    echo Please download and install Docker Desktop from https://www.docker.com/products/docker-desktop/
    echo Docker is required for running the full application.
    echo.
    echo Do you want to continue with frontend setup only? (y/n)
    set /p continue_setup=
    if /i not "%continue_setup%"=="y" (
        echo Installation cancelled.
        pause
        exit /b 1
    )
)

echo.
echo All required software is installed!
echo.
echo ========================================
echo Installing Frontend Dependencies
echo ========================================

REM Navigate to frontend directory and install dependencies
cd /d "%~dp0v1_gcp_climalaria\climalaria"
if not exist "package.json" (
    echo ERROR: package.json not found in frontend directory!
    echo Please ensure you're running this script from the project root.
    pause
    exit /b 1
)

echo Installing Node.js dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installing Backend Dependencies
echo ========================================

REM Install ML Service dependencies
echo Installing ML Service dependencies...
cd /d "%~dp0v1_gcp_climalaria\ml-service"
if exist "requirements.txt" (
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo WARNING: Failed to install ML service dependencies!
    )
) else (
    echo WARNING: requirements.txt not found for ML service!
)

REM Install Chatbot Service dependencies
echo Installing Chatbot Service dependencies...
cd /d "%~dp0v1_gcp_climalaria\chatbot-service"
if exist "requirements.txt" (
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo WARNING: Failed to install chatbot service dependencies!
    )
)

if exist "requirements-actions.txt" (
    pip install -r requirements-actions.txt
    if %errorlevel% neq 0 (
        echo WARNING: Failed to install actions dependencies!
    )
)

echo.
echo ========================================
echo Creating Environment Files
echo ========================================

REM Create frontend .env file
echo Creating frontend environment file...
cd /d "%~dp0v1_gcp_climalaria\climalaria"
if not exist ".env" (
    echo # Frontend Environment Variables > .env
    echo # Copy your Firebase configuration here >> .env
    echo VITE_FIREBASE_API_KEY=your_firebase_api_key >> .env
    echo VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com >> .env
    echo VITE_FIREBASE_PROJECT_ID=your_project_id >> .env
    echo VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com >> .env
    echo VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id >> .env
    echo VITE_FIREBASE_APP_ID=your_app_id >> .env
    echo VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id >> .env
    echo VITE_RASA_API_URL=http://localhost:5005 >> .env
    echo VITE_GOOGLE_TRANSLATION_API_KEY=your_translation_api_key >> .env
    echo VITE_GOOGLE_TTS_API_KEY=your_tts_api_key >> .env
    echo Created .env file in frontend directory
    echo Please update it with your actual Firebase configuration!
) else (
    echo .env file already exists in frontend directory
)

REM Create root .env file for Docker
echo Creating Docker environment file...
cd /d "%~dp0v1_gcp_climalaria"
if not exist ".env" (
    echo # Docker Environment Variables > .env
    echo ML_SERVICE_URL=http://ml-service:5000 >> .env
    echo RASA_API_URL=http://rasa-server:5005 >> .env
    echo Created .env file in root directory
) else (
    echo .env file already exists in root directory
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Set up your Firebase project and update the .env file
echo 2. Run the application with: docker-compose up --build
echo 3. Or run locally following the SETUP_GUIDE.md
echo.
echo For detailed instructions, see SETUP_GUIDE.md
echo.
pause

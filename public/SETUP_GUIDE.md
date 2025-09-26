# CliMalaria Setup Guide

This guide will help you set up and run the CliMalaria project on your local machine.

## Prerequisites

### 1. System Requirements
- **Operating System**: Windows 10/11, macOS, or Linux
- **RAM**: Minimum 8GB (16GB recommended)
- **Storage**: At least 5GB free space
- **Internet Connection**: Required for downloading dependencies

### 2. Required Software

#### Docker & Docker Compose
- **Docker Desktop**: Download from [docker.com](https://www.docker.com/products/docker-desktop/)
- **Docker Compose**: Usually included with Docker Desktop
- **Minimum Version**: Docker 20.10+, Docker Compose 2.0+

#### Node.js & npm
- **Node.js**: Download from [nodejs.org](https://nodejs.org/)
- **Recommended Version**: Node.js 18.x or 20.x LTS
- **npm**: Included with Node.js

#### Python
- **Python**: Download from [python.org](https://www.python.org/downloads/)
- **Recommended Version**: Python 3.9 or 3.10
- **pip**: Included with Python

#### Git
- **Git**: Download from [git-scm.com](https://git-scm.com/downloads)

## Installation Steps

### Step 1: Install Docker Desktop

1. Go to [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/)
2. Download Docker Desktop for your operating system
3. Run the installer and follow the setup wizard
4. Restart your computer if prompted
5. Verify installation:
   ```bash
   docker --version
   docker-compose --version
   ```

### Step 2: Install Node.js

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (recommended)
3. Run the installer and follow the setup wizard
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 3: Install Python

1. Go to [python.org/downloads](https://www.python.org/downloads/)
2. Download Python 3.9 or 3.10
3. Run the installer
4. **Important**: Check "Add Python to PATH" during installation
5. Verify installation:
   ```bash
   python --version
   pip --version
   ```

### Step 4: Install Git

1. Go to [git-scm.com/downloads](https://git-scm.com/downloads)
2. Download Git for your operating system
3. Run the installer with default settings
4. Verify installation:
   ```bash
   git --version
   ```

## Project Setup

### Step 5: Clone and Navigate to Project

```bash
# Navigate to your project directory
cd C:\Users\Benson\climalaria

# If you need to clone from a repository:
# git clone <your-repository-url>
# cd climalaria
```

### Step 6: Environment Configuration

Create the following environment files:

#### Frontend Environment (.env)
Create `v1_gcp_climalaria/climalaria/.env`:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_RASA_API_URL=http://localhost:5005
VITE_GOOGLE_TRANSLATION_API_KEY=your_translation_api_key
VITE_GOOGLE_TTS_API_KEY=your_tts_api_key
```

#### Docker Environment (.env)
Create `v1_gcp_climalaria/.env`:
```env
ML_SERVICE_URL=http://ml-service:5000
RASA_API_URL=http://rasa-server:5005
```

### Step 7: Install Dependencies

#### Frontend Dependencies
```bash
cd v1_gcp_climalaria/climalaria
npm install
```

#### Backend Dependencies (if running locally)
```bash
cd v1_gcp_climalaria/ml-service
pip install -r requirements.txt

cd ../chatbot-service
pip install -r requirements.txt
pip install -r requirements-actions.txt
```

## Firebase Setup

### Step 8: Create Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "climalaria"
4. Enable Google Analytics (optional)
5. Create project

### Step 9: Configure Firebase Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable:
   - Email/Password
   - Google
   - Microsoft (if needed)
5. Configure OAuth consent screen if needed

### Step 10: Get Firebase Configuration

1. Go to "Project Settings" (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" → Web app
4. Register app with name "climalaria-web"
5. Copy the config object and update your `.env` file

## Running the Application

### Option 1: Docker Compose (Recommended)

```bash
cd v1_gcp_climalaria
docker-compose up --build
```

This will start all services:
- Frontend: http://localhost:3000
- Rasa Server: http://localhost:5005
- ML Service: http://localhost:8000

### Option 2: Local Development

#### Terminal 1: ML Service
```bash
cd v1_gcp_climalaria/ml-service
python app.py
```

#### Terminal 2: Rasa Actions Server
```bash
cd v1_gcp_climalaria/chatbot-service
python -m rasa_sdk --actions actions --port 5055
```

#### Terminal 3: Rasa Server
```bash
cd v1_gcp_climalaria/chatbot-service
rasa run --enable-api --cors "*" --debug --port 5005
```

#### Terminal 4: Frontend
```bash
cd v1_gcp_climalaria/climalaria
npm run dev
```

## Verification

1. **Frontend**: Open http://localhost:3000
2. **Rasa API**: Test with http://localhost:5005/health
3. **ML Service**: Test with http://localhost:8000/health

## Troubleshooting

### Common Issues

1. **Docker not starting**: Ensure virtualization is enabled in BIOS
2. **Port conflicts**: Change ports in docker-compose.yml if needed
3. **Firebase errors**: Verify API keys and project configuration
4. **Python dependencies**: Use virtual environment if needed

### Getting Help

- Check Docker logs: `docker-compose logs [service-name]`
- Verify environment variables are set correctly
- Ensure all services are running on correct ports

## Next Steps

After setup:
1. Train the Rasa model: `rasa train` (in chatbot-service directory)
2. Test the chatbot with sample queries
3. Verify ML predictions are working
4. Set up production deployment if needed

---

**Note**: This setup guide assumes you're running on Windows. Adjust paths and commands for macOS/Linux as needed.

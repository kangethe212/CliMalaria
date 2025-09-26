# Malaria Prediction System

This project consists of a React frontend, Rasa chatbot, and a scikit-learn ML model to predict malaria risk.

## Project Structure

```
project-root/
├── frontend/                  # React UI code
├── chatbot-service/           
│   ├── rasa/                  # Rasa chatbot configuration
│   └── actions/               # Custom Rasa actions
├── ml-service/                # ML model service (RandomForest)
└── docker-compose.yml         # Docker Compose configuration
```

## Setup Instructions

### Prerequisites

- Docker
- Docker Compose
- Git

### Setup Steps

1. Clone this repository:
   ```
   git clone <repository-url>
   cd <repository-directory>
   ```

2. ML Service Setup:
   ```
   mkdir -p ml-service/model
   cp app.py requirements.txt Dockerfile test_api.py ml-service/
   ```

3. Rasa Actions Setup:
   ```
   mkdir -p chatbot-service/actions
   cp actions.py chatbot-service/actions/
   ```

4. Start the services:
   ```
   docker-compose up -d
   ```

5. Verify services are running:
   ```
   docker-compose ps
   ```

## Testing the ML Service

You can use the provided test script to verify the ML service is working correctly:

```
cd ml-service
python test_api.py
```

## Service URLs

- React Frontend: http://localhost:3000
- Rasa Server: http://localhost:5005
- Rasa Actions: http://localhost:5055
- ML Service: http://localhost:5000

## API Endpoints

### ML Service

- `GET /health` - Health check endpoint
- `GET /features` - Get information about required features
- `POST /predict` - Make a malaria prediction

Example request to `/predict`:
```json
{
  "temperature": 38.5,
  "wbc_count": 5000,
  "platelet_count": 120000,
  "age": 25,
  "hemoglobin": 11.5,
  "rainfall": 150,
  "mosquito_density": 60
}
```

## Deployment to GCP

To deploy to Google Cloud Platform:

1. Build and push the Docker images to Google Container Registry:
   ```
   docker-compose build
   ```

2. Tag your images:
   ```
   docker tag ml-service gcr.io/your-project-id/ml-service:latest
   docker tag chatbot-service_rasa-server gcr.io/your-project-id/rasa-server:latest
   docker tag chatbot-service_rasa-actions gcr.io/your-project-id/rasa-actions:latest
   ```

3. Push the images:
   ```
   docker push gcr.io/your-project-id/ml-service:latest
   docker push gcr.io/your-project-id/rasa-server:latest
   docker push gcr.io/your-project-id/rasa-actions:latest
   ```

4. Deploy to GCP services like Cloud Run or GKE.

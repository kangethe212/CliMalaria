FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update -qq -o Acquire::Check-Valid-Until=false && \
    apt-get install -y --no-install-recommends \
    build-essential \
    wget \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy Rasa project files
COPY . .

# Train the model
RUN rasa train

# Environment variable for Cloud Run
# ENV PORT=5005

# Start Rasa server
CMD rasa run --enable-api --cors "*" --port 8080 --debug --host 0.0.0.0
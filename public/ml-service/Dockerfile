FROM python:3.9-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir werkzeug==2.0.1
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create model directory
RUN mkdir -p /app/model

# Use PORT environment variable for Cloud Run
ENV PORT=5000
EXPOSE ${PORT}

# Command to run the application
CMD ["python", "app.py"]
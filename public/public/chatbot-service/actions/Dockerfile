FROM rasa/rasa-sdk:latest

WORKDIR /app

COPY actions /app/actions

# Copy requirements file
COPY requirements-actions.txt ./requirements.txt

# Create and use a virtual environment
RUN python -m venv /app/venv && \
    . /app/venv/bin/activate && \
    pip install -r requirements.txt

# Set environment variables to use the venv
ENV PATH="/app/venv/bin:$PATH"
# ENV PORT=8080

# Use the default entrypoint from the base image with the PORT env var
CMD ["start", "--actions", "actions", "--port", "8080"]
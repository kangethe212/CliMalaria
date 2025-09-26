FROM python:3.11-slim

WORKDIR /app

COPY . .

RUN pip install --no-cache-dir -r requirements.txt

WORKDIR /app/public

EXPOSE 5000

CMD ["python", "integrated_server.py"]

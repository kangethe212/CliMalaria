import requests
import json

def send_message(message):
    """Send a message to the Rasa server and get the response."""
    url = "http://localhost:5005/webhooks/rest/webhook"
    payload = {
        "sender": "user",
        "message": message
    }
    headers = {
        "Content-Type": "application/json"
    }
    
    response = requests.post(url, json=payload, headers=headers)
    return response.json()

# Test different messages
test_messages = [
    "Hello",
    "What are the symptoms of malaria?",
    "How can I prevent malaria?",
    "How is malaria treated?",
    "Am I at risk for malaria?",
    "Are you a bot?",
    "Goodbye"
]

for message in test_messages:
    print(f"\nSending: '{message}'")
    responses = send_message(message)
    for response in responses:
        print(f"Bot: {response.get('text')}")
import requests
import json
import re
import os
from flask import jsonify

# Your ML service base URL
ML_SERVICE_URL = "https://ml-service-670122766385.us-central1.run.app"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")

def dialogflow_webhook(request):
    """HTTP Cloud Function with CORS support"""
    
    # Set CORS headers for production
    origin = request.headers.get('Origin', '')
    
    # List of allowed origins for production
    allowed_origins = [
        'https://climalaria-app-670122766385.us-central1.run.app',
        'http://localhost:3000',  # Keep for development testing
        'https://localhost:3000'
    ]
    
    # Check if the origin is allowed
    if origin in allowed_origins:
        cors_origin = origin
    else:
        cors_origin = 'https://climalaria-app-670122766385.us-central1.run.app'  # Default to production URL
    
    headers = {
        'Access-Control-Allow-Origin': cors_origin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '3600',
        'Access-Control-Allow-Credentials': 'true'
    }
    
    # Handle preflight OPTIONS request
    if request.method == 'OPTIONS':
        return ('', 204, headers)
    
    try:
        req = request.get_json()
        
        # Check if this is a direct message (bypassing DialogueFlow)
        if 'message' in req and 'queryResult' not in req:
            response = handle_direct_message(req)
        else:
            # Handle standard DialogueFlow webhook
            response = handle_dialogflow_request(req)
        
        # Add CORS headers to the response
        if isinstance(response, tuple):
            # If response is a tuple (includes status code)
            body, status_code = response[0], response[1]
            return (body, status_code, headers)
        else:
            # If response is just the body
            return (response, 200, headers)
    
    except Exception as e:
        import traceback
        traceback.print_exc()
        error_response = {
            'fulfillmentText': "Sorry, I encountered an error. Please try again.",
            'error': str(e)
        }
        return (jsonify(error_response), 500, headers)

def handle_direct_message(req):
    """Handle direct messages from the frontend"""
    try:
        message = req.get('message', '')
        session_id = req.get('sessionId', 'default')
        user_id = req.get('userId', 'anonymous')
        parse_only = req.get('parseOnly', False)
        
        # Add a flag to track if Gemini was used
        gemini_used = False
        
        # Use Gemini for intent classification and entity extraction
        intent, entities, gemini_intent_used = classify_with_gemini(message)
        gemini_used = gemini_intent_used
        
        if parse_only:
            return jsonify({
                'intent': intent,
                'confidence': 0.9,
                'entities': entities,
                'intentRanking': [{'name': intent, 'confidence': 0.9}],
                'gemini_used': gemini_used
            })
        
        # Route to appropriate handler based on intent
        response_text, handler_gemini_used = route_intent(intent, message, entities)
        gemini_used = gemini_used or handler_gemini_used
        
        return jsonify({
            'fulfillmentText': response_text,
            'response': response_text,
            'intent': intent,
            'confidence': 0.9,
            'entities': entities,
            'gemini_used': gemini_used
        })
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({
            'fulfillmentText': "Sorry, I encountered an error. Please try again.",
            'error': str(e),
            'gemini_used': False
        }), 500
def handle_prediction(enhanced_params):
    # Ensure required params exist
    if not all(k in enhanced_params for k in ["county", "month", "year"]):
        return jsonify({"error": "Missing county, month, or year"}), 400

    # Call ML model
    prediction_data = {
        "county": enhanced_params["county"],
        "month": enhanced_params["month"],
        "year": enhanced_params["year"],
        "temperature": [enhanced_params.get("temperature")],  # Optional
        "rainfall": [enhanced_params.get("rainfall")]         # Optional
    }
    
    ml_response = requests.post(f"{ML_SERVICE_URL}/predict_regional", json=prediction_data)
    ml_response.raise_for_status()

    # Generate natural language response with Gemini
    response_text = generate_response_with_gemini(
        ml_response.json(), 
        f"Prediction for {prediction_data['county']}"
    )
    
    return jsonify({"fulfillmentText": response_text})

def handle_malaria_info(parameters):
    topic = parameters.get("topic", "general")
    
    # Use Gemini instead of OpenAI
    prompt = f"Provide concise information about malaria {topic} for Kenyan audiences."
    info_text = generate_response_with_gemini({"prompt": prompt}, "")
    
    return jsonify({"fulfillmentText": info_text})

def handle_get_counties():
    counties = requests.get(f"{ML_SERVICE_URL}/counties").json()
    return jsonify({
        "fulfillmentText": "Here are Kenyan counties: " + ", ".join(counties)
    })

def handle_county_stats(county):
    stats = requests.get(f"{ML_SERVICE_URL}/county_stats", params={"county": county}).json()
    
    # Optional: Use Gemini to summarize
    if GEMINI_API_KEY:
        prompt = f"Summarize malaria stats for {county}: {stats}"
        response_text = generate_response_with_gemini({"prompt": prompt}, "")
    else:
        response_text = f"Stats for {county}: Cases: {stats['cases']}, Risk: {stats['risk']}"
    
    return jsonify({"fulfillmentText": response_text})

def handle_service_health():
    health = requests.get(f"{ML_SERVICE_URL}/health").json()
    return jsonify({
        "fulfillmentText": f"Service status: {health['status']}"
    })

def handle_default_intent(query_text):
    prompt = f"""You are a malaria prediction assistant. Politely explain that you can't answer this:
    User query: {query_text}
    Suggest asking about predictions, counties, or malaria info."""
    
    response_text = generate_response_with_gemini({"prompt": prompt}, "")
    return jsonify({"fulfillmentText": response_text})

def handle_dialogflow_request(req):
    """Handle standard DialogueFlow webhook requests"""
    try:
        intent_name = req['queryResult']['intent']['displayName']
        parameters = req['queryResult'].get('parameters', {})
        query_text = req['queryResult']['queryText']
        
        # Track Gemini usage
        gemini_used = False
        
        # Route to appropriate handler
        if intent_name == 'GetPrediction':
            enhanced_params, enhancement_gemini_used = enhance_parameters_with_gemini(parameters, query_text)
            gemini_used = enhancement_gemini_used
            
            # Print enhanced params for debugging
            print(f"Enhanced parameters: {json.dumps(enhanced_params)}")
            # In get_prediction_text function, right before calling the ML service
            # print(f"Enhanced parameters: {json.dumps(enhanced_params)}")
            # print(f"Prediction data being sent: {json.dumps(prediction_data)}")
            response_text, prediction_gemini_used = get_prediction_text(enhanced_params)
            gemini_used = gemini_used or prediction_gemini_used
            
            return jsonify({
                'fulfillmentText': response_text,
                'gemini_used': gemini_used
            })
        elif intent_name == 'MalariaInfo':
            response_text, info_gemini_used = get_malaria_info_text(parameters.get('topic'))
            return jsonify({
                'fulfillmentText': response_text,
                'gemini_used': info_gemini_used
            })
        elif intent_name == 'GetCounties':
            return jsonify({
                'fulfillmentText': get_counties_text(),
                'gemini_used': False
            })
        elif intent_name == 'GetCountyStats':
            return jsonify({
                'fulfillmentText': get_county_stats_text(parameters.get('county')),
                'gemini_used': False
            })
        elif intent_name == 'GetServiceHealth':
            return jsonify({
                'fulfillmentText': get_service_health_text(),
                'gemini_used': False
            })
        else:
            response_text, default_gemini_used = get_default_text(query_text)
            return jsonify({
                'fulfillmentText': response_text,
                'gemini_used': default_gemini_used
            })
    
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({
            'fulfillmentText': "I'm sorry, I encountered an error. Please try again.",
            'error': str(e),
            'gemini_used': False
        }), 500
    

def classify_with_gemini(message):
    """Use Gemini to classify intent and extract entities"""
    try:
        system_prompt = """
        You are an assistant for a malaria prediction service in Kenya. Analyze the user's message to determine their primary intent.
        
        These are the possible intents:
        - GetPrediction: If the user is asking for a malaria prediction or forecast for any county, month, or with specific conditions
        - GetCounties: If the user is ONLY asking for a list of counties
        - GetCountyStats: If the user is asking for statistics or information about malaria in a specific county
        - GetServiceHealth: If the user is asking about the status or health of the service
        - MalariaInfo: If the user is asking about malaria prevention, symptoms, treatment, causes, or general information about the disease
        - DefaultIntent: For any other query
        
        IMPORTANT: If the user mentions both "prediction" (or forecast/predict) AND a county name, the intent should be GetPrediction, NOT GetCounties.
        
        Also extract these entities if present:
        - county: Kenyan county name
        - month: Month number (1-12)
        - year: Four-digit year
        - temperature: Temperature in Celsius (extract the number)
        - rainfall: Rainfall in millimeters (extract the number)
        - topic: malaria-related topic (prevention, symptoms, treatment, etc.)
        
        Return a JSON object with:
        {
            "intent": "one of the intents listed above",
            "entities": [
                {
                    "entity": "county/month/year/temperature/rainfall/topic",
                    "value": "the extracted value (numeric for temp/rainfall/year, string for county/topic, int for month)",
                    "confidence": 0.9
                }
            ]
        }
        
        IMPORTANT: For temperature, extract any number after "temperature", "temp", or "degrees" and label it as "temperature".
        For rainfall, extract any number after "rainfall", "rain", or "mm" and label it as "rainfall".
        For year, extract any 4-digit number starting with 20 and label it as "year".
        """
        
        prompt = f"{system_prompt}\n\nUser message: {message}\n\nProvide the JSON response:"
        
        response = requests.post(
            GEMINI_API_URL,
            json={
                "contents": [{
                    "parts": [{"text": prompt}]
                }]
            },
            params={"key": GEMINI_API_KEY}
        )
        
        response.raise_for_status()
        result = response.json()
        
        # Extract the text response from Gemini
        response_text = result['candidates'][0]['content']['parts'][0]['text']
        
        # Clean the response to extract just the JSON part
        json_start = response_text.find('{')
        json_end = response_text.rfind('}') + 1
        json_str = response_text[json_start:json_end]
        
        result = json.loads(json_str)
        return result.get("intent", "DefaultIntent"), result.get("entities", []), True
    
    except Exception as e:
        print(f"Gemini classification error: {str(e)}")
        # Fallback to rule-based classification
        intent = improved_classify_intent(message)
        entities = extract_entities(message)
        return intent, entities, False

def enhance_parameters_with_gemini(parameters, query_text):
    """Use Gemini to extract or enhance parameters for prediction queries"""
    try:
        system_prompt = """
        You are an AI assistant for a malaria prediction service in Kenya. Extract parameters needed for prediction from the user's query.
        
        Extract these parameters if present:
        - county: Kenyan county name
        - month: Month number (1-12)
        - year: Four-digit year
        - temperature: Temperature in Celsius (extract the number)
        - rainfall: Rainfall in millimeters (extract the number)
        
        Return a JSON object with all parameters you can extract. Convert month names to numbers (January=1, etc.).
        If any parameters are missing or unclear, do not include them.
        
        IMPORTANT: For temperature, extract any number after "temperature", "temp", or "degrees" and label it as "temperature".
        For rainfall, extract any number after "rainfall", "rain", or "mm" and label it as "rainfall".
        For year, extract any 4-digit number starting with 20 and label it as "year".
        """
        
        prompt = f"{system_prompt}\n\nQuery: {query_text}\n\nAlready extracted parameters: {json.dumps(parameters)}\n\nProvide the JSON response:"
        
        response = requests.post(
            GEMINI_API_URL,
            json={
                "contents": [{
                    "parts": [{"text": prompt}]
                }]
            },
            params={"key": GEMINI_API_KEY}
        )
        
        response.raise_for_status()
        result = response.json()
        
        # Extract the text response from Gemini
        response_text = result['candidates'][0]['content']['parts'][0]['text']
        
        # Clean the response to extract just the JSON part
        json_start = response_text.find('{')
        json_end = response_text.rfind('}') + 1
        if json_start == -1 or json_end == 0:
            # If no JSON found, return the original parameters
            return parameters, False
        
        json_str = response_text[json_start:json_end]
        
        try:
            enhanced_params = json.loads(json_str)
        except json.JSONDecodeError:
            # If JSON parsing fails, return the original parameters
            return parameters, False
        
        # Merge with original parameters, prioritizing Gemini's extraction for any non-empty values
        merged_params = {**parameters}
        for key, value in enhanced_params.items():
            if value:  # Only update if the value is not empty/None
                merged_params[key] = value
        
        return merged_params, True
    
    except Exception as e:
        print(f"Gemini parameter enhancement error: {str(e)}")
        # Fallback to regex extraction
        return {**parameters, **extract_prediction_params(query_text)}, False

def generate_response_with_gemini(prediction_data, query_text):
    """Use Gemini to generate a natural language response based on prediction data"""
    try:
        system_prompt = """
        You are a helpful assistant for a malaria prediction service in Kenya. Your task is to:
        1. Convert technical prediction data into a natural, conversational response
        2. Keep your response concise (under 100 words)
        3. Focus on the key prediction (cases, rate per 100k)
        4. Mention the county, month, and year
        5. If relevant, mention environmental factors (rainfall, temperature) and how they influence the prediction
        6. Keep a helpful, informative tone
        """
        
        prompt = f"{system_prompt}\n\nUser query: {query_text}\n\nPrediction data: {json.dumps(prediction_data, indent=2)}\n\nGenerate a natural language response:"
        
        response = requests.post(
            GEMINI_API_URL,
            json={
                "contents": [{
                    "parts": [{"text": prompt}]
                }]
            },
            params={"key": GEMINI_API_KEY}
        )
        
        response.raise_for_status()
        result = response.json()
        return result['candidates'][0]['content']['parts'][0]['text'], True
    
    except Exception as e:
        print(f"Gemini response generation error: {str(e)}")
        # Fallback to template-based response
        if 'predictions' in prediction_data and len(prediction_data['predictions']) > 0:
            pred = prediction_data['predictions'][0]
            return f"Based on the data, I predict {pred['predicted_cases']} malaria cases in {pred['county']} for {pred['month_name']} {pred['year']}.", False
        return "I couldn't generate a prediction with the provided data.", False

def improved_classify_intent(message):
    """Improved keyword-based intent classification with better prioritization"""
    message_lower = message.lower()
    
    # Check for malaria information intent
    malaria_info_keywords = [
        'prevent', 'prevention', 'symptom', 'symptoms', 'signs', 
        'treatment', 'medication', 'medicine', 'cure', 'transmit', 
        'transmission', 'spread', 'mosquito', 'net', 'nets', 'repellent',
        'risk', 'vulnerable', 'susceptible', 'dangerous', 'precaution'
    ]
    
    if any(word in message_lower for word in malaria_info_keywords):
        return 'MalariaInfo'
    
    # Check for prediction intent first - this should take highest priority
    if any(word in message_lower for word in ['predict', 'prediction', 'forecast', 'will be', 'future']):
        return 'GetPrediction'
    
    # Check for county stats next
    if any(word in message_lower for word in ['stats', 'statistics', 'information', 'data', 'cases']):
        # If it contains a county name, it's likely county stats
        counties = [
            'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 
            'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho',
            'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
            'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
            'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru',
            'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu',
            'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
            'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
        ]
        
        if any(county.lower() in message_lower for county in counties):
            return 'GetCountyStats'
    
    # Check for counties list - but only if it's explicitly requesting a list
    if ('list' in message_lower and 'county' in message_lower) or \
       ('show' in message_lower and 'counties' in message_lower) or \
       ('what' in message_lower and 'counties' in message_lower):
        return 'GetCounties'
    
    # Check for health status
    if any(word in message_lower for word in ['health', 'status', 'working', 'service']):
        return 'GetServiceHealth'
    
    # If the message contains a county name but no clear intent, prioritize prediction
    counties = [
        'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 
        'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho',
        'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
        'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
        'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru',
        'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu',
        'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
        'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
    ]
    
    if any(county.lower() in message_lower for county in counties):
        # If we have a county name and a future time reference, it's likely a prediction
        if any(word in message_lower for word in ['next', 'future', 'will', 'coming', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', '2025', '2026']):
            return 'GetPrediction'
    
    # Default intent if nothing matches
    return 'DefaultIntent'

# Legacy classify_intent for reference
def classify_intent(message):
    """Simple keyword-based intent classification"""
    message_lower = message.lower()
    
    if any(word in message_lower for word in ['county', 'counties', 'list']):
        return 'GetCounties'
    elif any(word in message_lower for word in ['stats', 'statistics', 'information']):
        return 'GetCountyStats'
    elif any(word in message_lower for word in ['predict', 'prediction', 'forecast']):
        return 'GetPrediction'
    elif any(word in message_lower for word in ['health', 'status', 'working']):
        return 'GetServiceHealth'
    else:
        return 'DefaultIntent'

def extract_entities(message):
    """Extract entities from message with improved temperature and rainfall detection"""
    entities = []
    message_lower = message.lower()
    
    # Extract county names
    counties = [
        'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 
        'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho',
        'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
        'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
        'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru',
        'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu',
        'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
        'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
    ]
    
    for county in counties:
        if county.lower() in message_lower:
            entities.append({
                'entity': 'county',
                'value': county,
                'start': message_lower.find(county.lower()),
                'end': message_lower.find(county.lower()) + len(county),
                'confidence': 0.9
            })
    
    # Extract months
    months = {'january': 1, 'february': 2, 'march': 3, 'april': 4, 'may': 5, 'june': 6, 
              'july': 7, 'august': 8, 'september': 9, 'october': 10, 'november': 11, 'december': 12}
    
    for month, month_num in months.items():
        if month in message_lower:
            entities.append({
                'entity': 'month',
                'value': month_num,
                'start': message_lower.find(month),
                'end': message_lower.find(month) + len(month),
                'confidence': 0.9
            })
    
    # Extract year (4-digit number starting with 20)
    year_match = re.search(r'\b(20\d{2})\b', message_lower)
    if year_match:
        year_value = int(year_match.group(1))
        entities.append({
            'entity': 'year',
            'value': year_value,
            'start': year_match.start(),
            'end': year_match.end(),
            'confidence': 0.9
        })
    
    # Extract temperature
    temp_patterns = [
        r'temperature\s+(?:is\s+)?(\d+\.?\d*)',
        r'temp\s+(?:is\s+)?(\d+\.?\d*)',
        r'(\d+\.?\d*)\s+degrees',
        r'(\d+\.?\d*)°(?:C|c)'
    ]
    
    for pattern in temp_patterns:
        temp_match = re.search(pattern, message_lower)
        if temp_match:
            temp_value = float(temp_match.group(1))
            entities.append({
                'entity': 'temperature',
                'value': temp_value,
                'start': temp_match.start(1),
                'end': temp_match.end(1),
                'confidence': 0.9
            })
            break  # Only extract one temperature
    
    # Extract rainfall
    rain_patterns = [
        r'rainfall\s+(?:is\s+)?(\d+\.?\d*)',
        r'rain\s+(?:is\s+)?(\d+\.?\d*)',
        r'(\d+\.?\d*)\s+mm'
    ]
    
    for pattern in rain_patterns:
        rain_match = re.search(pattern, message_lower)
        if rain_match:
            rain_value = float(rain_match.group(1))
            entities.append({
                'entity': 'rainfall',
                'value': rain_value,
                'start': rain_match.start(1),
                'end': rain_match.end(1),
                'confidence': 0.9
            })
            break  # Only extract one rainfall value
    
    # Extract malaria information topics
    topic_keywords = {
        'prevention': ['prevent', 'prevention', 'avoid', 'protect', 'nets', 'repellent'],
        'symptoms': ['symptom', 'signs', 'feel', 'suffering', 'experiencing'],
        'treatment': ['treat', 'treatment', 'medication', 'medicine', 'cure', 'drugs'],
        'transmission': ['transmit', 'transmission', 'spread', 'vector', 'mosquito'],
        'risk': ['risk', 'vulnerable', 'susceptible', 'danger', 'high-risk']
    }
    
    for topic, keywords in topic_keywords.items():
        for keyword in keywords:
            if keyword in message_lower:
                entities.append({
                    'entity': 'topic',
                    'value': topic,
                    'start': message_lower.find(keyword),
                    'end': message_lower.find(keyword) + len(keyword),
                    'confidence': 0.9
                })
                break  # Only add each topic once
    
    return entities

def extract_county_from_message(message):
    """Extract county name from message"""
    counties = [
        'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 
        'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho',
        'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
        'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
        'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru',
        'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu',
        'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
        'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
    ]
    
    for county in counties:
        if county.lower() in message.lower():
            return county
    return None

def extract_prediction_params(message):
    """Extract prediction parameters from message with improved temperature and rainfall detection"""
    params = {}
    message_lower = message.lower()
    
    # Extract county
    params['county'] = extract_county_from_message(message)
    
    # Extract month
    months = {
        'january': 1, 'february': 2, 'march': 3, 'april': 4,
        'may': 5, 'june': 6, 'july': 7, 'august': 8,
        'september': 9, 'october': 10, 'november': 11, 'december': 12
    }
    
    for month_name, month_num in months.items():
        if month_name in message_lower:
            params['month'] = month_num
            break
    
    # Extract year
    year_match = re.search(r'\b(20\d{2})\b', message_lower)
    if year_match:
        params['year'] = int(year_match.group(1))
    
    # Extract temperature
    temp_patterns = [
        r'temperature\s+(?:is\s+)?(\d+\.?\d*)',
        r'temp\s+(?:is\s+)?(\d+\.?\d*)',
        r'(\d+\.?\d*)\s+degrees',
        r'(\d+\.?\d*)°(?:C|c)'
    ]
    
    for pattern in temp_patterns:
        temp_match = re.search(pattern, message_lower)
        if temp_match:
            params['temperature'] = float(temp_match.group(1))
            break
    
    # Extract rainfall
    rain_patterns = [
        r'rainfall\s+(?:is\s+)?(\d+\.?\d*)',
        r'rain\s+(?:is\s+)?(\d+\.?\d*)',
        r'(\d+\.?\d*)\s+mm'
    ]
    
    for pattern in rain_patterns:
        rain_match = re.search(pattern, message_lower)
        if rain_match:
            params['rainfall'] = float(rain_match.group(1))
            break
    
    return params

def get_malaria_info_text(topic=None):
    """Get information about malaria prevention, symptoms, etc. using Gemini"""
    try:
        # Prepare the prompt for Gemini
        prompt = f"""
        You are a malaria health advisor providing accurate information to users in Kenya. Your responses should be:
        1. Medically accurate and up-to-date
        2. Concise (100-150 words maximum)
        3. Easy to understand for general audiences
        4. Focused specifically on the user's question
        5. Culturally appropriate for Kenya
        6. Include practical advice relevant to local conditions when applicable
        
        Please provide information about malaria {topic if topic else 'in general'}.
        """
        
        # Call Gemini API
        response = requests.post(
            GEMINI_API_URL,
            json={
                "contents": [{
                    "parts": [{"text": prompt}]
                }]
            },
            params={"key": GEMINI_API_KEY}
        )
        response.raise_for_status()
        
        # Extract and return the generated text
        return response.json()['candidates'][0]['content']['parts'][0]['text'], True
    
    except Exception as e:
        print(f"Gemini malaria info generation error: {str(e)}")
        # Fallback to template responses
        if topic == 'prevention':
            return ("To prevent malaria: 1) Use insecticide-treated bed nets 2) Apply mosquito repellent "
                   "3) Wear long sleeves and pants at dawn/dusk 4) Take antimalarial drugs if prescribed "
                   "5) Remove standing water near homes 6) Use indoor insecticide sprays."), False
        elif topic == 'symptoms':
            return ("Common malaria symptoms include: high fever, chills, headache, sweats, fatigue, "
                   "nausea, vomiting, and body aches. Severe cases may cause yellow skin, seizures, "
                   "confusion, kidney failure, and coma. Seek medical attention if symptoms appear."), False
        elif topic == 'treatment':
            return ("Malaria treatment involves antimalarial medications prescribed by healthcare providers. "
                   "The specific drugs depend on malaria type, severity, and local resistance patterns. "
                   "Common medications include artemisinin-based combination therapies (ACTs), chloroquine, "
                   "or quinine. Early treatment is crucial for recovery."), False
        elif topic == 'transmission':
            return ("Malaria is transmitted through the bites of infected female Anopheles mosquitoes. "
                   "The disease is caused by Plasmodium parasites that enter the bloodstream, infect "
                   "liver cells, and then red blood cells. Mosquitoes become infected by feeding on "
                   "infected humans and spread the parasites to others."), False
        elif topic == 'risk':
            return ("High-risk groups for severe malaria include: children under 5 years, pregnant women, "
                   "people with HIV/AIDS, travelers without immunity, and those in areas with high transmission. "
                   "Risk increases during rainy seasons when mosquito populations grow."), False
        else:
            return ("Malaria is a life-threatening disease caused by Plasmodium parasites, transmitted through "
                   "infected mosquito bites. It's preventable and curable with early diagnosis and treatment. "
                   "Symptoms typically appear 10-15 days after infection and include fever, headache and chills."), False

def get_service_health_text():
    """Check ML service health - returns text only"""
    try:
        response = requests.get(f"{ML_SERVICE_URL}/health")
        health = response.json()
        
        return f"ML Service Status: {health.get('status', 'Unknown')}"
    except Exception as e:
        return "Sorry, I couldn't check the service health right now."

def get_default_text(query_text):
    """Handle unmatched intents using Gemini - returns text only"""
    try:
        prompt = f"""
        You are an assistant for a malaria prediction service in Kenya. If you can't answer a question,
        politely explain what you can help with instead.
        Keep your response under 100 words, be friendly, and focus on redirecting to topics you can help with:
        - County information and statistics
        - Malaria predictions
        - Service status checks
        - Malaria prevention, symptoms, and treatment information

        User query: {query_text}
        """
        
        response = requests.post(
            GEMINI_API_URL,
            json={
                "contents": [{
                    "parts": [{"text": prompt}]
                }]
            },
            params={"key": GEMINI_API_KEY}
        )
        response.raise_for_status()
        
        # Extract Gemini's response text
        return response.json()['candidates'][0]['content']['parts'][0]['text']
    
    except Exception as e:
        print(f"Gemini fallback error: {str(e)}")
        # Fallback to template response
        return f"I'm not sure how to handle '{query_text}'. I can help with:\n• County information\n• Malaria predictions\n• Prevention tips"

def route_intent(intent, message, entities=None):
    """Route intent to appropriate handler - Returns string and Gemini usage flag"""
    gemini_used = False
    
    try:
        if intent == 'GetCounties':
            return get_counties_text(), False
        elif intent == 'GetCountyStats':
            # Extract county from entities if available
            county = None
            if entities:
                for entity in entities:
                    if entity['entity'] == 'county':
                        county = entity['value']
                        break
            
            if not county:
                county = extract_county_from_message(message)
                
            return get_county_stats_text(county), False
        elif intent == 'GetPrediction':
            # Convert entities to parameters
            params = {}
            if entities:
                for entity in entities:
                    if entity['entity'] == 'county':
                        params['county'] = entity['value']
                    elif entity['entity'] == 'month':
                        params['month'] = entity['value']
                    elif entity['entity'] == 'year':
                        params['year'] = entity['value']
                    elif entity['entity'] == 'temperature':
                        params['temperature'] = entity['value']
                    elif entity['entity'] == 'rainfall':
                        params['rainfall'] = entity['value']
            
            # If entities didn't provide all params, try regex extraction
            if not params or len(params) < 3:  # Not enough parameters from entities
                extracted_params = extract_prediction_params(message)
                # Merge, prioritizing entity extraction
                for key, value in extracted_params.items():
                    if key not in params or not params[key]:
                        params[key] = value
            
            return get_prediction_text(params)
        elif intent == 'MalariaInfo':
            # Extract topic from entities if available
            topic = None
            if entities:
                for entity in entities:
                    if entity['entity'] == 'topic':
                        topic = entity['value']
                        break
            
            response_text, info_gemini_used = get_malaria_info_text(topic)
            return response_text, info_gemini_used
        elif intent == 'GetServiceHealth':
            return get_service_health_text(), False
        else:
            return get_default_text(message), True  # Default text uses Gemini
    except Exception as e:
        import traceback
        traceback.print_exc()
        return f"Sorry, I encountered an error: {str(e)}", gemini_used
# Text-only versions of the handlers to avoid jsonify issues
def get_counties_text():
    """Get list of Kenyan counties - returns text only"""
    try:
        response = requests.get(f"{ML_SERVICE_URL}/counties")
        counties = response.json()
        
        if isinstance(counties, dict) and 'counties' in counties:
            counties_list = counties['counties']
        else:
            counties_list = counties
        
        counties_text = "\n".join([f"• {county}" for county in counties_list])
        return f"Here are the Kenyan counties:\n{counties_text}"
    except Exception as e:
        return "Sorry, I couldn't retrieve the counties list right now."

def get_county_stats_text(county):
    """Get statistics for a specific county - returns text only"""
    if not county:
        return "Please specify which county you'd like statistics for."
    
    try:
        response = requests.get(f"{ML_SERVICE_URL}/county_stats")
        stats_data = response.json()
        
        # Find the county in the stats
        county_stats = None
        if 'county_stats' in stats_data:
            for stat in stats_data['county_stats']:
                if stat['county'].lower() == county.lower():
                    county_stats = stat
                    break
        
        if not county_stats:
            return f"I couldn't find statistics for {county}. Please check the county name and try again."
        
        # Format the response nicely
        response_text = f"Statistics for {county}:\n"
        response_text += f"• Latest cases: {county_stats['latest_cases']}\n"
        response_text += f"• Average monthly cases: {county_stats['avg_monthly_cases']}\n"
        response_text += f"• Rate per 100,000: {county_stats['rate_per_100k']}\n"
        response_text += f"• Risk category: {county_stats['risk_category']}\n"
        response_text += f"• Trend: {county_stats['trend_pct']}%"
        
        return response_text
    except Exception as e:
        return f"Sorry, I couldn't retrieve statistics for {county}."

def get_prediction_text(params):
    """Make malaria prediction with improved error handling - returns text only and Gemini usage status"""
    gemini_used = False
    
    try:
        # Use Gemini to enhance parameters
        enhanced_params, params_gemini_used = enhance_parameters_with_gemini(params, str(params))
        gemini_used = params_gemini_used
        
        # Validate required parameters
        missing_params = []
        if not enhanced_params.get('county'):
            missing_params.append('county')
        
        # Set defaults for year/month if missing
        if not enhanced_params.get('year'):
            import datetime
            enhanced_params['year'] = datetime.datetime.now().year + 1
        
        if not enhanced_params.get('month'):
            import datetime
            current_month = datetime.datetime.now().month
            enhanced_params['month'] = (current_month % 12) + 1
        
        if missing_params:
            return f"I need more information: {', '.join(missing_params)}", gemini_used
        
        # Prepare ML request
        prediction_data = {
            "county": enhanced_params['county'],
            "year": int(enhanced_params['year']),
            "month": int(enhanced_params['month'])
        }
        
        # Only include temperature/rainfall if they exist and are not None
        if enhanced_params.get('temperature') is not None:
            prediction_data["temperature"] = [float(enhanced_params['temperature'])]
        
        if enhanced_params.get('rainfall') is not None:
            prediction_data["rainfall"] = [float(enhanced_params['rainfall'])]
        
        # Debug the prediction data being sent
        print(f"Sending prediction data: {json.dumps(prediction_data)}")
        
        # Call ML service (using predict instead of predict_regional which might not exist)
        response = requests.post(f"{ML_SERVICE_URL}/predict_regional", json=prediction_data)
        response.raise_for_status()  # Raise HTTP errors
        
        # Generate natural language response with Gemini
        response_text, response_gemini_used = generate_response_with_gemini(response.json(), json.dumps(enhanced_params))
        gemini_used = gemini_used or response_gemini_used
        
        return response_text, gemini_used
    
    except Exception as e:
        import traceback
        traceback.print_exc()
        # Include more details in the error message
        error_details = str(e)
        if hasattr(e, 'response') and e.response is not None:
            try:
                error_details += f" - Response: {e.response.text}"
            except:
                pass
        return f"Prediction error: {error_details}", gemini_used

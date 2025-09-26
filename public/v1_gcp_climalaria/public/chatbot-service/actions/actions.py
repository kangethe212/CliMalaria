from typing import Any, Text, Dict, List
from rasa_sdk import Action, Tracker # type: ignore
from rasa_sdk.executor import CollectingDispatcher # type: ignore
import requests # type: ignore
import json
import os
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Get ML service URL from environment variable or use default
ML_SERVICE_URL = os.getenv("ML_SERVICE_URL", "http://ml-service:5000")
# ML_SERVICE_URL = os.getenv("ML_SERVICE_URL", "http://localhost:8000")  # For local testing

print("PORT: " + ML_SERVICE_URL)
# logger.info(f"ML_SERVICE_URL: {ML_SERVICE_URL}")
class ActionGetCountyList(Action):
    """Custom action to get the list of counties from the ML service"""

    def name(self) -> Text:
        return "action_get_county_list"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
        # logger.info(f"====== STARTING action_get_county_list for user {tracker.sender_id} ======")
        # logger.info(f"Intent: {tracker.latest_message.get('intent', {}).get('name')}")
        # logger.info(f"Entities: {tracker.latest_message.get('entities', [])}")
        try:
            # Call the ML service to get the list of counties
            # logger.info(f"Calling ML service at {ML_SERVICE_URL}/counties")
            response = requests.get(f"{ML_SERVICE_URL}/counties")
            
            if response.status_code == 200:
                counties = response.json().get("counties", [])
                
                # Format the response for the user
                if counties:
                    message = "I can provide malaria predictions for these Kenyan counties:\n\n"
                    # Break counties into groups of 3 for better readability
                    county_chunks = [counties[i:i+3] for i in range(0, len(counties), 3)]
                    for chunk in county_chunks:
                        message += ", ".join(chunk) + "\n"
                    
                    message += "\nWhich county would you like predictions for?"
                else:
                    message = "I'm sorry, I don't have any county data available right now."
                
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": message
                })
            else:
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": "I'm sorry, I couldn't retrieve the list of counties at this time."
                })
                logger.error(f"ML service returned status code {response.status_code}: {response.text}")
            # logger.info(f"====== COMPLETED action_get_county_list with status: {response.status_code if 'response' in locals() else 'N/A'} ======")    
        except Exception as e:
            dispatcher.utter_message(json_message={
                "recipient_id": tracker.sender_id,
                "text": "I encountered an error while fetching the county list. Please try again."
            })
            logger.error(f"Error in action_get_county_list: {str(e)}")
        
        return []

class ActionGetCountyStats(Action):
    """Custom action to get basic statistics for counties"""

    def name(self) -> Text:
        return "action_get_county_stats"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
        # logger.info(f"Starting action_predict_regional_cases for user {tracker.sender_id}")
        # logger.info(f"Intent: {tracker.latest_message.get('intent', {}).get('name')}")
        # logger.info(f"Entities: {tracker.latest_message.get('entities', [])}")
        try:
            # Call the ML service to get county statistics
            # logger.info(f"Calling ML service at {ML_SERVICE_URL}/county_stats")
            response = requests.get(f"{ML_SERVICE_URL}/county_stats")
            
            if response.status_code == 200:
                county_stats = response.json().get("county_stats", [])
                
                # Extract county entity if present
                county = next((e["value"] for e in tracker.latest_message.get("entities", []) 
                              if e["entity"] == "county"), None)
                
                # If a specific county was mentioned, filter for just that county
                if county:
                    matching_stats = [stat for stat in county_stats if stat["county"].lower() == county.lower()]
                    
                    if matching_stats:
                        stat = matching_stats[0]
                        message = f"Here are the malaria statistics for {stat['county']} County:\n\n"
                        message += f"• Population: {stat['population']:,}\n"
                        message += f"• Latest monthly cases: {stat['latest_cases']:,} ({stat['latest_month']})\n"
                        message += f"• Average monthly cases: {stat['avg_monthly_cases']:,}\n"
                        message += f"• Rate per 100,000 people: {stat['rate_per_100k']}\n\n"
                        message += "Would you like to see predictions for future months?"
                    else:
                        message = f"I'm sorry, I don't have data for {county} County. Please try another county name."
                
                # Otherwise, show high-risk counties
                else:
                    # Sort by rate_per_100k to show highest risk counties
                    high_risk = sorted(county_stats, key=lambda x: x["rate_per_100k"], reverse=True)[:5]
                    
                    message = "Here are the top 5 counties with the highest malaria rates:\n\n"
                    for i, stat in enumerate(high_risk, 1):
                        message += f"{i}. {stat['county']} County: {stat['latest_cases']:,} cases last month "
                        message += f"({stat['rate_per_100k']} per 100,000 people)\n"
                    
                    message += "\nWould you like to see specific statistics for any of these counties?"
                
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": message
                })
            else:
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id, 
                    "text": "I'm sorry, I couldn't retrieve county statistics at this time."
                })
                logger.error(f"ML service returned status code {response.status_code}: {response.text}")
                
        except Exception as e:
            dispatcher.utter_message(json_message={
                "recipient_id": tracker.sender_id,
                "text": "I encountered an error while fetching county statistics. Please try again."
            })
            logger.error(f"Error in action_get_county_stats: {str(e)}")
        
        return []
class ActionPredictRegionalCases(Action):
    """Custom action to predict malaria cases for a county"""

    def name(self) -> Text:
        return "action_predict_regional_cases"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
        print(f"Intent: {tracker.latest_message.get('intent', {}).get('name')}")
        print(f"Entities: {tracker.latest_message.get('entities', [])}")
        # logger.info(f"Starting action_predict_regional_cases for user {tracker.sender_id}")
        # logger.info(f"Intent: {tracker.latest_message.get('intent', {}).get('name')}")
        # logger.info(f"Entities: {tracker.latest_message.get('entities', [])}")
        try:
            # Extract the county entity
            county = next((e["value"] for e in tracker.latest_message.get("entities", []) 
                          if e["entity"] == "county"), None)
            
            # Extract months_ahead from entity or set default
            months_ahead = next((int(e["value"]) for e in tracker.latest_message.get("entities", []) 
                               if e["entity"] == "months"), 2)
            
            # If no county was specified, ask the user to specify one
            if not county:
                # Use dispatcher.utter_message properly formatting it for the webhook response
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": "Which county would you like to see malaria predictions for?"
                })
                return []
            
            # Prepare data for the ML model
            data = {
                "county": county,
                "months_ahead": months_ahead
            }
            
            # Call the ML service
            # logger.info(f"Calling ML service at {ML_SERVICE_URL}/predict_regional with data: {data}")
            response = requests.post(
                f"{ML_SERVICE_URL}/predict_regional", 
                data=json.dumps(data),
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                result = response.json()
                
                # Format the response for the user
                message = f"Malaria prediction for {result['county']} County:\n\n"
                
                # Add predictions for future months
                message += "Predicted cases for the coming months:\n"
                for pred in result['predictions']:
                    message += f"• {pred['month_name']} {pred['year']}: {pred['predicted_cases']:,} cases "
                    message += f"({pred['rate_per_100k']} per 100,000 people)\n"
                
                # Add comparison to historical average
                avg_cases = result['statistics']['avg_monthly_cases']
                last_year = result['statistics']['last_year_avg']
                
                if result['predictions'][0]['predicted_cases'] > last_year:
                    trend = "an increase"
                else:
                    trend = "a decrease"
                
                message += f"\nThis represents {trend} compared to the average of {last_year:,.1f} cases "
                message += f"over the past year (long-term average: {avg_cases:,.1f} cases per month)."
                
                # Add population context
                population = result['statistics']['population']
                message += f"\n\nThe estimated population of {result['county']} County is {population:,}."
                
                # Use dispatcher.utter_message properly formatting it for the webhook response
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": message
                })
            elif response.status_code == 404:
                error = response.json().get('error', '')
                if 'not found' in error.lower():
                    dispatcher.utter_message(json_message={
                        "recipient_id": tracker.sender_id,
                        "text": f"I don't have data for '{county}' County. Please check the spelling or try another county."
                    })
                else:
                    dispatcher.utter_message(json_message={
                        "recipient_id": tracker.sender_id,
                        "text": f"I couldn't find the information you requested. {error}"
                    })
            else:
                dispatcher.utter_message(json_message={
                    "recipient_id": tracker.sender_id,
                    "text": "I'm sorry, I couldn't make the prediction at this time. Please try again later."
                })
                logger.error(f"ML service returned status code {response.status_code}: {response.text}")
                
        except Exception as e:
            dispatcher.utter_message(json_message={
                "recipient_id": tracker.sender_id,
                "text": "I encountered an error while making the prediction. Please try again."
            })
            logger.error(f"Error in action_predict_regional_cases: {str(e)}")
        
        return []
class ActionGetMalariaInfo(Action):
    """Custom action to provide general information about malaria"""

    def name(self) -> Text:
        return "action_get_malaria_info"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
        # logger.info(f"Starting action_predict_regional_cases for user {tracker.sender_id}")
        # logger.info(f"Intent: {tracker.latest_message.get('intent', {}).get('name')}")
        # logger.info(f"Entities: {tracker.latest_message.get('entities', [])}")    
        # This is a simple informational action that doesn't need the ML model
        info_message = (
            "Malaria is a serious disease caused by a parasite that is transmitted to humans "
            "through the bite of infected female Anopheles mosquitoes. Symptoms typically "
            "include fever, fatigue, headaches, and in severe cases, it can cause yellow skin, "
            "seizures, coma, or death. Early diagnosis and treatment can prevent complications "
            "and death. Preventive measures include using insecticide-treated mosquito nets, "
            "indoor residual spraying, and antimalarial drugs."
        )
        
        # Use dispatcher.utter_message properly formatting it for the webhook response
        dispatcher.utter_message(json_message={
            "recipient_id": tracker.sender_id,
            "text": info_message
        })
        
        return []
    """Custom action to provide general information about malaria"""

    def name(self) -> Text:
        return "action_get_malaria_info"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:
            
        # This is a simple informational action that doesn't need the ML model
        info_message = (
            "Malaria is a serious disease caused by a parasite that is transmitted to humans "
            "through the bite of infected female Anopheles mosquitoes. Symptoms typically "
            "include fever, fatigue, headaches, and in severe cases, it can cause yellow skin, "
            "seizures, coma, or death. Early diagnosis and treatment can prevent complications "
            "and death. Preventive measures include using insecticide-treated mosquito nets, "
            "indoor residual spraying, and antimalarial drugs."
        )
        
        dispatcher.utter_message(text=info_message)
        return []
# Implementation Guide for Regional Malaria Prediction

## Overview

This guide outlines how to implement the regional malaria prediction functionality in your existing Climalaria project. The implementation focuses on predicting malaria cases in Kenyan counties over time, rather than individual risk assessment.

## Files to Update/Create

### ML Service

1. Replace `app.py` with the new version that:
   - Generates synthetic historical malaria data for Kenyan counties
   - Trains a time-series prediction model
   - Provides endpoints for county data and predictions

2. Ensure your Dockerfile and requirements.txt are compatible with the updated code.

### Chatbot Service

1. Create or update `actions.py` with new custom actions:
   - `ActionGetCountyList`: Gets list of available counties
   - `ActionGetCountyStats`: Gets statistics for counties
   - `ActionPredictRegionalCases`: Makes predictions for a specific county

2. Update training data files:
   - `domain.yml`: Add new intents, entities, slots, responses, and actions
   - `nlu.yml`: Add training examples for new intents
   - `stories.yml`: Add conversation flows for regional predictions
   - `rules.yml`: Add rules for handling regional prediction intents

## Implementation Steps

1. **Update ML Service**:
   - Replace the existing `app.py` with the new version
   - Make sure the `model` directory exists in the ml-service folder
   - First run will generate synthetic data and train a model

2. **Update Chatbot Service**:
   - Create/update the `actions.py` file in the appropriate location
   - Update the training data files with the new content
   - Retrain the Rasa model with: `rasa train`

3. **Test the Integration**:
   - Start all services with `docker-compose up`
   - Test the chatbot with regional prediction queries:
     - "Which counties can you provide predictions for?"
     - "Tell me about malaria in Kenyan counties"
     - "Predict malaria cases for Mombasa"

## API Endpoints

The ML service provides these endpoints:

- `GET /health`: Health check
- `GET /counties`: Get list of available counties
- `GET /county_stats`: Get statistics for all counties
- `POST /predict_regional`: Predict cases for a specific county

Example request to predict_regional:
```json
{
  "county": "Mombasa",
  "months_ahead": 3
}
```

## Data Model

The ML service generates synthetic data with these features:
- `date`: Date of the data point (monthly)
- `county`: County name
- `cases`: Number of malaria cases
- `population`: County population
- `rate_per_100k`: Cases per 100,000 people
- `rainfall_mm`: Monthly rainfall
- `avg_temperature`: Average temperature
- `humidity`: Average humidity

## Conversation Examples

### Asking for county predictions
User: "Predict malaria cases for Kilifi for the next 3 months"
Bot: *Provides prediction for Kilifi county for the next 3 months*

### Getting county information
User: "What are the malaria statistics for Kenya?"
Bot: *Provides statistics for high-risk counties*

### Getting county list
User: "Which counties can you provide predictions for?"
Bot: *Lists available counties*

## Notes

- The synthetic data generation creates realistic patterns with seasonal variations
- High-risk counties (coastal regions) have higher baseline cases
- Predictions account for seasonal patterns and historical trends
- All data is synthetic/placeholder for demonstration purposes

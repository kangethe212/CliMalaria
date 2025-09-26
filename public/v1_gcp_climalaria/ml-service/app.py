import os
import pickle
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

# Initialize global model variable
model = None
county_data = None

def generate_synthetic_county_data():
    """Generate synthetic historical malaria data for Kenyan counties"""
    # List of Kenyan counties with different malaria risk profiles
    high_risk_counties = ['Kilifi', 'Kwale', 'Mombasa', 'Lamu', 'Tana River', 'Taita Taveta']
    medium_risk_counties = ['Machakos', 'Makueni', 'Kitui', 'Embu', 'Meru', 'Tharaka-Nithi']
    low_risk_counties = ['Nairobi', 'Kiambu', 'Nyeri', 'Muranga', 'Kirinyaga', 'Nyandarua']
    
    counties = high_risk_counties + medium_risk_counties + low_risk_counties
    
    # Set the seed for reproducible results
    np.random.seed(42)
    
    # Create date range for the past 3 years of monthly data
    end_date = datetime.now().replace(day=1) - timedelta(days=1)  # Last day of previous month
    start_date = end_date - timedelta(days=365*3)  # 3 years ago
    date_range = pd.date_range(start=start_date, end=end_date, freq='M')
    
    # Create empty dataframe to store all county data
    all_data = []
    
    for county in counties:
        # Base parameters depending on risk level
        if county in high_risk_counties:
            base_cases = np.random.randint(800, 1200)
            seasonal_amplitude = np.random.randint(400, 600)
            trend = np.random.uniform(0.1, 0.3)  # Increasing trend
        elif county in medium_risk_counties:
            base_cases = np.random.randint(300, 700)
            seasonal_amplitude = np.random.randint(200, 400)
            trend = np.random.uniform(-0.1, 0.1)  # Stable or slight trend
        else:  # low_risk_counties
            base_cases = np.random.randint(50, 250)
            seasonal_amplitude = np.random.randint(50, 150)
            trend = np.random.uniform(-0.3, -0.1)  # Decreasing trend
            
        # Population (in thousands)
        population = np.random.randint(500, 5000)
        
        # Generate data for this county
        for i, date in enumerate(date_range):
            # Calculate seasonality component (higher in rainy seasons: April-June and Oct-Dec)
            month = date.month
            if month in [4, 5, 6, 10, 11, 12]:  # Rainy seasons
                seasonal_factor = 1.0 + (seasonal_amplitude / base_cases)
            else:
                seasonal_factor = 1.0 - (seasonal_amplitude / base_cases / 2)
                
            # Calculate trend component
            trend_factor = 1.0 + (trend * i / len(date_range))
            
            # Calculate the number of cases with some randomness
            cases = int(base_cases * seasonal_factor * trend_factor)
            cases = max(0, cases + np.random.randint(-cases//10, cases//10))
            
            # Calculate rates per 100,000 population
            rate_per_100k = (cases / population) * 100
            
            # Create a row for this county and month
            all_data.append({
                'date': date,
                'year': date.year,
                'month': date.month,
                'county': county,
                'cases': cases,
                'population': population * 1000,  # Convert to actual population
                'rate_per_100k': rate_per_100k,
                'rainfall_mm': np.random.randint(
                    20, 300 if month in [4, 5, 6, 10, 11, 12] else 100
                ),
                'avg_temperature': np.random.uniform(
                    22, 30 if month in [1, 2, 3, 7, 8, 9] else 26
                ),
                'humidity': np.random.uniform(
                    40, 90 if month in [4, 5, 6, 10, 11, 12] else 70
                )
            })
    
    # Convert to DataFrame
    df = pd.DataFrame(all_data)
    
    # Sort by county and date
    df = df.sort_values(['county', 'date'])
    
    return df

def prepare_features(df):
    """Prepare features for the prediction model"""
    # Add month and year as cyclical features
    df['month_sin'] = np.sin(2 * np.pi * df['month'] / 12)
    df['month_cos'] = np.cos(2 * np.pi * df['month'] / 12)
    
    # Create lag features (previous months' cases)
    county_groups = df.groupby('county')
    
    # Function to create lag features for a group
    def add_lags(group, lags=[1, 2, 3, 6, 12]):
        for lag in lags:
            group[f'cases_lag_{lag}'] = group['cases'].shift(lag)
        return group
    
    # Apply lag creation to each county group
    df_with_lags = county_groups.apply(add_lags)
    
    # Reset index to get back a regular dataframe
    if isinstance(df_with_lags, pd.Series):
        df_with_lags = df_with_lags.reset_index(drop=True)
    else:
        df_with_lags = df_with_lags.reset_index(drop=True)
    
    return df_with_lags

def train_model(df):
    """Train a forecasting model based on historical data"""
    # Prepare features
    df_features = prepare_features(df)
    
    # Drop rows with NaN (first 12 months due to lag features)
    df_features = df_features.dropna()
    
    # Features to use
    features = [
        'month_sin', 'month_cos', 
        'cases_lag_1', 'cases_lag_2', 'cases_lag_3', 'cases_lag_6', 'cases_lag_12',
        'rainfall_mm', 'avg_temperature', 'humidity'
    ]
    
    # Add county as a categorical feature
    df_features = pd.get_dummies(df_features, columns=['county'], drop_first=True)
    county_columns = [col for col in df_features.columns if col.startswith('county_')]
    features += county_columns
    
    # Target variable
    target = 'cases'
    
    # Train a random forest regressor
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(df_features[features], df_features[target])
    
    # Save the model
    model_path = os.path.join('model', 'malaria_regional_model.pkl')
    os.makedirs('model', exist_ok=True)
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    return model, df_features[features].columns.tolist()

def load_or_generate_model():
    """Load a pre-trained model if it exists, otherwise generate data and train"""
    model_path = os.path.join('model', 'malaria_regional_model.pkl')
    
    if os.path.exists(model_path):
        print("Loading existing regional prediction model...")
        with open(model_path, 'rb') as f:
            model = pickle.load(f)
        
        # We also need the county data
        county_data_path = os.path.join('model', 'county_data.pkl')
        if os.path.exists(county_data_path):
            with open(county_data_path, 'rb') as f:
                county_data = pickle.load(f)
        else:
            # Generate data if only model exists
            county_data = generate_synthetic_county_data()
            with open(county_data_path, 'wb') as f:
                pickle.dump(county_data, f)
        
        return model, county_data
    
    # No model exists, generate data and train
    print("Generating synthetic data and training new regional prediction model...")
    county_data = generate_synthetic_county_data()
    
    # Save the county data
    county_data_path = os.path.join('model', 'county_data.pkl')
    os.makedirs('model', exist_ok=True)
    with open(county_data_path, 'wb') as f:
        pickle.dump(county_data, f)
    
    # Train and return the model
    model, _ = train_model(county_data)
    return model, county_data

@app.route('/health', methods=['GET'])
def health_check():
    """Endpoint to check if the service is running"""
    return jsonify({"status": "healthy"})

@app.route('/counties', methods=['GET'])
def get_counties():
    """Return the list of counties in the dataset"""
    global county_data
    counties = county_data['county'].unique().tolist()
    return jsonify({"counties": counties})

@app.route('/county_stats', methods=['GET'])
def get_county_stats():
    """Return basic statistics for all counties"""
    global county_data
    
    # Get the most recent data for each county
    latest_data = county_data.sort_values('date').groupby('county').tail(1)
    
    # Calculate average cases for each county
    avg_cases = county_data.groupby('county')['cases'].mean().reset_index()
    avg_cases = avg_cases.rename(columns={'cases': 'avg_monthly_cases'})
    
    # Merge latest data with average cases
    stats = pd.merge(latest_data, avg_cases, on='county')
    
    # Select and format the columns we want
    result = []
    for _, row in stats.iterrows():
        county_stats = {
            'county': row['county'],
            'latest_month': row['date'].strftime('%Y-%m'),
            'latest_cases': int(row['cases']),
            'avg_monthly_cases': round(row['avg_monthly_cases'], 1),
            'population': int(row['population']),
            'rate_per_100k': round(row['rate_per_100k'], 2)
        }
        result.append(county_stats)
    
    return jsonify({"county_stats": result})

@app.route('/predict_regional', methods=['POST'])
def predict_regional():
    """Predict malaria cases for a county for future months"""
    try:
        # Get data from request
        data = request.get_json(force=True)
        
        county = data.get('county')
        months_ahead = int(data.get('months_ahead', 2))  # Default to 2 months
        
        # Validate inputs
        if not county:
            return jsonify({'error': 'County name is required'}), 400
        
        if months_ahead < 1 or months_ahead > 12:
            return jsonify({'error': 'months_ahead must be between 1 and 12'}), 400
        
        global county_data, model
        
        # Check if the county exists in our data
        if county not in county_data['county'].unique():
            return jsonify({'error': f'County "{county}" not found in dataset'}), 404
        
        # Get the most recent data for this county
        county_history = county_data[county_data['county'] == county].sort_values('date')
        
        # Prepare features for prediction
        county_features = prepare_features(county_history)
        latest_data = county_features.iloc[-1]
        
        # Generate predictions for future months
        predictions = []
        current_date = latest_data['date']
        current_cases = latest_data['cases']
        
        # Create dummy variables for all counties
        all_counties = county_data['county'].unique()
        county_dummies = {f'county_{c}': 1 if c == county else 0 for c in all_counties if c != all_counties[0]}
        
        # Get the last known values
        lag_values = {
            'cases_lag_1': current_cases,
            'cases_lag_2': latest_data['cases_lag_1'],
            'cases_lag_3': latest_data['cases_lag_2'],
            'cases_lag_6': latest_data['cases_lag_3'],
            'cases_lag_12': latest_data['cases_lag_6']
        }
        
        for i in range(1, months_ahead + 1):
            # Calculate next month
            next_date = current_date + pd.DateOffset(months=i)
            next_month = next_date.month
            
            # Create seasonal features
            month_sin = np.sin(2 * np.pi * next_month / 12)
            month_cos = np.cos(2 * np.pi * next_month / 12)
            
            # Estimate environmental factors based on historical monthly averages
            monthly_avg = county_history[county_history['month'] == next_month]
            avg_rainfall = monthly_avg['rainfall_mm'].mean()
            avg_temp = monthly_avg['avg_temperature'].mean()
            avg_humidity = monthly_avg['humidity'].mean()
            
            # Create feature set for prediction
            pred_features = {
                'month_sin': month_sin,
                'month_cos': month_cos,
                'cases_lag_1': lag_values['cases_lag_1'],
                'cases_lag_2': lag_values['cases_lag_2'],
                'cases_lag_3': lag_values['cases_lag_3'],
                'cases_lag_6': lag_values['cases_lag_6'],
                'cases_lag_12': lag_values['cases_lag_12'],
                'rainfall_mm': avg_rainfall,
                'avg_temperature': avg_temp,
                'humidity': avg_humidity,
                **county_dummies
            }
            
            # Convert to DataFrame with correct columns
            X_pred = pd.DataFrame([pred_features])
            
            # Make prediction
            predicted_cases = max(0, int(model.predict(X_pred)[0]))
            
            # Get county population
            population = county_history['population'].iloc[-1]
            
            # Calculate rate per 100k
            rate_per_100k = (predicted_cases / population) * 100000
            
            # Add to predictions
            predictions.append({
                'year': next_date.year,
                'month': next_date.month,
                'month_name': next_date.strftime('%B'),
                'date': next_date.strftime('%Y-%m'),
                'predicted_cases': predicted_cases,
                'rate_per_100k': round(rate_per_100k, 2)
            })
            
            # Update lag values for the next iteration
            lag_values['cases_lag_12'] = lag_values['cases_lag_6']
            lag_values['cases_lag_6'] = lag_values['cases_lag_3']
            lag_values['cases_lag_3'] = lag_values['cases_lag_2']
            lag_values['cases_lag_2'] = lag_values['cases_lag_1']
            lag_values['cases_lag_1'] = predicted_cases
        
        # Get historical data for context
        historical = []
        recent_history = county_history.tail(6)  # Last 6 months
        for _, row in recent_history.iterrows():
            historical.append({
                'year': row['year'],
                'month': row['month'],
                'month_name': row['date'].strftime('%B'),
                'date': row['date'].strftime('%Y-%m'),
                'actual_cases': int(row['cases']),
                'rate_per_100k': round(row['rate_per_100k'], 2)
            })
        
        # Calculate average cases for reference
        avg_monthly_cases = county_history['cases'].mean()
        last_year_avg = county_history.tail(12)['cases'].mean()
        
        response = {
            'county': county,
            'predictions': predictions,
            'historical': historical,
            'statistics': {
                'population': int(population),
                'avg_monthly_cases': round(avg_monthly_cases, 1),
                'last_year_avg': round(last_year_avg, 1),
                'prediction_date': datetime.now().strftime('%Y-%m-%d')
            }
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Load or generate the model before starting the app
    model, county_data = load_or_generate_model()
    
    # Print some stats about the data
    print(f"Loaded data for {county_data['county'].nunique()} counties")
    print(f"Date range: {county_data['date'].min()} to {county_data['date'].max()}")
    
    # Run the Flask app
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
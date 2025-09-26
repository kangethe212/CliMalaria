import requests
import json

def test_health_endpoint(base_url):
    """Test the health check endpoint"""
    response = requests.get(f"{base_url}/health")
    print(f"Health check status code: {response.status_code}")
    print(f"Response: {response.json()}")
    print()

def test_features_endpoint(base_url):
    """Test the features endpoint"""
    response = requests.get(f"{base_url}/features")
    print(f"Features endpoint status code: {response.status_code}")
    print(f"Features: {json.dumps(response.json(), indent=2)}")
    print()

def test_predict_endpoint(base_url):
    """Test the predict endpoint with various scenarios"""
    
    # Test case 1: High risk patient
    high_risk_data = {
        "temperature": 39.5,
        "wbc_count": 3000,
        "platelet_count": 90000,
        "age": 25,
        "hemoglobin": 9.5,
        "rainfall": 200,
        "mosquito_density": 80
    }
    
    response = requests.post(
        f"{base_url}/predict", 
        data=json.dumps(high_risk_data)
    )
    print("High Risk Test:")
    print(f"Status code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    # Test case 2: Low risk patient
    low_risk_data = {
        "temperature": 36.8,
        "wbc_count": 7500,
        "platelet_count": 250000,
        "age": 45,
        "hemoglobin": 14.2,
        "rainfall": 50,
        "mosquito_density": 20
    }
    
    response = requests.post(
        f"{base_url}/predict", 
        data=json.dumps(low_risk_data)
    )
    print("Low Risk Test:")
    print(f"Status code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()
    
    # Test case 3: Partial data (missing some fields)
    partial_data = {
        "temperature": 38.2,
        "age": 30,
        "mosquito_density": 60
    }
    
    response = requests.post(
        f"{base_url}/predict", 
        data=json.dumps(partial_data)
    )
    print("Partial Data Test:")
    print(f"Status code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    print()

if __name__ == "__main__":
    # Base URL of the API - change this to match your deployment
    base_url = "http://localhost:5000"
    
    # Run tests
    test_health_endpoint(base_url)
    test_features_endpoint(base_url)
    test_predict_endpoint(base_url)
    
    print("All tests completed!")
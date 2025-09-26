#!/usr/bin/env python3
"""
Simple test script for the ML service
"""
import app

def test_ml_service():
    """Test the ML service functionality"""
    with app.app.app_context():
        print("🧪 Testing ML Service Functions...")
        
        # Test health check
        try:
            health = app.health_check()
            print("✅ Health check: OK")
        except Exception as e:
            print(f"❌ Health check failed: {e}")
        
        # Test counties endpoint
        try:
            counties = app.get_counties()
            print(f"✅ Counties endpoint: {len(counties['counties'])} counties loaded")
        except Exception as e:
            print(f"❌ Counties endpoint failed: {e}")
        
        # Test county stats
        try:
            stats = app.get_county_stats()
            print(f"✅ County stats: {len(stats['counties'])} counties with data")
        except Exception as e:
            print(f"❌ County stats failed: {e}")
        
        print("\n🚀 Starting Flask server...")
        app.app.run(host='0.0.0.0', port=5003, debug=True)

if __name__ == "__main__":
    test_ml_service()

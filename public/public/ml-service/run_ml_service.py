#!/usr/bin/env python3
"""
ML Service Runner - Simplified approach
"""
import os
import sys
from app import app

if __name__ == "__main__":
    print("🚀 Starting CliMalaria ML Service...")
    print("📍 Service URL: http://localhost:5000")
    print("🔍 Available endpoints:")
    print("  - GET /health")
    print("  - GET /counties") 
    print("  - GET /county_stats")
    print("  - POST /predict_regional")
    print()
    
    try:
        # Run with specific configuration
        app.run(
            host='127.0.0.1',  # Explicit localhost
            port=5000,
            debug=True,
            use_reloader=False,  # Disable reloader to avoid issues
            threaded=True
        )
    except Exception as e:
        print(f"❌ Error starting ML service: {e}")
        sys.exit(1)

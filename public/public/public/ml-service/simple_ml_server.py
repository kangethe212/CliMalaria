#!/usr/bin/env python3
"""
Simple ML Service using Python's built-in HTTP server
"""
import json
import urllib.parse
from http.server import HTTPServer, BaseHTTPRequestHandler
import sys
import os

# Import the ML functions from app.py
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from app import generate_synthetic_county_data, model, county_data

class MLServiceHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        """Handle GET requests"""
        parsed_path = urllib.parse.urlparse(self.path)
        path = parsed_path.path
        
        if path == '/health':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"status": "healthy", "service": "CliMalaria ML Service"}
            self.wfile.write(json.dumps(response).encode())
            
        elif path == '/counties':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            # Generate county data if not exists
            global county_data
            if county_data is None:
                county_data = generate_synthetic_county_data()
            
            counties = county_data['County'].unique().tolist()
            response = {"counties": counties}
            self.wfile.write(json.dumps(response).encode())
            
        elif path == '/county_stats':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            # Generate county data if not exists
            global county_data
            if county_data is None:
                county_data = generate_synthetic_county_data()
            
            # Calculate stats for each county
            stats = []
            for county in county_data['County'].unique():
                county_subset = county_data[county_data['County'] == county]
                latest_cases = int(county_subset['Cases'].iloc[-1])
                avg_cases = int(county_subset['Cases'].mean())
                stats.append({
                    "county": county,
                    "latest_cases": latest_cases,
                    "average_cases": avg_cases,
                    "trend": "stable"  # Simplified
                })
            
            response = {"counties": stats}
            self.wfile.write(json.dumps(response).encode())
            
        else:
            self.send_response(404)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            response = {"error": "Endpoint not found"}
            self.wfile.write(json.dumps(response).encode())
    
    def do_OPTIONS(self):
        """Handle CORS preflight requests"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

def run_server():
    """Run the ML service server"""
    port = 5000
    server_address = ('', port)
    httpd = HTTPServer(server_address, MLServiceHandler)
    
    print(f"🚀 CliMalaria ML Service starting on port {port}")
    print(f"📍 Service URL: http://localhost:{port}")
    print("🔍 Available endpoints:")
    print("  - GET /health")
    print("  - GET /counties") 
    print("  - GET /county_stats")
    print("\n✅ Server ready! Press Ctrl+C to stop.")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Server stopped.")
        httpd.server_close()

if __name__ == "__main__":
    run_server()

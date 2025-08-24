#!/usr/bin/env python3
"""
Startup script for the Mora chatbot backend server.
This script handles environment setup and server startup.
"""

import os
import sys
import subprocess
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables at module level
current_file = os.path.abspath(__file__)
project_root = os.path.dirname(os.path.dirname(current_file))
env_path = os.path.join(project_root, ".env")
load_dotenv(env_path)

def check_python_version():
    """Check if Python version is compatible."""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        sys.exit(1)
    print(f"✅ Python version: {sys.version.split()[0]}")

def check_dependencies():
    """Check if required packages are installed."""
    required_packages = [
        'flask', 'flask_cors', 'firebase_admin', 'langchain',
        'langchain_google_genai', 'langchain_community', 'langchain_text_splitters',
        'langchain_chroma', 'chromadb', 'google.generativeai'
    ]
    
    missing_packages = []
    for package in required_packages:
        try:
            if package == 'google.generativeai':
                __import__('google.generativeai')
            else:
                __import__(package)
        except ImportError:
            missing_packages.append(package)
    
    if missing_packages:
        print("❌ Missing required packages:")
        for package in missing_packages:
            print(f"   - {package}")
        print("\nInstall them with: pip install -r requirements.txt")
        sys.exit(1)
    
    print("✅ All required packages are installed")

def check_environment():
    """Check if required environment variables are set."""
    required_vars = ['GOOGLE_API_KEY', 'GOOGLE_APPLICATION_CREDENTIALS']
    missing_vars = []
    
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print("❌ Missing environment variables:")
        for var in missing_vars:
            print(f"   - {var}")
        print("\nPlease set them in your .env file")
        sys.exit(1)
    
    print("✅ Environment variables are configured")

def start_server():
    """Start the Mora chatbot server."""
    print("\n🚀 Starting Mora chatbot server...")
    print("📍 Server will run on: http://localhost:5002")
    print("📱 Connect your React Native app to this URL")
    print("⏹️  Press Ctrl+C to stop the server\n")
    
    try:
        # Import and run the optimized Flask app
        from main_optimized import app
        app.run(host="0.0.0.0", port=5002, debug=False)  # Disable debug for speed
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

def main():
    """Main startup function."""
    print("🐷 Mora Chatbot Backend Startup")
    print("=" * 40)
    
    # Run checks
    check_python_version()
    check_dependencies()
    check_environment()
    
    # Change to the script directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Start the server
    start_server()

if __name__ == "__main__":
    main()

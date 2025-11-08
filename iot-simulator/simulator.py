#!/usr/bin/env python3
"""
PharmaTrace IoT Sensor Data Simulator
Simulates sensor readings and sends to backend API
"""

import requests
import time
import random
import json
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

# Configuration
API_BASE_URL = os.getenv('API_BASE_URL', 'http://localhost:5000/api')
BATCH_ID = os.getenv('BATCH_ID', 'BATCH001')
SIMULATION_INTERVAL = 5  # seconds

# GPS coordinates (simulating a route)
GPS_COORDINATES = [
    {"lat": 40.7128, "lon": -74.0060},  # New York
    {"lat": 40.7580, "lon": -73.9855},
    {"lat": 40.7831, "lon": -73.9712},
    {"lat": 40.8075, "lon": -73.9626},
]

current_gps_index = 0

def generate_sensor_data():
    """Generate realistic sensor data with occasional anomalies"""
    global current_gps_index
    
    # Normal temperature range: 2-8°C (for vaccines)
    # Simulate occasional violations for testing
    anomaly = random.random() < 0.1  # 10% chance of anomaly
    
    if anomaly:
        temperature = random.choice([
            random.uniform(9, 15),  # Too hot
            random.uniform(-5, 1)   # Too cold
        ])
    else:
        temperature = random.uniform(3, 7)  # Normal range
    
    # GPS with occasional jumps
    if random.random() < 0.05:  # 5% chance of GPS jump
        current_gps_index = random.randint(0, len(GPS_COORDINATES) - 1)
    
    gps = GPS_COORDINATES[current_gps_index].copy()
    # Add small random variations
    gps['lat'] += random.uniform(-0.01, 0.01)
    gps['lon'] += random.uniform(-0.01, 0.01)
    
    return {
        "batchId": BATCH_ID,
        "temperature": round(temperature, 2),
        "humidity": round(random.uniform(30, 70), 2),
        "pressure": round(random.uniform(980, 1020), 2),
        "gps": {
            "latitude": round(gps['lat'], 6),
            "longitude": round(gps['lon'], 6)
        },
        "timestamp": datetime.utcnow().isoformat() + "Z"
    }

def send_sensor_data(data):
    """Send sensor data to backend API"""
    try:
        response = requests.post(
            f"{API_BASE_URL}/logSensorData",
            json=data,
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        if response.status_code == 200:
            result = response.json()
            print(f"✅ [{datetime.now().strftime('%H:%M:%S')}] Data sent: Temp={data['temperature']}°C, GPS=({data['gps']['latitude']}, {data['gps']['longitude']})")
            
            if result.get('alerts'):
                for alert in result['alerts']:
                    print(f"   ⚠️  ALERT: {alert['message']}")
        else:
            print(f"❌ Error: {response.status_code} - {response.text}")
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Connection error: {e}")

def main():
    print("=" * 60)
    print("🔬 PharmaTrace IoT Sensor Simulator")
    print("=" * 60)
    print(f"Batch ID: {BATCH_ID}")
    print(f"API URL: {API_BASE_URL}")
    print(f"Interval: {SIMULATION_INTERVAL} seconds")
    print("=" * 60)
    print("\nStarting simulation... (Press Ctrl+C to stop)\n")
    
    try:
        while True:
            sensor_data = generate_sensor_data()
            send_sensor_data(sensor_data)
            time.sleep(SIMULATION_INTERVAL)
            
    except KeyboardInterrupt:
        print("\n\n🛑 Simulation stopped by user")

if __name__ == "__main__":
    main()


"""
PharmaTrace AI Anomaly Detection Model
Simple anomaly detection for temperature and sensor data
"""

from sklearn.ensemble import IsolationForest
import numpy as np
import pandas as pd

class AnomalyDetector:
    def __init__(self, contamination=0.1):
        """
        Initialize anomaly detector
        contamination: expected proportion of anomalies (0.1 = 10%)
        """
        self.model = IsolationForest(contamination=contamination, random_state=42)
        self.is_fitted = False
    
    def train(self, historical_data):
        """
        Train the model on historical sensor data
        historical_data: list of dicts with keys: temperature, humidity, pressure
        """
        if not historical_data:
            raise ValueError("Historical data is required for training")
        
        df = pd.DataFrame(historical_data)
        features = df[['temperature', 'humidity', 'pressure']].values
        
        self.model.fit(features)
        self.is_fitted = True
        print("✅ Anomaly detection model trained successfully")
    
    def predict(self, sensor_data):
        """
        Predict if sensor reading is anomalous
        sensor_data: dict with temperature, humidity, pressure
        Returns: -1 for anomaly, 1 for normal
        """
        if not self.is_fitted:
            raise ValueError("Model must be trained before prediction")
        
        features = np.array([[sensor_data['temperature'], 
                             sensor_data['humidity'], 
                             sensor_data['pressure']]])
        
        prediction = self.model.predict(features)
        return prediction[0]
    
    def predict_spoilage_risk(self, sensor_data, threshold_temp=8.0):
        """
        Predict spoilage risk based on temperature drift
        Returns: risk score (0-1) where 1 is high risk
        """
        temp = sensor_data['temperature']
        
        # Normal range: 2-8°C
        if temp < 2:
            risk = 1.0 - (temp + 5) / 7  # Gets riskier as temp drops
        elif temp > 8:
            risk = (temp - 8) / 10  # Gets riskier as temp rises
        else:
            risk = 0.0
        
        return min(max(risk, 0.0), 1.0)

# Example usage
if __name__ == "__main__":
    # Sample historical data
    historical = [
        {"temperature": 5.0, "humidity": 50, "pressure": 1013},
        {"temperature": 4.5, "humidity": 45, "pressure": 1015},
        {"temperature": 6.0, "humidity": 55, "pressure": 1010},
        {"temperature": 3.0, "humidity": 40, "pressure": 1020},
    ]
    
    detector = AnomalyDetector()
    detector.train(historical)
    
    # Test prediction
    test_data = {"temperature": 12.0, "humidity": 60, "pressure": 1005}
    prediction = detector.predict(test_data)
    risk = detector.predict_spoilage_risk(test_data)
    
    print(f"Prediction: {'⚠️ ANOMALY' if prediction == -1 else '✅ Normal'}")
    print(f"Spoilage Risk: {risk:.2%}")


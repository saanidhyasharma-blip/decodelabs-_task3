import os
import pickle
import numpy as np
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

# Resolve absolute paths for model files
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'iris_model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, 'model', 'scaler.pkl')

# Load the KNN model and scaler on startup
try:
    with open(MODEL_PATH, 'rb') as f:
        model = pickle.load(f)
    with open(SCALER_PATH, 'rb') as f:
        scaler = pickle.load(f)
    print("Model and Scaler loaded successfully.")
except FileNotFoundError:
    print(f"Error: Model or Scaler file not found. Please run model/train_model.py first.")
    model = None
    scaler = None

# Class names mapping
SPECIES_MAP = {
    0: "Iris Setosa",
    1: "Iris Versicolor",
    2: "Iris Virginica"
}

@app.route('/')
def index():
    """Serves the main application dashboard."""
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    """Endpoint for real-time predictions."""
    if model is None or scaler is None:
        return jsonify({"error": "Model not loaded. Contact administrator."}), 500

    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Invalid request: No JSON body received."}), 400

    # Required feature names
    required_features = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width']
    
    # Extract and validate features
    features = []
    for feature in required_features:
        if feature not in data:
            return jsonify({"error": f"Missing required feature: {feature}"}), 400
        try:
            val = float(data[feature])
            features.append(val)
        except (ValueError, TypeError):
            return jsonify({"error": f"Invalid type for feature '{feature}': Must be a number."}), 400

    try:
        # Reshape for StandardScaler (expects 2D array)
        features_arr = np.array(features).reshape(1, -1)
        
        # 1. Scale inputs using the fitted scaler
        features_scaled = scaler.transform(features_arr)
        
        # 2. Perform inference with the KNN model
        prediction_class = int(model.predict(features_scaled)[0])
        prediction_name = SPECIES_MAP.get(prediction_class, "Unknown")
        
        # 3. Calculate model confidence (probability of selected class)
        probabilities = model.predict_proba(features_scaled)[0]
        confidence = float(probabilities[prediction_class])
        confidence_pct = f"{int(confidence * 100)}%"

        return jsonify({
            "prediction": prediction_name,
            "confidence": confidence_pct
        })

    except Exception as e:
        return jsonify({"error": f"Prediction error: {str(e)}"}), 500

if __name__ == '__main__':
    # Start the development server on port 5000
    app.run(debug=True, port=5000)

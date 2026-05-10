"""
Crop Recommendation ML Pipeline using a Random Forest Classifier.

Training Data Format (CSV columns required):
N, P, K, temperature, humidity, ph, rainfall, label (crop name)

Popular Kaggle dataset: "Crop Recommendation Dataset" by Atharva Ingle
Download from: https://www.kaggle.com/datasets/atharvaingle/crop-recommendation-dataset
Place the CSV file as: backend/ml/crop_data.csv
"""

import os
import pickle
import numpy as np

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

MODEL_PATH = os.path.join(os.path.dirname(__file__), "crop_model.pkl")
ENCODER_PATH = os.path.join(os.path.dirname(__file__), "crop_label_encoder.pkl")

def train_and_save_model(csv_path: str):
    """
    Train the model on the given CSV file and save it to disk.
    Run this once manually: python ml/crop_model.py
    """
    import pandas as pd

    df = pd.read_csv(csv_path)
    X = df[["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]]
    y = df["label"]

    le = LabelEncoder()
    y_encoded = le.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    print(f"[OK] Model training complete. Accuracy: {model.score(X_test, y_test) * 100:.2f}%")

    with open(MODEL_PATH, "wb") as f:
        pickle.dump(model, f)

    with open(ENCODER_PATH, "wb") as f:
        pickle.dump(le, f)

    print(f"[OK] Model saved to {MODEL_PATH}")


def predict_crop(N: int, P: int, K: int, temperature: float, humidity: float, ph: float, rainfall: float) -> dict:
    """
    Load the trained model and predict the best crop for given conditions.
    Returns a dict with the crop name and confidence score.
    """
    # If model exists use it, if not, return a placeholder (for now until dataset is added)
    if not os.path.exists(MODEL_PATH):
        # Placeholder logic until real model is trained - rule-based fallback
        if rainfall > 200:
            crop = "Rice"
        elif temperature > 30 and humidity < 50:
            crop = "Cotton"
        elif ph < 6.0:
            crop = "Mango"
        else:
            crop = "Wheat"
        return {"suggested_crop": crop, "confidence": None, "note": "Using rule-based fallback — place crop_data.csv in ml/ and run python ml/crop_model.py to train the real model."}

    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    with open(ENCODER_PATH, "rb") as f:
        le = pickle.load(f)

    features = np.array([[N, P, K, temperature, humidity, ph, rainfall]])
    prediction = model.predict(features)[0]
    confidence = round(float(max(model.predict_proba(features)[0])), 4)
    crop_name = le.inverse_transform([prediction])[0]

    return {"suggested_crop": crop_name, "confidence": confidence}


if __name__ == "__main__":
    # Run this file directly to train: python ml/crop_model.py
    csv_path = os.path.join(os.path.dirname(__file__), "crop_data.csv")
    if os.path.exists(csv_path):
        print(f"[INFO] Found dataset at {csv_path}. Starting training...")
        train_and_save_model(csv_path)
    else:
        print(f"[ERROR] crop_data.csv not found at {csv_path}.")
        print("[INFO] Please ensure crop_data.csv is placed in backend/ml/")


from pathlib import Path
import joblib
import pandas as pd

# Locate the backend directory
BACKEND_ROOT = Path(__file__).resolve().parents[1]

# Locate the saved model
MODEL_PATH = BACKEND_ROOT / "models" / "student_performance_model.pkl"

# Load the saved model artifact
artifact = joblib.load(MODEL_PATH)

# Extract model and preprocessing information
model = artifact["model"]
scaler = artifact["scaler"]
feature_columns = artifact["feature_columns"]
numerical_features = artifact["numerical_features"]

print("Model loaded successfully!")
print("Number of features:", len(feature_columns))


def predict_grade(student_data: dict) -> float:
    # Convert student input into a DataFrame
    input_df = pd.DataFrame([student_data])

    # Apply one-hot encoding to categorical features
    input_encoded = pd.get_dummies(input_df)

    # Match the exact feature columns used during training
    input_encoded = input_encoded.reindex(
        columns=feature_columns,
        fill_value=0
    )

    # Scale input using the saved scaler
    input_scaled = scaler.transform(input_encoded)

    # Generate prediction
    prediction = model.predict(input_scaled)[0]

    return float(prediction)

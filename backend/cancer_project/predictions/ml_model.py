import joblib
import pandas as pd

from pathlib import Path
from django.conf import settings


# Location of our saved ML model
MODEL_DIR = Path(settings.BASE_DIR) / "model_artifacts"

# Load trained model
model = joblib.load(
    MODEL_DIR / "cancer_severity_model.pkl"
)

# Load feature names
feature_names = joblib.load(
    MODEL_DIR / "feature_names.pkl"
)


def predict_severity(input_data):

    # Arrange input in the exact training feature order
    input_df = pd.DataFrame(
        [input_data],
        columns=feature_names
    )

    # Generate prediction
    prediction = model.predict(input_df)

    return float(prediction[0])
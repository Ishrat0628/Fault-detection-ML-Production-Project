from flask import Flask, request, jsonify
import sqlite3
import pandas as pd
import pickle
import joblib
import logging
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load model and encoder
try:
    model = joblib.load("fault_model.pkl")
    line_encoder = joblib.load("line_encoder.pkl")
    print("Model and encoder loaded successfully!")
except Exception as e:
    print(f"Error loading model/encoder: {e}")
    model = None
    line_encoder = None

# Hardcoded feature names based on frontend input order
feature_names = [
    'Ua1', 'Ub1', 'Uc1', 'Ua2', 'Ub2', 'Uc2', 'Ua3', 'Ub3', 'Uc3',
    'Ia1', 'Ib1', 'Ic1', 'Ia2', 'Ib2', 'Ic2', 'Ia3', 'Ib3', 'Ic3',
    'Ia4', 'Ib4', 'Ic4', 'Ia5', 'Ib5', 'Ic5', 'line', 'position'
]

# Setup logger
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)
def save_to_db(data, prediction):
    conn = sqlite3.connect("fault_data.db")
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO fault_records (
        Ua1, Ub1, Uc1,
        Ua2, Ub2, Uc2,
        Ua3, Ub3, Uc3,
        Ia1, Ib1, Ic1,
        Ia2, Ib2, Ic2,
        Ia3, Ib3, Ic3,
        Ia4, Ib4, Ic4,
        Ia5, Ib5, Ic5,
        line, position, prediction
    )
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    """, (
        data["Ua1"], data["Ub1"], data["Uc1"],
        data["Ua2"], data["Ub2"], data["Uc2"],
        data["Ua3"], data["Ub3"], data["Uc3"],

        data["Ia1"], data["Ib1"], data["Ic1"],
        data["Ia2"], data["Ib2"], data["Ic2"],
        data["Ia3"], data["Ib3"], data["Ic3"],
        data["Ia4"], data["Ib4"], data["Ic4"],
        data["Ia5"], data["Ib5"], data["Ic5"],

        data["line"],
        data["position"],
        prediction
    ))

    conn.commit()
    conn.close()

@app.route("/predict", methods=["POST"])
def predict():
    try:
        if model is None or line_encoder is None:
            return jsonify({"error": "Model or encoder not loaded"}), 500

        data = request.json

        # -------------------------------
        # 1. HANDLE DEFAULT VALUES
        # -------------------------------
        data["line"] = str(data.get("line", "none")).lower()
        data["position"] = data.get("position", -1)

        if data["position"] in ["", None]:
            data["position"] = -1

        # -------------------------------
        # 2. CREATE DATAFRAME
        # -------------------------------
        df = pd.DataFrame([data])

        # Convert numeric fields
        for col in df.columns:
            if col not in ["line"]:
                df[col] = df[col].astype(float)

        # -------------------------------
        # 3. ENCODE 'line' (SAME AS TRAINING)
        # -------------------------------
        df[["line"]] = line_encoder.transform(df[["line"]])

        # -------------------------------
        # 4. ENSURE COLUMN ORDER
        # -------------------------------
        df = df[feature_names]

        # -------------------------------
        # 5. PREDICT
        # -------------------------------
        prediction = model.predict(df)[0]

        # Save original user input + prediction
        save_to_db(data, prediction)

        return jsonify({"prediction": str(prediction)}), 200

    except Exception as e:
        print("Prediction error:", e)
        return jsonify({"error": str(e)}), 500


@app.route('/')
def home():
    return "Welcome to the Fault Detection API"

@app.route('/welcome', methods=['GET'])
def welcome():
    logger.info(f"Request received: {request.method} {request.path}")
    return jsonify({"message": "Welcome to the Fault Detection API!"})

@app.route('/favicon.ico')
def favicon():
    return '', 204

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
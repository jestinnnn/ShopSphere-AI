from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
import requests
from io import BytesIO
import joblib
import cv2
import os
import uuid
from flask import send_from_directory
from ultralytics import YOLO
from tensorflow.keras.models import load_model, Model
from tensorflow.keras.preprocessing import image
from sklearn.metrics.pairwise import cosine_similarity
from utils import normalize, combine_vectors

app = Flask(__name__)


CORS(app, origins=["http://localhost:4200"])


resnet_base = load_model("models/resnet_finetuned.h5")
mobilenet_base = load_model("models/mobilenet_finetuned.h5")
resnet_model = Model(inputs=resnet_base.input, outputs=resnet_base.layers[-2].output)
mobilenet_model = Model(
    inputs=mobilenet_base.input, outputs=mobilenet_base.layers[-2].output
)
vectorizer = joblib.load("models/tfidf.pkl")
yolo_model = YOLO("yolov8l.pt")

# =========================================================
# MAPPING
# =========================================================

CLASS_MAP = {
    "handbag": "bag",
    "backpack": "bag",
    "suitcase": "bag",
    "shoe": "shoes",
    "sneaker": "shoes",
    "boot": "shoes",
    "tie": "shirt",
    "clock": "watch",
}

IGNORE = {"chair", "tv", "bottle", "car", "dog", "cat", "sofa", "bed"}

COLORS = {
    "bag": (46, 204, 113),
    "shirt": (52, 152, 219),
    "shoes": (231, 76, 60),
    "watch": (241, 196, 15),
}

os.makedirs("output", exist_ok=True)

# =========================================================
# IMAGE LOADERS
# =========================================================


def load_image_cv(url):
    """For YOLO"""
    response = requests.get(url, timeout=10)
    response.raise_for_status()

    img = Image.open(BytesIO(response.content)).convert("RGB")
    img = np.array(img)

    return cv2.cvtColor(img, cv2.COLOR_RGB2BGR)


def load_img_keras(url):
    """For embedding models"""
    response = requests.get(url, timeout=10)
    response.raise_for_status()

    img = Image.open(BytesIO(response.content)).convert("RGB")
    return img.resize((224, 224))


# =========================================================
# VECTOR HELPERS
# =========================================================


def get_vec(model, img):
    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0) / 255.0
    vec = model.predict(x, verbose=0)[0]
    return normalize(vec)


# =========================================================
# EXTRACT API
# =========================================================


@app.route("/extract", methods=["POST"])
def extract():
    try:
        data = request.json

        img = load_img_keras(data["imageUrl"])
        text = data["name"] + " " + data["text"]

        res_vec = get_vec(resnet_model, img)
        mob_vec = get_vec(mobilenet_model, img)

        text_vec = vectorizer.transform([text]).toarray()[0]
        text_vec = normalize(text_vec)

        final_vec = combine_vectors(res_vec, mob_vec, text_vec)
        final_vec = normalize(final_vec)

        return jsonify(
            {
                "imageVector_resnet": res_vec.tolist(),
                "imageVector_mobilenet": mob_vec.tolist(),
                "textVector": text_vec.tolist(),
                "finalVector": final_vec.tolist(),
            }
        )

    except Exception as e:
        print("Extract error:", e)
        return jsonify({"error": "Extraction failed"}), 500


# =========================================================
# RECOMMEND API
# =========================================================


@app.route("/recommend", methods=["POST"])
def recommend():
    try:
        data = request.json
        products = data.get("products", [])

        if not products:
            return jsonify([])

        query_vec = np.array(data["query"]["finalVector"])
        query_category = data["query"]["category"]

        vectors = np.array([p["finalVector"] for p in products])
        sims = cosine_similarity([query_vec], vectors)[0]

        results = []

        for i in range(len(products)):
            score = float(sims[i])

            if products[i]["category"] == query_category:
                score += 0.1

            results.append({**products[i], "score": score})

        results.sort(key=lambda x: x["score"], reverse=True)

        return jsonify(results[:5])

    except Exception as e:
        print("Recommend error:", e)
        return jsonify({"error": "Recommendation failed"}), 500


# =========================================================
# YOLO DETECT + RECOMMEND API 
# =========================================================


@app.route("/output/<path:filename>")
def serve_output(filename):
    return send_from_directory("output", filename)


@app.route("/detect", methods=["POST"])
def detect_api():

    try:
        data = request.json

        image_url = data["imageUrl"]
        products = data.get("products", [])

        img = load_image_cv(image_url)

        results = yolo_model(img, imgsz=640, conf=0.10, verbose=False)

        detections = []
        recommendation_map = {}

        for r in results:
            for box in r.boxes:

                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                name = yolo_model.names[cls_id]

                # RULE: person → shirt
                if name == "person":
                    label = "shirt"

                elif name in IGNORE:
                    continue

                elif name in CLASS_MAP:
                    label = CLASS_MAP[name]

                else:
                    continue

                x1, y1, x2, y2 = map(int, box.xyxy[0])

                detections.append(
                    {"label": label, "confidence": conf, "bbox": [x1, y1, x2, y2]}
                )

                color = COLORS.get(label, (0, 255, 255))

                cv2.rectangle(img, (x1, y1), (x2, y2), color, 2)
                cv2.putText(
                    img, label, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2
                )

        for det in detections:

            label = det["label"]

            filtered = [p for p in products if p["category"] == label]

            recommendation_map[label] = filtered[:4]

        file_name = f"output/{uuid.uuid4().hex}.jpg"
        cv2.imwrite(file_name, img)
        public_url = f"http://localhost:5000/output/{os.path.basename(file_name)}"

        return jsonify(
            {
                "detections": detections,
                "recommendations": recommendation_map,
                "outputImage": public_url,
            }
        )

    except Exception as e:
        print("Detect error:", e)
        return jsonify({"error": "Detection failed"}), 500


if __name__ == "__main__":
    app.run(port=5000, debug=True)

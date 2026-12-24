import joblib
from sklearn.feature_extraction.text import TfidfVectorizer


names = {
    "shoes": [
        "Running Shoes",
        "Casual Sneakers",
        "Sports Trainers",
        "Lightweight Joggers",
        "Outdoor Trekking Shoes",
    ],
    "watch": [
        "Smart Fitness Watch",
        "Luxury Analog Watch",
        "Digital Sports Watch",
        "Waterproof Smartwatch",
    ],
    "bag": [
        "Leather Office Bag",
        "Travel Backpack",
        "Stylish Sling Bag",
        "College Backpack",
    ],
    "shirt": [
        "Casual Cotton Shirt",
        "Formal Office Shirt",
        "Slim Fit Shirt",
        "Premium Linen Shirt",
    ],
    "electronics": [
        "Wireless Bluetooth Headphones",
        "Portable Speaker",
        "Gaming Mouse",
        "Smart Home Device",
    ],
}

descriptions = {
    "shoes": [
        "Lightweight running shoes with breathable mesh upper cushioned sole anti slip grip durable outsole sports daily jogging",
        "Sports sneakers designed for comfort shock absorption flexible sole strong traction outdoor running training",
        "Casual sneakers soft cushioning breathable fabric non slip rubber sole walking gym workouts",
    ],
    "watch": [
        "Smartwatch fitness tracking heart rate monitor sleep analysis step counter bluetooth connectivity health monitoring",
        "Luxury analog wrist watch stainless steel body leather strap water resistant precise time movement",
        "Digital sports watch waterproof stopwatch alarm led display long battery life outdoor activities",
    ],
    "bag": [
        "Travel backpack large storage multiple compartments waterproof fabric padded laptop sleeve adjustable straps",
        "Leather office bag premium finish zipper closure laptop compartment durable handle professional use",
        "Stylish sling bag compact lightweight material easy access pockets daily essentials",
    ],
    "shirt": [
        "Casual cotton shirt breathable fabric soft texture regular fit comfortable daily wear",
        "Formal office shirt wrinkle resistant slim fit premium stitching business meetings",
        "Linen shirt lightweight moisture absorption relaxed fit summer casual outings",
    ],
    "electronics": [
        "Wireless bluetooth headphones noise cancellation deep bass battery life comfortable ear cushions",
        "Portable speaker high quality audio strong bass compact design wireless connectivity",
        "Smart home device voice control automation wifi connectivity energy efficient performance",
    ],
}


corpus = []

for category in names:
    for name in names[category]:
        for desc in descriptions[category]:

            text = name.lower() + " " + desc.lower()

            corpus.append(text)

print("Total samples:", len(corpus))


vectorizer = TfidfVectorizer(max_features=300, stop_words="english", ngram_range=(1, 2))

vectorizer.fit(corpus)


joblib.dump(vectorizer, "models/tfidf.pkl")

print("model trained")

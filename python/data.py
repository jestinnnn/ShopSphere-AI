import os
import requests
import random

API_URL = "http://localhost:5001/seller/product/add"


TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Implc3N5am95IiwiZW1haWwiOiJqZXNzeWpveUBnbWFpbC5jb20iLCJpZCI6IjY5ZTY4MmJkNTg4MzQ1ZTI0YjVjZjFkMCIsImlhdCI6MTc3NjcxNDQyOSwiZXhwIjoxNzc3MzE5MjI5fQ.w5G0PnHH2jpUTqYWDSoCr0bDIKGBzwl5bZvhzSSSMeE"

categories = ["shoes", "watch", "bag", "shirt", "electronics"]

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
        "Lightweight running shoes breathable mesh cushioned sole anti slip grip durable outsole jogging sports",
        "Sports sneakers shock absorption flexible sole strong traction outdoor running training",
        "Casual sneakers soft cushioning breathable fabric non slip rubber sole walking gym workouts",
    ],
    "watch": [
        "Smartwatch fitness tracking heart rate monitor sleep analysis step counter bluetooth connectivity",
        "Luxury analog wrist watch stainless steel leather strap water resistant precise movement",
        "Digital sports watch waterproof stopwatch alarm led display long battery life",
    ],
    "bag": [
        "Travel backpack large storage multiple compartments waterproof padded laptop sleeve adjustable straps",
        "Leather office bag premium finish secure zipper laptop compartment durable handle",
        "Stylish sling bag compact lightweight easy access pockets daily essentials",
    ],
    "shirt": [
        "Casual cotton shirt breathable soft regular fit comfortable daily wear",
        "Formal office shirt wrinkle resistant slim fit premium stitching business meetings",
        "Linen shirt lightweight moisture absorption relaxed fit summer casual",
    ],
    "electronics": [
        "Wireless bluetooth headphones noise cancellation deep bass long battery comfortable",
        "Portable speaker high quality audio strong bass compact wireless connectivity",
        "Smart home device voice control automation wifi energy efficient",
    ],
}

colors = ["black", "blue", "white", "red", "green", "grey"]

for category in categories:
    folder = f"data/{category}"

    for img_name in os.listdir(folder):

        image_path = os.path.join(folder, img_name)

        product_name = (
            random.choice(names[category]) + " " + str(random.randint(100, 999))
        )
        description = random.choice(descriptions[category])

        data = {
            "name": product_name,
            "description": description,
            "price": random.randint(500, 5000),
            "category": category,
            "color": random.choice(colors),
        }

        headers = {}
        if TOKEN:
            headers["Authorization"] = f"Bearer {TOKEN}"

        print(f"Uploading {product_name}...")

        try:
            with open(image_path, "rb") as img_file:

                response = requests.post(
                    API_URL,
                    data=data,
                    files={"image": img_file},
                    headers=headers,
                    timeout=10,
                )

                print(response.status_code, response.text)

        except Exception as e:
            print("Error:", e)

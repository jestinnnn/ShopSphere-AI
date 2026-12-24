import os
import random
import shutil
from ultralytics import YOLO

# ==========================================
# CONFIG
# ==========================================

SOURCE_DATASET = "data"

YOLO_DATASET = "dataset"

CLASSES = {"shoes": 0, "watch": 1, "bag": 2, "shirt": 3, "electronics": 4}

TRAIN_RATIO = 0.8

# ==========================================
# CREATE FOLDERS
# ==========================================

folders = [
    "dataset/images/train",
    "dataset/images/val",
    "dataset/labels/train",
    "dataset/labels/val",
]

for folder in folders:
    os.makedirs(folder, exist_ok=True)

# ==========================================
# PREPARE DATASET
# ==========================================

for category in CLASSES:

    class_id = CLASSES[category]

    category_path = os.path.join(SOURCE_DATASET, category)

    images = os.listdir(category_path)

    random.shuffle(images)

    split_index = int(len(images) * TRAIN_RATIO)

    train_images = images[:split_index]
    val_images = images[split_index:]

    # ======================================
    # TRAIN IMAGES
    # ======================================

    for img_name in train_images:

        src_path = os.path.join(category_path, img_name)

        dst_path = os.path.join(YOLO_DATASET, "images/train", img_name)

        shutil.copy(src_path, dst_path)

        # create label

        label_name = img_name.rsplit(".", 1)[0] + ".txt"

        label_path = os.path.join(YOLO_DATASET, "labels/train", label_name)

        with open(label_path, "w") as f:

            # YOLO FORMAT:
            # class x_center y_center width height

            # centered object approximation

            f.write(f"{class_id} 0.5 0.5 0.8 0.8")

    # ======================================
    # VALIDATION IMAGES
    # ======================================

    for img_name in val_images:

        src_path = os.path.join(category_path, img_name)

        dst_path = os.path.join(YOLO_DATASET, "images/val", img_name)

        shutil.copy(src_path, dst_path)

        label_name = img_name.rsplit(".", 1)[0] + ".txt"

        label_path = os.path.join(YOLO_DATASET, "labels/val", label_name)

        with open(label_path, "w") as f:

            f.write(f"{class_id} 0.5 0.5 0.8 0.8")

print("✅ Dataset prepared successfully")

# ==========================================
# CREATE data.yaml
# ==========================================

yaml_content = """
path: dataset

train: images/train
val: images/val

nc: 5

names:
  0: shoes
  1: watch
  2: bag
  3: shirt
  4: electronics
"""

yaml_path = os.path.join(YOLO_DATASET, "data.yaml")

with open(yaml_path, "w") as f:
    f.write(yaml_content)

print("✅ data.yaml created")


model = YOLO("yolov8n.pt")


model.train(
    data="dataset/data.yaml",
    epochs=50,
    imgsz=640,
    batch=8,
    augment=True,
    device="cpu",
    workers=0,
)

print("✅ Training completed")


print("\nBest model saved at:")
print("runs/detect/train/weights/best.pt")

# ==========================================
# TEST MODEL
# ==========================================

trained_model = YOLO("runs/detect/train/weights/best.pt")

results = trained_model("test.jpg")

results[0].show()

print("✅ Detection completed")

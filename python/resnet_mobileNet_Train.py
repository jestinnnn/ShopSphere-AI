import tensorflow as tf
from tensorflow.keras.applications import ResNet50, MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.preprocessing.image import ImageDataGenerator

IMG_SIZE = (224, 224)
BATCH = 8
EPOCHS = 5

train_datagen = ImageDataGenerator(
    rescale=1.0 / 255,
    rotation_range=20,
    zoom_range=0.2,
    horizontal_flip=True,
    brightness_range=[0.8, 1.2],
    shear_range=0.1,
    validation_split=0.2,
)


val_datagen = ImageDataGenerator(rescale=1.0 / 255, validation_split=0.2)

train_data = train_datagen.flow_from_directory(
    "data/",
    target_size=IMG_SIZE,
    batch_size=BATCH,
    class_mode="categorical",
    subset="training",
)

val_data = val_datagen.flow_from_directory(
    "data/",
    target_size=IMG_SIZE,
    batch_size=BATCH,
    class_mode="categorical",
    subset="validation",
)

NUM_CLASSES = train_data.num_classes


base_res = ResNet50(weights="imagenet", include_top=False)

for layer in base_res.layers[:-10]:
    layer.trainable = False

for layer in base_res.layers[-10:]:
    layer.trainable = True

x = base_res.output
x = GlobalAveragePooling2D()(x)
out = Dense(NUM_CLASSES, activation="softmax")(x)

resnet_model = Model(inputs=base_res.input, outputs=out)

resnet_model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss="categorical_crossentropy",
)

resnet_model.fit(train_data, validation_data=val_data, epochs=EPOCHS)
resnet_model.save("models/resnet_finetuned.h5")


base_mob = MobileNetV2(weights="imagenet", include_top=False)


for layer in base_mob.layers[:-10]:
    layer.trainable = False


for layer in base_mob.layers[-10:]:
    layer.trainable = True

x = base_mob.output
x = GlobalAveragePooling2D()(x)
x = Dropout(0.3)(x)
out = Dense(NUM_CLASSES, activation="softmax")(x)

mobilenet_model = Model(inputs=base_mob.input, outputs=out)

mobilenet_model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss="categorical_crossentropy",
    metrics=["accuracy"],
)

print("\nTraining MobileNet...\n")

mobilenet_model.fit(train_data, validation_data=val_data, epochs=EPOCHS)

mobilenet_model.save("models/mobilenet_finetuned.h5")

print("Training Completed. Models saved in /models folder\n")

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },


    image: {
        type: String,
        required: true
    },


    imagePublicId: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    color: String,


    imageVector_resnet: {
        type: [Number],
        default: []
    },

    imageVector_mobilenet: {
        type: [Number],
        default: []
    },

    textVector: {
        type: [Number],
        default: []
    },

    finalVector: {
        type: [Number],
        required: true
    },

    interactionCount: {
        type: Number,
        default: 0
    },

    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "sellers",
        required: true
    }

}, { timestamps: true });

productSchema.index({ category: 1 });


module.exports = mongoose.model("Product", productSchema);
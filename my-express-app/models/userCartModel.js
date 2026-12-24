const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true
    },

    name: {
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

    color: {
      type: String
    },

    category: {
      type: String
    },

    description: {
      type: String
    },

    quantity: {
      type: Number,
      default: 1
    }
  },
  {
    timestamps: true
  }
);



module.exports = mongoose.model("cart", cartSchema);
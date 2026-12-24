const asyncHandler = require("express-async-handler");
const Cart = require("../models/userCartModel");



const addToCart = asyncHandler(async (req, res) => {

    const { userId, productId, quantity, name, price, image, color, category, description } = req.body;

    if (!userId || !productId) {
        res.status(400);
        throw new Error("userId and productId are required");
    }


    const existingItem = await Cart.findOne({ userId, productId });


    if (existingItem) {

        existingItem.quantity += quantity || 1;

        const updatedItem = await existingItem.save();

        return res.status(200).json({
            message: "Cart updated",
            data: updatedItem
        });
    }


    const cartItem = await Cart.create({
        userId,
        productId,
        name,
        price,
        image,
        color,
        category,
        description,
        quantity: quantity || 1
    });

    res.status(201).json({
        message: "Product added to cart",
        data: cartItem
    });
});



const getCartByUser = asyncHandler(async (req, res) => {

    const { userId } = req.params;


    const cartItems = await Cart.find({ userId });

    res.status(200).json(cartItems);
});
const updateCartByUser = asyncHandler(async (req, res) => {

    const { id } = req.params;
    const { quantity } = req.body;

    const cartItem = await Cart.findById(id);

    if (!cartItem) {
        res.status(404);
        throw new Error("Cart item not found");
    }

    cartItem.quantity = quantity;

    const updatedItem = await cartItem.save();

    res.status(200).json(updatedItem);
});

const removeFromCart = asyncHandler(async (req, res) => {

    const { id } = req.params;

    const item = await Cart.findById(id);

    if (!item) {
        res.status(404);
        throw new Error("Cart item not found");
    }

    await Cart.findByIdAndDelete(id);

    res.status(200).json({
        message: "Item removed from cart"
    });
});



const clearCart = asyncHandler(async (req, res) => {

    const { userId } = req.params;

    await Cart.deleteMany({ userId });

    res.status(200).json({
        message: "Cart cleared"
    });
});

module.exports = {
    addToCart,
    getCartByUser,
    removeFromCart,
    clearCart,
    updateCartByUser
};
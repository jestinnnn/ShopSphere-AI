const asyncHandler = require("express-async-handler");
const Order = require("../models/userOrderSchema");


const createOrder = asyncHandler(async (req, res) => {

    const userId = req.user.id;

    const {
        orderItems,
        totalAmount,
        address,
        phone,
        delivery
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
        res.status(400);
        throw new Error("Order items are required");
    }

    const order = await Order.create({
        userId,
        orderItems,
        totalAmount,
        address,
        phone,
        delivery
    });

    res.status(201).json(order);
});



const getMyOrders = asyncHandler(async (req, res) => {

    const userId = req.user.id;

    const orders = await Order.find({ userId })
        .sort({ createdAt: -1 });

    res.status(200).json(orders);
});

module.exports = {
    createOrder,
    getMyOrders
};
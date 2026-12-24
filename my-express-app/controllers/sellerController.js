/** @type {import('mongoose').Model<any>} */
const sellerModel = require('../models/sellerModel');
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const JsonWebToken = require('jsonwebtoken');
const { response } = require('express');




const loginSeller = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        res.status(400)
        throw new Error("enter email and password")
    }
    const Seller = await sellerModel.findOne({ email })
    if (Seller && await bcrypt.compare(password, Seller.password)) {
        const accessToken = JsonWebToken.sign({
            username: Seller.username,
            email: Seller.email,
            id: Seller.id

        }, process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "7d" })
        res.status(201).json({
            id: Seller.id,
            email: Seller.email,
            accessToken
        });

    } else {
        res.status(404)
        throw new Error("password is not vaild")
    }
})

const registerSeller = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const userAvailable = await sellerModel.findOne({ email });
    if (userAvailable) {
        res.status(400);
        throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await sellerModel.create({
        username,
        email,
        password: hashedPassword
    });

    if (newUser) {

        const accessToken = JsonWebToken.sign(
            {
                username: newUser.username,
                email: newUser.email,
                id: newUser.id
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            id: newUser.id,
            email: newUser.email,
            accessToken
        });
    } else {
        res.status(400);
        throw new Error("User data is not valid");
    }
});
const currentSeller = asyncHandler(async (req, res) => {
    const { userId } = req.user.id
})

module.exports = { loginSeller, registerSeller, currentSeller }
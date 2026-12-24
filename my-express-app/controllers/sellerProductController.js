const Product = require("../models/productModel");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("express-async-handler");
const productModel = require("../models/productModel");
const axios = require("axios");
const fs = require("fs");

const addProduct = asyncHandler(async (req, res) => {

    const { name, description, price, category, color } = req.body;
    const sellerId = req.user.id;


    if (!req.file) {
        res.status(400);
        throw new Error("Image required");
    }

    let result;

    try {

        result = await cloudinary.uploader.upload(req.file.path);

    } catch (err) {

        fs.unlinkSync(req.file.path);

        console.error("Cloudinary error:", err.message);
        res.status(500);
        throw new Error("Image upload failed");
    }

    let mlResponse;

    try {

        mlResponse = await axios.post(
            "http://127.0.0.1:5000/extract",
            {
                imageUrl: result.secure_url,
                name: name,
                text: description
            },
            {
                timeout: 10000
            }
        );

    } catch (err) {
        await cloudinary.uploader.destroy(result.public_id);
        fs.unlinkSync(req.file.path);
        console.error("ML API error:", err.message);
        res.status(500);
        throw new Error("Feature extraction failed");
    }

    const {
        imageVector_resnet,
        imageVector_mobilenet,
        textVector,
        finalVector
    } = mlResponse.data;

    let product;

    try {

        product = await Product.create({
            name,
            description,
            price,
            category,
            color,
            image: result.secure_url,
            imagePublicId: result.public_id,
            imageVector_resnet,
            imageVector_mobilenet,
            textVector,
            finalVector,
            sellerId
        });

    } catch (err) {
        await cloudinary.uploader.destroy(result.public_id);
        fs.unlinkSync(req.file.path);

        console.error("DB error:", err.message);

        res.status(500);
        throw new Error("Product save failed");
    }
    fs.unlinkSync(req.file.path);

    res.status(201).json(product);
});





const getProduct = asyncHandler(async (req, res) => {
    const cont = await productModel.find();

    if (cont.length === 0) {
        res.status(404);
        throw new Error("No contacts found");
    }
    res.status(200).json(cont)
})

const updateProduct = asyncHandler(async (req, res) => {

    const product = await productModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    res.status(200).json(product);
});

const deleteProduct = asyncHandler(async (req, res) => {

    const product = await Product.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }


    if (product.imagePublicId) {
        await cloudinary.uploader.destroy(product.imagePublicId);
    }


    await product.deleteOne();

    res.status(200).json({
        message: "Product deleted successfully",
        id: req.params.id
    });
});

module.exports = { addProduct, getProduct, updateProduct, deleteProduct };
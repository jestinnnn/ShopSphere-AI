const asyncHandler = require("express-async-handler");
const productModel = require("../models/productModel");
const axios = require("axios");
const { response } = require("express");
const path = require("path");
const fs = require("fs");
const cloudinary = require("../config/cloudinary");

const getProduct = asyncHandler(async (req, res) => {

    const product = await productModel.findById(req.params.id);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    res.status(200).json(product);
});


const recommendProducts = asyncHandler(async (req, res) => {

    const productId = req.params.id;


    const product = await productModel.findById(productId);

    if (!product) {
        res.status(404);
        throw new Error("Product not found");
    }

    const products = await productModel.find({
        _id: { $ne: productId }
    }).select("name category finalVector image price");

    if (products.length === 0) {
        return res.status(200).json([]);
    }


    const payload = {
        query: {
            finalVector: product.finalVector,
            category: product.category
        },
        products: products.map(p => ({
            _id: p._id,
            name: p.name,
            category: p.category,
            finalVector: p.finalVector,
            image: p.image,
            price: p.price
        }))
    };

    let mlResponse;

    try {
        mlResponse = await axios.post(
            "http://localhost:5000/recommend",
            payload,
            { timeout: 5000 }
        );
    } catch (err) {
        console.error("ML API Error:", err.message);

        res.status(500);
        throw new Error("Recommendation service failed");
    }


    res.status(200).json(mlResponse.data);

});

const yoloRecommendProducts = asyncHandler(async (req, res) => {

    // ==========================================
    // CHECK IMAGE
    // ==========================================
    if (!req.file) {
        res.status(400);
        throw new Error("Image is required");
    }


    let uploadResult;

    try {

        // ==========================================
        // UPLOAD IMAGE TO CLOUDINARY (same style as addProduct)
        // ==========================================
        uploadResult = await cloudinary.uploader.upload(req.file.path);

    } catch (err) {

        fs.unlinkSync(req.file.path);

        console.error("Cloudinary upload error:", err.message);

        res.status(500);
        throw new Error("Image upload failed");
    }

    try {

        // ==========================================
        // FETCH PRODUCTS FROM MONGO
        // ==========================================
        const products = await productModel.find().select(
            "name category finalVector image price"
        );

        if (products.length === 0) {
            return res.status(200).json([]);
        }

        // ==========================================
        // SEND TO PYTHON YOLO API
        // ==========================================
        const payload = {
            imageUrl: uploadResult.secure_url,

            products: products.map(p => ({
                _id: p._id,
                name: p.name,
                category: p.category,
                finalVector: p.finalVector,
                image: p.image,
                price: p.price
            }))
        };

        const mlResponse = await axios.post(
            "http://127.0.0.1:5000/detect",
            payload,
            { timeout: 20000 }
        );

        // ==========================================
        // DELETE LOCAL FILE
        // ==========================================
        fs.unlinkSync(req.file.path);

        // ==========================================
        // RESPONSE
        // ==========================================
        return res.status(200).json(mlResponse.data);

    } catch (err) {

        console.error("YOLO API error:", err.message);

        // cleanup local file
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        // optionally delete cloud image if needed
        if (uploadResult?.public_id) {
            await cloudinary.uploader.destroy(uploadResult.public_id);
        }

        res.status(500);
        throw new Error("YOLO recommendation failed");
    }
});


module.exports = {
    getProduct,
    recommendProducts,
    yoloRecommendProducts
};
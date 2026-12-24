const express = require('express');
const upload = require("../middleware/multer");
const { loginSeller, registerSeller, currentSeller } = require('../controllers/sellerController');
const { addProduct, getProduct, updateProduct, deleteProduct } = require('../controllers/sellerProductController');
const validateToken = require('../middleware/validateTokenHandler');
const router = express.Router();


//login signup
router.route("/login").post(loginSeller)
router.route("/register").post(registerSeller)
router.route("/current").get(currentSeller)
//product
router.route("/product/add").post(validateToken, upload.single("image"), addProduct)
router.route("/product/get").get(getProduct)
router.route("/product/update/:id").put(validateToken, updateProduct)
router.route("/product/delete/:id").delete(validateToken, deleteProduct)


module.exports = router
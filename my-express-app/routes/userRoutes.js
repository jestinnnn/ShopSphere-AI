const express = require("express")
const upload = require("../middleware/multer");
const validateToken = require("../middleware/validateTokenHandler")
const { loginUser, registerUser } = require("../controllers/userController")
const { getProduct, recommendProducts, yoloRecommendProducts } = require("../controllers/userProductController")
const {
    addToCart,
    getCartByUser,
    removeFromCart,
    clearCart,
    updateCartByUser
} = require("../controllers/cartController");
const { createOrder, getMyOrders } = require("../controllers/userOrderController");
const router = express.Router()


router.route("/login").post(loginUser)
router.route("/register").post(registerUser)


router.route("/product/get/:id").get(getProduct);
router.post("/cart/add", addToCart);
router.get("/cart/:userId", getCartByUser);
router.patch("/cart/:userId", updateCartByUser);
router.delete("/cart/:id", removeFromCart);
router.delete("/cart/clear/:userId", clearCart);
router.post("/orders", validateToken, createOrder);
router.get("/myorders/:id", validateToken, getMyOrders);
router.get("/getRec/:id", recommendProducts);
router.post("/yolo/get", upload.single("image"), yoloRecommendProducts)

module.exports = router
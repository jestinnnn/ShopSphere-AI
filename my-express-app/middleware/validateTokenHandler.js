const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler(async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];
        jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
                if (err) {
                    res.status(401);
                    throw new Error("user not authenticated")
                }
                req.user = decoded;
                console.log(decoded); 
                next();
            }
        );

    }
    if (!token) {
        res.status(401);
        throw new Error("user not authenticated or token is missing")

    }
});

module.exports = validateToken;
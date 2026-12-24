const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const connectDb = require('./config/dbConnection');
require('dotenv').config();
require("./config/cloudinary");
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
connectDb()

app.use(cors());
app.use(express.json())

app.use("/seller", require("./routes/sellerRoutes"))
app.use("/user", require("./routes/userRoutes"))
app.use(errorHandler)



app.listen(PORT, () => {
    console.log("riunning");
})
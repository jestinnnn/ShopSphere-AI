const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);

        console.log("Database connected:", connect.connection.host, connect.connection.name);
    } catch (error) {
        console.log("DB connection error:", error);

        process.exit(1);
    }
};

module.exports = connectDb;
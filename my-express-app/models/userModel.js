const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: [true, "enter username"]
    },
    email: {
        type: String,
        unique:[true,"unique email requireed"],
        required: [true, "enter username"]
    },
    password: {
        type: String,
        required: [true, "enter password"]
    }
}, {
    timestamp: true
})

module.exports = mongoose.model("users", userSchema)
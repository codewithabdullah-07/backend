const mongoose = require('mongoose'); //import

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model("User", userSchema);
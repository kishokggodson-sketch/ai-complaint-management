const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        phone: {
            type: String,
            required: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },

        isBlocked: {
            type: Boolean,
            default: false
        },

        status: {
            type: String,
            enum: ["Active", "Blocked"],
            default: "Active"
        },

        createdAt: {
            type: Date,
            default: Date.now
        }
    });

module.exports = mongoose.model("User", userSchema);
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/User");

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

async function createAdmin() {

    try {

        const admin = await User.findOne({
            email: "admin@aicomplaint.com"
        });

        if (admin) {

            console.log("Admin already exists.");

            process.exit();

        }

        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        await User.create({

            name: "System Admin",

            email: "admin@aicomplaint.com",

            phone: "9876543210",

            password: hashedPassword,

            role: "admin"

        });

        console.log("Admin Created Successfully");

        process.exit();

    } catch (error) {

        console.log(error);

        process.exit();

    }

}

createAdmin();
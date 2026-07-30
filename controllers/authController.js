const bcrypt = require("bcryptjs");
const User = require("../models/User");

// Show Register Page

exports.showRegister = (req, res) => {

    res.render("auth/register", {
        title: "Register"
    });

};

// Show Login Page

exports.showLogin = (req, res) => {

    res.render("auth/login", {
        title: "Login"
    });

};

// Register User

exports.registerUser = async (req, res) => {

    try {

        const { name, email, phone, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.send("Email already exists");

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({

            name,
            email,
            phone,
            password: hashedPassword

        });

        await user.save();

        res.redirect("/login");

    } catch (err) {

        console.log(err);

        res.send("Registration Failed");

    }

};

// Login User

exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.send("Invalid Email");

        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {

            return res.send("Invalid Password");

        }

        req.session.user = {

            id: user._id,

            name: user.name,

            email: user.email,

            role: user.role

        };

        if (user.role === "admin") {

            return res.redirect("/admin/dashboard");

        }

        res.redirect("/dashboard");

    } catch (err) {

        console.log(err);

        res.send("Login Failed");

    }

};

// Logout

exports.logout = (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

};
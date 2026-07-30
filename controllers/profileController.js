const User = require("../models/User");
const bcrypt = require("bcrypt");

// Show Profile
exports.showProfile = async (req, res) => {

    try {

        const user = await User.findById(req.session.user.id);

        res.render("dashboard/profile", {
            title: "My Profile",
            user
        });

    } catch (error) {

        console.error(error);

        res.status(500).send("Error loading profile.");

    }

};

// Update Profile
exports.updateProfile = async (req, res) => {

    try {

        const { name, email } = req.body;

        await User.findByIdAndUpdate(req.session.user.id, {
            name,
            email
        });

        req.session.user.name = name;
        req.session.user.email = email;

        res.redirect("/profile");

    } catch (error) {

        console.error(error);

        res.status(500).send("Error updating profile.");

    }

};

// Change Password
exports.changePassword = async (req, res) => {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body;

        const user = await User.findById(req.session.user.id);

        const match = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!match) {

            return res.send("Current password is incorrect.");

        }

        if (newPassword !== confirmPassword) {

            return res.send("Passwords do not match.");

        }

        user.password = await bcrypt.hash(newPassword, 10);

        await user.save();

        res.redirect("/profile");

    } catch (error) {

        console.error(error);

        res.status(500).send("Error changing password.");

    }

};
const User = require("../models/User");

// ==========================
// View All Users
// ==========================
exports.allUsers = async (req, res) => {

    try {

        const users = await User.find()
            .sort({ createdAt: -1 });

        res.render("admin/users", {

            title: "User Management",

            users,

            user: req.session.user

        });

    } catch (error) {

        console.log(error);

        res.send("Error loading users.");

    }

};

// ==========================
// Block User
// ==========================
exports.blockUser = async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            {

                status: "Blocked",

                isBlocked: true

            }

        );

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.send("Error blocking user.");

    }

};

// ==========================
// Activate User
// ==========================
exports.activateUser = async (req, res) => {

    try {

        await User.findByIdAndUpdate(

            req.params.id,

            {

                status: "Active",

                isBlocked: false

            }

        );

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.send("Error activating user.");

    }

};

// ==========================
// Delete User
// ==========================
exports.deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.redirect("/admin/users");

    } catch (error) {

        console.log(error);

        res.send("Error deleting user.");

    }

};
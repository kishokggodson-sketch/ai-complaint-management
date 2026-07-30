const Notification = require("../models/Notification");

exports.myNotifications = async (req, res) => {

    try {

        const notifications =
            await Notification.find({

                user: req.session.user.id

            })
            .sort({
                createdAt: -1
            });

        res.render("dashboard/notifications", {

            title: "Notifications",

            notifications,

            user: req.session.user

        });

    }

    catch (error) {

        console.log(error);

        res.send("Error");

    }

};
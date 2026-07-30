const express = require("express");
const router = express.Router();

const notificationController =
require("../controllers/notificationController");

const { isLoggedIn } =
require("../middleware/auth");

router.get(

    "/notifications",

    isLoggedIn,

    notificationController.myNotifications

);

module.exports = router;

const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController");
const { isLoggedIn } = require("../middleware/auth");

// Show Profile
router.get(
    "/profile",
    isLoggedIn,
    profileController.showProfile
);

// Update Profile
router.post(
    "/profile/update",
    isLoggedIn,
    profileController.updateProfile
);

// Change Password
router.post(
    "/profile/password",
    isLoggedIn,
    profileController.changePassword
);

module.exports = router;
const express = require("express");
const router = express.Router();

const complaintController = require("../controllers/complaintController");
const { isLoggedIn } = require("../middleware/auth");
const upload = require("../config/multer");


// Show Complaint Form
router.get(
    "/complaints/create",
    isLoggedIn,
    complaintController.showComplaintForm
);

// Submit Complaint
router.post(
    "/complaints/create",
    isLoggedIn,
    upload.fields([
        {
            name: "image",
            maxCount: 1
        },
        {
            name: "voice",
            maxCount: 1
        }
    ]),
    complaintController.submitComplaint
);

// View My Complaints
router.get(
    "/complaints",
    isLoggedIn,
    complaintController.myComplaints
);

// Complaint Details
router.get(
    "/complaints/:id",
    isLoggedIn,
    complaintController.complaintDetails
);

module.exports = router;
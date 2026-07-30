const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const { isAdmin } = require("../middleware/auth");

// Dashboard
router.get(
    "/admin/dashboard",
    isAdmin,
    adminController.dashboard
);

// All Complaints
router.get(
    "/admin/complaints",
    isAdmin,
    adminController.allComplaints
);

// Complaint Details
router.get(
    "/admin/complaints/:id",
    isAdmin,
    adminController.viewComplaint
);

// Update Complaint
router.post(
    "/admin/complaints/:id/update",
    isAdmin,
    adminController.updateComplaint
);

// Delete Complaint
router.post(
    "/admin/complaints/:id/delete",
    isAdmin,
    adminController.deleteComplaint
);

// Analytics
router.get(
    "/admin/analytics",
    isAdmin,
    adminController.analytics
);

// Assign Complaint
router.post(

    "/admin/complaints/:id/assign",

    isAdmin,

    adminController.assignComplaint

);

module.exports = router;
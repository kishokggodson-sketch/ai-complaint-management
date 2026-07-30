const express = require("express");
const router = express.Router();

const reportController = require("../controllers/reportController");
const { isAdmin } = require("../middleware/auth");

// Export Excel
router.get(
    "/admin/reports/excel",
    isAdmin,
    reportController.downloadExcel
);

// Export PDF
router.get(
    "/admin/reports/pdf",
    isAdmin,
    reportController.downloadPDF
);

module.exports = router;
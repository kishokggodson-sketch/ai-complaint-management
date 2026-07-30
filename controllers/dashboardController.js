const Complaint = require("../models/Complaint");

// ===============================
// User Dashboard
// ===============================
exports.dashboard = async (req, res) => {

    try {

        const userId = req.session.user.id;

        // Dashboard Statistics
        const totalComplaints = await Complaint.countDocuments({
            user: userId
        });

        const pendingComplaints = await Complaint.countDocuments({
            user: userId,
            status: "Pending"
        });

        const inProgressComplaints = await Complaint.countDocuments({
            user: userId,
            status: "In Progress"
        });

        const resolvedComplaints = await Complaint.countDocuments({
            user: userId,
            status: "Resolved"
        });

        // Recent Complaints
        const recentComplaints = await Complaint.find({
            user: userId
        })
        .sort({ createdAt: -1 })
        .limit(5);

        res.render("dashboard/dashboard", {
            title: "User Dashboard",
            user: req.session.user,
            totalComplaints,
            pendingComplaints,
            inProgressComplaints,
            resolvedComplaints,
            recentComplaints
        });

    } catch (error) {

        console.error(error);

        res.status(500).send("Dashboard Error");

    }

};
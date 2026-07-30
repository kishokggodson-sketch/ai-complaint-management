const Complaint = require("../models/Complaint");
const User = require("../models/User");
const Notification = require("../models/Notification");

// ===============================
// Admin Dashboard
// ===============================
exports.dashboard = async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const totalComplaints = await Complaint.countDocuments();

        const pendingComplaints = await Complaint.countDocuments({
            status: "Pending"
        });

        const inProgressComplaints = await Complaint.countDocuments({
            status: "In Progress"
        });

        const resolvedComplaints = await Complaint.countDocuments({
            status: "Resolved"
        });

        const recentComplaints = await Complaint.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .limit(10);

        res.render("admin/dashboard", {
            title: "Admin Dashboard",
            user: req.session.user,
            totalUsers,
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

// ===============================
// View All Complaints
// ===============================
exports.allComplaints = async (req, res) => {

    try {

        const search = req.query.search || "";

        const status = req.query.status || "";

        let filter = {};

        if (status) {

            filter.status = status;

        }

        let complaints = await Complaint.find(filter)
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        if (search) {

            complaints = complaints.filter(c =>
                c.title.toLowerCase().includes(search.toLowerCase()) ||
                c.complaintId.toLowerCase().includes(search.toLowerCase())
            );

        }

        res.render("admin/complaints", {
            title: "Manage Complaints",
            complaints,
            search,
            status,
            user: req.session.user
        });

    } catch (error) {

        console.error(error);

        res.status(500).send("Error");

    }

};

// ===============================
// Complaint Details
// ===============================
exports.viewComplaint = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id)
            .populate("user", "name email");

        if (!complaint) {

            return res.send("Complaint not found");

        }

        res.render("admin/complaint-details", {
            title: "Complaint Details",
            complaint,
            user: req.session.user
        });

    } catch (error) {

        console.error(error);

        res.status(500).send("Error");

    }

};

// ===============================
// Update Complaint
// ===============================
exports.updateComplaint = async (req, res) => {

    try {

        const { status, priority, adminRemark } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).send("Complaint not found");
        }

        // Update Complaint
        complaint.status = status;
        complaint.priority = priority;
        complaint.adminRemark = adminRemark;

        complaint.timeline.push({

            status,

            message: adminRemark || ("Status changed to " + status),

            date: new Date()

        });

        await complaint.save();

        // Create Notification
        await Notification.create({

            user: complaint.user,

            title: "Complaint Updated",

            message: complaint.complaintId + " is now " + status

        });

        // Send real-time notification
        global.io.to(complaint.user.toString()).emit("newNotification");

        // Send complaint update
        global.io.to(complaint.user.toString()).emit("complaintUpdated", {

            complaintId: complaint.complaintId,

            status,

            priority,

            adminRemark

        });

        // Send Real-Time Update
        if (global.io) {

            global.io.to(complaint.user.toString()).emit(

                "complaintUpdated",

                {

                    complaintId: complaint.complaintId,

                    status,

                    priority,

                    adminRemark

                }

            );

            // Optional: Notify about new notification
            global.io.to(complaint.user.toString()).emit(

                "newNotification"

            );

        }

        res.redirect("/admin/complaints/" + complaint._id);

    } catch (error) {

        console.error(error);

        res.status(500).send("Update Error");

    }

};

// ===============================
// Delete Complaint
// ===============================
exports.deleteComplaint = async (req, res) => {

    try {

        await Complaint.findByIdAndDelete(req.params.id);

        res.redirect("/admin/complaints");

    } catch (error) {

        console.error(error);

        res.status(500).send("Error");

    }

};


// ===============================
// Analytics Dashboard
// ===============================
exports.analytics = async (req, res) => {

    try {

        const totalComplaints = await Complaint.countDocuments();

        const totalUsers = await User.countDocuments();

        const pending = await Complaint.countDocuments({
            status: "Pending"
        });

        const progress = await Complaint.countDocuments({
            status: "In Progress"
        });

        const resolved = await Complaint.countDocuments({
            status: "Resolved"
        });

        // Category Statistics
        const categoryStats = await Complaint.aggregate([

            {
                $group: {
                    _id: "$category",
                    total: {
                        $sum: 1
                    }
                }
            }

        ]);

        // Monthly Report
        const monthlyStats = await Complaint.aggregate([

            {
                $group: {

                    _id: {
                        month: {
                            $month: "$createdAt"
                        }
                    },

                    total: {
                        $sum: 1
                    }

                }
            },

            {
                $sort: {
                    "_id.month": 1
                }
            }

        ]);

        res.render("admin/analytics", {

            title: "Analytics",

            user: req.session.user,

            totalUsers,

            totalComplaints,

            pending,

            progress,

            resolved,

            categoryStats,

            monthlyStats,

            categoryLabels: categoryStats.map(item => item._id),

            categoryData: categoryStats.map(item => item.total),

            monthLabels: monthlyStats.map(item => "Month " + item._id.month),

            monthData: monthlyStats.map(item => item.total)

        });

    } catch (error) {

        console.log(error);

        res.send("Analytics Error");

    }

};

// =============================
// Assign Complaint
// =============================
exports.assignComplaint = async (req, res) => {

    try {

        const {

            assignedDepartment,

            assignedOfficer

        } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {

            return res.send("Complaint not found.");

        }

        complaint.assignedDepartment = assignedDepartment;

        complaint.assignedOfficer = assignedOfficer;

        complaint.assignedDate = new Date();

        await complaint.save();

        res.redirect("/admin/complaints/" + complaint._id);

    }

    catch (error) {

        console.log(error);

        res.send("Assignment Error");

    }

};

exports.allComplaints = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;

        const limit = 10;

        const complaints = await Complaint.paginate(

            {},

            {

                page,

                limit,

                sort: {

                    createdAt: -1

                },

                populate: "user"

            }

        );

        res.render("admin/complaints", {

            title: "Manage Complaints",

            complaints: complaints.docs,

            currentPage: complaints.page,

            totalPages: complaints.totalPages,

            hasPrevPage: complaints.hasPrevPage,

            hasNextPage: complaints.hasNextPage,

            prevPage: complaints.prevPage,

            nextPage: complaints.nextPage,

            user: req.session.user,

            search: "",

            status: ""

        });

    } catch (error) {

        console.log(error);

        res.send("Pagination Error");

    }

};
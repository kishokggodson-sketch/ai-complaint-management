const express = require('express');
const router = express.Router();


const userController = require("../controllers/userController");

const { isAdmin } = require("../middleware/auth");

// Get user profile
router.get('/profile', (req, res) => {
    if (req.accepts('html')) {
        return res.render('user/profile', {
            title: 'My Profile',
            user: req.user || null
        });
    }
    res.json({ message: 'Get profile' });
});

// Update user profile
router.put('/profile', (req, res) => {
    res.json({ message: 'Update profile' });
});

// Get user dashboard
router.get('/dashboard', (req, res) => {
    if (req.accepts('html')) {
        return res.render('user/dashboard', {
            title: 'Dashboard',
            user: req.user || null,
            stats: { total: 0, open: 0, resolved: 0, closed: 0 },
            recentComplaints: [],
            unreadNotifications: 0
        });
    }
    res.json({ message: 'Get dashboard' });
});

// Get notifications
router.get('/notifications', (req, res) => {
    res.json({ notifications: [] });
});

// Mark notification as read
router.put('/notifications/:id', (req, res) => {
    res.json({ message: 'Notification marked as read' });
});

// Delete account
router.delete('/account', (req, res) => {
    res.json({ message: 'Account deleted' });
});

// View Users
router.get(
    "/admin/users",
    isAdmin,
    userController.allUsers
);

// Block User
router.post(
    "/admin/users/:id/block",
    isAdmin,
    userController.blockUser
);

// Activate User
router.post(
    "/admin/users/:id/activate",
    isAdmin,
    userController.activateUser
);

// Delete User
router.post(
    "/admin/users/:id/delete",
    isAdmin,
    userController.deleteUser
);

module.exports = router;
const adminMiddleware = (req, res, next) => {
    // Check if user exists and has admin role
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin privileges required'
        });
    }

    next();
};

// Super admin middleware (optional)
const superAdminMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    if (req.user.role !== 'superadmin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Super admin privileges required'
        });
    }

    next();
};

module.exports = {
    adminMiddleware,
    superAdminMiddleware
};
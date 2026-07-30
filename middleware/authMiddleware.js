const isLoggedIn = (req, res, next) => {

    if (req.session.user) {

        return next();

    }

    return res.redirect("/login");

};

const isAdmin = (req, res, next) => {

    if (req.session.user && req.session.user.role === "admin") {

        return next();

    }

    return res.status(403).send("Access Denied");

};

module.exports = {

    isLoggedIn,
    isAdmin

};
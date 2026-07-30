const express = require("express");
const path = require("path");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const expressLayouts = require("express-ejs-layouts");
const methodOverride = require("method-override");
const morgan = require("morgan");

const { isLoggedIn, isAdmin } = require("./middleware/auth");

// Routes
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const profileRoutes = require("./routes/profileRoutes");
const adminRoutes = require("./routes/adminRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const reportRoutes = require("./routes/reportRoutes");
const userRoutes = require("./routes/userRoutes.js");

const app = express();

const helmet=require("helmet");

const compression=require("compression");

const rateLimit=require("express-rate-limit");

app.use(helmet());

app.use(compression());

app.use(rateLimit({

windowMs:15*60*1000,

max:100

}));

// ===========================
// View Engine
// ===========================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layouts/layout");

// ===========================
// Middleware
// ===========================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use(morgan("dev"));

app.use(methodOverride("_method"));

// ===========================
// Session
// ===========================
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        cookie: {
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);

// ===========================
// Global Variables
// ===========================
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// ===========================
// Home Route
// ===========================
app.get("/", (req, res) => {
    res.render("home/index", {
        title: "AI Complaint Management Portal"
    });
});

// ===========================
// Routes
// ===========================
app.use("/", authRoutes);
app.use("/", complaintRoutes);
app.use("/", dashboardRoutes);
app.use("/", profileRoutes);
app.use("/", adminRoutes);
app.use("/", notificationRoutes);
app.use("/", reportRoutes);
app.use("/", userRoutes);

// ===========================
// 404 Page
// ===========================
app.use((req, res) => {
    res.status(404).render("errors/404", {
        title: "404 - Page Not Found"
    });
});

module.exports = app;
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();


// ========================================
// Database
// ========================================

connectDB();


// ========================================
// Middleware
// ========================================

app.use(cors());

app.use(express.json());


// ========================================
// Static Uploads
// ========================================

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);


// ========================================
// Root
// ========================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Job Portal API is running"
    });

});


// ========================================
// Routes
// ========================================

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/companies",
    companyRoutes
);

app.use(
    "/api/jobs",
    jobRoutes
);

app.use(
    "/api/applications",
    applicationRoutes
);


// ========================================
// Server
// ========================================

const PORT =
    process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});
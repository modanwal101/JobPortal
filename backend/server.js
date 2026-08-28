const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const companyRoutes = require("./routes/companyRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

console.log("authRoutes:", typeof authRoutes);
console.log("companyRoutes:", typeof companyRoutes);
console.log("jobRoutes:", typeof jobRoutes);
console.log("applicationRoutes:", typeof applicationRoutes);
console.log("aiRoutes:", typeof aiRoutes);



// ========================================
// DATABASE
// ========================================

connectDB();


// ========================================
// MIDDLEWARE
// ========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ========================================
// STATIC UPLOADS
// ========================================

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")
    )
);


// ========================================
// ROOT
// ========================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Job Portal API is running"
    });

});




// ========================================
// ROUTES
// ========================================

app.use("/api/auth", authRoutes);

app.use("/api/companies", companyRoutes);

app.use("/api/jobs", jobRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/ai", aiRoutes);

// ========================================
// ERROR HANDLER
// ========================================

app.use((err, req, res, next) => {

    console.error("Server Error:", err);

    res.status(500).json({
        success: false,
        message: err.message || "Server error"
    });

});


// ========================================
// SERVER
// ========================================

const PORT =
    process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});
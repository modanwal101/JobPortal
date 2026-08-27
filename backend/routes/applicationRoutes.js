const express = require("express");

const router = express.Router();

const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
} = require("../controllers/applicationController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");


// ========================================
// Candidate → Apply for Job
// ========================================

router.post(
    "/",
    protect,
    authorizeRoles("candidate"),
    upload.single("resume"),
    applyForJob
);


// ========================================
// Candidate → Get My Applications
// ========================================

router.get(
    "/my",
    protect,
    authorizeRoles("candidate"),
    getMyApplications
);


// ========================================
// Recruiter → Get Applicants of a Job
// ========================================

router.get(
    "/job/:jobId",
    protect,
    authorizeRoles("recruiter", "admin"),
    getJobApplications
);


// ========================================
// Recruiter → Update Application Status
// ========================================

router.put(
    "/:id/status",
    protect,
    authorizeRoles("recruiter", "admin"),
    updateApplicationStatus
);


module.exports = router;
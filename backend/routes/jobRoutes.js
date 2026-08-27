const express = require("express");

const router = express.Router();

const {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    getMyJobs
} = require("../controllers/jobController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");


// ========================================
// PUBLIC ROUTES
// ========================================

// Get all jobs
router.get(
    "/",
    getJobs
);


// ========================================
// RECRUITER ROUTES
// ========================================

// Get my jobs
// IMPORTANT: /my must come BEFORE /:id
router.get(
    "/my",
    protect,
    authorizeRoles("recruiter", "admin"),
    getMyJobs
);


// Create job
router.post(
    "/",
    protect,
    authorizeRoles("recruiter", "admin"),
    createJob
);


// ========================================
// JOB ID ROUTES
// ========================================

// Get single job
router.get(
    "/:id",
    getJobById
);


// Update job
router.put(
    "/:id",
    protect,
    authorizeRoles("recruiter", "admin"),
    updateJob
);


// Delete job
router.delete(
    "/:id",
    protect,
    authorizeRoles("recruiter", "admin"),
    deleteJob
);


module.exports = router;
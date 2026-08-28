const express = require("express");

const router = express.Router();

const {
    getRecommendations
} = require("../controllers/aiController");

const {
    protect
} = require("../middleware/authMiddleware");


// ========================================
// AI JOB RECOMMENDATIONS
// ========================================

router.get(
    "/recommendations",
    protect,
    getRecommendations
);


// ========================================
// EXPORT
// ========================================

module.exports = router;
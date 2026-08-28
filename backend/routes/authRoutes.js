const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// Register
router.post(
    "/register",
    registerUser
);

// Login
router.post(
    "/login",
    loginUser
);

// Get logged-in user
router.get(
    "/me",
    protect,
    getProfile
);

// Update profile + photo + resume
router.put(
    "/profile",
    protect,
    upload.fields([
        {
            name: "photo",
            maxCount: 1
        },
        {
            name: "resume",
            maxCount: 1
        }
    ]),
    updateProfile
);

module.exports = router;
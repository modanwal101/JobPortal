const express = require("express");

const router = express.Router();

const {
    createCompany,
    getCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany
} = require("../controllers/companyController");

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Create company
router.post(
    "/",
    protect,
    authorizeRoles("recruiter", "admin"),
    createCompany
);

// Get companies
router.get("/", getCompanies);

// Get single company
router.get("/:id", getCompanyById);

// Update company
router.put(
    "/:id",
    protect,
    authorizeRoles("recruiter", "admin"),
    updateCompany
);

// Delete company
router.delete(
    "/:id",
    protect,
    authorizeRoles("recruiter", "admin"),
    deleteCompany
);

module.exports = router;
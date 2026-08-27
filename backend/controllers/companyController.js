const Company = require("../models/Company");

// Create Company
const createCompany = async (req, res) => {
    try {
        console.log("Company Request Body:", req.body);

        const {
            name,
            description,
            website,
            location,
            logo
        } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Company name is required"
            });
        }

        const existingCompany = await Company.findOne({
            name,
            owner: req.user.id
        });

        if (existingCompany) {
            return res.status(409).json({
                success: false,
                message: "You already created this company"
            });
        }

        const company = await Company.create({
            name,
            description,
            website,
            location,
            logo,
            owner: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Company created successfully",
            company
        });

    } catch (error) {
        console.error("Create Company Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Get All Companies
const getCompanies = async (req, res) => {
    try {
        const companies = await Company.find()
            .populate("owner", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: companies.length,
            companies
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Get Single Company
const getCompanyById = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id)
            .populate("owner", "name email");

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        return res.status(200).json({
            success: true,
            company
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Update Company
const updateCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        if (company.owner.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this company"
            });
        }

        const updatedCompany = await Company.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        return res.status(200).json({
            success: true,
            message: "Company updated successfully",
            company: updatedCompany
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Delete Company
const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        if (company.owner.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this company"
            });
        }

        await company.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Company deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    createCompany,
    getCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany
};
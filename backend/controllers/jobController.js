const Job = require("../models/Job");
const Company = require("../models/Company");

// Create Job
const createJob = async (req, res) => {
    try {
        const {
            title,
            description,
            company,
            location,
            jobType,
            salaryMin,
            salaryMax,
            experience,
            skills,
            
        } = req.body;

        if (!title || !description || !company || !location) {
            return res.status(400).json({
                success: false,
                message: "Title, description, company and location are required"
            });
        }

        // Check company
        const companyExists = await Company.findById(company);

        if (!companyExists) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        // Only company owner can create job
        if (companyExists.owner.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not the owner of this company"
            });
        }

        const job = await Job.create({
            title,
            description,
            company,
            recruiter: req.user.id,
            location,
            jobType,
            salaryMin,
            salaryMax,
            experience,
            skills
        });

        const populatedJob = await Job.findById(job._id)
            .populate("company", "name location website")
            .populate("recruiter", "name email");

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job: populatedJob
        });

    } catch (error) {
        console.error("Create Job Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Get All Jobs
const getJobs = async (req, res) => {
    try {
        const {
            keyword,
            location,
            jobType,
            experience,
            page = 1,
            limit = 10
        } = req.query;

        const query = {
            status: "active"
        };

        // Keyword search
        if (keyword) {
            query.$or = [
                {
                    title: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    description: {
                        $regex: keyword,
                        $options: "i"
                    }
                },
                {
                    skills: {
                        $regex: keyword,
                        $options: "i"
                    }
                }
            ];
        }

        // Location filter
        if (location) {
            query.location = {
                $regex: location,
                $options: "i"
            };
        }

        // Job type filter
        if (jobType) {
            query.jobType = jobType;
        }

        // Experience filter
        if (experience) {
            query.experience = {
                $regex: experience,
                $options: "i"
            };
        }

        // Pagination
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        const skip = (pageNumber - 1) * limitNumber;

        const totalJobs = await Job.countDocuments(query);

        const jobs = await Job.find(query)
            .populate(
                "company",
                "name location website logo"
            )
            .populate(
                "recruiter",
                "name email"
            )
            .sort({
                createdAt: -1
            })
            .skip(skip)
            .limit(limitNumber);

        return res.status(200).json({
            success: true,
            count: jobs.length,
            totalJobs,
            currentPage: pageNumber,
            totalPages: Math.ceil(
                totalJobs / limitNumber
            ),
            jobs
        });

    } catch (error) {
        console.error("Get Jobs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Get Single Job
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate("company", "name location website logo description")
            .populate("recruiter", "name email");

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Update Job
const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.recruiter.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this job"
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )
            .populate("company", "name location")
            .populate("recruiter", "name email");

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job: updatedJob
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// Delete Job
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.recruiter.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this job"
            });
        }

        await job.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};

// ========================================
// Recruiter → Get My Jobs
// ========================================
const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            recruiter: req.user.id
        })
            .populate("company", "name")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {
        console.error("Get My Jobs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob, 
    getMyJobs
};
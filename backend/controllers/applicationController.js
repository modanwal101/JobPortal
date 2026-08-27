const Application = require("../models/Application");
const Job = require("../models/Job");

// ========================================
// Apply for Job
// ========================================
// ========================================
// Apply for Job
// ========================================
const applyForJob = async (req, res) => {
    try {
        const {
            job,
            coverLetter
        } = req.body;

        // Check Job ID
        if (!job) {
            return res.status(400).json({
                success: false,
                message: "Job ID is required"
            });
        }

        // Check Job ID format
        if (!/^[0-9a-fA-F]{24}$/.test(job)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Job ID"
            });
        }

        // Check Resume
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume"
            });
        }

        // Check Job
        const jobExists = await Job.findById(job);

        if (!jobExists) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Check Job Status
        if (jobExists.status !== "active") {
            return res.status(400).json({
                success: false,
                message: "This job is no longer active"
            });
        }

        // Check Duplicate Application
        const existingApplication =
            await Application.findOne({
                job,
                candidate: req.user.id
            });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message:
                    "You have already applied for this job"
            });
        }

        // Resume URL
        const resumeUrl =
            `/uploads/resumes/${req.file.filename}`;

        // Create Application
        const application =
            await Application.create({
                job,
                candidate: req.user.id,
                resume: resumeUrl,
                coverLetter: coverLetter || "",
                status: "applied"
            });

        // Populate
        const populatedApplication =
            await Application.findById(
                application._id
            )
                .populate(
                    "job",
                    "title location jobType salaryMin salaryMax"
                )
                .populate(
                    "candidate",
                    "name email phone"
                );

        return res.status(201).json({
            success: true,
            message:
                "Job application submitted successfully",
            application: populatedApplication
        });

    } catch (error) {

        console.error(
            "Apply Job Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};

// ========================================
// Get My Applications
// ========================================
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            candidate: req.user.id
        })
            .populate(
                "job",
                "title location jobType salaryMin salaryMax status"
            )
            .populate(
                "candidate",
                "name email"
            )
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get My Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// ========================================
// Get Applications For Job
// Recruiter
// ========================================
const getJobApplications = async (req, res) => {
    try {
        const { jobId } = req.params;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Only job owner/recruiter can see applicants
        if (job.recruiter.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to view these applications"
            });
        }

        const applications = await Application.find({
            job: jobId
        })
            .populate(
                "candidate",
                "name email phone profile"
            )
            .populate(
                "job",
                "title location jobType"
            )
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Get Job Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


// ========================================
// Update Application Status
// Recruiter
// ========================================
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        console.log("Requested status:", status);
        console.log("Application ID:", req.params.id);
        console.log("Recruiter ID:", req.user.id);

        const allowedStatuses = [
            "applied",
            "shortlisted",
            "interview",
            "rejected",
            "hired"
        ];

        // Check status
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status"
            });
        }

        // Find application
        const application = await Application.findById(
            req.params.id
        ).populate("job");

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        // Check recruiter ownership
        if (
            application.job.recruiter.toString() !==
            req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this application"
            });
        }

        // Update status
        application.status = status;

        await application.save();

        console.log(
            "Updated status:",
            application.status
        );

        // Get updated application
        const updatedApplication =
            await Application.findById(application._id)
                .populate(
                    "job",
                    "title location jobType"
                )
                .populate(
                    "candidate",
                    "name email phone"
                );

        return res.status(200).json({
            success: true,
            message: "Application status updated successfully",
            application: updatedApplication
        });

    } catch (error) {
        console.error(
            "Update Application Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplications,
    updateApplicationStatus
};
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: [true, "Job is required"]
        },

        candidate: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: [true, "Candidate is required"]
        },

        resume: {
            type: String,
            default: ""
        },

        coverLetter: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: [
                "applied",
                "shortlisted",
                "interview",
                "rejected",
                "hired"
            ],
            default: "applied"
        }
    },
    {
        timestamps: true
    }
);

// Prevent same candidate from applying to same job twice
applicationSchema.index(
    {
        job: 1,
        candidate: 1
    },
    {
        unique: true
    }
);

const Application = mongoose.model(
    "Application",
    applicationSchema
);

module.exports = Application;
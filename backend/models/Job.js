const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true
        },

        description: {
            type: String,
            required: [true, "Job description is required"]
        },

        company: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Company",
            required: [true, "Company is required"]
        },

        recruiter: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        location: {
            type: String,
            required: [true, "Location is required"]
        },

        jobType: {
            type: String,
            enum: [
                "full-time",
                "part-time",
                "internship",
                "contract"
            ],
            default: "full-time"
        },

        salaryMin: {
            type: Number,
            default: 0
        },

        salaryMax: {
            type: Number,
            default: 0
        },

        experience: {
            type: String,
            default: "Fresher"
        },

        skills: {
            type: [String],
            default: []
        },

        status: {
            type: String,
            enum: ["active", "closed"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Job", jobSchema);
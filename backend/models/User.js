const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: 2,
            maxlength: 50
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 6
        },

        role: {
            type: String,
            enum: ["candidate", "recruiter", "admin"],
            default: "candidate"
        },

        phone: {
            type: String,
            default: ""
        },

        profile: {
            headline: {
                type: String,
                default: ""
            },

            location: {
                type: String,
                default: ""
            },

            bio: {
                type: String,
                default: ""
            },

            skills: {
                type: [String],
                default: []
            },

            education: {
                type: String,
                default: ""
            },

            experience: {
                type: String,
                default: ""
            },

            resume: {
                type: String,
                default: ""
            },

            profileImage: {
                type: String,
                default: ""
            }
        }
    },

    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
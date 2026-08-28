const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ========================================
// REGISTER USER
// ========================================

const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            role
        } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists with this email"
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role: role || "candidate"
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(
            "Register Error:",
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
// LOGIN USER
// ========================================

const loginUser = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isPasswordCorrect =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",

            token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(
            "Login Error:",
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
// GET PROFILE
// ========================================

const getProfile = async (req, res) => {
    try {

        const user = await User.findById(
            req.user.id
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.error(
            "Get Profile Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to get profile",
            error: error.message
        });
    }
};


// ========================================
// UPDATE PROFILE
// ========================================

const updateProfile = async (req, res) => {
    try {

        const user = await User.findById(
            req.user.id
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }


        // ====================================
        // BASIC INFORMATION
        // ====================================

        const {
            name,
            phone,
            headline,
            location,
            bio,
            skills,
            experience,
            education
        } = req.body;


        if (name !== undefined) {
            user.name = name.trim();
        }

        if (phone !== undefined) {
            user.phone = phone.trim();
        }


        // ====================================
        // PROFILE OBJECT
        // ====================================

        if (!user.profile) {
            user.profile = {};
        }


        // ====================================
        // PROFESSIONAL INFORMATION
        // ====================================

        if (headline !== undefined) {
            user.profile.headline =
                headline.trim();
        }

        if (location !== undefined) {
            user.profile.location =
                location.trim();
        }

        if (bio !== undefined) {
            user.profile.bio =
                bio.trim();
        }

        if (experience !== undefined) {
            user.profile.experience =
                experience.trim();
        }

        if (education !== undefined) {
            user.profile.education =
                education.trim();
        }


        // ====================================
        // SKILLS
        // ====================================

        if (skills !== undefined) {

            let parsedSkills = [];

            // Frontend se JSON.stringify(array)
            if (typeof skills === "string") {

                try {

                    const parsed =
                        JSON.parse(skills);

                    if (Array.isArray(parsed)) {
                        parsedSkills = parsed;
                    }

                } catch (error) {

                    // Agar simple comma separated
                    parsedSkills = skills
                        .split(",")
                        .map(skill =>
                            skill.trim()
                        )
                        .filter(Boolean);
                }

            } else if (Array.isArray(skills)) {

                parsedSkills = skills;
            }


            // Clean skills
            user.profile.skills =
                parsedSkills
                    .map(skill =>
                        String(skill).trim()
                    )
                    .filter(Boolean);
        }


        // ====================================
        // PROFILE PHOTO
        // ====================================

        if (
            req.files &&
            req.files.photo &&
            req.files.photo.length > 0
        ) {

            const photoFile =
                req.files.photo[0];

            user.profile.profileImage =
                `/uploads/profiles/${photoFile.filename}`;
        }


        // ====================================
        // RESUME
        // ====================================

        if (
            req.files &&
            req.files.resume &&
            req.files.resume.length > 0
        ) {

            const resumeFile =
                req.files.resume[0];

            user.profile.resume =
                `/uploads/resumes/${resumeFile.filename}`;
        }


        // ====================================
        // SAVE
        // ====================================

        await user.save();


        // ====================================
        // GET UPDATED USER
        // ====================================

        const updatedUser =
            await User.findById(
                req.user.id
            ).select("-password");


        return res.status(200).json({

            success: true,

            message:
                "Profile updated successfully",

            user: updatedUser
        });

    } catch (error) {

        console.error(
            "Update Profile Error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to update profile",

            error: error.message
        });
    }
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile
};
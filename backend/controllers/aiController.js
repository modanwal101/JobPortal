const Job = require("../models/Job");
const User = require("../models/User");

// ==========================================
// AI JOB RECOMMENDATIONS
// ==========================================

const getRecommendations = async (req, res) => {
    try {
        // -------------------------------
        // Get logged-in candidate
        // -------------------------------

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // -------------------------------
        // Candidate profile
        // -------------------------------

        const candidateSkills =
            user.profile?.skills || [];

        const candidateExperience =
            user.profile?.experience || "";

        const candidateLocation =
            user.profile?.location || "";

        // Normalize skills
        const normalizedCandidateSkills =
            candidateSkills.map(skill =>
                String(skill)
                    .toLowerCase()
                    .trim()
            );

        // -------------------------------
        // Get active jobs
        // -------------------------------

        const jobs = await Job.find({
            status: "active"
        })
            .populate("company", "name")
            .sort({
                createdAt: -1
            });

        // -------------------------------
        // Calculate recommendations
        // -------------------------------

        const recommendations = jobs.map(job => {

            const jobSkills =
                Array.isArray(job.skills)
                    ? job.skills
                    : [];

            const normalizedJobSkills =
                jobSkills.map(skill =>
                    String(skill)
                        .toLowerCase()
                        .trim()
                );

            // --------------------------------
            // Matched skills
            // --------------------------------

            const matchedSkills =
                jobSkills.filter(skill =>
                    normalizedCandidateSkills.includes(
                        String(skill)
                            .toLowerCase()
                            .trim()
                    )
                );

            // --------------------------------
            // Missing skills
            // --------------------------------

            const missingSkills =
                jobSkills.filter(skill =>
                    !normalizedCandidateSkills.includes(
                        String(skill)
                            .toLowerCase()
                            .trim()
                    )
                );

            // --------------------------------
            // Skill score
            // --------------------------------

            let skillScore = 0;

            if (normalizedJobSkills.length > 0) {

                skillScore =
                    (matchedSkills.length /
                        normalizedJobSkills.length) *
                    70;
            }

            // --------------------------------
            // Experience score
            // --------------------------------

            let experienceScore = 0;

            const candidateExp =
                candidateExperience
                    .toLowerCase()
                    .trim();

            const jobExp =
                String(job.experience || "")
                    .toLowerCase()
                    .trim();

            if (
                candidateExp &&
                jobExp &&
                (
                    candidateExp.includes(jobExp) ||
                    jobExp.includes(candidateExp) ||
                    candidateExp.includes("fresher") &&
                    jobExp.includes("fresher")
                )
            ) {
                experienceScore = 15;
            }

            // --------------------------------
            // Location score
            // --------------------------------

            let locationScore = 0;

            const candidateLoc =
                candidateLocation
                    .toLowerCase()
                    .trim();

            const jobLoc =
                String(job.location || "")
                    .toLowerCase()
                    .trim();

            if (
                candidateLoc &&
                jobLoc &&
                (
                    candidateLoc.includes(jobLoc) ||
                    jobLoc.includes(candidateLoc)
                )
            ) {
                locationScore = 15;
            }

            // --------------------------------
            // Final score
            // --------------------------------

            let matchScore =
                Math.round(
                    skillScore +
                    experienceScore +
                    locationScore
                );

            // Make sure score stays 0-100
            matchScore =
                Math.max(
                    0,
                    Math.min(100, matchScore)
                );

            // --------------------------------
            // Reason
            // --------------------------------

            let reason = "";

            if (matchScore >= 80) {

                reason =
                    "Your skills and experience closely match this job.";

            } else if (matchScore >= 60) {

                reason =
                    "You have several skills required for this job, but some skills can be improved.";

            } else if (matchScore >= 40) {

                reason =
                    "You have some relevant skills, but the job requires additional technical skills.";

            } else {

                reason =
                    "This job has limited overlap with your current profile.";
            }

            // --------------------------------
            // AI Recommendation
            // --------------------------------

            let recommendation = "";

            if (missingSkills.length === 0) {

                recommendation =
                    "Your profile matches the required skills well. You should consider applying.";

            } else {

                recommendation =
                    `Improve your skills in ${missingSkills
                        .slice(0, 3)
                        .join(", ")} to increase your chances.`;
            }

            return {
                job,
                matchScore,
                matchedSkills,
                missingSkills,
                reason,
                recommendation
            };
        });

        // --------------------------------
        // Sort highest score first
        // --------------------------------

        recommendations.sort(
            (a, b) =>
                b.matchScore - a.matchScore
        );

        // --------------------------------
        // Return top 6
        // --------------------------------

        return res.status(200).json({
            success: true,

            candidate: {
                name: user.name,
                skills: candidateSkills,
                experience: candidateExperience,
                location: candidateLocation
            },

            recommendations:
                recommendations.slice(0, 6)
        });

    } catch (error) {

        console.error(
            "AI Recommendations Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to generate AI recommendations",
            error: error.message
        });
    }
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
    getRecommendations
};
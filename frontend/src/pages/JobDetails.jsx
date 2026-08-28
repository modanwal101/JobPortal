import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/jobDetails.css";

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    // ==========================================
    // STATES
    // ==========================================

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // AI STATES
    const [aiLoading, setAiLoading] = useState(false);
    const [aiMatch, setAiMatch] = useState(null);
    const [aiError, setAiError] = useState("");

    // ==========================================
    // FETCH JOB
    // ==========================================

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                `http://localhost:5000/api/jobs/${id}`
            );

            console.log("Job Details:", response.data);

            if (response.data.success) {
                setJob(response.data.job);
            } else {
                setError("Job not found.");
            }

        } catch (err) {
            console.error("Job details error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load job details."
            );

        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // AI JOB MATCH
    // ==========================================

    const getAIMatchScore = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            setAiLoading(true);
            setAiError("");
            setAiMatch(null);

            const response = await axios.get(
                `http://localhost:5000/api/ai/job-match/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("AI Match Response:", response.data);

            if (response.data.success) {
                setAiMatch(response.data.match);
            } else {
                setAiError(
                    response.data.message ||
                    "Unable to calculate AI match."
                );
            }

        } catch (err) {
            console.error("AI Match Error:", err);

            if (err.response?.status === 401) {
                setAiError("Please login again.");
            } else if (err.response?.status === 403) {
                setAiError(
                    "AI Job Match is available for candidates only."
                );
            } else {
                setAiError(
                    err.response?.data?.message ||
                    "AI matching failed."
                );
            }

        } finally {
            setAiLoading(false);
        }
    };

    // ==========================================
    // COMPANY NAME
    // ==========================================

    const getCompanyName = () => {
        if (!job?.company) {
            return "Company";
        }

        if (typeof job.company === "object") {
            return job.company.name || "Company";
        }

        return "Company";
    };

    // ==========================================
    // SALARY
    // ==========================================

    const formatSalary = () => {
        if (!job?.salaryMin && !job?.salaryMax) {
            return "Salary not disclosed";
        }

        const min = job.salaryMin
            ? (job.salaryMin / 100000).toFixed(1)
            : "0";

        const max = job.salaryMax
            ? (job.salaryMax / 100000).toFixed(1)
            : "0";

        return `₹${min}L - ₹${max}L`;
    };

    // ==========================================
    // SKILLS
    // ==========================================

    const getSkills = () => {

        // Skills already array
        if (Array.isArray(job?.skills)) {
            return job.skills;
        }

        // Skills stored as string
        if (typeof job?.skills === "string") {

            const skills = job.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean);

            return skills;
        }

        return [];
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="job-details-page">

                <div className="job-details-loading">

                    <div className="details-loader"></div>

                    <p>
                        Loading job details...
                    </p>

                </div>

            </div>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (error || !job) {

        return (
            <div className="job-details-page">

                <div className="job-details-error">

                    <div className="error-icon">
                        ⚠️
                    </div>

                    <h2>
                        Job Not Found
                    </h2>

                    <p>
                        {error || "This job does not exist."}
                    </p>

                    <button
                        onClick={() => navigate("/jobs")}
                    >
                        ← Back to Jobs
                    </button>

                </div>

            </div>
        );
    }

    const companyName = getCompanyName();
    const skills = getSkills();

    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="job-details-page">

            <div className="job-details-container">

                {/* ==================================
                    BACK BUTTON
                ================================== */}

                <button
                    className="back-jobs-button"
                    onClick={() => navigate("/jobs")}
                >
                    ← Back to Jobs
                </button>

                {/* ==================================
                    JOB HERO
                ================================== */}

                <div className="job-details-hero">

                    <div className="details-company-logo">
                        {companyName
                            .charAt(0)
                            .toUpperCase()}
                    </div>

                    <div className="details-hero-content">

                        <span className="details-status">
                            {job.status || "Active"}
                        </span>

                        <h1>
                            {job.title}
                        </h1>

                        <p className="details-company">
                            {companyName}
                        </p>

                    </div>

                </div>

                {/* ==================================
                    MAIN LAYOUT
                ================================== */}

                <div className="job-details-layout">

                    {/* ==================================
                        LEFT SIDE
                    ================================== */}

                    <main className="job-details-main">

                        {/* ABOUT JOB */}

                        <section className="details-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    💼
                                </div>

                                <h2>
                                    About the Job
                                </h2>

                            </div>

                            <p className="job-description-details">
                                {job.description ||
                                    "No description available."}
                            </p>

                        </section>

                        {/* SKILLS */}

                        <section className="details-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    🛠️
                                </div>

                                <h2>
                                    Required Skills
                                </h2>

                            </div>

                            {skills.length > 0 ? (

                                <div className="details-skills">

                                    {skills.map(
                                        (skill, index) => (

                                            <span
                                                key={`${skill}-${index}`}
                                                className="skill-chip"
                                            >
                                                {skill}
                                            </span>

                                        )
                                    )}

                                </div>

                            ) : (

                                <p className="no-skills">
                                    No specific skills mentioned.
                                </p>

                            )}

                        </section>

                        {/* COMPANY */}

                        <section className="details-section">

                            <div className="section-heading">

                                <div className="section-icon">
                                    🏢
                                </div>

                                <h2>
                                    About the Company
                                </h2>

                            </div>

                            <h3 className="company-details-name">
                                {companyName}
                            </h3>

                            {job.company?.website && (

                                <a
                                    href={job.company.website}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="company-website"
                                >
                                    Visit Company Website →
                                </a>

                            )}

                        </section>

                    </main>

                    {/* ==================================
                        RIGHT SIDEBAR
                    ================================== */}

                    <aside className="job-details-sidebar">

                        <div className="details-card">

                            <h3>
                                Job Overview
                            </h3>

                            {/* LOCATION */}

                            <div className="overview-item">

                                <div className="overview-icon">
                                    📍
                                </div>

                                <div>

                                    <span>
                                        Location
                                    </span>

                                    <strong>
                                        {job.location ||
                                            "Noida"}
                                    </strong>

                                </div>

                            </div>

                            {/* JOB TYPE */}

                            <div className="overview-item">

                                <div className="overview-icon">
                                    💼
                                </div>

                                <div>

                                    <span>
                                        Job Type
                                    </span>

                                    <strong>
                                        {job.jobType ||
                                            "Full-time"}
                                    </strong>

                                </div>

                            </div>

                            {/* EXPERIENCE */}

                            <div className="overview-item">

                                <div className="overview-icon">
                                    👨‍💻
                                </div>

                                <div>

                                    <span>
                                        Experience
                                    </span>

                                    <strong>
                                        {job.experience ||
                                            "Fresher"}
                                    </strong>

                                </div>

                            </div>

                            {/* SALARY */}

                            <div className="overview-item">

                                <div className="overview-icon">
                                    💰
                                </div>

                                <div>

                                    <span>
                                        Salary
                                    </span>

                                    <strong className="salary-value">
                                        {formatSalary()}
                                    </strong>

                                </div>

                            </div>

                            {/* ==================================
                                AI MATCH BUTTON
                            ================================== */}

                            <button
                                className="ai-match-button"
                                onClick={getAIMatchScore}
                                disabled={aiLoading}
                            >
                                {aiLoading
                                    ? "🤖 Analyzing..."
                                    : "🤖 Check AI Job Match"}
                            </button>

                            {/* AI ERROR */}

                            {aiError && (
                                <div className="ai-error">
                                    ⚠️ {aiError}
                                </div>
                            )}

                            {/* AI RESULT */}

                            {aiMatch && (

                                <div className="ai-match-card">

                                    <div className="ai-match-header">

                                        <span>
                                            🤖
                                        </span>

                                        <div>

                                            <h3>
                                                AI Job Match
                                            </h3>

                                            <p>
                                                Based on your profile and job requirements
                                            </p>

                                        </div>

                                    </div>

                                    {/* SCORE */}

                                    <div className="ai-score">

                                        <strong>
                                            {aiMatch.matchScore}%
                                        </strong>

                                        <span>
                                            Match Score
                                        </span>

                                    </div>

                                    {/* MATCHED SKILLS */}

                                    {aiMatch.matchedSkills?.length > 0 && (

                                        <div className="ai-skill-section">

                                            <h4>
                                                ✅ Matched Skills
                                            </h4>

                                            <div className="ai-skills">

                                                {aiMatch.matchedSkills.map(
                                                    (skill, index) => (
                                                        <span key={index}>
                                                            {skill}
                                                        </span>
                                                    )
                                                )}

                                            </div>

                                        </div>

                                    )}

                                    {/* MISSING SKILLS */}

                                    {aiMatch.missingSkills?.length > 0 && (

                                        <div className="ai-skill-section">

                                            <h4>
                                                📚 Skills to Improve
                                            </h4>

                                            <div className="ai-skills">

                                                {aiMatch.missingSkills.map(
                                                    (skill, index) => (
                                                        <span key={index}>
                                                            {skill}
                                                        </span>
                                                    )
                                                )}

                                            </div>

                                        </div>

                                    )}

                                    {/* REASON */}

                                    {aiMatch.reason && (

                                        <div className="ai-reason">

                                            <h4>
                                                Why this score?
                                            </h4>

                                            <p>
                                                {aiMatch.reason}
                                            </p>

                                        </div>

                                    )}

                                    {/* RECOMMENDATION */}

                                    {aiMatch.recommendation && (

                                        <div className="ai-recommendation">

                                            <h4>
                                                💡 Recommendation
                                            </h4>

                                            <p>
                                                {aiMatch.recommendation}
                                            </p>

                                        </div>

                                    )}

                                </div>

                            )}

                            {/* ==================================
                                APPLY
                            ================================== */}

                            <button
                                className="apply-button"
                                onClick={() =>
                                    navigate(
                                        `/jobs/${job._id}/apply`
                                    )
                                }
                            >
                                Apply Now

                                <span>
                                    →
                                </span>

                            </button>

                        </div>

                        {/* QUICK INFO */}

                        <div className="quick-info-card">

                            <div className="quick-info-icon">
                                🚀
                            </div>

                            <div>

                                <strong>
                                    Ready to apply?
                                </strong>

                                <p>
                                    Take the next step
                                    in your career.
                                </p>

                            </div>

                        </div>

                    </aside>

                </div>

            </div>

        </div>
    );
}

export default JobDetails;
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/jobDetails.css";

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchJob();
    }, [id]);

    // ==========================================
    // FETCH JOB
    // ==========================================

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

        // Case 1: skills already array
        if (Array.isArray(job?.skills)) {
            return job.skills;
        }

        // Case 2: skills is string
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


                            {/* APPLY */}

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
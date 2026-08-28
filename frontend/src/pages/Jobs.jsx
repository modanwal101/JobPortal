import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

import "../styles/jobs.css";

function Jobs() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // ========================================
    // SEARCH
    // ========================================

    const [keyword, setKeyword] = useState(
        searchParams.get("search") || ""
    );

    const [location, setLocation] = useState("");

    // ========================================
    // JOBS
    // ========================================

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================
    // AI RECOMMENDATIONS
    // ========================================

    const [recommendations, setRecommendations] = useState([]);
    const [recommendationLoading, setRecommendationLoading] =
        useState(false);

    // ========================================
    // FETCH JOBS
    // ========================================

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/api/jobs"
            );

            console.log("Jobs Response:", response.data);

            if (response.data.success) {
                setJobs(response.data.jobs || []);
            } else {
                setJobs([]);

                setError(
                    response.data.message ||
                    "Unable to load jobs."
                );
            }
        } catch (err) {
            console.error("Fetch Jobs Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load jobs. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // AI RECOMMENDATIONS
    // ========================================

    useEffect(() => {
        fetchRecommendations();
    }, []);

    const fetchRecommendations = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            setRecommendations([]);
            return;
        }

        try {
            setRecommendationLoading(true);

            const response = await axios.get(
                "http://localhost:5000/api/ai/recommendations",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "AI Recommendations:",
                response.data
            );

            if (response.data.success) {
                setRecommendations(
                    response.data.recommendations || []
                );
            } else {
                setRecommendations([]);
            }
        } catch (err) {
            console.error(
                "AI Recommendations Error:",
                err
            );

            setRecommendations([]);
        } finally {
            setRecommendationLoading(false);
        }
    };

    // ========================================
    // SEARCH FILTER
    // ========================================

    const filteredJobs = jobs.filter((job) => {
        const searchText =
            keyword.toLowerCase().trim();

        const locationText =
            location.toLowerCase().trim();

        const title =
            job.title?.toLowerCase() || "";

        const description =
            job.description?.toLowerCase() || "";

        const jobLocation =
            job.location?.toLowerCase() || "";

        const companyName =
            typeof job.company === "object" &&
            job.company !== null
                ? job.company.name?.toLowerCase() || ""
                : typeof job.company === "string"
                    ? job.company.toLowerCase()
                    : "";

        const jobSkills = Array.isArray(job.skills)
            ? job.skills.join(" ").toLowerCase()
            : "";

        const matchesKeyword =
            !searchText ||
            title.includes(searchText) ||
            description.includes(searchText) ||
            companyName.includes(searchText) ||
            jobSkills.includes(searchText);

        const matchesLocation =
            !locationText ||
            jobLocation.includes(locationText);

        return (
            matchesKeyword &&
            matchesLocation
        );
    });

    // ========================================
    // SEARCH BUTTON
    // ========================================

    const handleSearch = (e) => {
        e.preventDefault();

        navigate(
            keyword || location
                ? `/jobs?search=${encodeURIComponent(keyword)}`
                : "/jobs"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // ========================================
    // CLEAR SEARCH
    // ========================================

    const handleClearSearch = () => {
        setKeyword("");
        setLocation("");

        navigate("/jobs");
    };

    // ========================================
    // COMPANY NAME
    // ========================================

    const getCompanyName = (company) => {
        if (
            typeof company === "object" &&
            company !== null
        ) {
            return company.name || "Company";
        }

        if (typeof company === "string") {
            return company;
        }

        return "Company";
    };

    // ========================================
    // SALARY
    // ========================================

    const formatSalary = (min, max) => {
        if (!min && !max) {
            return "Salary not disclosed";
        }

        const minLakh = min
            ? (min / 100000).toFixed(1)
            : "0";

        const maxLakh = max
            ? (max / 100000).toFixed(1)
            : "0";

        return `₹${minLakh}L - ₹${maxLakh}L`;
    };

    // ========================================
    // MATCH SCORE
    // ========================================

    const getScoreClass = (score) => {
        if (score >= 80) {
            return "excellent";
        }

        if (score >= 60) {
            return "good";
        }

        return "low";
    };

    // ========================================
    // LOADING
    // ========================================

    if (loading) {
        return (
            <div className="jobs-page">
                <div className="jobs-container">
                    <div className="jobs-loading">
                        <div className="jobs-spinner"></div>

                        <p>
                            Loading jobs...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // ========================================
    // PAGE
    // ========================================

    return (
        <div className="jobs-page">

            <div className="jobs-container">

                {/* =====================================
                    HEADER
                ====================================== */}

                <div className="jobs-header">

                    <div>
                        <span className="jobs-label">
                            CAREER OPPORTUNITIES
                        </span>

                        <h1>
                            Find Your{" "}
                            <span>
                                Dream Job
                            </span>
                        </h1>

                        <p>
                            Explore the latest
                            opportunities from
                            companies hiring talented
                            developers.
                        </p>
                    </div>

                    <div className="jobs-count">
                        <strong>
                            {filteredJobs.length}
                        </strong>

                        <span>
                            Jobs Available
                        </span>
                    </div>

                </div>


                {/* =====================================
                    SEARCH
                ====================================== */}

                <form
                    className="jobs-search"
                    onSubmit={handleSearch}
                >

                    {/* Keyword */}

                    <div className="search-field">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, skills or company..."
                            value={keyword}
                            onChange={(e) =>
                                setKeyword(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    {/* Location */}

                    <div className="search-field">

                        <span>
                            📍
                        </span>

                        <input
                            type="text"
                            placeholder="Location"
                            value={location}
                            onChange={(e) =>
                                setLocation(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    {/* Search */}

                    <button
                        type="submit"
                        className="search-jobs-button"
                    >
                        Search Jobs
                        <span>→</span>
                    </button>


                    {/* Clear */}

                    {(keyword || location) && (
                        <button
                            type="button"
                            className="clear-search-button"
                            onClick={
                                handleClearSearch
                            }
                        >
                            Clear
                        </button>
                    )}

                </form>


                {/* =====================================
                    ERROR
                ====================================== */}

                {error && (
                    <div className="jobs-error">

                        <span>
                            ⚠️
                        </span>

                        {error}

                        <button
                            onClick={fetchJobs}
                        >
                            Try Again
                        </button>

                    </div>
                )}


                {/* ==========================================
                    AI RECOMMENDATIONS
                ========================================== */}

                {localStorage.getItem("token") && (

                    <section className="ai-recommendations">

                        {/* AI HEADER */}

                        <div className="ai-recommendations-header">

                            <div>

                                <span className="ai-badge">
                                    🤖 AI POWERED
                                </span>

                                <h2>
                                    Recommended Jobs For You
                                </h2>

                                <p>
                                    AI matched jobs based on
                                    your profile, skills and
                                    experience.
                                </p>

                            </div>

                        </div>


                        {/* AI LOADING */}

                        {recommendationLoading && (

                            <div className="ai-loading">

                                <div className="ai-loader">
                                    🤖
                                </div>

                                <h3>
                                    AI is analyzing jobs...
                                </h3>

                                <p>
                                    Finding the best
                                    opportunities for you.
                                </p>

                            </div>

                        )}


                        {/* AI RECOMMENDATIONS */}

                        {!recommendationLoading &&
                            recommendations.length > 0 && (

                                <div className="recommended-jobs">

                                    {recommendations
                                        .slice(0, 6)
                                        .map((item, index) => {

                                            const job =
                                                item.job || {};

                                            const score =
                                                Number(
                                                    item.matchScore
                                                ) || 0;

                                            const matchedSkills =
                                                Array.isArray(
                                                    item.matchedSkills
                                                )
                                                    ? item.matchedSkills
                                                    : [];

                                            const missingSkills =
                                                Array.isArray(
                                                    item.missingSkills
                                                )
                                                    ? item.missingSkills
                                                    : [];

                                            return (

                                                <div
                                                    className="recommended-card"
                                                    key={
                                                        job._id ||
                                                        index
                                                    }
                                                >

                                                    {/* CARD TOP */}

                                                    <div className="recommended-card-top">

                                                        <div className="recommended-title">

                                                            <h3>
                                                                {job.title ||
                                                                    "Job Opportunity"}
                                                            </h3>

                                                            <p>
                                                                {getCompanyName(
                                                                    job.company
                                                                )}
                                                            </p>

                                                        </div>


                                                        {/* SCORE */}

                                                        <div
                                                            className={`match-score ${getScoreClass(
                                                                score
                                                            )}`}
                                                        >

                                                            <strong>
                                                                {score}%
                                                            </strong>

                                                            <span>
                                                                Match
                                                            </span>

                                                        </div>

                                                    </div>


                                                    {/* JOB INFO */}

                                                    <div className="recommended-info">

                                                        <span>
                                                            📍{" "}
                                                            {job.location ||
                                                                "Location not specified"}
                                                        </span>

                                                        <span>
                                                            💼{" "}
                                                            {job.jobType ||
                                                                "Full-time"}
                                                        </span>

                                                        <span>
                                                            👨‍💻{" "}
                                                            {job.experience ||
                                                                "Fresher"}
                                                        </span>

                                                    </div>


                                                    {/* MATCHED SKILLS */}

                                                    {matchedSkills.length > 0 && (

                                                        <div className="skill-section">

                                                            <strong>
                                                                ✅ Matched Skills
                                                            </strong>

                                                            <div className="skill-list">

                                                                {matchedSkills
                                                                    .slice(0, 5)
                                                                    .map(
                                                                        (
                                                                            skill,
                                                                            skillIndex
                                                                        ) => (

                                                                            <span
                                                                                key={
                                                                                    skillIndex
                                                                                }
                                                                                className="matched-skill"
                                                                            >
                                                                                {skill}
                                                                            </span>

                                                                        )
                                                                    )}

                                                            </div>

                                                        </div>

                                                    )}


                                                    {/* MISSING SKILLS */}

                                                    {missingSkills.length > 0 && (

                                                        <div className="skill-section">

                                                            <strong>
                                                                📚 Skills to Improve
                                                            </strong>

                                                            <div className="skill-list">

                                                                {missingSkills
                                                                    .slice(0, 5)
                                                                    .map(
                                                                        (
                                                                            skill,
                                                                            skillIndex
                                                                        ) => (

                                                                            <span
                                                                                key={
                                                                                    skillIndex
                                                                                }
                                                                                className="missing-skill"
                                                                            >
                                                                                {skill}
                                                                            </span>

                                                                        )
                                                                    )}

                                                            </div>

                                                        </div>

                                                    )}


                                                    {/* AI REASON */}

                                                    {item.reason && (

                                                        <div className="ai-reason">

                                                            <strong>
                                                                💡 Why this match?
                                                            </strong>

                                                            <p>
                                                                {
                                                                    item.reason
                                                                }
                                                            </p>

                                                        </div>

                                                    )}


                                                    {/* AI RECOMMENDATION */}

                                                    {item.recommendation && (

                                                        <div className="ai-recommendation-text">

                                                            <strong>
                                                                🎯 AI Recommendation
                                                            </strong>

                                                            <p>
                                                                {
                                                                    item.recommendation
                                                                }
                                                            </p>

                                                        </div>

                                                    )}


                                                    {/* VIEW JOB */}

                                                    <Link
                                                        to={`/jobs/${job._id}`}
                                                        className="view-job-btn"
                                                    >
                                                        View Job
                                                        <span>
                                                            →
                                                        </span>
                                                    </Link>

                                                </div>

                                            );
                                        })}

                                </div>

                            )}


                        {/* NO AI RECOMMENDATION */}

                        {!recommendationLoading &&
                            recommendations.length === 0 && (

                                <div className="no-recommendations">

                                    <span>
                                        🤖
                                    </span>

                                    <h3>
                                        No AI Recommendations Yet
                                    </h3>

                                    <p>
                                        Complete your profile
                                        and add technical
                                        skills to get
                                        personalized job
                                        recommendations.
                                    </p>

                                    <Link
                                        to="/profile"
                                        className="complete-profile-btn"
                                    >
                                        Complete Profile →
                                    </Link>

                                </div>

                            )}

                    </section>

                )}


                {/* =====================================
                    NO JOBS
                ====================================== */}

                {!error &&
                    filteredJobs.length === 0 && (

                        <div className="no-jobs">

                            <div className="no-jobs-icon">
                                🔍
                            </div>

                            <h2>
                                No Jobs Found
                            </h2>

                            <p>
                                Try another job title,
                                skill, company or
                                location.
                            </p>

                            {(keyword ||
                                location) && (

                                    <button
                                        onClick={
                                            handleClearSearch
                                        }
                                    >
                                        Clear Search
                                    </button>

                                )}

                        </div>

                    )}


                {/* =====================================
                    NORMAL JOBS GRID
                ====================================== */}

                {!error &&
                    filteredJobs.length > 0 && (

                        <div className="jobs-grid">

                            {filteredJobs.map(
                                (job) => {

                                    const companyName =
                                        getCompanyName(
                                            job.company
                                        );

                                    return (

                                        <div
                                            className="job-card"
                                            key={job._id}
                                        >

                                            {/* CARD TOP */}

                                            <div className="job-card-top">

                                                <div className="company-logo">

                                                    {companyName
                                                        .charAt(0)
                                                        .toUpperCase()}

                                                </div>

                                                <span className="job-status">

                                                    {job.status ||
                                                        "active"}

                                                </span>

                                            </div>


                                            {/* CONTENT */}

                                            <div className="job-content">

                                                <h2>
                                                    {job.title ||
                                                        "Job Title"}
                                                </h2>

                                                <p className="company-name">
                                                    {companyName}
                                                </p>


                                                {/* JOB INFO */}

                                                <div className="job-info">

                                                    <span>
                                                        📍{" "}
                                                        {job.location ||
                                                            "Noida"}
                                                    </span>

                                                    <span>
                                                        💼{" "}
                                                        {job.jobType ||
                                                            "Full-time"}
                                                    </span>

                                                    <span>
                                                        👨‍💻{" "}
                                                        {job.experience ||
                                                            "Fresher"}
                                                    </span>

                                                </div>


                                                {/* DESCRIPTION */}

                                                <p className="job-description">

                                                    {job.description ||
                                                        "No description available."}

                                                </p>


                                                {/* SKILLS */}

                                                {job.skills &&
                                                    job.skills.length >
                                                    0 && (

                                                        <div className="job-skills">

                                                            {job.skills.map(
                                                                (
                                                                    skill,
                                                                    index
                                                                ) => (

                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >
                                                                        {
                                                                            skill
                                                                        }
                                                                    </span>

                                                                )
                                                            )}

                                                        </div>

                                                    )}

                                            </div>


                                            {/* CARD BOTTOM */}

                                            <div className="job-card-bottom">

                                                {/* SALARY */}

                                                <div className="job-salary">

                                                    <small>
                                                        Salary
                                                    </small>

                                                    <strong>
                                                        {formatSalary(
                                                            job.salaryMin,
                                                            job.salaryMax
                                                        )}
                                                    </strong>

                                                </div>


                                                {/* VIEW DETAILS */}

                                                <button
                                                    className="view-job-button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/jobs/${job._id}`
                                                        )
                                                    }
                                                >
                                                    View Details

                                                    <span>
                                                        →
                                                    </span>

                                                </button>

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    )}

            </div>

        </div>
    );
}

export default Jobs;
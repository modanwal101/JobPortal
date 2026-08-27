import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

import "../styles/jobs.css";

function Jobs() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // ========================================
    // Search values
    // ========================================

    const [keyword, setKeyword] = useState(
        searchParams.get("search") || ""
    );

    const [location, setLocation] = useState("");

    // ========================================
    // Jobs state
    // ========================================

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================
    // Fetch jobs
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
    // Search filter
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
                : "";

        // Search in title, description and company
        const matchesKeyword =
            !searchText ||
            title.includes(searchText) ||
            description.includes(searchText) ||
            companyName.includes(searchText);

        // Search location
        const matchesLocation =
            !locationText ||
            jobLocation.includes(locationText);

        return (
            matchesKeyword &&
            matchesLocation
        );
    });

    // ========================================
    // Search button
    // ========================================

    const handleSearch = (e) => {
        e.preventDefault();

        // Filtering is already handled by state.
        // This function is kept for the search button.

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // ========================================
    // Clear filters
    // ========================================

    const handleClearSearch = () => {
        setKeyword("");
        setLocation("");

        navigate("/jobs");
    };

    // ========================================
    // Company name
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
    // Salary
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
    // Loading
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
    // Page
    // ========================================

    return (
        <div className="jobs-page">

            <div className="jobs-container">

                {/* =====================================
                    Header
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
                    Search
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
                        <span>
                            →
                        </span>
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
                    Error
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


                {/* =====================================
                    No Jobs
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
                    Jobs Grid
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

                                            {/* Card Top */}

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


                                            {/* Content */}

                                            <div className="job-content">

                                                <h2>
                                                    {job.title ||
                                                        "Job Title"}
                                                </h2>


                                                <p className="company-name">

                                                    {companyName}

                                                </p>


                                                {/* Job Info */}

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


                                                {/* Description */}

                                                <p className="job-description">

                                                    {job.description ||
                                                        "No description available."}

                                                </p>


                                                {/* Skills */}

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


                                            {/* Bottom */}

                                            <div className="job-card-bottom">

                                                {/* Salary */}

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


                                                {/* View Details */}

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
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/applications.css";

function Applications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                "http://localhost:5000/api/applications/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "Applications Response:",
                response.data
            );

            if (response.data.success) {
                setApplications(
                    response.data.applications || []
                );
            }

        } catch (err) {
            console.error(
                "Applications Error:",
                err.response?.data || err
            );

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Unable to load applications."
            );

        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        return status
            ?.toLowerCase()
            .replace(/\s+/g, "-") || "applied";
    };

    const formatDate = (date) => {
        if (!date) {
            return "N/A";
        }

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };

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

    const getResumeUrl = (resume) => {
        if (!resume) {
            return null;
        }

        // Already URL
        if (resume.startsWith("http")) {
            return resume;
        }

        // Windows path convert
        const fileName =
            resume
                .replace(/\\/g, "/")
                .split("/")
                .pop();

        return `http://localhost:5000/uploads/resumes/${fileName}`;
    };

    if (loading) {
        return (
            <div className="applications-page">

                <div className="applications-container">

                    <div className="applications-loading">

                        <div className="applications-spinner"></div>

                        <p>
                            Loading your applications...
                        </p>

                    </div>

                </div>

            </div>
        );
    }

    return (
        <div className="applications-page">

            <div className="applications-container">

                {/* Header */}

                <div className="applications-header">

                    <div>

                        <span className="applications-label">
                            YOUR CAREER JOURNEY
                        </span>

                        <h1>
                            My Applications
                        </h1>

                        <p>
                            Track all the jobs you have
                            applied for in one place.
                        </p>

                    </div>

                    <div className="applications-count">

                        <strong>
                            {applications.length}
                        </strong>

                        <span>
                            Applications
                        </span>

                    </div>

                </div>


                {/* Error */}

                {error && (
                    <div className="applications-error">
                        ❌ {error}
                    </div>
                )}


                {/* Empty */}

                {!error &&
                    applications.length === 0 && (
                        <div className="applications-empty">

                            <div className="empty-icon">
                                📄
                            </div>

                            <h2>
                                No Applications Yet
                            </h2>

                            <p>
                                You haven't applied for
                                any jobs yet.
                            </p>

                            <button
                                onClick={() =>
                                    navigate("/jobs")
                                }
                            >
                                Find Jobs →
                            </button>

                        </div>
                    )}


                {/* Applications */}

                {!error &&
                    applications.length > 0 && (

                        <div className="applications-list">

                            {applications.map(
                                (application) => {

                                    const job =
                                        application.job;

                                    if (!job) {
                                        return null;
                                    }

                                    const resumeUrl =
                                        getResumeUrl(
                                            application.resume
                                        );

                                    return (
                                        <div
                                            className="application-card"
                                            key={
                                                application._id
                                            }
                                        >

                                            {/* Top */}

                                            <div className="application-top">

                                                <div className="application-company-logo">
                                                    {job.title
                                                        ?.charAt(
                                                            0
                                                        )
                                                        .toUpperCase() ||
                                                        "J"}
                                                </div>

                                                <div className="application-title">

                                                    <h2>
                                                        {
                                                            job.title
                                                        }
                                                    </h2>

                                                    <p>
                                                        {job.company
                                                            ?.name ||
                                                            job.company ||
                                                            "Company"}
                                                    </p>

                                                </div>

                                                <span
                                                    className={`application-status ${getStatusClass(
                                                        application.status
                                                    )}`}
                                                >
                                                    {application.status ||
                                                        "applied"}
                                                </span>

                                            </div>


                                            {/* Details */}

                                            <div className="application-details">

                                                <div>

                                                    <span>
                                                        📍 Location
                                                    </span>

                                                    <strong>
                                                        {job.location ||
                                                            "Not specified"}
                                                    </strong>

                                                </div>

                                                <div>

                                                    <span>
                                                        💼 Job Type
                                                    </span>

                                                    <strong>
                                                        {job.jobType ||
                                                            "Full-time"}
                                                    </strong>

                                                </div>

                                                <div>

                                                    <span>
                                                        💰 Salary
                                                    </span>

                                                    <strong>
                                                        {formatSalary(
                                                            job.salaryMin,
                                                            job.salaryMax
                                                        )}
                                                    </strong>

                                                </div>

                                                <div>

                                                    <span>
                                                        📅 Applied
                                                    </span>

                                                    <strong>
                                                        {formatDate(
                                                            application.createdAt
                                                        )}
                                                    </strong>

                                                </div>

                                            </div>


                                            {/* Bottom */}

                                            <div className="application-bottom">

                                                <div className="application-actions">

                                                    {resumeUrl && (
                                                        <a
                                                            href={
                                                                resumeUrl
                                                            }
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="resume-button"
                                                        >
                                                            📄 View Resume
                                                        </a>
                                                    )}

                                                    <button
                                                        className="job-button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/jobs/${job._id}`
                                                            )
                                                        }
                                                    >
                                                        View Job →
                                                    </button>

                                                </div>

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

export default Applications;
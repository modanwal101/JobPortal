import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/recruiterApplications.css";

function RecruiterApplications() {
    const { jobId } = useParams();
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // ========================================
    // Fetch Applications
    // ========================================

    useEffect(() => {
        fetchApplications();
    }, [jobId]);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const token =
                localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                `http://localhost:5000/api/applications/job/${jobId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "Recruiter Applications:",
                response.data
            );

            if (response.data.success) {
                const apps =
                    response.data.applications || [];

                setApplications(apps);

                if (apps.length > 0 && apps[0].job) {
                    setJob(apps[0].job);
                }
            }

        } catch (err) {
            console.error(
                "Fetch Applications Error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Unable to load applications."
            );

        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // Update Status
    // ========================================

    const updateStatus = async (
        applicationId,
        status
    ) => {
        try {
            setUpdatingId(applicationId);

            const token =
                localStorage.getItem("token");

            const response = await axios.put(
                `http://localhost:5000/api/applications/${applicationId}/status`,
                {
                    status,
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "Status Response:",
                response.data
            );

            if (response.data.success) {

                setApplications((prev) =>
                    prev.map((application) =>
                        application._id ===
                        applicationId
                            ? {
                                ...application,
                                status,
                            }
                            : application
                    )
                );
            }

        } catch (err) {
            console.error(
                "Update Status Error:",
                err.response?.data || err
            );

            alert(
                err.response?.data?.message ||
                "Unable to update status."
            );

        } finally {
            setUpdatingId(null);
        }
    };

    // ========================================
    // Resume URL
    // ========================================

    const getResumeUrl = (resume) => {
        if (!resume) {
            return null;
        }

        if (resume.startsWith("http")) {
            return resume;
        }

        if (resume.startsWith("/uploads")) {
            return `http://localhost:5000${resume}`;
        }

        const fileName =
            resume
                .replace(/\\/g, "/")
                .split("/")
                .pop();

        return `http://localhost:5000/uploads/resumes/${fileName}`;
    };

    // ========================================
    // Loading
    // ========================================

    if (loading) {
        return (
            <div className="recruiter-applications-page">

                <div className="recruiter-loading">

                    <div className="recruiter-spinner"></div>

                    <p>
                        Loading applications...
                    </p>

                </div>

            </div>
        );
    }

    // ========================================
    // Main
    // ========================================

    return (
        <div className="recruiter-applications-page">

            <div className="recruiter-applications-container">

                {/* Back */}

                <button
                    className="recruiter-back"
                    onClick={() =>
                        navigate("/jobs")
                    }
                >
                    ← Back
                </button>


                {/* Header */}

                <div className="recruiter-header">

                    <div>

                        <span>
                            RECRUITER DASHBOARD
                        </span>

                        <h1>
                            Applications
                        </h1>

                        <p>
                            Review candidates and
                            manage their application status.
                        </p>

                    </div>

                    <div className="candidate-count">

                        <strong>
                            {applications.length}
                        </strong>

                        <small>
                            Candidates
                        </small>

                    </div>

                </div>


                {/* Job */}

                {job && (
                    <div className="recruiter-job-card">

                        <div className="recruiter-job-icon">
                            {job.title
                                ?.charAt(0)
                                .toUpperCase() || "J"}
                        </div>

                        <div>

                            <span>
                                JOB
                            </span>

                            <h2>
                                {job.title}
                            </h2>

                            <p>
                                📍 {job.location ||
                                    "Location not specified"}
                            </p>

                        </div>

                    </div>
                )}


                {/* Error */}

                {error && (
                    <div className="recruiter-error">
                        ❌ {error}
                    </div>
                )}


                {/* Empty */}

                {!error &&
                    applications.length === 0 && (

                        <div className="recruiter-empty">

                            <div>
                                👥
                            </div>

                            <h2>
                                No Applications Yet
                            </h2>

                            <p>
                                No candidates have applied
                                for this job yet.
                            </p>

                        </div>
                    )}


                {/* Candidates */}

                <div className="candidate-list">

                    {applications.map(
                        (application, index) => {

                            const candidate =
                                application.candidate;

                            const resumeUrl =
                                getResumeUrl(
                                    application.resume
                                );

                            return (
                                <div
                                    className="candidate-card"
                                    key={
                                        application._id
                                    }
                                >

                                    {/* Candidate Header */}

                                    <div className="candidate-header">

                                        <div className="candidate-number">
                                            #{index + 1}
                                        </div>

                                        <div className="candidate-avatar">
                                            {candidate?.name
                                                ?.charAt(0)
                                                .toUpperCase() ||
                                                "C"}
                                        </div>

                                        <div className="candidate-main">

                                            <h2>
                                                {candidate?.name ||
                                                    "Candidate"}
                                            </h2>

                                            <p>
                                                {candidate?.email ||
                                                    "Email not available"}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Candidate Info */}

                                    <div className="candidate-info">

                                        <div>

                                            <span>
                                                📧 Email
                                            </span>

                                            <strong>
                                                {candidate?.email ||
                                                    "N/A"}
                                            </strong>

                                        </div>

                                        <div>

                                            <span>
                                                📱 Phone
                                            </span>

                                            <strong>
                                                {candidate?.phone ||
                                                    "N/A"}
                                            </strong>

                                        </div>

                                        <div>

                                            <span>
                                                📅 Applied
                                            </span>

                                            <strong>
                                                {application.createdAt
                                                    ? new Date(
                                                        application.createdAt
                                                    ).toLocaleDateString(
                                                        "en-IN"
                                                    )
                                                    : "N/A"}
                                            </strong>

                                        </div>

                                    </div>


                                    {/* Cover Letter */}

                                    {application.coverLetter && (
                                        <div className="cover-letter">

                                            <h3>
                                                Cover Letter
                                            </h3>

                                            <p>
                                                {
                                                    application.coverLetter
                                                }
                                            </p>

                                        </div>
                                    )}


                                    {/* Bottom */}

                                    <div className="candidate-bottom">

                                        {/* Resume */}

                                        <div>

                                            {resumeUrl && (
                                                <a
                                                    href={
                                                        resumeUrl
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="resume-btn"
                                                >
                                                    📄 View Resume
                                                </a>
                                            )}

                                        </div>


                                        {/* Status */}

                                        <div className="status-section">

                                            <label>
                                                Application Status
                                            </label>

                                            <select
                                                value={
                                                    application.status ||
                                                    "applied"
                                                }
                                                disabled={
                                                    updatingId ===
                                                    application._id
                                                }
                                                onChange={(e) =>
                                                    updateStatus(
                                                        application._id,
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="applied">
                                                    Applied
                                                </option>

                                                <option value="shortlisted">
                                                    Shortlisted
                                                </option>

                                                <option value="interview">
                                                    Interview
                                                </option>

                                                <option value="rejected">
                                                    Rejected
                                                </option>

                                                <option value="hired">
                                                    Hired
                                                </option>

                                            </select>

                                        </div>

                                    </div>

                                </div>
                            );
                        }
                    )}

                </div>

            </div>

        </div>
    );
}

export default RecruiterApplications;
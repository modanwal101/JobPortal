import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/applyJob.css";

function ApplyJob() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [resumeFile, setResumeFile] = useState(null);
    const [coverLetter, setCoverLetter] = useState("");

    // ========================================
    // Load Job + User
    // ========================================

    useEffect(() => {
        fetchJob();
        loadUser();
    }, [id]);

    // ========================================
    // Get Job Details
    // ========================================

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
                setError("Job not found");
            }

        } catch (err) {
            console.error("Fetch Job Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load job details."
            );
        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // Load Logged-in User
    // ========================================

    const loadUser = () => {
        try {
            const savedUser =
                localStorage.getItem("user");

            if (savedUser) {
                const user = JSON.parse(savedUser);

                setFullName(user.name || "");
                setEmail(user.email || "");
                setPhone(user.phone || "");
            }

        } catch (error) {
            console.error(
                "User loading error:",
                error
            );
        }
    };

    // ========================================
    // Resume Change
    // ========================================

    const handleResumeChange = (e) => {
        const file = e.target.files[0];

        if (!file) {
            return;
        }

        // PDF only
        if (file.type !== "application/pdf") {
            setError(
                "Please select a PDF resume."
            );

            e.target.value = "";
            setResumeFile(null);

            return;
        }

        // Maximum 5 MB
        if (file.size > 5 * 1024 * 1024) {
            setError(
                "Resume size must be less than 5 MB."
            );

            e.target.value = "";
            setResumeFile(null);

            return;
        }

        setError("");
        setResumeFile(file);
    };

    // ========================================
    // Submit Application
    // ========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // ========================================
        // Token
        // ========================================

        const token =
            localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        // ========================================
        // Job ID
        // ========================================

        if (!id) {
            setError("Job ID is missing.");
            return;
        }

        // ========================================
        // Name
        // ========================================

        if (!fullName.trim()) {
            setError(
                "Please enter your full name."
            );
            return;
        }

        // ========================================
        // Email
        // ========================================

        if (!email.trim()) {
            setError(
                "Please enter your email."
            );
            return;
        }

        // ========================================
        // Phone
        // ========================================

        if (!phone.trim()) {
            setError(
                "Please enter your phone number."
            );
            return;
        }

        // ========================================
        // Resume
        // ========================================

        if (!resumeFile) {
            setError(
                "Please upload your resume."
            );
            return;
        }

        // ========================================
        // Cover Letter
        // ========================================

        if (!coverLetter.trim()) {
            setError(
                "Please write a cover letter."
            );
            return;
        }

        try {
            setSubmitting(true);

            // ========================================
            // FormData
            // ========================================

            const formData = new FormData();

            formData.append("job", id);

            formData.append(
                "resume",
                resumeFile
            );

            formData.append(
                "coverLetter",
                coverLetter.trim()
            );

            console.log(
                "Job ID:",
                id
            );

            console.log(
                "Resume:",
                resumeFile.name
            );

            console.log(
                "Cover Letter:",
                coverLetter
            );

            // ========================================
            // POST Application
            // ========================================

            const response = await axios.post(
                "http://localhost:5000/api/applications",
                formData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            console.log(
                "Application Response:",
                response.data
            );

            // ========================================
            // Success
            // ========================================

            if (response.data.success) {

                setSuccess(
                    "Job application submitted successfully!"
                );

                // Redirect
                setTimeout(() => {
                    navigate("/applications");
                }, 1500);
            }

        } catch (err) {

            console.error(
                "Application Error:",
                err.response?.data || err
            );

            const message =
                err.response?.data?.message ||
                "Failed to submit application.";

            setError(message);

            // Already applied
            if (
                err.response?.status === 409
            ) {
                setTimeout(() => {
                    navigate(
                        "/applications"
                    );
                }, 1500);
            }

        } finally {
            setSubmitting(false);
        }
    };

    // ========================================
    // Loading
    // ========================================

    if (loading) {
        return (
            <div className="apply-page">

                <div className="apply-loading">

                    <div className="apply-spinner"></div>

                    <p>
                        Loading job...
                    </p>

                </div>

            </div>
        );
    }

    // ========================================
    // Job Not Found
    // ========================================

    if (!job) {
        return (
            <div className="apply-page">

                <div className="apply-container">

                    <button
                        className="back-button"
                        onClick={() =>
                            navigate("/jobs")
                        }
                    >
                        ← Back to Jobs
                    </button>

                    <div className="apply-error-box">

                        <h2>
                            Job Not Found
                        </h2>

                        <p>
                            {error ||
                                "The job you are looking for does not exist."}
                        </p>

                        <button
                            onClick={() =>
                                navigate("/jobs")
                            }
                        >
                            View Jobs
                        </button>

                    </div>

                </div>

            </div>
        );
    }

    // ========================================
    // Main UI
    // ========================================

    return (
        <div className="apply-page">

            <div className="apply-container">

                {/* Back Button */}

                <button
                    className="back-button"
                    onClick={() =>
                        navigate(`/jobs/${id}`)
                    }
                >
                    ← Back to Job
                </button>


                {/* Header */}

                <div className="apply-header">

                    <div className="apply-icon">
                        📄
                    </div>

                    <div>

                        <span className="apply-label">
                            JOB APPLICATION
                        </span>

                        <h1>
                            Apply for this Job
                        </h1>

                        <p>
                            Complete your profile
                            and submit your
                            application.
                        </p>

                    </div>

                </div>


                {/* Job Info */}

                <div className="apply-job-info">

                    <div>
                        <span>
                            Position
                        </span>

                        <strong>
                            {job.title}
                        </strong>
                    </div>

                    <div>
                        <span>
                            Location
                        </span>

                        <strong>
                            📍 {job.location ||
                                "Noida"}
                        </strong>
                    </div>

                    <div>
                        <span>
                            Job Type
                        </span>

                        <strong>
                            💼 {job.jobType ||
                                "Full-time"}
                        </strong>
                    </div>

                </div>


                {/* Error */}

                {error && (
                    <div className="apply-message error">
                        ❌ {error}
                    </div>
                )}


                {/* Success */}

                {success && (
                    <div className="apply-message success">
                        ✅ {success}
                    </div>
                )}


                {/* Form */}

                <form
                    className="apply-form"
                    onSubmit={handleSubmit}
                >

                    {/* =================================
                        Personal Information
                    ================================== */}

                    <div className="form-section">

                        <div className="section-title">

                            <span>
                                01
                            </span>

                            <div>

                                <h2>
                                    Personal Information
                                </h2>

                                <p>
                                    Enter your contact details.
                                </p>

                            </div>

                        </div>


                        <div className="form-grid">

                            {/* Full Name */}

                            <div className="form-group">

                                <label>
                                    Full Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) =>
                                        setFullName(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            {/* Email */}

                            <div className="form-group">

                                <label>
                                    Email Address
                                    <span>*</span>
                                </label>

                                <input
                                    type="email"
                                    placeholder="rohit@example.com"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                        </div>


                        {/* Phone */}

                        <div className="form-group">

                            <label>
                                Phone Number
                                <span>*</span>
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>


                    {/* =================================
                        Resume
                    ================================== */}

                    <div className="form-section">

                        <div className="section-title">

                            <span>
                                02
                            </span>

                            <div>

                                <h2>
                                    Resume
                                </h2>

                                <p>
                                    Upload your latest resume.
                                </p>

                            </div>

                        </div>


                        <div className="resume-upload">

                            <input
                                id="resume"
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={
                                    handleResumeChange
                                }
                            />


                            {!resumeFile ? (

                                <label
                                    htmlFor="resume"
                                    className="resume-upload-box"
                                >

                                    <div className="upload-icon">
                                        ⬆
                                    </div>

                                    <div>

                                        <strong>
                                            Upload Resume
                                        </strong>

                                        <p>
                                            PDF only • Maximum 5 MB
                                        </p>

                                    </div>

                                </label>

                            ) : (

                                <div className="resume-selected">

                                    <div className="resume-file-icon">
                                        📄
                                    </div>

                                    <div className="resume-file-info">

                                        <strong>
                                            {resumeFile.name}
                                        </strong>

                                        <span>
                                            {(
                                                resumeFile.size /
                                                1024 /
                                                1024
                                            ).toFixed(2)}
                                            {" "}MB
                                        </span>

                                    </div>

                                    <label
                                        htmlFor="resume"
                                        className="change-resume"
                                    >
                                        Change
                                    </label>

                                </div>

                            )}

                        </div>

                    </div>


                    {/* =================================
                        Cover Letter
                    ================================== */}

                    <div className="form-section">

                        <div className="section-title">

                            <span>
                                03
                            </span>

                            <div>

                                <h2>
                                    Cover Letter
                                </h2>

                                <p>
                                    Tell the company why
                                    you are a good fit.
                                </p>

                            </div>

                        </div>


                        <div className="form-group">

                            <label>
                                Why are you a good fit?
                                <span>*</span>
                            </label>

                            <textarea
                                rows="8"
                                placeholder="Tell the company about your skills, experience and why you are interested in this position..."
                                value={coverLetter}
                                onChange={(e) =>
                                    setCoverLetter(
                                        e.target.value
                                    )
                                }
                            />

                            <div className="character-count">
                                {coverLetter.length} characters
                            </div>

                        </div>

                    </div>


                    {/* =================================
                        Submit
                    ================================== */}

                    <div className="submit-section">

                        <button
                            type="submit"
                            className="submit-application"
                            disabled={submitting}
                        >

                            {submitting ? (
                                <>
                                    <span className="button-spinner"></span>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Submit Application
                                    <span>→</span>
                                </>
                            )}

                        </button>

                        <p>
                            By submitting this application,
                            you agree that your information
                            can be shared with the employer.
                        </p>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ApplyJob;
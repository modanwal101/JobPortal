import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "../styles/profile.css";
import ResumeAnalyzer from "../components/ResumeAnalyzer";

const API_URL = "http://localhost:5000";

function Profile() {
    const photoInputRef = useRef(null);
    const resumeInputRef = useRef(null);

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        profile: {
            headline: "",
            bio: "",
            location: "",
            skills: [],
            experience: "",
            education: "",
            resume: "",
            profileImage: ""
        }
    });

    const [skillsInput, setSkillsInput] = useState("");
    const [photo, setPhoto] = useState(null);
    const [resume, setResume] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // ==========================================
    // GET PROFILE
    // ==========================================

    const loadProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Please login first.");
                return;
            }

            const response = await axios.get(
                `${API_URL}/api/auth/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                const user = response.data.user;

                setProfile({
                    name: user.name || "",
                    email: user.email || "",
                    phone: user.phone || "",
                    profile: {
                        headline: user.profile?.headline || "",
                        bio: user.profile?.bio || "",
                        location: user.profile?.location || "",
                        skills: user.profile?.skills || [],
                        experience: user.profile?.experience || "",
                        education: user.profile?.education || "",
                        resume: user.profile?.resume || "",
                        profileImage: user.profile?.profileImage || ""
                    }
                });

                setSkillsInput(
                    (user.profile?.skills || []).join(", ")
                );

                // Navbar/localStorage update
                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );

                window.dispatchEvent(
                    new Event("userLogin")
                );
            }

        } catch (err) {
            console.error("Profile Error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load profile"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProfile();
    }, []);

    // ==========================================
    // INPUT CHANGE
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "name" || name === "phone") {
            setProfile((prev) => ({
                ...prev,
                [name]: value
            }));
        } else {
            setProfile((prev) => ({
                ...prev,
                profile: {
                    ...prev.profile,
                    [name]: value
                }
            }));
        }
    };

    // ==========================================
    // PHOTO SELECT
    // ==========================================

    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select an image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Photo must be less than 5MB.");
            return;
        }

        setError("");
        setPhoto(file);
    };

    // ==========================================
    // RESUME SELECT
    // ==========================================

    const handleResumeChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Only PDF, DOC and DOCX files are allowed.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Resume must be less than 5MB.");
            return;
        }

        setError("");
        setResume(file);
    };

    <main className="profile-main">

    {/* Personal Information */}
    <section className="profile-section">
        {/* existing code */}
    </section>


    {/* Professional Information */}
    <section className="profile-section">
        {/* existing code */}
    </section>


    {/* Skills */}
    <section className="profile-section">
        {/* existing code */}
    </section>


    {/* Experience */}
    <section className="profile-section">
        {/* existing code */}
    </section>


    {/* Education */}
    <section className="profile-section">
        {/* existing code */}
    </section>


    {/* AI Resume Analyzer */}
    <ResumeAnalyzer />


    {/* Save */}
    <div className="profile-actions">
        {/* existing save button */}
    </div>

</main>

    // ==========================================
    // SAVE PROFILE
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Please login first.");
                return;
            }

            const formData = new FormData();

            formData.append("name", profile.name);
            formData.append("phone", profile.phone);

            formData.append(
                "headline",
                profile.profile.headline
            );

            formData.append(
                "bio",
                profile.profile.bio
            );

            formData.append(
                "location",
                profile.profile.location
            );

            formData.append(
                "skills",
                skillsInput
            );

            formData.append(
                "experience",
                profile.profile.experience
            );

            formData.append(
                "education",
                profile.profile.education
            );

            if (photo) {
                formData.append("photo", photo);
            }

            if (resume) {
                formData.append("resume", resume);
            }

            const response = await axios.put(
                `${API_URL}/api/auth/profile`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            if (response.data.success) {
                const updatedUser = response.data.user;

                setProfile({
                    name: updatedUser.name || "",
                    email: updatedUser.email || "",
                    phone: updatedUser.phone || "",
                    profile: {
                        headline:
                            updatedUser.profile?.headline || "",
                        bio:
                            updatedUser.profile?.bio || "",
                        location:
                            updatedUser.profile?.location || "",
                        skills:
                            updatedUser.profile?.skills || [],
                        experience:
                            updatedUser.profile?.experience || "",
                        education:
                            updatedUser.profile?.education || "",
                        resume:
                            updatedUser.profile?.resume || "",
                        profileImage:
                            updatedUser.profile?.profileImage || ""
                    }
                });

                setSkillsInput(
                    (updatedUser.profile?.skills || []).join(", ")
                );

                setPhoto(null);
                setResume(null);

                if (photoInputRef.current) {
                    photoInputRef.current.value = "";
                }

                if (resumeInputRef.current) {
                    resumeInputRef.current.value = "";
                }

                localStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );

                window.dispatchEvent(
                    new Event("userLogin")
                );

                setMessage(
                    "Profile updated successfully!"
                );
            }

        } catch (err) {
            console.error(
                "Update Profile Error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to update profile"
            );
        } finally {
            setSaving(false);
        }
    };

    // ==========================================
    // PHOTO URL
    // ==========================================

    const getPhotoUrl = () => {
        if (photo) {
            return URL.createObjectURL(photo);
        }

        if (profile.profile.profileImage) {
            return `${API_URL}${profile.profile.profileImage}`;
        }

        return "";
    };

    // ==========================================
    // RESUME URL
    // ==========================================

    const getResumeUrl = () => {
        if (!profile.profile.resume) {
            return "";
        }

        return `${API_URL}${profile.profile.resume}`;
    };

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="profile-spinner"></div>
                <p>Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="profile-page">

            <div className="profile-container">

                {/* ==================================
                    HEADER
                ================================== */}

                <div className="profile-header">

                    <div>
                        <span className="profile-eyebrow">
                            CANDIDATE PROFILE
                        </span>

                        <h1>
                            My Profile
                        </h1>

                        <p>
                            Keep your profile updated to get
                            better job recommendations.
                        </p>
                    </div>

                    <div className="profile-role">
                        <span>●</span>
                        Candidate
                    </div>

                </div>

                {/* ==================================
                    MESSAGES
                ================================== */}

                {message && (
                    <div className="profile-success">
                        ✓ {message}
                    </div>
                )}

                {error && (
                    <div className="profile-error">
                        ⚠ {error}
                    </div>
                )}

                <form
                    className="profile-form"
                    onSubmit={handleSubmit}
                >

                    {/* ==================================
                        LEFT SIDEBAR
                    ================================== */}

                    <aside className="profile-sidebar">

                        {/* Photo Card */}

                        <div className="profile-photo-card">

                            <div className="profile-photo-wrapper">

                                {getPhotoUrl() ? (
                                    <img
                                        src={getPhotoUrl()}
                                        alt="Profile"
                                        className="profile-photo"
                                    />
                                ) : (
                                    <div className="profile-photo-placeholder">
                                        {profile.name
                                            ?.charAt(0)
                                            ?.toUpperCase() || "U"}
                                    </div>
                                )}

                            </div>

                            <h2>
                                {profile.name || "Your Name"}
                            </h2>

                            <p>
                                {profile.profile.headline ||
                                    "Add your professional headline"}
                            </p>

                            <button
                                type="button"
                                className="photo-button"
                                onClick={() =>
                                    photoInputRef.current?.click()
                                }
                            >
                                📷 Change Photo
                            </button>

                            <input
                                ref={photoInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                hidden
                                onChange={handlePhotoChange}
                            />

                            {photo && (
                                <small className="selected-file">
                                    {photo.name}
                                </small>
                            )}

                        </div>


                        {/* Resume Card */}

                        <div className="resume-card">

                            <div className="resume-icon">
                                📄
                            </div>

                            <h3>
                                Resume
                            </h3>

                            <p>
                                Upload your latest resume
                            </p>

                            <button
                                type="button"
                                className="resume-upload-button"
                                onClick={() =>
                                    resumeInputRef.current?.click()
                                }
                            >
                                Upload Resume
                            </button>

                            <input
                                ref={resumeInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx"
                                hidden
                                onChange={handleResumeChange}
                            />

                            {resume && (
                                <div className="selected-resume">
                                    📎 {resume.name}
                                </div>
                            )}

                            {profile.profile.resume && !resume && (
                                <a
                                    href={getResumeUrl()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="view-resume"
                                >
                                    👁 View Current Resume
                                </a>
                            )}

                        </div>

                    </aside>


                    {/* ==================================
                        MAIN CONTENT
                    ================================== */}

                    <main className="profile-main">

                        {/* Personal Information */}

                        <section className="profile-section">

                            <div className="section-heading">

                                <span className="section-number">
                                    01
                                </span>

                                <div>
                                    <h2>
                                        Personal Information
                                    </h2>

                                    <p>
                                        Basic information about you
                                    </p>
                                </div>

                            </div>


                            <div className="form-grid">

                                <div className="input-group">

                                    <label>
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={profile.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                    />

                                </div>


                                <div className="input-group">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        value={profile.email}
                                        disabled
                                    />

                                    <small>
                                        Email cannot be changed.
                                    </small>

                                </div>


                                <div className="input-group">

                                    <label>
                                        Phone Number
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                    />

                                </div>


                                <div className="input-group">

                                    <label>
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        value={
                                            profile.profile.location
                                        }
                                        onChange={handleChange}
                                        placeholder="Noida, Uttar Pradesh"
                                    />

                                </div>

                            </div>

                        </section>


                        {/* Professional Information */}

                        <section className="profile-section">

                            <div className="section-heading">

                                <span className="section-number">
                                    02
                                </span>

                                <div>
                                    <h2>
                                        Professional Information
                                    </h2>

                                    <p>
                                        Tell employers about your career
                                    </p>
                                </div>

                            </div>


                            <div className="input-group">

                                <label>
                                    Professional Headline
                                </label>

                                <input
                                    type="text"
                                    name="headline"
                                    value={
                                        profile.profile.headline
                                    }
                                    onChange={handleChange}
                                    placeholder="MERN Stack Developer"
                                />

                            </div>


                            <div className="input-group">

                                <label>
                                    About Me
                                </label>

                                <textarea
                                    name="bio"
                                    value={profile.profile.bio}
                                    onChange={handleChange}
                                    placeholder="Write a short introduction about yourself..."
                                    rows="5"
                                />

                            </div>

                        </section>


                        {/* Skills */}

                        <section className="profile-section">

                            <div className="section-heading">

                                <span className="section-number">
                                    03
                                </span>

                                <div>
                                    <h2>
                                        Skills
                                    </h2>

                                    <p>
                                        Add your technical skills
                                    </p>
                                </div>

                            </div>


                            <div className="input-group">

                                <label>
                                    Technical Skills
                                </label>

                                <input
                                    type="text"
                                    value={skillsInput}
                                    onChange={(e) =>
                                        setSkillsInput(
                                            e.target.value
                                        )
                                    }
                                    placeholder="React, Node.js, MongoDB, JavaScript"
                                />

                                <small>
                                    Separate skills using commas.
                                </small>

                            </div>


                            <div className="skill-preview">

                                {skillsInput
                                    .split(",")
                                    .map(skill =>
                                        skill.trim()
                                    )
                                    .filter(Boolean)
                                    .map((skill, index) => (
                                        <span
                                            key={index}
                                            className="skill-tag"
                                        >
                                            {skill}
                                        </span>
                                    ))}

                            </div>

                        </section>


                        {/* Experience */}

                        <section className="profile-section">

                            <div className="section-heading">

                                <span className="section-number">
                                    04
                                </span>

                                <div>
                                    <h2>
                                        Experience
                                    </h2>

                                    <p>
                                        Your work experience
                                    </p>
                                </div>

                            </div>


                            <div className="input-group">

                                <label>
                                    Experience
                                </label>

                                <textarea
                                    name="experience"
                                    value={
                                        profile.profile.experience
                                    }
                                    onChange={handleChange}
                                    placeholder="Fresher / 1 year experience / describe your experience..."
                                    rows="5"
                                />

                            </div>

                        </section>


                        {/* Education */}

                        <section className="profile-section">

                            <div className="section-heading">

                                <span className="section-number">
                                    05
                                </span>

                                <div>
                                    <h2>
                                        Education
                                    </h2>

                                    <p>
                                        Your academic background
                                    </p>
                                </div>

                            </div>


                            <div className="input-group">

                                <label>
                                    Education
                                </label>

                                <textarea
                                    name="education"
                                    value={
                                        profile.profile.education
                                    }
                                    onChange={handleChange}
                                    placeholder="B.Tech in Computer Science..."
                                    rows="5"
                                />

                            </div>

                        </section>


                        {/* Save */}

                        <div className="profile-actions">

                            <button
                                type="submit"
                                className="save-profile-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving Profile..."
                                    : "Save Profile →"}
                            </button>

                        </div>

                    </main>

                </form>

            </div>

        </div>
    );
}

export default Profile;
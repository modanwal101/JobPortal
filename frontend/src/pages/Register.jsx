import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/register.css";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "candidate"
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                formData
            );

            console.log("Register response:", response.data);

            if (response.data.success) {
                setSuccess(
                    response.data.message ||
                    "Account created successfully!"
                );

                // Go to login after 1 second
                setTimeout(() => {
                    navigate("/login");
                }, 1000);
            }

        } catch (error) {
            console.error("Register error:", error);

            setError(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-card">

                <Link to="/" className="register-logo">
                    Job<span>Sphere</span>
                </Link>

                <h1>Create Account</h1>

                <p className="register-subtitle">
                    Join JobSphere and find your next opportunity
                </p>


                {/* Error */}
                {error && (
                    <div className="register-error">
                        {error}
                    </div>
                )}


                {/* Success */}
                {success && (
                    <div className="register-success">
                        {success}
                    </div>
                )}


                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div className="register-form-group">

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Email */}
                    <div className="register-form-group">

                        <label>
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Password */}
                    <div className="register-form-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Role */}
                    <div className="register-form-group">

                        <label>
                            Account Type
                        </label>

                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >

                            <option value="candidate">
                                Candidate
                            </option>

                            <option value="recruiter">
                                Recruiter
                            </option>

                        </select>

                    </div>


                    {/* Submit */}
                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Creating Account..."
                            : "Create Account"
                        }
                    </button>

                </form>


                <p className="login-text">

                    Already have an account?

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default Register;
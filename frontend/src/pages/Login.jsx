import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/login.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                formData
            );

            console.log("Login response:", response.data);

            if (response.data.success) {

                // Save JWT token
                localStorage.setItem(
                    "token",
                    response.data.token
                );

                // Save user information
                if (response.data.user) {
                    localStorage.setItem(
                        "user",
                        JSON.stringify(response.data.user)
                    );
                }

                // IMPORTANT:
                // Tell Navbar that user has logged in
                window.dispatchEvent(
                    new Event("userLogin")
                );

                // Go to jobs page
                navigate("/jobs");
            }

        } catch (error) {

            console.error("Login error:", error);

            setError(
                error.response?.data?.message ||
                "Login failed. Please check your email and password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <Link
                    to="/"
                    className="login-logo"
                >
                    Job<span>Sphere</span>
                </Link>

                <h1>Welcome Back</h1>

                <p className="login-subtitle">
                    Login to continue your job search
                </p>

                {/* Error */}
                {error && (
                    <div className="login-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div className="form-group">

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
                    <div className="form-group">

                        <div className="password-label">

                            <label>
                                Password
                            </label>

                            <a href="#forgot">
                                Forgot password?
                            </a>

                        </div>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {/* Login */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Logging in..."
                            : "Login"
                        }
                    </button>

                </form>

                <p className="register-text">
                    Don't have an account?

                    <Link to="/register">
                        Create account
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        const keyword = search.trim();

        if (!keyword) {
            navigate("/jobs");
            return;
        }

        navigate(`/jobs?search=${encodeURIComponent(keyword)}`);
    };

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="navbar-logo">
                JobSphere
            </Link>

            {/* Search */}
            <form
                className="navbar-search"
                onSubmit={handleSearch}
            >
                <span className="navbar-search-icon">
                    🔍
                </span>

                <input
                    type="text"
                    placeholder="Search jobs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>
            </form>

            {/* Navigation */}
            <div className="navbar-links">

                <Link to="/" className="navbar-link">
                    Home
                </Link>

                <Link to="/jobs" className="navbar-link">
                    Jobs
                </Link>

                <Link
                    to="/applications"
                    className="navbar-link"
                >
                    My Applications
                </Link>

                <Link to="/login" className="navbar-login">
                    Login
                </Link>

                <Link
                    to="/login"
                    className="navbar-button"
                >
                    Get Started
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;
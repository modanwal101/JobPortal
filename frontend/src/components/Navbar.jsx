import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    const [search, setSearch] = useState("");
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    // ==========================================
    // LOAD USER
    // ==========================================

    const loadUser = () => {
        try {
            const savedUser = localStorage.getItem("user");

            if (savedUser) {
                setUser(JSON.parse(savedUser));
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error("User loading error:", error);
            setUser(null);
        }
    };


    // ==========================================
    // USER LOGIN / LOGOUT LISTENER
    // ==========================================

    useEffect(() => {

        // Load user when Navbar starts
        loadUser();

        // Other tabs
        window.addEventListener(
            "storage",
            loadUser
        );

        // Same tab login
        window.addEventListener(
            "userLogin",
            loadUser
        );

        // Same tab logout
        window.addEventListener(
            "userLogout",
            loadUser
        );

        return () => {
            window.removeEventListener(
                "storage",
                loadUser
            );

            window.removeEventListener(
                "userLogin",
                loadUser
            );

            window.removeEventListener(
                "userLogout",
                loadUser
            );
        };

    }, []);


    // ==========================================
    // SEARCH
    // ==========================================

    const handleSearch = (e) => {
        e.preventDefault();

        const keyword = search.trim();

        if (!keyword) {
            navigate("/jobs");
            return;
        }

        navigate(
            `/jobs?search=${encodeURIComponent(keyword)}`
        );
    };


    // ==========================================
    // LOGOUT
    // ==========================================

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Tell Navbar user logged out
        window.dispatchEvent(
            new Event("userLogout")
        );

        setUser(null);

        navigate("/login");
    };


    // ==========================================
    // PROFILE
    // ==========================================

    const handleProfile = () => {
        navigate("/profile");
    };


    return (
        <nav className="navbar">

            {/* ==================================
                LOGO
            ================================== */}

            <Link
                to="/"
                className="navbar-logo"
            >
                JobSphere
            </Link>


            {/* ==================================
                SEARCH
            ================================== */}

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
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <button type="submit">
                    Search
                </button>

            </form>


            {/* ==================================
                NAVIGATION
            ================================== */}

            <div className="navbar-links">

                <Link
                    to="/"
                    className="navbar-link"
                >
                    Home
                </Link>


                <Link
                    to="/jobs"
                    className="navbar-link"
                >
                    Jobs
                </Link>


                {/* Candidate Applications */}

                {user &&
                    user.role === "candidate" && (

                        <Link
                            to="/applications"
                            className="navbar-link"
                        >
                            My Applications
                        </Link>

                    )}


                {/* ==================================
                    LOGGED IN
                ================================== */}

                {user ? (

                    <div className="navbar-user">

                        {/* Profile */}

                        <button
                            className="navbar-profile"
                            onClick={handleProfile}
                            type="button"
                        >

                            <span className="navbar-avatar">

                                {user.name
                                    ?.charAt(0)
                                    ?.toUpperCase() || "U"}

                            </span>


                            <span className="navbar-username">

                                {user.name ||
                                    "Profile"}

                            </span>

                        </button>


                        {/* Logout */}

                        <button
                            className="navbar-logout"
                            onClick={handleLogout}
                            type="button"
                        >
                            Logout
                        </button>

                    </div>

                ) : (

                    /* ==================================
                       LOGGED OUT
                    ================================== */

                    <>

                        <Link
                            to="/login"
                            className="navbar-login"
                        >
                            Login
                        </Link>


                        <Link
                            to="/register"
                            className="navbar-button"
                        >
                            Get Started
                        </Link>

                    </>

                )}

            </div>

        </nav>
    );
}

export default Navbar;
import { motion } from "framer-motion";
import Hero3D from "../components/Hero3D";
import "../styles/home.css";

export default function Home() {
    return (
        <main className="home-page">

            {/* HERO */}
            <section className="hero-section">

                {/* LEFT */}
                <div className="hero-left">

                    <motion.div
                        className="hero-badge"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="pulse-dot"></span>
                        India's Next Generation Job Platform
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        Build Your
                        <span> Future Career.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Discover thousands of opportunities from top
                        companies and find a job that matches your skills,
                        experience and ambitions.
                    </motion.p>

                    {/* SEARCH */}
                    <motion.div
                        className="hero-search"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="search-item">
                            <span>⌕</span>
                            <div>
                                <small>Search jobs</small>
                                <input
                                    placeholder="MERN Developer"
                                />
                            </div>
                        </div>

                        <div className="search-divider"></div>

                        <div className="search-item">
                            <span>⌖</span>
                            <div>
                                <small>Location</small>
                                <input
                                    placeholder="Noida"
                                />
                            </div>
                        </div>

                        <button>
                            Search Jobs
                        </button>
                    </motion.div>

                    {/* STATS */}
                    <div className="hero-stats">

                        <div>
                            <strong>10K+</strong>
                            <span>Jobs</span>
                        </div>

                        <div>
                            <strong>2K+</strong>
                            <span>Companies</span>
                        </div>

                        <div>
                            <strong>50K+</strong>
                            <span>Candidates</span>
                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="hero-right">

                    <div className="glow glow-one"></div>
                    <div className="glow glow-two"></div>

                    <Hero3D />

                    {/* FLOATING CARD 1 */}
                    <motion.div
                        className="floating-card card-one"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, 2, 0]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity
                        }}
                    >
                        <div className="company-icon">
                            M
                        </div>

                        <div>
                            <strong>MERN Developer</strong>
                            <span>Tech Solutions</span>
                        </div>

                        <b>₹6-10 LPA</b>
                    </motion.div>

                    {/* FLOATING CARD 2 */}
                    <motion.div
                        className="floating-card card-two"
                        animate={{
                            y: [0, 12, 0]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity
                        }}
                    >
                        <span className="check-icon">✓</span>

                        <div>
                            <strong>Application Sent</strong>
                            <span>2 minutes ago</span>
                        </div>
                    </motion.div>

                    {/* FLOATING CARD 3 */}
                    <motion.div
                        className="floating-card card-three"
                        animate={{
                            y: [0, -10, 0]
                        }}
                        transition={{
                            duration: 3.5,
                            repeat: Infinity
                        }}
                    >
                        <span className="people-icon">◉</span>

                        <div>
                            <strong>50K+</strong>
                            <span>Active Candidates</span>
                        </div>
                    </motion.div>

                </div>

            </section>

            {/* TRUST SECTION */}
            <section className="trust-section">

                <p>Trusted by professionals from</p>

                <div className="company-logos">
                    <span>MICROSOFT</span>
                    <span>GOOGLE</span>
                    <span>AMAZON</span>
                    <span>INFOSYS</span>
                    <span>ACCENTURE</span>
                </div>

            </section>

        </main>
    );
}
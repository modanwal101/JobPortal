import { useState } from "react";
import axios from "axios";
import "../styles/resumeAnalyzer.css";

const API_URL = "http://localhost:5000";

function ResumeAnalyzer() {

    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const analyzeResume = async () => {

        try {

            setLoading(true);
            setError("");
            setAnalysis(null);

            const token =
                localStorage.getItem("token");

            if (!token) {
                setError("Please login first.");
                return;
            }

            const response = await axios.get(
                `${API_URL}/api/resume/analyze`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setAnalysis(
                    response.data.analysis
                );
            }

        } catch (err) {

            console.error(
                "Resume Analyzer Error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Resume analysis failed"
            );

        } finally {

            setLoading(false);
        }
    };


    const getScoreClass = (score) => {

        if (score >= 80) return "score-good";

        if (score >= 60) return "score-medium";

        return "score-low";
    };


    return (
        <section className="resume-ai-card">

            <div className="resume-ai-header">

                <div>

                    <span className="resume-ai-label">
                        AI POWERED
                    </span>

                    <h2>
                        🤖 AI Resume Analyzer
                    </h2>

                    <p>
                        Analyze your resume for ATS
                        compatibility and improve your
                        chances of getting shortlisted.
                    </p>

                </div>

                <div className="resume-ai-icon">
                    ✨
                </div>

            </div>


            {!analysis && (
                <button
                    className="analyze-resume-button"
                    onClick={analyzeResume}
                    disabled={loading}
                >
                    {loading
                        ? "🤖 Analyzing Resume..."
                        : "✨ Analyze My Resume"}
                </button>
            )}


            {error && (
                <div className="resume-ai-error">
                    ⚠️ {error}
                </div>
            )}


            {analysis && (

                <div className="resume-analysis-result">

                    {/* ATS SCORE */}

                    <div className="ats-score-box">

                        <div
                            className={`ats-score ${getScoreClass(
                                analysis.atsScore
                            )}`}
                        >
                            {analysis.atsScore}
                            <span>/100</span>
                        </div>

                        <div>
                            <h3>
                                ATS Score
                            </h3>

                            <p>
                                {analysis.atsScore >= 80
                                    ? "Excellent resume"
                                    : analysis.atsScore >= 60
                                        ? "Good, but can be improved"
                                        : "Needs improvement"}
                            </p>
                        </div>

                    </div>


                    {/* SUMMARY */}

                    {analysis.summary && (
                        <div className="analysis-block">

                            <h3>
                                📄 Resume Summary
                            </h3>

                            <p>
                                {analysis.summary}
                            </p>

                        </div>
                    )}


                    {/* STRENGTHS */}

                    <div className="analysis-grid">

                        <div className="analysis-block">

                            <h3>
                                ✅ Strengths
                            </h3>

                            <ul>
                                {analysis.strengths.map(
                                    (item, index) => (
                                        <li key={index}>
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>

                        </div>


                        {/* WEAKNESSES */}

                        <div className="analysis-block">

                            <h3>
                                ⚠️ Weaknesses
                            </h3>

                            <ul>
                                {analysis.weaknesses.map(
                                    (item, index) => (
                                        <li key={index}>
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>

                        </div>

                    </div>


                    {/* SKILLS */}

                    <div className="analysis-block">

                        <h3>
                            🧠 Detected Skills
                        </h3>

                        <div className="analysis-tags">

                            {analysis.detectedSkills.map(
                                (skill, index) => (
                                    <span key={index}>
                                        {skill}
                                    </span>
                                )
                            )}

                        </div>

                    </div>


                    {/* MISSING KEYWORDS */}

                    <div className="analysis-block">

                        <h3>
                            🔍 Missing ATS Keywords
                        </h3>

                        <div className="analysis-tags missing">

                            {analysis.missingKeywords.map(
                                (keyword, index) => (
                                    <span key={index}>
                                        {keyword}
                                    </span>
                                )
                            )}

                        </div>

                    </div>


                    {/* FORMATTING */}

                    <div className="analysis-block">

                        <h3>
                            📝 Formatting Issues
                        </h3>

                        <ul>
                            {analysis.formattingIssues.map(
                                (item, index) => (
                                    <li key={index}>
                                        {item}
                                    </li>
                                )
                            )}
                        </ul>

                    </div>


                    {/* IMPROVEMENTS */}

                    <div className="analysis-block improvement-block">

                        <h3>
                            💡 AI Improvements
                        </h3>

                        <ul>
                            {analysis.improvements.map(
                                (item, index) => (
                                    <li key={index}>
                                        {item}
                                    </li>
                                )
                            )}
                        </ul>

                    </div>


                    {/* IMPROVED SUMMARY */}

                    {analysis.improvedSummary && (

                        <div className="improved-summary">

                            <h3>
                                ✨ Improved Professional Summary
                            </h3>

                            <p>
                                {analysis.improvedSummary}
                            </p>

                        </div>

                    )}


                    {/* REANALYZE */}

                    <button
                        className="reanalyze-button"
                        onClick={analyzeResume}
                        disabled={loading}
                    >
                        {loading
                            ? "Analyzing..."
                            : "🔄 Analyze Again"}
                    </button>

                </div>

            )}

        </section>
    );
}

export default ResumeAnalyzer;
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

const User = require("../models/User");

// ==========================================
// AI RESUME ANALYZER
// ==========================================

const analyzeResume = async (req, res) => {
    try {
        // --------------------------------------
        // Find user
        // --------------------------------------

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // --------------------------------------
        // Check resume
        // --------------------------------------

        if (!user.profile?.resume) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume first"
            });
        }

        // --------------------------------------
        // Resume path
        // --------------------------------------

        const resumePath = path.join(
            __dirname,
            "..",
            user.profile.resume
                .replace(/^\/uploads\//, "uploads/")
        );

        console.log("Resume path:", resumePath);

        // --------------------------------------
        // Check file
        // --------------------------------------

        if (!fs.existsSync(resumePath)) {
            return res.status(404).json({
                success: false,
                message: "Resume file not found"
            });
        }

        // --------------------------------------
        // Read PDF
        // --------------------------------------

        const fileBuffer = fs.readFileSync(resumePath);

        let pdfData;

        try {
            pdfData = await pdfParse(fileBuffer);
        } catch (pdfError) {
            console.error(
                "PDF Parse Error:",
                pdfError
            );

            return res.status(400).json({
                success: false,
                message: "Unable to read PDF resume"
            });
        }

        const resumeText =
            pdfData.text?.trim() || "";

        if (!resumeText) {
            return res.status(400).json({
                success: false,
                message:
                    "Could not extract text from resume"
            });
        }

        // --------------------------------------
        // Limit text
        // --------------------------------------

        const limitedResumeText =
            resumeText.substring(0, 12000);

        // --------------------------------------
        // Ollama Prompt
        // --------------------------------------

        const prompt = `
You are an expert ATS resume analyzer.

Analyze the following resume.

Candidate Name:
${user.name}

Candidate Skills:
${(user.profile?.skills || []).join(", ")}

Resume:
${limitedResumeText}

Return ONLY valid JSON.

Use exactly this structure:

{
  "atsScore": 0,
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "detectedSkills": [],
  "missingKeywords": [],
  "formattingIssues": [],
  "improvements": [],
  "improvedSummary": ""
}

Rules:

1. atsScore must be between 0 and 100.
2. strengths must contain useful resume strengths.
3. weaknesses must contain actual weaknesses.
4. detectedSkills must contain skills found in the resume.
5. missingKeywords must contain useful professional/ATS keywords that appear to be missing.
6. formattingIssues must contain possible ATS formatting problems.
7. improvements must contain practical suggestions.
8. improvedSummary must be a professional resume summary.
9. Do not use markdown.
10. Return ONLY JSON.
`;

        // --------------------------------------
        // Call Ollama
        // --------------------------------------

        const ollamaResponse = await fetch(
            "http://127.0.0.1:11434/api/generate",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    model: "qwen3:4b-instruct",

                    prompt,

                    stream: false,

                    format: "json",

                    options: {
                        temperature: 0.2
                    }
                })
            }
        );

        if (!ollamaResponse.ok) {
            const errorText =
                await ollamaResponse.text();

            console.error(
                "Ollama Error:",
                errorText
            );

            return res.status(500).json({
                success: false,
                message:
                    "Ollama AI service is not available"
            });
        }

        const aiData =
            await ollamaResponse.json();

        // --------------------------------------
        // Parse AI result
        // --------------------------------------

        let result;

        try {
            result = JSON.parse(
                aiData.response
            );
        } catch (parseError) {
            console.error(
                "AI JSON Parse Error:",
                parseError
            );

            return res.status(500).json({
                success: false,
                message:
                    "AI returned invalid response"
            });
        }

        // --------------------------------------
        // Clean result
        // --------------------------------------

        result.atsScore = Math.max(
            0,
            Math.min(
                100,
                Number(result.atsScore) || 0
            )
        );

        result.strengths =
            Array.isArray(result.strengths)
                ? result.strengths
                : [];

        result.weaknesses =
            Array.isArray(result.weaknesses)
                ? result.weaknesses
                : [];

        result.detectedSkills =
            Array.isArray(result.detectedSkills)
                ? result.detectedSkills
                : [];

        result.missingKeywords =
            Array.isArray(result.missingKeywords)
                ? result.missingKeywords
                : [];

        result.formattingIssues =
            Array.isArray(result.formattingIssues)
                ? result.formattingIssues
                : [];

        result.improvements =
            Array.isArray(result.improvements)
                ? result.improvements
                : [];

        result.summary =
            result.summary || "";

        result.improvedSummary =
            result.improvedSummary || "";

        // --------------------------------------
        // Response
        // --------------------------------------

        return res.status(200).json({
            success: true,
            message: "Resume analyzed successfully",
            analysis: result
        });

    } catch (error) {

        console.error(
            "Resume Analysis Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Resume analysis failed",
            error: error.message
        });
    }
};


module.exports = {
    analyzeResume
};

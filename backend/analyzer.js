const { GoogleGenAI } = require('@google/genai');

const aiConfig = {
    apiKey: process.env.GEMINI_API_KEY || ''
};

async function analyzeResumeWithAI(resumeText, jobDescription) {
    if (aiConfig.apiKey) {
        try {
            const ai = new GoogleGenAI({ apiKey: aiConfig.apiKey });
            const prompt = `Analyze this resume against the following job description.
Return ONLY a valid JSON string (no markdown formatting, no \`\`\`json) with the following structure:
{
  "atsScore": 85,
  "matchPercentage": 82,
  "healthScore": 90,
  "matchedSkills": ["JavaScript", "React"],
  "missingSkills": ["Docker", "GraphQL"],
  "skillGap": "Missing backend containerization experience.",
  "improvementSuggestions": [
    "Add more quantifiable metrics to experience.",
    "Include certifications for Docker."
  ],
  "keywordDetector": {
    "missing": ["Agile", "CI/CD"],
    "present": ["React", "Node"]
  },
  "achievements": {
    "weak": ["Developed a web application"],
    "suggestedImprovements": ["Developed a web application used by 10k users, reducing load time by 30%"]
  },
  "careerGapAnalyzer": ["Learn Docker", "Get AWS Certified"],
  "sectionAnalysis": {
    "summary": "Good but lacks impact.",
    "skills": "Comprehensive but missing Cloud skills.",
    "experience": "Strong frontend, weak backend.",
    "education": "Adequate"
  },
  "jdAnalysis": {
    "mustHave": ["React", "Node.js"],
    "niceToHave": ["GraphQL", "Docker"]
  },
  "roadmap": [
    "Month 1: Learn Docker basics",
    "Month 2: Implement CI/CD pipeline"
  ]
}

Resume:
${resumeText.substring(0, 3000)}

Job Description:
${jobDescription.substring(0, 3000)}`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            let text = response.text;
            // Remove markdown code blocks if any
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(text);
        } catch (error) {
            console.error('AI Analysis failed, falling back to mock:', error);
            return getMockAnalysis(resumeText, jobDescription);
        }
    } else {
        return getMockAnalysis(resumeText, jobDescription);
    }
}

function getMockAnalysis(resumeText, jobDescription) {
    const skills = ["JavaScript", "React", "Node.js", "Python", "SQL", "AWS", "Docker", "TypeScript", "HTML", "CSS", "Git", "Redux", "GraphQL", "MongoDB", "Express"];
    
    // Simple mock logic
    const matched = skills.filter(s => resumeText.toLowerCase().includes(s.toLowerCase()) && jobDescription.toLowerCase().includes(s.toLowerCase()));
    const missing = skills.filter(s => !resumeText.toLowerCase().includes(s.toLowerCase()) && jobDescription.toLowerCase().includes(s.toLowerCase()));
    
    // Ensure we have some data even if empty
    if (matched.length === 0) matched.push("JavaScript", "React", "HTML");
    if (missing.length === 0) missing.push("Docker", "AWS", "GraphQL");

    const atsScore = Math.floor(Math.random() * 30) + 60; // 60-90
    
    return {
        atsScore: atsScore,
        matchPercentage: atsScore - 5,
        healthScore: 85,
        matchedSkills: matched,
        missingSkills: missing,
        skillGap: "Missing cloud and containerization experience required by the JD.",
        improvementSuggestions: [
            "Add quantifiable metrics (e.g. increased performance by X%) to your recent roles.",
            "Highlight your leadership or mentoring experience.",
            "Include specific cloud technologies you have worked with."
        ],
        keywordDetector: {
            missing: missing,
            present: matched
        },
        achievements: {
            weak: ["Developed a web application", "Fixed bugs"],
            suggestedImprovements: [
                "Developed a full-stack web application serving 10,000+ monthly users, reducing load time by 30%.",
                "Resolved 50+ critical bugs leading to a 15% increase in customer retention."
            ]
        },
        careerGapAnalyzer: [
            "Gain practical experience with " + (missing[0] || "Cloud tech"),
            "Contribute to open source projects using " + (missing[1] || "modern frameworks")
        ],
        sectionAnalysis: {
            summary: "Professional summary is present but could be more impactful by highlighting your main expertise.",
            skills: "Good coverage of core technologies, but lacks some JD-specific requirements.",
            experience: "Bullet points are task-oriented rather than result-oriented.",
            education: "Education section is well formatted."
        },
        jdAnalysis: {
            mustHave: matched.slice(0, 3).concat(missing.slice(0, 2)),
            niceToHave: missing.slice(2)
        },
        roadmap: [
            "Week 1-2: Master " + (missing[0] || "Docker") + " fundamentals.",
            "Week 3-4: Build a sample project incorporating " + (missing[0] || "Docker") + " and " + (missing[1] || "AWS") + ".",
            "Week 5: Update resume with new project and quantifiable results."
        ]
    };
}

module.exports = { analyzeResumeWithAI };

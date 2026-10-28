# Explainable Match Engine Rubric • CareerPath AI

> **Philosophical Principle:** We reject fake, black-box "ATS Pass/Fail Scores". Real Applicant Tracking Systems (Workday, Greenhouse, Lever) do not assign arbitrary percentage rejection scores. Instead, CareerPath AI calculates an **Explainable Match Estimate** across 6 mathematically documented dimensions totaling 100 points.

---

## 1. Summary of Weight Allocation

| Dimension | Max Points | Weight | Devanagari Term | Focus Area |
|:---|:---:|:---:|:---|:---|
| **1. Skill Coverage** | 30 | 30% | कौशल विस्तार (*Kaushal Vistār*) | Exact & semantic alignment with target technical competencies |
| **2. Experience Relevance & Seniority** | 20 | 20% | अनुभव प्रासंगिकता (*Anubhav Prāsangiktā*) | Demonstrated tenure, scope of ownership, and seniority fit |
| **3. Projects & Practical Evidence** | 15 | 15% | परियोजना एवं प्रमाण (*Pramāṇa*) | Public GitHub repos, working deployments, and capstone code |
| **4. Job Requirement Coverage** | 15 | 15% | आवश्यकता पूर्ति (*Āvaśyakatā Pūrti*) | Coverage of baseline role prerequisites and domain workflows |
| **5. Achievement Specificity & Metrics** | 10 | 10% | मात्रात्मक परिणाम (*Mātrātmak Pariṇām*) | Google X-Y-Z quantified impact metrics (%, ms, $, users) |
| **6. Readability & Structure** | 10 | 10% | संरचना एवं स्पष्टता (*Sanracẖanā*) | Clear hierarchy, clean typography, parse-safe structure |
| **Total** | **100** | **100%** | **पूर्ण मूल्यांकन** | **Explainable Match Estimate** |

---

## 2. In-Depth Criteria Breakdown

### 1. Skill Coverage (30 Points Max)
- **What is evaluated:** The lexical and semantic match of programming languages, frameworks, cloud primitives, databases, and tooling.
- **Scoring formula:**
  $$\text{Score} = \min\left(30, \frac{\text{matched\_skills}}{\text{target\_skills}} \times 30\right)$$
- **Honesty Rule:** Skills not detected in the uploaded resume are explicitly labeled: `"not found in resume"`. We never claim a skill is missing if it is simply phrased differently (e.g., "PostgreSQL" matches "Postgres" or "SQL").

---

### 2. Experience Relevance & Seniority (20 Points Max)
- **What is evaluated:** Active employment history, title seniority, and trajectory.
- **Scoring formula:**
  - Presence of clear date ranges and professional company/role entries: up to 10 points.
  - Seniority title and responsibility alignment with target role: up to 10 points.
- **Honesty Rule:** For entry-level applicants, university research and production-grade internships are credited under experience rather than penalized.

---

### 3. Projects & Practical Evidence (15 Points Max)
- **What is evaluated:** Verifiable proof of execution—public repositories, deployed URLs, technical case studies.
- **Scoring formula:**
  - 2+ substantial projects with technical stack descriptions: 10 points.
  - Public repository (GitHub/GitLab) or live URL detected: 5 points.
- **The 5-Point Capstone Evidence Standard:**
  1. Multi-commit public version control.
  2. Clear architectural diagram in `README.md`.
  3. Hosted interactive deployment.
  4. Passing automated tests (>75% coverage).
  5. Reproducible container (`Dockerfile`).

---

### 4. Job Requirement Coverage (15 Points Max)
- **What is evaluated:** Whether core prerequisite responsibilities specified in the job description (e.g., "CI/CD pipelines", "relational database design", "REST API architecture") are addressed.
- **Scoring formula:**
  $$\text{Score} = \min\left(15, \frac{\text{prerequisites\_addressed}}{\text{prerequisites\_total}} \times 15\right)$$
- **Honesty Rule:** When no job description is provided, standard industry baseline requirements for the chosen career track are applied with a transparent label: `"Default career track baseline applied"`.

---

### 5. Achievement Specificity & Metrics (10 Points Max)
- **What is evaluated:** Quantified engineering outcomes using the **Google X-Y-Z formula**:
  > *"Accomplished [X], as measured by [Y], by doing [Z]."*
- **Scoring formula:**
  - Detection of numeric metrics (percentages, latency reductions, user scale, dollar figures):
    - 3+ quantified achievements: 10 points.
    - 1–2 quantified achievements: 6 points.
    - 0 quantified achievements: 3 points.
- **Honesty Rule:** We never invent numbers or insert fake percentage statistics into user resumes. The bullet refiner prompts the candidate: *"Did you measure latency or throughput? Insert your exact metric here."*

---

### 6. Readability & Structure (10 Points Max)
- **What is evaluated:** Document layout, unambiguous section headings, contact clarity, and absence of parsing traps (such as multi-column tables, text locked inside images, or non-standard character encodings).
- **Scoring formula:**
  - Standard section headers detected (`Experience`, `Skills`, `Education`, `Projects`): 6 points.
  - Clean text extraction with PyMuPDF/python-docx without scanned image artifacts: 4 points.
- **Scanned Document Detection:** If extracted text yields fewer than 40 words from a PDF with pages, the system generates a high-priority warning: *"Scanned image detected — use native searchable PDF or DOCX for reliable parsing."*

---

## 3. Transparency & Auditability

Every response returned by the `/api/analyze` endpoint contains the complete breakdown object:

```json
{
  "explainable_match_estimate": 82,
  "rubric_weights": {
    "skill_coverage": 30,
    "experience": 20,
    "projects": 15,
    "job_requirement_coverage": 15,
    "achievement_specificity": 10,
    "readability": 10
  },
  "rubric_breakdown": {
    "skill_coverage": 25,
    "experience": 17,
    "projects": 13,
    "job_requirement_coverage": 12,
    "achievement_specificity": 8,
    "readability": 7,
    "total_estimate": 82
  }
}
```

Candidates can inspect exact point deductions for every single criterion and experiment with the interactive **What-If Simulator** to observe how acquiring specific missing skills elevates their score.

# KAUSHAL MARG (कौशल मार्ग)
### AI Resume Analyzer + Career Guidance + Skill Roadmap + Interview Practice
> **"कौशल से अवसर तक. From skill to opportunity."**

---

## 🌟 Overview

**Kaushal Marg (कौशल मार्ग)** is a full-stack career engineering platform designed to replace black-box commercial resume checkers with an explainable, evidence-first system. Rooted in Sanskrit principles of mastery, Kaushal Marg unifies resume auditing, skill gap visualization, 7-phase learning roadmaps, mock technical interview practice, and portfolio evidence verification into a cohesive experience.

### Dual-Mode Design System
- **Deep Midnight Dark Mode (`#0B1020`):** Designed for developers and engineers, paired with violet (`#8B5CF6`) and cyan (`#22D3EE`) accents.
- **Clean Daylight Light Mode (`#F7F8FC`):** Crisp readability with clean slate cards (`#FFFFFF`) and deep violet typography (`#7C3AED`).
- **Typography:** Seamless integration of modern sans-serif with Google Noto Sans Devanagari for Sanskrit terminology.

---

## 🏛️ The Seven Sanskrit Pillars

1. **Dishā (दिशा • Direction):** 9 curated career pathways (Full-Stack, AI/ML, Data Analyst, Cloud/DevOps, Frontend, Backend, etc.) with beginner, intermediate, and advanced paths.
2. **Kaushal (कौशल • Skills):** Interactive SVG skill graphs and gap matrices with real-time status persistence (Completed / In Progress / Planned).
3. **Abhyāsa (अभ्यास • Practice):** Mock technical depth, system architecture, and STAR behavioral interview screens with instant 3-pillar evaluation (Clarity, Specificity, Metric Evidence).
4. **Pragati (प्रगति • Progress):** Real-time milestone tracker with realistic self-study time estimates (~6 to 8 hours/week).
5. **Pramāṇa (प्रमाण • Evidence):** Verifiable portfolio showcase connecting GitHub repositories, live deployments, and certifications against a 5-point capstone standard.
6. **Sankalp (संकल्प • Commitment):** A structured 7-phase roadmap guiding candidates from foundational programming syntax to senior application screens.
7. **Vikās (विकास • Refinement):** Quantified resume bullet optimizer powered by the Google X-Y-Z formula (*Accomplished [X] as measured by [Y] by doing [Z]*).

---

## ⚖️ The 6-Criteria Explainable Match Rubric

We explicitly reject the commercial myth of the "85% ATS Score". Real Applicant Tracking Systems (e.g. Greenhouse, Lever, Workday) do not calculate arbitrary rejection percentages. Instead, Kaushal Marg calculates an **Explainable Match Estimate** based on a transparent 100-point rubric:

| Dimension | Max Points | Weight | Focus Area |
|:---|:---:|:---:|:---|
| **Skill Coverage** | 30 | 30% | Lexical and semantic match with required competencies |
| **Experience Relevance & Seniority** | 20 | 20% | Demonstrated trajectory, responsibility scope, and tenure |
| **Projects & Practical Evidence** | 15 | 15% | Working GitHub code, containerized builds, public URLs |
| **Job Requirement Coverage** | 15 | 15% | Coverage of baseline role prerequisites and workflows |
| **Achievement Specificity & Metrics** | 10 | 10% | Google X-Y-Z quantified impact metrics (%, ms, $, scale) |
| **Readability & Structure** | 10 | 10% | Clean section hierarchy, parse-safe typography, no trap tables |
| **Total** | **100** | **100%** | **Explainable Match Estimate** |

*For complete mathematical formulas, see [docs/rubric.md](docs/rubric.md).*

---

## 🛡️ Honesty Rules & Principles

- **No ATS Myths:** We never claim a resume will "pass or fail an ATS". We provide an explainable match estimate.
- **Evidence Labeling:** Missing skills are transparently marked as `"not found in resume"`.
- **Zero Hallucination:** The system never invents fake metrics, credentials, or degrees. When a bullet point lacks data, guided prompts ask the user: *"Did you measure latency or throughput? Insert your real number here."*
- **Audit Labels:** Every recommendation is tagged with its source (`"rule-based"`, `"AI-generated"`, or `"DEMO DATA"`).
- **Privacy First:** Resumes are processed in-memory. Zero third-party ad tracking, zero telemetry.

---

## 🛠️ Architecture & Tech Stack

### Backend
- **Framework:** Python 3.12 + FastAPI
- **Database & ORM:** SQLite + SQLAlchemy
- **Document Extractors:** PyMuPDF (`fitz`) for PDF text parsing; `python-docx` for Word documents
- **Validation:** Pydantic v2 schemas with standardized `{error: {code, message}}` responses
- **Test Suite:** `pytest` with `fastapi.testclient`

### Frontend
- **Framework:** React 18 + TypeScript + Vite
- **Styling:** CSS Modules + Vanilla CSS Variables (Zero Tailwind dependencies)
- **Icons:** `lucide-react`
- **Charts:** `react-circular-progressbar`, `recharts`
- **Animation:** `framer-motion`
- **Network Client:** Axios with custom response interceptors

---

## 🚀 Getting Started

### 1. Prerequisites
- Python 3.10+ (Python 3.12 recommended)
- Node.js 18+ and npm

### 2. Backend Setup
```bash
# Navigate to backend
cd backend

# Create and activate virtual environment (Windows PowerShell)
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install fastapi uvicorn sqlalchemy pydantic pymupdf python-docx python-multipart pytest httpx

# Run automated tests (all 9 unit tests should pass)
python -m pytest -v tests

# Start FastAPI development server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
The FastAPI backend will be live at `http://127.0.0.1:8000` with interactive Swagger docs at `http://127.0.0.1:8000/docs`.

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Start Vite development server
npm run dev
```
The application will be live at `http://localhost:5173`.

---

## 📋 API Endpoints Reference

| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/health` | Healthcheck and timestamp |
| `POST` | `/api/resumes/upload` | Parse PDF/DOCX/TXT file with magic byte validation |
| `POST` | `/api/analyze` | Run 6-criteria explainable match analysis |
| `GET` | `/api/analyses` | List stored analysis history records |
| `GET` | `/api/analyses/{id}` | Retrieve specific analysis by ID |
| `DELETE` | `/api/analyses/{id}` | Permanently delete analysis record |
| `POST` | `/api/resumes/rewrite` | Optimize bullet points (Vikās editor) |
| `POST` | `/api/resumes/compare` | Compare original vs updated resume scores |
| `GET` | `/api/careers` | List all 9 curated career pathways |
| `GET` | `/api/careers/{id}` | Get career detail, skill graph nodes, and interview topics |
| `GET` | `/api/careers/{id}/roadmap` | Get 7-phase roadmap and milestones for career |
| `POST` | `/api/interviews/generate` | Generate mock technical and behavioral questions |
| `POST` | `/api/interviews/evaluate` | Evaluate candidate answers for clarity, specificity, and evidence |
| `GET` | `/api/learning/progress` | Get tracked skill milestones |
| `POST` | `/api/learning/progress` | Update status of a skill milestone |
| `GET` | `/api/demo` | Fetch pre-loaded illustrative demo analysis |

---

## 🧪 Testing

Execute the test suite to verify all API contracts, parsing rules, and rubric calculations:
```bash
cd backend
.\venv\Scripts\python -m pytest -v tests
```
*Current test results: 9 passed in ~2.0s.*

---

## 📜 License
Distributed under the MIT License. Developed with pride for aspiring and professional engineers navigating the path from skill to opportunity.

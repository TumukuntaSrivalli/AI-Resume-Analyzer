# CareerPath AI — Intelligent Resume Analyzer & Career Learning Platform
> **Tagline:** *Your skills. Your next opportunity.*

[![FastAPI Tests](https://img.shields.io/badge/API%20Tests-12%2F12%20Passing-brightgreen)](#testing)
[![Frontend Build](https://img.shields.io/badge/Frontend-Vite%20%2B%20React%20Compiled-blue)](#frontend-setup)
[![AI Integration](https://img.shields.io/badge/AI%20Mode-Hybrid%20(Rule--Based%20%2B%20Gemini%20%2F%20OpenAI)-purple)](#ai-setup)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🌟 Overview

**CareerPath AI** is a complete, responsive, full-stack web application built to help students, freshers, job seekers, and career changers navigate their career journey with verifiable evidence. Instead of opaque, black-box "ATS rejection scores", CareerPath AI uses a transparent 6-criteria explainable rubric, personalized learning roadmaps, interactive skill graphs, AI-powered bullet point refinement with **Voice-to-Resume**, STAR interview practice, and full resume version control.

---

## 🚀 Key Features

### 1. Resume Analyzer
- **Multi-Format Extraction:** Seamlessly parses PDF (`pymupdf`), Word (`python-docx`), and plain text (`.txt`) documents up to 10MB.
- **Robust Error Handling:** Detects scanned/image-only PDFs lacking selectable text layers and flags them with actionable conversion advice.
- **Custom Target Pairings:** Match any uploaded resume against a target job title and job description.
- **Privacy Consent Toggle:** Users can choose whether their resume text is persisted locally in the SQLite database or analyzed ephemerally in-memory.

### 2. 6-Criteria Explainable Rubric
Replaces fake commercial ATS scores with an open, transparent 100-point rubric:

| Dimension | Weight | Criteria Focus |
|:---|:---:|:---|
| **Skill Coverage** | 30% | Lexical and semantic match against target technical competencies |
| **Experience Relevance** | 20% | Tenure signals, leadership action verbs, and responsibility scope |
| **Project Practicality** | 15% | Working GitHub code, demo links, containerized applications |
| **Job Requirement Coverage** | 15% | Direct keyword overlap with the specific target role prerequisites |
| **Achievement Specificity** | 10% | Google X-Y-Z formula metrics (%, ms latency, $ revenue, scale) |
| **Document Readability** | 10% | Clean section hierarchy, parse-safe structure, zero trap tables |
| **Total Score** | **100%** | **Explainable Match Estimate** |

### 3. AI Resume Editor & Voice-to-Resume
- **Voice-to-Resume:** Tap the microphone icon to speak your project or work duties using browser speech recognition; automatically transcribed and optimized into high-impact bullets.
- **4 Optimization Styles:**
  - *Achievement-Oriented:* Formats bullets using Google's X-Y-Z framework (*Accomplished [X], as measured by [Y], by doing [Z]*).
  - *Technical:* Emphasizes architectural stack rigor, CI/CD, and system design.
  - *Professional:* Concise, active phrasing eliminating redundant passive fillers.
  - *Entry-Level:* Connects foundational computer science concepts with project deliverables.
- **Honesty Verification Prompts:** Never fabricates fake metrics. If a bullet lacks numbers, the system asks: *"By what percentage or time did this improve workflow?"*
- **Accept/Reject & Markdown Export:** Accept improvements directly into the live resume document or export to `.md` and `.txt`.

### 4. 9 Curated Career Pathways
Deep-dive role overviews, prerequisites, 3-tier roadmaps (Beginner → Intermediate → Advanced), capstone project briefs, and interview focus areas for:
1. **AI & Machine Learning Engineer**
2. **Data Analyst**
3. **Data Scientist**
4. **Full-Stack Developer**
5. **Frontend Developer**
6. **Backend Systems Engineer**
7. **Cloud Engineer / Architect**
8. **Cybersecurity Analyst**
9. **UI/UX Product Designer**

### 5. Skill Gap Matrix & 7-Phase Roadmap
- **Current Skills ↔ Role Requirements:** Real-time visual comparison showing matched, partial, and missing competencies.
- **7-Phase Learning Journey:**
  `Programming Fundamentals → Data Structures & Algorithms → Role-Specific Stack → Capstone Projects → Proof Portfolio → Technical Interview Arena → Final Tailored Resume`
- **Genuine Learning Links:** Integrates real public resources (e.g. MIT OpenCourseWare, Python Official Tutorial, Mode SQL, Scikit-Learn Guide).

### 6. Interactive Mock Interview Arena
- Generates 4 question categories: Technical Depth, System Architecture, Behavioral (STAR method), and Project Deep-Dives.
- Instant automated response evaluation scoring **Clarity**, **Specificity**, and **Measurable Evidence**, accompanied by actionable coaching suggestions.

### 7. Resume Versioning & Comparison
- Save custom versions targeted to specific job openings (e.g. "Full-Stack v1 - FinTech", "Backend v2 - Scalability").
- Side-by-side diff comparison to inspect changes between iterations.
- Duplicate, rename, restore into editor, and delete capabilities.

### 8. Career Digital Twin & What-If Simulator
- Stores candidate skills, education, experience, achievements, and career aspirations in a local database profile.
- **What-If Simulator:** Dynamically recalculate match estimates by toggling target skills or project additions.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript + Vite 8
- **Routing:** React Router v7
- **Styling:** CSS Modules + Curated CSS Design System (Dual Theme: Dark & Light mode with localStorage persistence)
- **Icons:** `lucide-react`
- **Charts & Meters:** `react-circular-progressbar`, `recharts`
- **Animations:** `framer-motion`
- **Speech Recognition:** Web Speech API (`webkitSpeechRecognition` / `SpeechRecognition`) with manual text prompt fallback

### Backend
- **Framework:** Python 3.12 + FastAPI
- **Database:** SQLite with SQLAlchemy ORM
- **Parsers:** PyMuPDF (`pymupdf`) for PDFs, `python-docx` for Word documents
- **Data Modeling:** Pydantic v2 schemas with comprehensive validation
- **AI Service:** Asynchronous `httpx` abstraction supporting Gemini (`gemini-2.5-flash`), OpenAI, or zero-cost rule-based fallback
- **Testing:** `pytest` + `fastapi.testclient`

---

## 📁 Folder Structure

```text
Resume-Anaylisis/
├── .env.example              # Environment variables template
├── README.md                 # Complete documentation
├── sample_resume.txt         # Verified sample resume for testing
├── backend/
│   ├── requirements.txt      # Python dependencies
│   ├── careerpath_ai.db      # SQLite database
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application entrypoint & middleware
│   │   ├── config.py         # Configuration settings & rubric weights
│   │   ├── database.py       # SQLAlchemy engine & session factory
│   │   ├── models.py         # Database ORM models (resumes, analyses, versions, etc.)
│   │   ├── schemas.py        # Pydantic request & response validation schemas
│   │   ├── parser.py         # PDF, DOCX, and TXT extraction & validation
│   │   ├── engine.py         # 6-criteria explainable matching engine
│   │   ├── careers_data.py   # 9 career paths, roadmaps, and taxonomy
│   │   ├── router.py         # REST API endpoints
│   │   └── services/
│   │       ├── __init__.py
│   │       └── ai_service.py # Gemini & OpenAI abstraction with fallback
│   └── tests/
│       └── test_api.py       # Comprehensive pytest suite (12 tests)
└── frontend/
    ├── package.json          # Node dependencies & build scripts
    ├── vite.config.ts        # Vite configuration
    ├── index.html            # Application entrypoint with SEO meta
    └── src/
        ├── main.tsx          # React DOM root
        ├── App.tsx           # Route declarations
        ├── api.ts            # Axios client with error interceptors
        ├── index.css         # Global tokens, themes & layout styles
        ├── context/
        │   └── ThemeContext.tsx # Dual theme switcher with system detection
        ├── components/
        │   ├── Navbar.tsx    # Responsive sticky navbar with mobile drawer
        │   ├── BrandLogo.tsx # CareerPath AI vector logo
        │   ├── Dashboard.tsx # Analysis report dashboard
        │   └── ThemeToggle.tsx
        └── pages/
            ├── LandingPage.tsx     # Hero, capabilities, sample preview, footer
            ├── DashboardPage.tsx   # User career hub with empty state
            ├── AnalyzerApp.tsx     # Resume upload & explainable analysis
            ├── EditorPage.tsx      # AI Resume Editor + Voice-to-Resume + Versions
            ├── CareersPage.tsx     # 9 Career pathways overview
            ├── CareerDetailPage.tsx # Role skill graph & milestones
            ├── SkillsPage.tsx      # Skill gap matrix & mastery ledger
            ├── RoadmapPage.tsx     # 7-phase learning journey
            ├── InterviewPage.tsx   # STAR mock interview arena
            ├── HistoryPage.tsx     # Past analysis reports from database
            ├── PortfolioPage.tsx   # Proof-of-skills artifact showcase
            ├── AboutPage.tsx       # Philosophy & rubric methodology
            └── SettingsPage.tsx    # Privacy control & backup export
```

---

## ⚡ Prerequisites

- **Python:** Version 3.10 or higher (Python 3.12 recommended)
- **Node.js:** Version 18 or higher (Node.js 20+ recommended)
- **npm:** Installed with Node.js

---

## 🛠️ Installation & Setup

### 1. Backend Setup

```bash
# Open a terminal in the project directory
cd backend

# Create a virtual environment (Windows PowerShell)
python -m venv venv

# Activate the virtual environment
.\venv\Scripts\Activate.ps1
# On Linux/macOS: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run automated tests to verify installation
python -m pytest

# Start the FastAPI server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

The backend API will be available at `http://127.0.0.1:8000`.
Interactive Swagger documentation is available at `http://127.0.0.1:8000/docs`.

---

### 2. Frontend Setup

```bash
# Open a separate terminal window
cd frontend

# Install dependencies
npm install

# Build for production validation
npm run build

# Start the Vite development server
npm run dev
```

The frontend application will be running at `http://localhost:5173`.

---

## ⚙️ Environment Variables & AI Configuration

Create a `.env` file in the root or `backend/` directory (or use `.env.example`):

```ini
# AI Provider Options: none, gemini, openai
AI_PROVIDER=none
AI_MODEL=gemini-2.5-flash
AI_API_KEY=

# Database configuration (default is SQLite)
DATABASE_URL=sqlite:///./careerpath_ai.db

# Server Settings
PORT=8000
HOST=0.0.0.0
MAX_FILE_SIZE_MB=10
```

### AI Mode Behavior:
1. **Rule-Based Engine (Default, `AI_PROVIDER=none`):**
   - Zero API key required.
   - Evaluates resume text against the public 6-criteria rubric and canonical technical taxonomy.
   - Tagged as `"mode": "rule-based"`.
2. **AI-Assisted Engine (`AI_PROVIDER=gemini` or `openai`):**
   - Provide your API key in `AI_API_KEY`.
   - Uses structured JSON generation with input length limits and safety timeouts.
   - If the API times out or rate limits, the system automatically falls back to rule-based analysis without crashing.
   - Tagged as `"mode": "AI-generated"`.
3. **Demo Mode:**
   - Tap **"Instant Demo Analysis"** in the Resume Analyzer to load sample evaluations without uploading a file.
   - Clearly labeled with: `DEMO DATA — Illustrative results, not a real resume analysis.`

---

## 🧪 Testing Actually Executed

### Backend Test Suite (`pytest`):
Run inside `backend/`:
```bash
.\venv\Scripts\python -m pytest -v
```
**Results (12/12 Passed):**
- `test_health_endpoint`: Validates service status and CareerPath AI branding.
- `test_demo_endpoint`: Verifies demo disclaimer and explainable match estimate.
- `test_empty_file_upload_rejected`: Validates HTTP 400 rejection for zero-byte uploads.
- `test_valid_text_upload`: Confirms text extraction, word counts, and DB recording.
- `test_analyze_with_text`: Tests rule-based explainable rubric scoring.
- `test_bullet_rewrite`: Tests achievement-focused bullet optimizer and honesty prompt.
- `test_careers_list_and_detail`: Verifies career roles and SVG skill graph models.
- `test_learning_progress_get_and_put`: Tests updating learning status and proof URLs.
- `test_interview_generate_and_evaluate`: Verifies STAR question generation and scoring.
- `test_resume_versioning_flow`: Verifies creating, listing, updating, duplicating, and deleting resume versions.
- `test_career_digital_twin_profile`: Verifies profile digital twin retrieval and updates.
- `test_what_if_simulation`: Verifies scenario score modeling and uplift calculation.

### Frontend Production Bundle:
Run inside `frontend/`:
```bash
npm run build
```
**Result:** Built with TypeScript compiler (`tsc -b`) and Vite production bundler in under 3 seconds with zero errors.

---

## 📡 REST API Reference

| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/health` | Health check & service branding |
| `POST` | `/api/resumes/upload` | Upload & extract PDF, DOCX, or TXT file |
| `POST` | `/api/analyze` | Run explainable 6-criteria resume analysis |
| `GET` | `/api/analyses` | List past analysis reports |
| `GET` | `/api/analyses/{id}` | Retrieve specific analysis report by ID |
| `DELETE` | `/api/analyses/{id}` | Permanently delete analysis record |
| `POST` | `/api/resumes/rewrite` | AI / rule-based bullet point optimizer |
| `POST` | `/api/resumes/compare` | Compare two resume versions and delta |
| `GET` | `/api/careers` | List all 9 curated career paths |
| `GET` | `/api/careers/{id}` | Retrieve role roadmap & skill graph |
| `GET` | `/api/careers/{id}/roadmap` | Retrieve phases & learning milestones |
| `POST` | `/api/interviews/generate` | Generate role-specific STAR mock questions |
| `POST` | `/api/interviews/evaluate` | Evaluate candidate answer with feedback |
| `GET` | `/api/learning/progress` | Get tracked skill milestone statuses |
| `PUT` | `/api/learning/progress` | Update skill status (Not started / In progress / Completed) |
| `GET` | `/api/versions` | List saved resume versions |
| `POST` | `/api/versions` | Save a new resume version |
| `GET` | `/api/versions/{id}` | Get resume version details |
| `PUT` | `/api/versions/{id}` | Update/rename resume version |
| `DELETE` | `/api/versions/{id}` | Delete resume version |
| `POST` | `/api/versions/{id}/duplicate` | Clone resume version |
| `GET` | `/api/profile` | Get candidate digital twin profile |
| `PUT` | `/api/profile` | Update candidate digital twin profile |
| `POST` | `/api/simulate` | Calculate hypothetical score uplift for What-If scenario |
| `GET` | `/api/demo` | Retrieve sample demonstration payload |

---

## 🔒 Security & Privacy

1. **Local Processing:** Resumes are processed in-memory by default. Text is only stored in the local SQLite database if the user explicitly checks the consent option.
2. **File Safety:** Filenames are sanitized, file types are validated by MIME type and magic bytes, and uploaded files are never executed.
3. **API Key Protection:** AI credentials are strictly read from backend environment variables and are never leaked to client bundles.
4. **Data Purge:** Users can wipe all local storage data, custom skills, and cached sessions with a single click in **Settings**.

---

## ⚠️ Known Limitations & Future Work

- **OCR for Scanned PDFs:** The current parser flags scanned image-only PDFs without text layers. Future releases can integrate Tesseract or a multimodal vision model for optical character recognition.
- **Multi-User Auth:** The platform uses a single-user local SQLite database designed for private desktop/workstation usage. Adding JWT-based authentication would enable multi-tenant cloud deployments.
- **Audio Playback:** Interview questions are currently presented visually; adding text-to-speech would enable audio mock interviews.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

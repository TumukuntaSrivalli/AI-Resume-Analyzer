# CareerPath AI — Intelligent Career Operating System & Explainable Resume Analyzer

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/FastAPI-0.115+-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/SQLite-SQLAlchemy-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/License-MIT-4caf50?style=for-the-badge" alt="MIT License" />
</p>

> **"Your skills. Your next opportunity."**  
> *A transparent, explainable career intelligence platform built to dismantle deceptive commercial ATS scoring myths with verified evidence, mathematical rubrics, and interactive technical roadmaps.*

---

## 🧭 Executive Overview

Most online resume checkers mislead job seekers with proprietary, black-box *"ATS Pass/Fail Scores"* (e.g. *"Your resume scored 72% and will be automatically rejected by recruiters"*). In reality, enterprise Applicant Tracking Systems (Workday, Greenhouse, Lever, Taleo) are indexed relational databases that search keywords and filter attributes—**they do not assign arbitrary percentage scores to discard candidates**.

**CareerPath AI** fundamentally reframes technical job search and career preparation. It pairs an **open, auditable 100-point rubric** with **verifiable proof-of-work capstones**, **interactive SVG skill graphs**, **AI-assisted bullet point optimization with Voice-to-Resume dictation**, **STAR behavioral mock interviews**, and a **Notion/Linear-inspired design system**.

---

## ⚡ Core Platform Capabilities

### 1. 🔍 Explainable Resume Match Engine (100 Points)
- **Multi-Format Ingestion:** Extracts and validates PDF (`pymupdf`), Word (`python-docx`), and plain text (`.txt`) documents up to 10MB with MIME-type and magic-byte safety verification.
- **Scanned PDF Detection:** Accurately flags flat image-only PDFs lacking selectable text layers and suggests clean OCR conversion paths.
- **Open Rubric Breakdown:**
  | Dimension | Weight | Mathematical Rubric Focus |
  |:---|:---:|:---|
  | **Skill Coverage** | 30% | Lexical and semantic overlap against target technical competencies |
  | **Experience Relevance** | 20% | Tenure signals, ownership verbs, and seniority alignment |
  | **Project Practicality** | 15% | Working GitHub repositories, live deployments, and architecture proof |
  | **Job Requirement Coverage** | 15% | Direct keyword overlap against explicit prerequisites |
  | **Achievement Specificity** | 10% | Google X-Y-Z quantified metrics (%, ms latency, $ revenue, users) |
  | **Document Readability** | 10% | Clear hierarchy, clean typography, parse-safe structure |
  | **Total Score** | **100%** | **Explainable Match Estimate** |

### 2. 🎙️ AI Resume Editor & Voice-to-Resume
- **Voice Dictation:** Tap the microphone icon to speak project experiences naturally via browser Speech Recognition; automatically transcribes and transforms messy thoughts into crisp, high-impact bullet points.
- **4 Optimization Frameworks:**
  - **Achievement-Oriented:** Google's X-Y-Z pattern (*Accomplished [X], as measured by [Y], by doing [Z]*).
  - **Technical Stack:** Emphasizes architectural primitives, asynchronous queues, caching, and CI/CD pipelines.
  - **Executive / Professional:** Eliminates passive fluff and highlights leadership and delivery velocity.
  - **Entry-Level / Graduate:** Bridges computer science fundamentals with tangible capstone deliverables.
- **Honesty Verification:** Never fabricates fake metrics. Prompts the candidate: *"By what percentage or latency did this improve performance?"*

### 3. 🎯 Nine Guided Engineering Pathways
Complete roadmaps detailing prerequisites, 3-tier study phases (Beginner → Intermediate → Advanced), capstone briefs, and interview focus areas for:
1. **Full-Stack Engineer**
2. **AI & Machine Learning Engineer**
3. **Data Analyst**
4. **Backend Systems Engineer**
5. **Frontend Engineer**
6. **Cloud & DevOps Engineer**
7. **Cybersecurity Analyst**
8. **Data Scientist**
9. **UI/UX Product Designer**

### 4. 🧠 Interactive STAR Mock Interview Arena
- Generates targeted scenario-based questions across **Technical Depth**, **System Architecture**, **Behavioral (STAR Method)**, and **Project Deep-Dives**.
- Real-time automated response evaluation grading answers on **Clarity**, **Technical Specificity**, and **Metric Evidence** with tailored recommendations.

### 5. 🗂️ Resume Version Control & Comparison
- Branch tailored versions of your resume for specific job applications (e.g. *Full-Stack v1 - FinTech*, *Backend v2 - Scalability*).
- Side-by-side visual diff comparison to audit keyword density and bullet improvements before submission.

### 6. 🛡️ Candidate Sovereignty & Privacy
- **Zero Plaintext Retention:** Resumes are processed in-memory by default. Text is only persisted locally if the user explicitly opts in.
- **Local Data Control:** One-click data purge in Settings instantly wipes database sessions, uploaded artifacts, and local cache.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 19 + TypeScript + Vite)"]
        UI["Modern UI Design System<br/>(Linear / Notion inspired)"]
        Router["React Router v7"]
        AuthCtx["Auth & Theme Context<br/>(Dark / Light Mode)"]
        Speech["Web Speech API<br/>(Voice-to-Resume)"]
    end

    subgraph Server["Backend API (FastAPI + Python 3.12)"]
        API["REST Endpoints (/api)"]
        AuthServ["Authentication & JWT Security<br/>(Passlib + BCrypt)"]
        Extract["Document Parser<br/>(PyMuPDF + python-docx)"]
        Engine["Explainable Match Engine<br/>(6-Criteria Rubric)"]
        AIService["AI Service Gateway<br/>(Gemini / OpenAI / Rule Fallback)"]
    end

    subgraph Storage["Persistence Layer"]
        DB[("SQLite Database<br/>careerpath_ai.db")]
    end

    Client -->|HTTP / JSON + Bearer Token| API
    API --> AuthServ
    API --> Extract
    Extract --> Engine
    Engine --> AIService
    API --> DB
```

---

## 🛠️ Technology Stack

| Domain | Technology | Purpose |
|:---|:---|:---|
| **Frontend Framework** | React 19 + TypeScript | Component architecture with full type safety |
| **Bundler & Tooling** | Vite 8 + ESBuild | Instant Hot Module Replacement (HMR) and optimized builds |
| **Routing** | React Router DOM v7 | Client-side routing, protected routes, and deep linking |
| **Icons & UI** | `lucide-react` | Clean, crisp, scalable vector iconography |
| **Backend Framework** | FastAPI (Python 3.12) | High-performance asynchronous REST API with OpenAPI autodocs |
| **Document Parsers** | PyMuPDF (`fitz`), `python-docx` | Robust extraction of binary PDF, DOCX, and TXT documents |
| **Database & ORM** | SQLite + SQLAlchemy 2.0 | Zero-dependency local relational data storage and schema migrations |
| **Authentication** | BCrypt + Token Auth | Secure password hashing and stateless token authorization |
| **Validation** | Pydantic v2 | Rigorous request/response data contracts |
| **Testing** | Pytest + FastAPI TestClient | Comprehensive backend endpoint test coverage |

---

## 🚀 Quickstart Guide

### Prerequisites
- **Python 3.10+** (Python 3.12 recommended)
- **Node.js 18+** (Node.js 20+ recommended)
- **npm** or **pnpm**

---

### Step 1: Clone Repository
```bash
git clone https://github.com/TumukuntaSrivalli/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

---

### Step 2: Backend Setup (FastAPI)

```bash
# Navigate to the backend directory
cd backend

# Create and activate a Python virtual environment
python -m venv venv

# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# macOS / Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run backend unit and integration tests
python -m pytest

# Start the FastAPI backend server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
- **API Server:** `http://127.0.0.1:8000`
- **Interactive Swagger Docs:** `http://127.0.0.1:8000/docs`

---

### Step 3: Frontend Setup (React + Vite)

```bash
# In a new terminal window:
cd frontend

# Install dependencies
npm install

# Build to verify TypeScript types and production assets
npm run build

# Launch the Vite development server
npm run dev
```
- **Web Application:** `http://localhost:5173`

---

## ⚙️ Configuration & Environment Variables

Copy `.env.example` to `.env` in the root or `backend/`:

```ini
# AI Provider: 'none' (zero-cost rule engine), 'gemini', or 'openai'
AI_PROVIDER=none
AI_MODEL=gemini-2.5-flash
AI_API_KEY=

# Local SQLite Database (auto-created on startup)
DATABASE_URL=sqlite:///./careerpath_ai.db

# Server Configuration
PORT=8000
HOST=127.0.0.1
MAX_FILE_SIZE_MB=10
```

### Multi-Tier AI Fallback Engine
1. **Rule-Based Engine (`AI_PROVIDER=none`):**
   - Completely free with zero external API dependencies.
   - Evaluates documents deterministically against the canonical technical rubric.
2. **AI-Assisted Engine (`AI_PROVIDER=gemini` or `openai`):**
   - Employs structured JSON schema generation.
   - Includes automatic timeout and rate-limit circuit breakers that safely fall back to rule-based analysis without interrupting user flows.

---

## 📡 REST API Specification

| Method | Endpoint | Description |
|:---|:---|:---|
| `GET` | `/api/health` | Service health status and platform metadata |
| `POST` | `/api/auth/signup` | Register new user account with field validation |
| `POST` | `/api/auth/login` | Authenticate user credentials and return bearer token |
| `GET` | `/api/auth/me` | Fetch currently authenticated user profile |
| `POST` | `/api/auth/onboarding` | Save 5-step career onboarding profile |
| `POST` | `/api/resumes/upload` | Upload and extract content from PDF, DOCX, or TXT |
| `POST` | `/api/analyze` | Execute 6-criteria explainable rubric evaluation |
| `GET` | `/api/analyses` | List stored resume analysis reports |
| `GET` | `/api/analyses/{id}` | Retrieve specific analysis report details |
| `DELETE`| `/api/analyses/{id}` | Permanently remove analysis report |
| `POST` | `/api/resumes/rewrite` | AI & rule-based bullet point rewrite optimizer |
| `GET` | `/api/careers` | List all 9 curated career pathways |
| `GET` | `/api/careers/{id}` | Get career details, prerequisites, and skill graph |
| `POST` | `/api/interviews/generate` | Generate role-specific STAR mock questions |
| `POST` | `/api/interviews/evaluate` | Evaluate candidate answer with 3-pillar scoring |
| `GET` | `/api/versions` | List candidate resume versions |
| `POST` | `/api/versions` | Create new tailored resume version |
| `GET` | `/api/profile` | Get candidate digital twin profile |
| `PUT` | `/api/profile` | Update candidate digital twin profile |

---

## 🔒 Security & Quality Standards

- **Strict Input Validation:** All payloads are validated using Pydantic schemas with type enforcement.
- **Safe Parsing:** Multi-stage file inspection prevents zip-bombs, corrupted streams, and malicious payloads.
- **Zero Plaintext Exfiltration:** AI analysis prompts strip confidential identifiers before submission.
- **Accessible & Tested:** End-to-end type safety with TypeScript strict mode, CSS theme adaptiveness, and automated pytest suites.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p align="center">
  Built with dedication for modern software engineers, students, and lifelong learners.
</p>

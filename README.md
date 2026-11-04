# CareerPath AI — Intelligent Career Operating System

<p align="center">
  <strong>Next-Generation Explainable Resume Intelligence & Engineering Career Hub</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.12" />
  <img src="https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/SQLite-SQLAlchemy-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/License-MIT-4caf50?style=flat-square" alt="MIT License" />
</p>

---

## 🎯 Overview

**CareerPath AI** is an open, full-stack career platform engineered to dismantle the commercial myth of black-box "ATS rejection scores". Instead of deceptive percentage ratings, it provides job seekers with a transparent **100-point mathematical rubric**, **voice-dictated resume refinement**, **9 interactive engineering roadmaps**, and **automated STAR mock interview practice**.

---

## ⚡ Key Highlights

- **🔍 100-Point Explainable Rubric:** Transparent, auditable evaluation across 6 dimensions: Skill Coverage (30%), Experience Relevance (20%), Project Evidence (15%), Job Match (15%), Google X-Y-Z Metrics (10%), and Document Readability (10%).
- **🎙️ AI Resume Editor with Voice-to-Resume:** Speak project duties naturally via browser Speech Recognition; automatically transcribes and restructures raw input into quantified, high-impact bullet points.
- **🗺️ 9 Guided Engineering Pathways:** Structured roadmaps from beginner fundamentals to advanced capstones for Full-Stack, AI/ML, Cloud/DevOps, Backend, and Data Engineering roles.
- **🧠 STAR Mock Interview Simulator:** Technical architecture and behavioral scenarios with instant automated rubric grading on Clarity, Specificity, and Metric Evidence.
- **🗂️ Version Control & Delta Diff:** Branch, save, and visually compare tailored resume iterations side-by-side for different job targets.
- **🔒 Privacy by Default:** Local-first SQLite persistence with zero plaintext retention and one-click data purges.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|:---|:---|
| **Frontend** | React 19, TypeScript 5.9, Vite 8, React Router v7, Lucide Icons, Dual Theme (Forest Dark & Warm Off-White) |
| **Backend** | Python 3.12, FastAPI, SQLAlchemy 2.0, Pydantic v2, PyMuPDF, python-docx |
| **AI Gateway** | Hybrid Engine (Deterministic Rule-Based Rubric + Gemini / OpenAI API Gateway) |
| **Persistence** | SQLite with local relational schema (`careerpath_ai.db`) |

---

## 🚀 Quickstart

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1       # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
> API runs at `http://127.0.0.1:8000` • Swagger Docs at `http://127.0.0.1:8000/docs`

### 2. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
> Web application runs at `http://localhost:5173`

---

## 📄 License

Distributed under the **MIT License**. Built with dedication for modern software engineers, students, and career explorers.

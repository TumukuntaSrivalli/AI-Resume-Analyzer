from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import List, Optional
import datetime
import re

from app.database import get_db
from app.models import Resume, Analysis, ResumeVersion, LearningProgress, InterviewSession, InterviewAnswer
from app.schemas import (
    ResumeUploadResponse, AnalyzeRequest, AnalyzeResponse,
    BulletRewriteRequest, BulletRewriteResponse,
    LearningProgressUpdate, LearningProgressResponse,
    InterviewGenerateRequest, InterviewGenerateResponse, InterviewQuestion,
    InterviewEvaluateRequest, InterviewEvaluateResponse,
    VersionCreateRequest, VersionResponse
)
from app.parser import validate_and_extract_content, FileValidationError
from app.engine import analyze_resume_rule_based, rewrite_bullet_rule_based
from app.careers_data import CAREER_ROLES, ROADMAP_PHASES, SAMPLE_DEMO_DATA, LEARNING_MILESTONES

api_router = APIRouter(prefix="/api")

# 1. Health check
@api_router.get("/health")
def get_health():
    return {
        "status": "healthy",
        "service": "Kaushal Marg API (कौशल मार्ग)",
        "tagline": "कौशल से अवसर तक. From skill to opportunity.",
        "timestamp": datetime.datetime.utcnow().isoformat()
    }

# 2. Upload resume
@api_router.post("/resumes/upload", response_model=ResumeUploadResponse)
async def upload_resume(
    file: UploadFile = File(...),
    consent_to_store: bool = Form(False),
    db: Session = Depends(get_db)
):
    try:
        content_bytes = await file.read()
        file_type, extracted_text = validate_and_extract_content(content_bytes, file.filename or "resume.pdf")

        # Create record in DB
        resume_record = Resume(
            filename=file.filename or "uploaded_resume",
            file_type=file_type,
            text_content=extracted_text if consent_to_store else None,
            consent_to_store=consent_to_store
        )
        db.add(resume_record)
        db.commit()
        db.refresh(resume_record)

        words = len(extracted_text.split())
        return ResumeUploadResponse(
            id=resume_record.id,
            filename=resume_record.filename,
            file_type=file_type,
            word_count=words,
            character_count=len(extracted_text),
            consent_stored=consent_to_store,
            preview_text=extracted_text[:400] + ("..." if len(extracted_text) > 400 else "")
        )
    except FileValidationError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": {"code": e.code, "message": e.message}}
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"error": {"code": "UPLOAD_FAILED", "message": f"File parsing failed: {str(e)}"}}
        )

# 3. Analyze resume
@api_router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_resume(
    req: AnalyzeRequest,
    db: Session = Depends(get_db)
):
    resume_text = ""
    resume_id = req.resume_id

    # If resume_id is provided, try fetch
    if resume_id:
        rec = db.query(Resume).filter(Resume.id == resume_id).first()
        if rec and rec.text_content:
            resume_text = rec.text_content

    # If not found or not stored, use raw text provided in request
    if not resume_text and req.resume_text:
        resume_text = req.resume_text

    if not resume_text:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": {"code": "MISSING_TEXT", "message": "No resume text provided for analysis."}}
        )

    # Execute matching engine
    result = analyze_resume_rule_based(
        resume_text=resume_text,
        job_description=req.job_description or "",
        job_title=req.job_title or "Full-Stack Engineer"
    )

    # Save analysis record to DB if resume_id or consent
    analysis_record = Analysis(
        resume_id=resume_id,
        job_title=req.job_title,
        job_description=req.job_description,
        mode="rule-based",
        explainable_match_estimate=result["explainable_match_estimate"],
        rubric_breakdown=result["rubric_breakdown"],
        matched_skills=result["matched_skills"],
        missing_skills=result["missing_skills"],
        findings=result["findings"],
        xray=result["xray"]
    )
    db.add(analysis_record)
    db.commit()
    db.refresh(analysis_record)

    result["id"] = analysis_record.id
    return result

# 4. List past analyses
@api_router.get("/analyses")
def list_analyses(db: Session = Depends(get_db)):
    rows = db.query(Analysis).order_by(Analysis.created_at.desc()).limit(20).all()
    out = []
    for r in rows:
        out.append({
            "id": r.id,
            "resume_id": r.resume_id,
            "job_title": r.job_title,
            "explainable_match_estimate": r.explainable_match_estimate,
            "mode": r.mode,
            "created_at": r.created_at.isoformat() if r.created_at else None
        })
    return out

# 5. Get analysis by ID
@api_router.get("/analyses/{analysis_id}", response_model=AnalyzeResponse)
def get_analysis_by_id(analysis_id: int, db: Session = Depends(get_db)):
    record = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Analysis ID {analysis_id} not found."}}
        )
    return {
        "id": record.id,
        "mode": record.mode,
        "demo_disclaimer": None if record.mode != "DEMO DATA" else "DEMO DATA — Illustrative results, not a real resume analysis.",
        "explainable_match_estimate": record.explainable_match_estimate,
        "rubric_weights": {
            "skill_coverage": 30,
            "experience": 20,
            "projects": 15,
            "job_requirement_coverage": 15,
            "achievement_specificity": 10,
            "readability": 10
        },
        "rubric_breakdown": record.rubric_breakdown or {},
        "matched_skills": record.matched_skills or [],
        "missing_skills": record.missing_skills or [],
        "findings": record.findings or [],
        "xray": record.xray or {},
        "what_if_simulator": [
            {"skill": s, "potential_gain": 5, "category": "Core Requirement"} for s in (record.missing_skills or [])[:3]
        ],
        "interview_hints": [
            "Prepare to discuss the trade-offs between monolithic and microservice architectures.",
            "Rehearse explaining your most complex debugging scenario with specific technical steps."
        ]
    }

# 6. Delete analysis by ID
@api_router.delete("/analyses/{analysis_id}")
def delete_analysis(analysis_id: int, db: Session = Depends(get_db)):
    record = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Analysis ID {analysis_id} not found."}}
        )
    db.delete(record)
    db.commit()
    return {"status": "success", "message": f"Analysis {analysis_id} deleted permanently."}

# 7. Rewrite bullet point (Vikās Resume Editor)
@api_router.post("/resumes/rewrite", response_model=BulletRewriteResponse)
def rewrite_bullet(req: BulletRewriteRequest):
    if not req.bullet_text.strip():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"error": {"code": "EMPTY_BULLET", "message": "Bullet point text cannot be empty."}}
        )
    return rewrite_bullet_rule_based(
        bullet_text=req.bullet_text,
        role_target=req.role_target or "General",
        style=req.style
    )

# 8. Compare two resume versions
@api_router.post("/resumes/compare")
def compare_resumes(original_text: str = Form(...), updated_text: str = Form(...), job_description: str = Form("")):
    r_orig = analyze_resume_rule_based(original_text, job_description)
    r_upd = analyze_resume_rule_based(updated_text, job_description)
    
    score_delta = r_upd["explainable_match_estimate"] - r_orig["explainable_match_estimate"]
    newly_matched = [s for s in r_upd["matched_skills"] if s not in r_orig["matched_skills"]]

    return {
        "original_score": r_orig["explainable_match_estimate"],
        "updated_score": r_upd["explainable_match_estimate"],
        "score_delta": score_delta,
        "newly_matched_skills": newly_matched,
        "rubric_comparison": {
            "original": r_orig["rubric_breakdown"],
            "updated": r_upd["rubric_breakdown"]
        }
    }

# 9. Career paths
@api_router.get("/careers")
def get_all_careers():
    return CAREER_ROLES

@api_router.get("/careers/{career_id}")
def get_career_by_id(career_id: str):
    found = next((c for c in CAREER_ROLES if c["id"] == career_id), None)
    if not found:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "CAREER_NOT_FOUND", "message": f"Career path '{career_id}' not found."}}
        )
    return found

# 10. Roadmap for career
@api_router.get("/careers/{career_id}/roadmap")
def get_career_roadmap(career_id: str):
    found = next((c for c in CAREER_ROLES if c["id"] == career_id), None)
    if not found:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "CAREER_NOT_FOUND", "message": f"Career path '{career_id}' not found."}}
        )
    return {
        "career_id": career_id,
        "career_title": found["title"],
        "phases": ROADMAP_PHASES,
        "recommended_milestones": LEARNING_MILESTONES
    }

# 11. Interview questions generation (Abhyāsa)
@api_router.post("/interviews/generate", response_model=InterviewGenerateResponse)
def generate_interview_questions(req: InterviewGenerateRequest, db: Session = Depends(get_db)):
    role = req.role or "Full-Stack Engineer"
    
    # Generate 4 distinct categories: Technical, Project, Behavioral, Follow-up
    questions = [
        {
            "id": 1,
            "category": "Technical Depth",
            "question": f"In your role as a {role}, how do you approach diagnosing intermittent database latency spikes or connection pool exhaustion?",
            "star_hint": "Explain the diagnostic metrics (CPU, disk I/O, slow query log) and the architectural remediation."
        },
        {
            "id": 2,
            "category": "System Architecture",
            "question": "Can you walk through how you would architect a horizontally scalable API that handles 10,000 asynchronous file uploads per minute?",
            "star_hint": "Mention pre-signed URLs, object storage (S3), message queues (SQS/Kafka), and worker pools."
        },
        {
            "id": 3,
            "category": "Behavioral (STAR Method)",
            "question": "Describe a scenario where a business deadline clashed with necessary code refactoring or security patching. How did you resolve the conflict?",
            "star_hint": "Focus on business empathy, trade-off communication, and creating an agreed technical debt payoff plan."
        },
        {
            "id": 4,
            "category": "Project Deep-Dive",
            "question": "Tell me about the most technically ambitious project you built. What was the hardest design decision, and what would you do differently today?",
            "star_hint": "Be specific about technical constraints, benchmarks, and reflective learning."
        }
    ]

    session_record = InterviewSession(
        role=role,
        questions=questions
    )
    db.add(session_record)
    db.commit()
    db.refresh(session_record)

    return {
        "session_id": session_record.id,
        "role": role,
        "questions": [InterviewQuestion(**q) for q in questions]
    }

# 12. Evaluate interview answer
@api_router.post("/interviews/evaluate", response_model=InterviewEvaluateResponse)
def evaluate_interview_answer(req: InterviewEvaluateRequest, db: Session = Depends(get_db)):
    answer = req.answer.strip()
    words = len(answer.split())
    
    if words < 10:
        clarity = 50
        specificity = 40
        evidence = 35
        feedback = "Answer is too brief. Interviewers expect a structured answer outlining context, action, and outcome."
        suggestion = "Use the STAR format: State the Situation briefly, detail your specific Task and Action, and conclude with the measurable Result."
    else:
        # Check for numbers / metric evidence
        has_metrics = bool(re.search(r"\b(\d+%?|\d+x|\$\d+)\b", answer))
        has_verbs = any(v in answer.lower() for v in ["implemented", "architected", "diagnosed", "engineered", "led", "resolved"])

        clarity = min(95, 70 + (10 if words > 40 else 5))
        specificity = min(95, 65 + (20 if has_verbs else 5))
        evidence = min(95, 60 + (25 if has_metrics else 5))

        feedback = "Strong articulation of your engineering role and methodology." if has_verbs else "Good conceptual answer, but needs more direct first-person ownership ('I architected' instead of 'we had')."
        suggestion = "Quantify the outcome (e.g. 'reduced latency by 40%', 'delivered 2 days ahead of schedule') to make your proof unforgettable."

    # Save answer to DB
    ans_record = InterviewAnswer(
        session_id=req.session_id,
        question=req.question,
        answer=req.answer,
        clarity_score=clarity,
        specificity_score=specificity,
        evidence_score=evidence,
        feedback=feedback
    )
    db.add(ans_record)
    db.commit()

    return {
        "clarity_score": clarity,
        "specificity_score": specificity,
        "evidence_score": evidence,
        "feedback": feedback,
        "suggested_improvement": suggestion
    }

# 13. Learning Progress (Pramāṇa & Sankalp)
@api_router.get("/learning/progress", response_model=List[LearningProgressResponse])
def get_learning_progress(db: Session = Depends(get_db)):
    rows = db.query(LearningProgress).all()
    # If empty, populate initial default milestones from taxonomy
    if not rows:
        defaults = [
            LearningProgress(skill_name="Python", career_id="full-stack", status="In progress"),
            LearningProgress(skill_name="SQL", career_id="full-stack", status="Completed"),
            LearningProgress(skill_name="React", career_id="full-stack", status="In progress"),
            LearningProgress(skill_name="Docker", career_id="full-stack", status="Not started"),
            LearningProgress(skill_name="AWS", career_id="full-stack", status="Not started")
        ]
        db.add_all(defaults)
        db.commit()
        rows = db.query(LearningProgress).all()
    return rows

@api_router.put("/learning/progress", response_model=LearningProgressResponse)
def update_learning_progress(req: LearningProgressUpdate, db: Session = Depends(get_db)):
    row = db.query(LearningProgress).filter(LearningProgress.skill_name == req.skill_name).first()
    if not row:
        row = LearningProgress(
            skill_name=req.skill_name,
            career_id=req.career_id,
            status=req.status,
            proof_url=req.proof_url,
            proof_text=req.proof_text
        )
        db.add(row)
    else:
        row.status = req.status
        if req.career_id:
            row.career_id = req.career_id
        if req.proof_url is not None:
            row.proof_url = req.proof_url
        if req.proof_text is not None:
            row.proof_text = req.proof_text

    db.commit()
    db.refresh(row)
    return row

# 14. Demo analysis payload
@api_router.get("/demo", response_model=AnalyzeResponse)
def get_demo_analysis():
    return SAMPLE_DEMO_DATA

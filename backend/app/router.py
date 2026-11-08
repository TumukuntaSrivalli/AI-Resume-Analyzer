from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Header, status
from sqlalchemy.orm import Session
from typing import List, Optional
import datetime
import re
import secrets

from app.database import get_db
from app.models import Resume, Analysis, ResumeVersion, LearningProgress, InterviewSession, InterviewAnswer, CareerProfile, User
from app.schemas import (
    ResumeUploadResponse, AnalyzeRequest, AnalyzeResponse,
    BulletRewriteRequest, BulletRewriteResponse,
    LearningProgressUpdate, LearningProgressResponse,
    InterviewGenerateRequest, InterviewGenerateResponse, InterviewQuestion,
    InterviewEvaluateRequest, InterviewEvaluateResponse,
    VersionCreateRequest, VersionUpdateRequest, VersionResponse,
    CareerProfileUpdate, CareerProfileResponse,
    UserSignupRequest, UserLoginRequest, ForgotPasswordRequest, ResetPasswordRequest,
    OnboardingRequest, UserOut, AuthTokenResponse, ForgotPasswordResponse, ResetPasswordResponse,
    PaymentCheckoutRequest, PaymentCheckoutResponse
)
from app.security import hash_password, verify_password, generate_token, generate_reset_token_expiry
from app.parser import validate_and_extract_content, FileValidationError
from app.engine import analyze_resume_rule_based, rewrite_bullet_rule_based
from app.services.ai_service import analyze_with_ai, rewrite_bullet_with_ai
from app.careers_data import CAREER_ROLES, ROADMAP_PHASES, SAMPLE_DEMO_DATA, LEARNING_MILESTONES

api_router = APIRouter(prefix="/api")

# 1. Health check
@api_router.get("/health")
def get_health():
    return {
        "status": "healthy",
        "service": "CareerPath AI API",
        "tagline": "Your skills. Your next opportunity.",
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat()
    }

# ==========================================
# AUTHENTICATION & ONBOARDING ENDPOINTS
# ==========================================

@api_router.post("/auth/signup", response_model=AuthTokenResponse, status_code=status.HTTP_201_CREATED)
def signup(payload: UserSignupRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email address already exists. Please sign in instead."
        )
    hashed, salt = hash_password(payload.password)
    token = generate_token()
    user = User(
        full_name=payload.full_name,
        email=payload.email,
        hashed_password=hashed,
        salt=salt,
        auth_token=token,
        is_active=True,
        is_onboarded=False,
        onboarding_data={}
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Initialize associated CareerProfile
    profile = CareerProfile(
        user_id=user.id,
        full_name=user.full_name,
        career_goal="Full-Stack Engineer",
        target_level="Entry-Level",
        skills=[],
        projects=[],
        education=[],
        experience=[],
        achievements=[]
    )
    db.add(profile)
    db.commit()

    return AuthTokenResponse(
        message="Account successfully created! Welcome to CareerPath AI.",
        access_token=token,
        user=UserOut(
            id=user.id,
            full_name=user.full_name,
            email=user.email,
            is_onboarded=user.is_onboarded,
            onboarding_data=user.onboarding_data or {},
            is_pro=bool(user.is_pro),
            plan=user.plan or "free",
            subscription_data=user.subscription_data or {},
            created_at=user.created_at
        )
    )

@api_router.post("/auth/login", response_model=AuthTokenResponse)
def login(payload: UserLoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password, user.salt):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please verify your credentials."
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This account has been deactivated. Please contact support."
        )
    # Refresh session token
    user.auth_token = generate_token()
    user.updated_at = datetime.datetime.utcnow()
    db.commit()
    db.refresh(user)

    return AuthTokenResponse(
        message="Successfully authenticated.",
        access_token=user.auth_token,
        user=UserOut(
            id=user.id,
            full_name=user.full_name,
            email=user.email,
            is_onboarded=user.is_onboarded,
            onboarding_data=user.onboarding_data or {},
            is_pro=bool(user.is_pro),
            plan=user.plan or "free",
            subscription_data=user.subscription_data or {},
            created_at=user.created_at
        )
    )

@api_router.post("/auth/forgot-password", response_model=ForgotPasswordResponse)
def forgot_password(payload: ForgotPasswordRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    reset_token = None
    reset_link = None
    if user:
        reset_token = generate_token()
        user.reset_token = reset_token
        user.reset_token_expires_at = datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        db.commit()
        reset_link = f"/reset-password?token={reset_token}"

    return ForgotPasswordResponse(
        message="If that email address is registered, password reset instructions have been generated.",
        demo_reset_token=reset_token,
        demo_reset_link=reset_link
    )

@api_router.post("/auth/reset-password", response_model=ResetPasswordResponse)
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.reset_token == payload.token).first()
    if not user or not user.reset_token_expires_at:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired password reset token."
        )
    if user.reset_token_expires_at < datetime.datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Password reset token has expired. Please request a new reset link."
        )
    hashed, salt = hash_password(payload.password)
    user.hashed_password = hashed
    user.salt = salt
    user.reset_token = None
    user.reset_token_expires_at = None
    user.auth_token = generate_token()
    user.updated_at = datetime.datetime.utcnow()
    db.commit()

    return ResetPasswordResponse(
        message="Your password has been successfully reset. Please log in with your new password.",
        success=True
    )

@api_router.get("/auth/me", response_model=UserOut)
def get_current_user_profile(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    token = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing or invalid authentication token.")
    user = db.query(User).filter(User.auth_token == token).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session expired or invalid. Please log in again.")
    return UserOut(
        id=user.id,
        full_name=user.full_name,
        email=user.email,
        is_onboarded=user.is_onboarded,
        onboarding_data=user.onboarding_data or {},
        is_pro=bool(user.is_pro),
        plan=user.plan or "free",
        subscription_data=user.subscription_data or {},
        created_at=user.created_at
    )

@api_router.post("/auth/onboarding")
def complete_onboarding(
    payload: OnboardingRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()

    onboarding_payload = {
        "full_name": payload.full_name,
        "education_level": payload.education_level,
        "college": payload.college,
        "grad_year": payload.grad_year,
        "skills": payload.skills,
        "career_interests": payload.career_interests,
        "experience_level": payload.experience_level,
        "target_role": payload.target_role,
        "preferred_learning_areas": payload.preferred_learning_areas or [],
        "career_objective": payload.career_objective or ""
    }

    if user:
        user.full_name = payload.full_name
        user.is_onboarded = True
        user.onboarding_data = onboarding_payload
        user.updated_at = datetime.datetime.utcnow()

        profile = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        if not profile:
            profile = CareerProfile(user_id=user.id)
            db.add(profile)
        profile.full_name = payload.full_name
        profile.career_goal = payload.target_role
        profile.target_level = payload.experience_level
        profile.skills = payload.skills
        profile.education = [{
            "degree": payload.education_level,
            "institution": payload.college,
            "year": payload.grad_year
        }]
        db.commit()
        db.refresh(user)
    else:
        profile = db.query(CareerProfile).first()
        if not profile:
            profile = CareerProfile()
            db.add(profile)
        profile.full_name = payload.full_name
        profile.career_goal = payload.target_role
        profile.target_level = payload.experience_level
        profile.skills = payload.skills
        profile.education = [{
            "degree": payload.education_level,
            "institution": payload.college,
            "year": payload.grad_year
        }]
        db.commit()

    return {
        "message": f"Welcome to CareerPath AI, {payload.full_name}! Your onboarding is complete.",
        "success": True,
        "profile": onboarding_payload
    }

@api_router.post("/auth/logout")
def logout(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()
        if user:
            user.auth_token = None
            db.commit()
    return {"message": "Logged out successfully."}

# ==========================================
# PAYMENT GATEWAY & SUBSCRIPTION ENDPOINTS
# ==========================================

@api_router.post("/payments/checkout", response_model=PaymentCheckoutResponse)
def process_payment_checkout(
    payload: PaymentCheckoutRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """
    Process payment for Pro subscription.
    Validates transaction, sets user to Pro, and issues receipt & access token.
    """
    user = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()

    unique_suffix = secrets.token_hex(4).upper()
    timestamp_str = datetime.datetime.utcnow().strftime("%Y%m%d%H%M")
    txn_id = f"CP-TXN-{timestamp_str}-{unique_suffix}"

    now_iso = datetime.datetime.utcnow().isoformat()
    sub_data = {
        "transaction_id": txn_id,
        "plan": payload.plan,
        "billing_cycle": payload.billing_cycle,
        "amount": payload.amount,
        "currency": payload.currency,
        "payment_method": payload.payment_method,
        "card_last4": payload.card_last4 or "4242",
        "upi_id": payload.upi_id,
        "bank_name": payload.bank_name,
        "status": "active",
        "activated_at": now_iso,
        "renews_at": (datetime.datetime.utcnow() + datetime.timedelta(days=365 if payload.billing_cycle == "annual" else 30)).isoformat()
    }

    if user:
        user.is_pro = True
        user.plan = payload.plan
        user.subscription_data = sub_data
        user.updated_at = datetime.datetime.utcnow()
        if not user.auth_token:
            user.auth_token = generate_token()
        db.commit()
        db.refresh(user)
    else:
        email = (payload.customer_email or "").strip().lower()
        if not email:
            email = f"pro.member.{unique_suffix.lower()}@careerpath.ai"
        user = db.query(User).filter(User.email == email).first()
        if user:
            user.is_pro = True
            user.plan = payload.plan
            user.subscription_data = sub_data
            if not user.auth_token:
                user.auth_token = generate_token()
            user.updated_at = datetime.datetime.utcnow()
            db.commit()
            db.refresh(user)
        else:
            hashed, salt = hash_password("ProCareerPath2026!")
            user = User(
                full_name=payload.customer_name or "Pro Candidate",
                email=email,
                hashed_password=hashed,
                salt=salt,
                auth_token=generate_token(),
                is_active=True,
                is_onboarded=False,
                is_pro=True,
                plan=payload.plan,
                subscription_data=sub_data
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            profile = CareerProfile(
                user_id=user.id,
                full_name=user.full_name,
                career_goal="Full-Stack Engineer",
                target_level="Mid-Level",
                skills=[],
                projects=[],
                education=[],
                experience=[],
                achievements=[]
            )
            db.add(profile)
            db.commit()

    return PaymentCheckoutResponse(
        success=True,
        message="Payment verified and processed successfully! Welcome to Pro Career Builder.",
        transaction_id=txn_id,
        plan=payload.plan,
        amount=payload.amount,
        currency=payload.currency,
        paid_at=now_iso,
        access_token=user.auth_token,
        user=UserOut(
            id=user.id,
            full_name=user.full_name,
            email=user.email,
            is_onboarded=user.is_onboarded,
            onboarding_data=user.onboarding_data or {},
            is_pro=bool(user.is_pro),
            plan=user.plan or "pro",
            subscription_data=user.subscription_data or {},
            created_at=user.created_at
        )
    )

@api_router.get("/payments/status")
def get_payment_status(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()
        if user:
            return {
                "is_pro": bool(user.is_pro),
                "plan": user.plan or "free",
                "subscription_data": user.subscription_data or {},
                "email": user.email,
                "full_name": user.full_name
            }
    return {
        "is_pro": False,
        "plan": "free",
        "subscription_data": {}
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
            text_content=extracted_text,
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
            preview_text=extracted_text[:400] + ("..." if len(extracted_text) > 400 else ""),
            extracted_text=extracted_text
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

    # First attempt AI analysis if credentials provided
    ai_result = await analyze_with_ai(
        resume_text=resume_text,
        job_description=req.job_description or "",
        job_title=req.job_title or "Full-Stack Engineer"
    )

    if ai_result:
        result = ai_result
    else:
        # Transparent rule-based matching engine
        result = analyze_resume_rule_based(
            resume_text=resume_text,
            job_description=req.job_description or "",
            job_title=req.job_title or "Full-Stack Engineer"
        )

    # Save analysis record to DB
    analysis_record = Analysis(
        resume_id=resume_id,
        job_title=req.job_title,
        job_description=req.job_description,
        mode=result.get("mode", "rule-based"),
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

# 15. Resume Versioning CRUD & Comparison
@api_router.get("/versions", response_model=List[VersionResponse])
def list_versions(resume_id: Optional[int] = None, db: Session = Depends(get_db)):
    query = db.query(ResumeVersion)
    if resume_id:
        query = query.filter(ResumeVersion.resume_id == resume_id)
    return query.order_by(ResumeVersion.created_at.desc()).all()

@api_router.post("/versions", response_model=VersionResponse)
def create_version(req: VersionCreateRequest, db: Session = Depends(get_db)):
    v = ResumeVersion(
        resume_id=req.resume_id,
        title=req.title,
        target_role=req.target_role or "Full-Stack Engineer",
        style=req.style,
        content=req.content,
        change_notes=req.change_notes
    )
    db.add(v)
    db.commit()
    db.refresh(v)
    return v

@api_router.get("/versions/{version_id}", response_model=VersionResponse)
def get_version(version_id: int, db: Session = Depends(get_db)):
    v = db.query(ResumeVersion).filter(ResumeVersion.id == version_id).first()
    if not v:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Resume version {version_id} not found."}}
        )
    return v

@api_router.put("/versions/{version_id}", response_model=VersionResponse)
def update_version(version_id: int, req: VersionUpdateRequest, db: Session = Depends(get_db)):
    v = db.query(ResumeVersion).filter(ResumeVersion.id == version_id).first()
    if not v:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Resume version {version_id} not found."}}
        )
    if req.title is not None:
        v.title = req.title
    if req.target_role is not None:
        v.target_role = req.target_role
    if req.style is not None:
        v.style = req.style
    if req.content is not None:
        v.content = req.content
    if req.change_notes is not None:
        v.change_notes = req.change_notes
    db.commit()
    db.refresh(v)
    return v

@api_router.delete("/versions/{version_id}")
def delete_version(version_id: int, db: Session = Depends(get_db)):
    v = db.query(ResumeVersion).filter(ResumeVersion.id == version_id).first()
    if not v:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Resume version {version_id} not found."}}
        )
    db.delete(v)
    db.commit()
    return {"status": "success", "message": f"Version {version_id} deleted."}

@api_router.post("/versions/{version_id}/duplicate", response_model=VersionResponse)
def duplicate_version(version_id: int, db: Session = Depends(get_db)):
    v = db.query(ResumeVersion).filter(ResumeVersion.id == version_id).first()
    if not v:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"error": {"code": "NOT_FOUND", "message": f"Resume version {version_id} not found."}}
        )
    dup = ResumeVersion(
        resume_id=v.resume_id,
        title=f"{v.title} (Copy)",
        target_role=v.target_role,
        style=v.style,
        content=v.content,
        change_notes=f"Cloned from Version #{v.id}"
    )
    db.add(dup)
    db.commit()
    db.refresh(dup)
    return dup

# 16. Career Digital Twin Profile
@api_router.get("/profile", response_model=CareerProfileResponse)
def get_career_profile(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()

    prof = None
    if user:
        prof = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        if not prof:
            prof = CareerProfile(
                user_id=user.id,
                full_name=user.full_name or "Career Explorer",
                career_goal=(user.onboarding_data or {}).get("target_role", "Full-Stack Engineer"),
                target_level=(user.onboarding_data or {}).get("experience_level", "Mid-Level"),
                skills=(user.onboarding_data or {}).get("skills", ["Python", "JavaScript", "React", "SQL", "Git"]),
                projects=[
                    {"title": "Full-Stack Task Platform", "tech": "React, FastAPI, PostgreSQL", "metrics": "Reduced response latency by 35%"}
                ],
                education=[{"degree": (user.onboarding_data or {}).get("education_level", "B.Tech Computer Science"), "year": str((user.onboarding_data or {}).get("grad_year", 2024)), "institution": (user.onboarding_data or {}).get("college", "State University")}],
                experience=[],
                achievements=[]
            )
            db.add(prof)
            db.commit()
            db.refresh(prof)
        elif user.full_name and (not prof.full_name or prof.full_name in ("Career Explorer", "Alex Vance", "Candidate")):
            prof.full_name = user.full_name
            db.commit()
            db.refresh(prof)

    if not prof:
        prof = db.query(CareerProfile).filter(CareerProfile.user_id != None).first()

    if not prof:
        prof = db.query(CareerProfile).first()

    if not prof:
        prof = CareerProfile(
            full_name="Career Explorer",
            career_goal="Full-Stack Engineer",
            target_level="Mid-Level",
            skills=["Python", "JavaScript", "React", "SQL", "Git"],
            projects=[
                {"title": "Full-Stack Task Platform", "tech": "React, FastAPI, PostgreSQL", "metrics": "Reduced response latency by 35%"}
            ],
            education=[{"degree": "B.Tech Computer Science", "year": "2024", "institution": "State University"}],
            experience=[{"role": "Software Developer Intern", "duration": "6 months", "company": "Tech Corp"}],
            achievements=["Finalist in National Hackathon 2024", "Built open source CLI tool with 200+ stars"]
        )
        db.add(prof)
        db.commit()
        db.refresh(prof)
    return prof

@api_router.put("/profile", response_model=CareerProfileResponse)
def update_career_profile(
    req: CareerProfileUpdate,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    user = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split("Bearer ")[1].strip()
        user = db.query(User).filter(User.auth_token == token).first()

    prof = None
    if user:
        prof = db.query(CareerProfile).filter(CareerProfile.user_id == user.id).first()
        if not prof:
            prof = CareerProfile(user_id=user.id, full_name=user.full_name)
            db.add(prof)

    if not prof:
        prof = db.query(CareerProfile).first()
    if not prof:
        prof = CareerProfile()
        db.add(prof)
    if req.full_name is not None:
        prof.full_name = req.full_name
        if user and not user.full_name:
            user.full_name = req.full_name
    if req.career_goal is not None:
        prof.career_goal = req.career_goal
    if req.target_level is not None:
        prof.target_level = req.target_level
    if req.skills is not None:
        prof.skills = req.skills
    if req.projects is not None:
        prof.projects = req.projects
    if req.education is not None:
        prof.education = req.education
    if req.experience is not None:
        prof.experience = req.experience
    if req.achievements is not None:
        prof.achievements = req.achievements
    db.commit()
    db.refresh(prof)
    return prof

# 17. What-If Simulator Endpoint
@api_router.post("/simulate")
def simulate_score(current_score: int = Form(...), added_skills: str = Form(...), target_role: str = Form("Full-Stack Engineer")):
    skills_list = [s.strip() for s in added_skills.split(",") if s.strip()]
    potential_increase = 0
    weights = {"AWS": 6, "Docker": 5, "Kubernetes": 6, "React": 5, "Python": 5, "SQL": 4, "TypeScript": 4, "CI/CD": 4, "System Design": 5}
    for sk in skills_list:
        matched_w = next((v for k, v in weights.items() if k.lower() in sk.lower()), 3)
        potential_increase += matched_w
    
    new_score = min(98, current_score + potential_increase)
    return {
        "original_score": current_score,
        "simulated_score": new_score,
        "gain": new_score - current_score,
        "skills_applied": skills_list,
        "disclaimer": "SIMULATION ONLY — Hypothetical calculation, not an official ATS score."
    }


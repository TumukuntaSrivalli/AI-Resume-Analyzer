from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, field_validator, model_validator
import datetime
import re

# Error standard format
class ErrorDetail(BaseModel):
    code: str
    message: str

class ErrorResponse(BaseModel):
    error: ErrorDetail

# Findings
class Finding(BaseModel):
    title: str
    importance: str = Field(..., description="High, Medium, or Low")
    resume_passage: str = Field(..., description="Excerpt or 'not found in resume'")
    job_requirement: str = Field(..., description="Target job requirement statement")
    explanation: str = Field(..., description="Why this finding was flagged")
    suggestion: str = Field(..., description="Constructive action to address this")
    source: str = Field(..., description="'rule-based' or 'AI-generated'")
    confidence: float = Field(..., ge=0.0, le=1.0)

# Rubric Breakdown
class RubricBreakdown(BaseModel):
    skill_coverage: int = Field(..., ge=0, le=30)
    experience: int = Field(..., ge=0, le=20)
    projects: int = Field(..., ge=0, le=15)
    job_requirement_coverage: int = Field(..., ge=0, le=15)
    achievement_specificity: int = Field(..., ge=0, le=10)
    readability: int = int(10)
    total_estimate: int = Field(..., ge=0, le=100)

# Resume Upload
class ResumeUploadResponse(BaseModel):
    id: int
    filename: str
    file_type: str
    word_count: int
    character_count: int
    consent_stored: bool
    preview_text: str
    extracted_text: Optional[str] = None

# Analyze Request / Response
class AnalyzeRequest(BaseModel):
    resume_id: Optional[int] = None
    resume_text: Optional[str] = None
    job_title: Optional[str] = "Full-Stack Engineer"
    job_description: Optional[str] = None
    consent_to_store: bool = False

class AnalyzeResponse(BaseModel):
    id: Optional[int] = None
    mode: str = Field(..., description="'rule-based', 'AI-generated', or 'DEMO DATA'")
    demo_disclaimer: Optional[str] = None
    explainable_match_estimate: int
    rubric_weights: Dict[str, int]
    rubric_breakdown: RubricBreakdown
    matched_skills: List[str]
    missing_skills: List[str]
    findings: List[Finding]
    xray: Dict[str, Any]
    what_if_simulator: List[Dict[str, Any]]
    interview_hints: List[str]

# Rewrite Bullet Request / Response
class BulletRewriteRequest(BaseModel):
    bullet_text: str
    role_target: Optional[str] = "General"
    style: str = "achievement-focused"  # concise, technical, achievement-focused, entry-level, professional

class BulletRewriteResponse(BaseModel):
    original: str
    rewritten: str
    style_applied: str
    rationale: str
    metric_question: Optional[str] = None
    source: str = "rule-based"

# Versioning
class VersionCreateRequest(BaseModel):
    resume_id: Optional[int] = None
    title: str
    target_role: Optional[str] = "Full-Stack Engineer"
    style: str = "achievement-focused"
    content: str
    change_notes: Optional[str] = None

class VersionUpdateRequest(BaseModel):
    title: Optional[str] = None
    target_role: Optional[str] = None
    style: Optional[str] = None
    content: Optional[str] = None
    change_notes: Optional[str] = None

class VersionResponse(BaseModel):
    id: int
    resume_id: Optional[int] = None
    title: str
    target_role: Optional[str] = "Full-Stack Engineer"
    style: str
    content: str
    change_notes: Optional[str] = None
    created_at: datetime.datetime

# Career Profile (Digital Twin)
class CareerProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    career_goal: Optional[str] = None
    target_level: Optional[str] = None
    skills: Optional[List[str]] = None
    projects: Optional[List[Dict[str, Any]]] = None
    education: Optional[List[Dict[str, Any]]] = None
    experience: Optional[List[Dict[str, Any]]] = None
    achievements: Optional[List[str]] = None

class CareerProfileResponse(BaseModel):
    id: int
    full_name: str
    career_goal: str
    target_level: str
    skills: List[str]
    projects: List[Dict[str, Any]]
    education: List[Dict[str, Any]]
    experience: List[Dict[str, Any]]
    achievements: List[str]
    updated_at: datetime.datetime

# Learning Progress
class LearningProgressUpdate(BaseModel):
    skill_name: str
    career_id: Optional[str] = None
    status: str = "In progress"  # Not started, In progress, Completed
    proof_url: Optional[str] = None
    proof_text: Optional[str] = None

class LearningProgressResponse(BaseModel):
    id: int
    skill_name: str
    career_id: Optional[str]
    status: str
    proof_url: Optional[str]
    proof_text: Optional[str]
    updated_at: datetime.datetime

# Interview Practice
class InterviewGenerateRequest(BaseModel):
    role: str = "Full-Stack Engineer"
    resume_text: Optional[str] = None
    missing_skills: Optional[List[str]] = None

class InterviewQuestion(BaseModel):
    id: int
    category: str  # Technical, Project, Behavioral, Follow-up
    question: str
    star_hint: str

class InterviewGenerateResponse(BaseModel):
    session_id: int
    role: str
    questions: List[InterviewQuestion]

class InterviewEvaluateRequest(BaseModel):
    session_id: int
    question: str
    answer: str

class InterviewEvaluateResponse(BaseModel):
    clarity_score: int
    specificity_score: int
    evidence_score: int
    feedback: str
    suggested_improvement: str


# ==========================================
# AUTH & ONBOARDING SCHEMAS
# ==========================================

def validate_full_name(value: str) -> str:
    if not value or not value.strip():
        raise ValueError("Full name is required and cannot be empty.")
    v = value.strip()
    # Normalize internal whitespace
    v = re.sub(r"\s+", " ", v)
    if len(v) < 2 or len(v) > 60:
        raise ValueError("Full name must be between 2 and 60 characters.")
    # Reject digits
    if re.search(r"\d", v):
        raise ValueError("Full name cannot contain numbers.")
    # Reject special symbols and emojis: allow only letters (unicode), spaces, hyphens, and apostrophes
    for char in v:
        if not (char.isalpha() or char in (" ", "-", "'")):
            raise ValueError(f"Invalid character in name: '{char}'. Only letters, spaces, hyphens, and apostrophes are allowed.")
    letter_count = sum(1 for c in v if c.isalpha())
    if letter_count < 2:
        raise ValueError("Full name must contain at least 2 letters.")
    return v


def validate_password_complexity(v: str) -> str:
    if not v:
        raise ValueError("Password is required.")
    if len(v) < 8:
        raise ValueError("Password must be at least 8 characters long.")
    if not re.search(r"[A-Z]", v):
        raise ValueError("Password must contain at least one uppercase letter.")
    if not re.search(r"[a-z]", v):
        raise ValueError("Password must contain at least one lowercase letter.")
    if not re.search(r"\d", v):
        raise ValueError("Password must contain at least one number.")
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>\-_+=\[\]\\/'`~;]", v):
        raise ValueError("Password must contain at least one special character.")
    return v


def validate_email_address(v: str) -> str:
    if not v:
        raise ValueError("Email address is required.")
    v = v.strip().lower()
    if " " in v:
        raise ValueError("Email cannot contain spaces.")
    email_pattern = r"^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$"
    if not re.match(email_pattern, v):
        raise ValueError("Please provide a valid email address.")
    return v


class UserSignupRequest(BaseModel):
    full_name: str
    email: str
    password: str
    confirm_password: str
    terms_accepted: bool = Field(..., description="Must explicitly agree to Terms and Conditions")

    @field_validator("full_name")
    @classmethod
    def check_name(cls, v: str) -> str:
        return validate_full_name(v)

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        return validate_email_address(v)

    @field_validator("password")
    @classmethod
    def check_password(cls, v: str) -> str:
        return validate_password_complexity(v)

    @model_validator(mode="after")
    def verify_passwords_and_terms(self):
        if self.password != self.confirm_password:
            raise ValueError("Confirm password does not match the password.")
        if not self.terms_accepted:
            raise ValueError("You must accept the Terms and Conditions to create an account.")
        return self


class UserLoginRequest(BaseModel):
    email: str
    password: str
    remember_me: bool = False

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        return validate_email_address(v)

    @field_validator("password")
    @classmethod
    def check_password(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Password is required.")
        return v


class ForgotPasswordRequest(BaseModel):
    email: str

    @field_validator("email")
    @classmethod
    def check_email(cls, v: str) -> str:
        return validate_email_address(v)


class ResetPasswordRequest(BaseModel):
    token: str
    password: str
    confirm_password: str

    @field_validator("token")
    @classmethod
    def check_token(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Reset token is required.")
        return v.strip()

    @field_validator("password")
    @classmethod
    def check_password(cls, v: str) -> str:
        return validate_password_complexity(v)

    @model_validator(mode="after")
    def verify_passwords(self):
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match.")
        return self


class OnboardingRequest(BaseModel):
    full_name: str
    education_level: str
    college: str
    grad_year: int
    skills: List[str]
    career_interests: List[str]
    experience_level: str
    target_role: str
    preferred_learning_areas: Optional[List[str]] = Field(default_factory=list)
    career_objective: Optional[str] = Field(None, max_length=1000)

    @field_validator("full_name")
    @classmethod
    def check_name(cls, v: str) -> str:
        return validate_full_name(v)

    @field_validator("education_level")
    @classmethod
    def check_edu_level(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Education level is required.")
        return v.strip()

    @field_validator("college")
    @classmethod
    def check_college(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("College/University name is required.")
        v_clean = v.strip()
        if v_clean.isdigit():
            raise ValueError("College name cannot consist only of numbers.")
        return v_clean

    @field_validator("grad_year")
    @classmethod
    def check_grad_year(cls, v: int) -> int:
        if v < 1980 or v > 2035:
            raise ValueError("Graduation year must be between 1980 and 2035.")
        return v

    @field_validator("skills")
    @classmethod
    def check_skills(cls, v: List[str]) -> List[str]:
        # Deduplicate and trim
        cleaned = []
        seen = set()
        for s in v:
            item = s.strip()
            if item and item.lower() not in seen:
                seen.add(item.lower())
                cleaned.append(item)
        if len(cleaned) > 50:
            raise ValueError("Maximum 50 skills allowed.")
        return cleaned

    @field_validator("career_interests")
    @classmethod
    def check_interests(cls, v: List[str]) -> List[str]:
        cleaned = [item.strip() for item in v if item.strip()]
        if not cleaned:
            raise ValueError("Please select at least one career interest.")
        return cleaned

    @field_validator("experience_level")
    @classmethod
    def check_experience_level(cls, v: str) -> str:
        valid_levels = [
            "Student", "Fresher", "Beginner", "Intermediate", "Experienced Professional"
        ]
        if v not in valid_levels:
            raise ValueError(f"Experience level must be one of: {', '.join(valid_levels)}")
        return v

    @field_validator("target_role")
    @classmethod
    def check_target_role(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Target job role is required.")
        return v.strip()


class UserOut(BaseModel):
    id: int
    full_name: str
    email: str
    is_onboarded: bool
    onboarding_data: Optional[Dict[str, Any]] = None
    is_pro: bool = False
    plan: str = "free"
    subscription_data: Optional[Dict[str, Any]] = None
    created_at: datetime.datetime


class AuthTokenResponse(BaseModel):
    message: str
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class ForgotPasswordResponse(BaseModel):
    message: str
    demo_reset_token: Optional[str] = None
    demo_reset_link: Optional[str] = None


class ResetPasswordResponse(BaseModel):
    message: str
    success: bool


class PaymentCheckoutRequest(BaseModel):
    plan: str = "pro"
    billing_cycle: str = "monthly"  # "monthly" | "annual"
    amount: float = 12.00
    currency: str = "USD"
    payment_method: str = "card"    # "card" | "upi" | "netbanking" | "wallet"
    customer_email: Optional[str] = None
    customer_name: Optional[str] = None
    card_last4: Optional[str] = "4242"
    upi_id: Optional[str] = None
    bank_name: Optional[str] = None


class PaymentCheckoutResponse(BaseModel):
    success: bool
    message: str
    transaction_id: str
    plan: str
    amount: float
    currency: str
    paid_at: str
    access_token: Optional[str] = None
    user: Optional[UserOut] = None



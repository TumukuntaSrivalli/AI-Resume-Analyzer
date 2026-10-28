from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
import datetime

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

import re
import math
from typing import List, Dict, Any, Tuple
from app.config import settings

# Master Dictionary of Technical & Professional Skills
SKILLS_TAXONOMY = {
    # Core Languages
    "python": ["python", "py", "pandas", "numpy", "django", "fastapi", "flask"],
    "javascript": ["javascript", "js", "es6", "node", "nodejs", "react", "express"],
    "typescript": ["typescript", "ts", "nextjs", "angular"],
    "java": ["java", "spring", "springboot", "jvm", "hibernate"],
    "c++": ["c++", "cpp", "stl"],
    "c#": ["c#", ".net", "dotnet", "asp.net"],
    "sql": ["sql", "postgresql", "postgres", "mysql", "sqlite", "oracle"],
    "nosql": ["nosql", "mongodb", "redis", "dynamodb", "cassandra"],
    
    # Web & Full-Stack
    "react": ["react", "reactjs", "redux", "zustand", "nextjs"],
    "node.js": ["node.js", "nodejs", "express", "nest", "nestjs"],
    "html/css": ["html", "html5", "css", "css3", "sass", "tailwind", "styled-components"],
    "rest api": ["rest", "restful", "api", "apis", "endpoints"],
    "graphql": ["graphql", "apollo"],
    
    # Cloud & DevOps
    "aws": ["aws", "amazon web services", "ec2", "s3", "lambda", "cloudwatch", "iam"],
    "azure": ["azure", "azure devops", "blob storage"],
    "gcp": ["gcp", "google cloud", "bigquery"],
    "docker": ["docker", "container", "containerization", "dockerfile", "docker-compose"],
    "kubernetes": ["kubernetes", "k8s", "helm"],
    "ci/cd": ["ci/cd", "ci cd", "github actions", "gitlab ci", "jenkins", "pipeline", "pipelines"],
    "linux": ["linux", "bash", "shell scripting", "unix"],
    
    # Data & AI/ML
    "machine learning": ["machine learning", "ml", "scikit-learn", "sklearn", "model training"],
    "deep learning": ["deep learning", "pytorch", "tensorflow", "keras", "neural networks"],
    "nlp": ["nlp", "natural language processing", "spacy", "huggingface", "transformers", "llm", "llms"],
    "data analysis": ["data analysis", "eda", "visualization", "matplotlib", "seaborn", "tableau", "power bi"],
    "git": ["git", "github", "gitlab", "version control"],
    
    # Architecture & Practices
    "microservices": ["microservices", "microservice architecture", "distributed systems"],
    "system design": ["system design", "scalability", "caching", "high availability"],
    "testing": ["unit testing", "integration testing", "pytest", "jest", "tdd", "cypress"]
}

def extract_skills(text: str) -> List[str]:
    """Finds canonical skills mentioned in text."""
    found = set()
    text_lower = text.lower()
    for skill_name, aliases in SKILLS_TAXONOMY.items():
        for alias in aliases:
            # Word boundary search
            pattern = r"(?i)\b" + re.escape(alias) + r"\b"
            if re.search(pattern, text_lower):
                found.add(skill_name.title())
                break
    return sorted(list(found))

def evaluate_specificity(text: str) -> Tuple[int, List[str]]:
    """
    Evaluates achievement specificity (numbers, metrics, %, $, scale).
    Max score 10.
    """
    sentences = re.split(r"[.\n•\-]", text)
    metric_sentences = []
    # Pattern matching numbers, percentages, dollar values, scaling terms
    metric_pattern = re.compile(r"(\d+[\d,.]*%?|\$\d+[\d,.]*|\b\d+x\b|\bincreased\b|\breduced\b|\bcut\b|\baccelerated\b)", re.IGNORECASE)

    for s in sentences:
        s_clean = s.strip()
        if len(s_clean) > 20 and metric_pattern.search(s_clean):
            metric_sentences.append(s_clean)

    # Score: 2 points per specific metric statement up to 10
    score = min(10, max(2, len(metric_sentences) * 2))
    return score, metric_sentences[:5]

def evaluate_experience(text: str) -> Tuple[int, str]:
    """
    Evaluates depth of experience signals (roles, timelines, seniority).
    Max score 20.
    """
    year_pattern = re.compile(r"\b(20\d\d|19\d\d)\b")
    years = year_pattern.findall(text)
    action_verbs = ["led", "engineered", "designed", "architected", "deployed", "scaled", "developed", "managed"]
    verb_count = sum(1 for verb in action_verbs if re.search(rf"\b{verb}\b", text, re.IGNORECASE))

    score = 10
    if len(set(years)) >= 2:
        score += 5
    if verb_count >= 3:
        score += 5
    return min(20, score), f"Detected {len(set(years))} timeline landmarks and {verb_count} distinct technical action verbs."

def evaluate_readability(text: str) -> Tuple[int, str]:
    """
    Evaluates structure: sections, bullet points, standard headings.
    Max score 10.
    """
    standard_headings = ["experience", "education", "skills", "projects", "summary"]
    found_headings = [h for h in standard_headings if re.search(rf"\b{h}\b", text, re.IGNORECASE)]
    
    score = min(10, max(4, int((len(found_headings) / len(standard_headings)) * 10)))
    return score, f"Detected standard structural headings: {', '.join(h.title() for h in found_headings)}."

def analyze_resume_rule_based(resume_text: str, job_description: str = "", job_title: str = "Full-Stack Engineer") -> Dict[str, Any]:
    """
    Rule-based explainable matching engine applying the exact documented rubric weights:
    - skill_coverage: 30
    - experience: 20
    - projects: 15
    - job_requirement_coverage: 15
    - achievement_specificity: 10
    - readability: 10
    Total: 100
    """
    resume_skills = extract_skills(resume_text)
    
    # If no job description given, use default benchmark for the job title
    effective_jd = job_description.strip()
    if not effective_jd:
        effective_jd = f"Seeking a {job_title} proficient in modern software engineering, web frameworks, databases, cloud architecture, and version control."

    jd_skills = extract_skills(effective_jd)
    if not jd_skills:
        jd_skills = ["Python", "JavaScript", "React", "Sql", "Git", "Docker", "Rest Api"]

    matched = [s for s in jd_skills if s in resume_skills]
    missing = [s for s in jd_skills if s not in resume_skills]

    # 1. Skill Coverage (Weight 30)
    skill_ratio = len(matched) / max(1, len(jd_skills))
    score_skill_coverage = int(round(skill_ratio * 30))

    # 2. Experience (Weight 20)
    score_experience, exp_summary = evaluate_experience(resume_text)

    # 3. Projects (Weight 15)
    project_indicators = ["github.com", "http", "demo", "project", "portfolio", "built", "created"]
    has_projects = sum(1 for ind in project_indicators if ind in resume_text.lower())
    score_projects = min(15, max(5, int((has_projects / 4) * 15)))

    # 4. Job Requirement Coverage (Weight 15)
    jd_words = [w.lower() for w in re.findall(r"\b[a-zA-Z]{4,}\b", effective_jd)]
    resume_lower = resume_text.lower()
    keyword_hits = sum(1 for w in set(jd_words) if w in resume_lower)
    score_req_coverage = min(15, max(4, int((keyword_hits / max(1, len(set(jd_words)) * 0.4)) * 15)))

    # 5. Achievement Specificity (Weight 10)
    score_specificity, metric_examples = evaluate_specificity(resume_text)

    # 6. Readability (Weight 10)
    score_readability, read_summary = evaluate_readability(resume_text)

    total_estimate = score_skill_coverage + score_experience + score_projects + score_req_coverage + score_specificity + score_readability
    total_estimate = max(10, min(98, total_estimate))

    # Build Structured Findings
    findings = []

    # Missing skill findings
    for missing_skill in missing[:3]:
        findings.append({
            "title": f"Skill Keyword: {missing_skill}",
            "importance": "High" if missing_skill in ["Python", "React", "Aws", "Sql", "Docker"] else "Medium",
            "resume_passage": "not found in resume",
            "job_requirement": f"Target job mentions requirement for {missing_skill}.",
            "explanation": f"The term '{missing_skill}' was not identified in your resume text.",
            "suggestion": f"If you have hands-on experience with {missing_skill}, add a project bullet describing your usage. If not, follow the recommended learning roadmap below.",
            "source": "rule-based",
            "confidence": 0.95
        })

    # Metric finding
    if score_specificity < 8:
        findings.append({
            "title": "Quantified Business Impact",
            "importance": "High",
            "resume_passage": metric_examples[0] if metric_examples else "Multiple bullet points use qualitative descriptions rather than metrics.",
            "job_requirement": "Hiring managers look for evidence of measurable contributions and scale.",
            "explanation": "Many bullet points describe responsibilities rather than quantified outcomes (e.g., % improvement, latency reduction, user count).",
            "suggestion": "Adopt the Google X-Y-Z formula: 'Accomplished [X], as measured by [Y], by doing [Z]'. Use the Vikās Resume Editor to rephrase.",
            "source": "rule-based",
            "confidence": 0.90
        })

    # Readability finding
    findings.append({
        "title": "Document Structural Hierarchy",
        "importance": "Low",
        "resume_passage": read_summary,
        "job_requirement": "Standard section headers allow automated parsers and human screeners to scan rapidly.",
        "explanation": read_summary,
        "suggestion": "Maintain single-column flow with distinct headers (Experience, Skills, Education, Projects).",
        "source": "rule-based",
        "confidence": 0.98
    })

    # Resume X-Ray section
    xray = {
        "summary": {
            "status": "Good" if "summary" in resume_text.lower() or "objective" in resume_text.lower() else "Missing",
            "notes": "Clear professional summary anchors recruiter focus." if "summary" in resume_text.lower() else "Consider adding a 2-sentence summary highlighting your core target role."
        },
        "experience": {
            "status": "Strong" if score_experience >= 15 else "Developing",
            "notes": exp_summary
        },
        "skills": {
            "status": "Matched" if len(matched) >= 4 else "Partial",
            "matched_count": len(matched),
            "missing_count": len(missing),
            "notes": f"Identified {len(matched)} matching competencies from job requirements."
        },
        "metrics": {
            "status": "Quantified" if score_specificity >= 8 else "Needs Numbers",
            "notes": f"Detected {len(metric_examples)} bullet points with clear numerical metrics."
        }
    }

    # What-If Simulator items
    what_if = []
    for skill in missing[:4]:
        what_if.append({
            "skill": skill,
            "potential_gain": 5 if skill in ["Aws", "Docker", "Kubernetes", "React", "Python"] else 3,
            "category": "Core Competency"
        })

    interview_hints = [
        f"Prepare to discuss the trade-offs in architecture between {matched[0] if matched else 'microservices'} and monolithic architectures.",
        "Expect behavioural questions focusing on how you handle ambiguous technical requirements under tight release deadlines.",
        "Be ready to explain the most challenging bug you investigated in a production environment."
    ]

    return {
        "mode": "rule-based",
        "explainable_match_estimate": total_estimate,
        "rubric_weights": {
            "skill_coverage": 30,
            "experience": 20,
            "projects": 15,
            "job_requirement_coverage": 15,
            "achievement_specificity": 10,
            "readability": 10
        },
        "rubric_breakdown": {
            "skill_coverage": score_skill_coverage,
            "experience": score_experience,
            "projects": score_projects,
            "job_requirement_coverage": score_req_coverage,
            "achievement_specificity": score_specificity,
            "readability": score_readability,
            "total_estimate": total_estimate
        },
        "matched_skills": matched,
        "missing_skills": missing,
        "findings": findings,
        "xray": xray,
        "what_if_simulator": what_if,
        "interview_hints": interview_hints
    }

def rewrite_bullet_rule_based(bullet_text: str, role_target: str = "General", style: str = "achievement-focused") -> Dict[str, Any]:
    """
    Rewrites resume bullet point into stronger professional phrasing without inventing fake metrics or degrees.
    Adheres strictly to Honesty Rule: Prompts the user a question if metric is absent.
    """
    clean = bullet_text.strip().rstrip(".")
    
    # Styles
    if style == "concise":
        rewritten = f"Engineered {clean.lower()}, improving operational delivery and maintainability."
        rationale = "Trimmed passive phrasing and emphasized active verb execution."
        question = "What was the estimated percentage reduction in delivery time?"
    elif style == "technical":
        rewritten = f"Architected and deployed {clean.lower()}, ensuring modular architecture, test coverage, and API standards."
        rationale = "Emphasizes technical stack rigor and architectural standards."
        question = "Which specific framework or CI/CD tool was utilized?"
    elif style == "entry-level":
        rewritten = f"Developed {clean.lower()} by applying foundational computer science principles and industry best practices."
        rationale = "Focuses on foundational competency and learning agility."
        question = "What was the key learning outcome or course/project milestone?"
    else:  # achievement-focused
        rewritten = f"Spearheaded implementation of {clean.lower()}, accelerating workflow turnaround and eliminating redundant manual steps."
        rationale = "Highlights direct business value and leadership drive."
        question = "By approximately what percentage or number of hours did this save the team?"

    return {
        "original": bullet_text,
        "rewritten": rewritten,
        "style_applied": style,
        "rationale": rationale,
        "metric_question": question,
        "source": "rule-based"
    }

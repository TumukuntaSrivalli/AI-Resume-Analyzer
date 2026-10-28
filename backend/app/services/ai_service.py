import json
import logging
from typing import Dict, Any, Optional
import httpx
from app.config import settings

logger = logging.getLogger(__name__)

async def analyze_with_ai(resume_text: str, job_description: str, job_title: str) -> Optional[Dict[str, Any]]:
    """
    Attempts to analyze resume using configured AI provider (gemini, openai, anthropic).
    Returns None if provider is 'none', key is missing, or call fails/times out,
    allowing caller to safely fall back to transparent rule-based engine.
    """
    provider = (settings.AI_PROVIDER or "").lower().strip()
    api_key = (settings.AI_API_KEY or "").strip()

    if provider in ["none", ""] or not api_key:
        return None

    # Sanitize and limit input length to protect against abuse and token limits
    safe_resume = resume_text[:8000]
    safe_jd = (job_description or "")[:4000]

    system_prompt = (
        "You are an expert technical recruiter and resume auditing system. "
        "Analyze the provided resume against the target role and job description. "
        "Provide an explainable match evaluation based on 6 criteria: "
        "skill_coverage (max 30), experience (max 20), projects (max 15), "
        "job_requirement_coverage (max 15), achievement_specificity (max 10), readability (max 10). "
        "Total is out of 100. "
        "DO NOT invent fake metrics, companies, or credentials. "
        "Return ONLY a valid JSON object matching this schema:\n"
        "{\n"
        '  "explainable_match_estimate": number,\n'
        '  "rubric_breakdown": {"skill_coverage": int, "experience": int, "projects": int, "job_requirement_coverage": int, "achievement_specificity": int, "readability": int, "total_estimate": int},\n'
        '  "matched_skills": [string],\n'
        '  "missing_skills": [string],\n'
        '  "findings": [{"title": string, "importance": "High"|"Medium"|"Low", "resume_passage": string, "job_requirement": string, "explanation": string, "suggestion": string, "source": "AI-generated", "confidence": float}],\n'
        '  "xray": {"summary": {"status": string, "notes": string}, "experience": {"status": string, "notes": string}, "skills": {"status": string, "matched_count": int, "missing_count": int, "notes": string}, "metrics": {"status": string, "notes": string}},\n'
        '  "what_if_simulator": [{"skill": string, "potential_gain": int, "category": string}],\n'
        '  "interview_hints": [string]\n'
        "}"
    )

    user_prompt = f"Target Role: {job_title}\n\nJob Description:\n{safe_jd}\n\nCandidate Resume:\n{safe_resume}"

    try:
        if provider == "gemini":
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{settings.AI_MODEL}:generateContent?key={api_key}"
            payload = {
                "contents": [
                    {"role": "user", "parts": [{"text": f"{system_prompt}\n\n{user_prompt}"}]}
                ],
                "generationConfig": {
                    "responseMimeType": "application/json",
                    "temperature": 0.2
                }
            }
            async with httpx.AsyncClient(timeout=12.0) as client:
                res = await client.post(url, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    text_out = data["candidates"][0]["content"]["parts"][0]["text"]
                    parsed = json.loads(text_out)
                    parsed["mode"] = "AI-generated"
                    parsed["rubric_weights"] = {
                        "skill_coverage": 30, "experience": 20, "projects": 15,
                        "job_requirement_coverage": 15, "achievement_specificity": 10, "readability": 10
                    }
                    return parsed
        elif provider == "openai":
            url = "https://api.openai.com/v1/chat/completions"
            headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
            payload = {
                "model": settings.AI_MODEL or "gpt-4o-mini",
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                "response_format": {"type": "json_object"},
                "temperature": 0.2
            }
            async with httpx.AsyncClient(timeout=12.0) as client:
                res = await client.post(url, json=payload, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    text_out = data["choices"][0]["message"]["content"]
                    parsed = json.loads(text_out)
                    parsed["mode"] = "AI-generated"
                    parsed["rubric_weights"] = {
                        "skill_coverage": 30, "experience": 20, "projects": 15,
                        "job_requirement_coverage": 15, "achievement_specificity": 10, "readability": 10
                    }
                    return parsed
    except Exception as exc:
        logger.warning(f"AI Provider call failed ({provider}): {exc}. Falling back to rule-based engine.")

    return None

async def rewrite_bullet_with_ai(bullet_text: str, role_target: str, style: str) -> Optional[Dict[str, Any]]:
    """
    Attempts to rewrite a bullet point using AI provider. Falls back to None if unconfigured.
    """
    provider = (settings.AI_PROVIDER or "").lower().strip()
    api_key = (settings.AI_API_KEY or "").strip()

    if provider in ["none", ""] or not api_key:
        return None

    prompt = (
        f"You are a professional resume writer for technical candidates. "
        f"Rewrite this single resume bullet point for a {role_target} in a '{style}' style. "
        f"Do NOT invent false numbers or companies. If a metric is missing, placeholder it with [e.g. +X%] and ask a clarifying question. "
        f"Original: \"{bullet_text[:500]}\"\n\n"
        f"Return ONLY JSON: {{\"original\": string, \"rewritten\": string, \"style_applied\": string, \"rationale\": string, \"metric_question\": string, \"source\": \"AI-generated\"}}"
    )

    try:
        if provider == "gemini":
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{settings.AI_MODEL}:generateContent?key={api_key}"
            payload = {
                "contents": [{"role": "user", "parts": [{"text": prompt}]}],
                "generationConfig": {"responseMimeType": "application/json", "temperature": 0.3}
            }
            async with httpx.AsyncClient(timeout=8.0) as client:
                res = await client.post(url, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    text_out = data["candidates"][0]["content"]["parts"][0]["text"]
                    return json.loads(text_out)
    except Exception as exc:
        logger.warning(f"AI rewrite failed: {exc}")

    return None

import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "CareerPath AI" in data["service"]

def test_demo_endpoint():
    response = client.get("/api/demo")
    assert response.status_code == 200
    data = response.json()
    assert data["mode"] == "DEMO DATA"
    assert "DEMO DATA" in data["demo_disclaimer"]
    assert data["explainable_match_estimate"] > 0
    assert "skill_coverage" in data["rubric_breakdown"]
    assert data["rubric_weights"]["skill_coverage"] == 30
    assert len(data["findings"]) > 0

def test_empty_file_upload_rejected():
    files = {"file": ("empty.txt", b"", "text/plain")}
    response = client.post("/api/resumes/upload", files=files)
    assert response.status_code == 400
    data = response.json()
    assert "error" in data["detail"]
    assert data["detail"]["error"]["code"] == "EMPTY_FILE"

def test_valid_text_upload():
    sample_text = b"John Doe\nSoftware Engineer\nExperience in Python, React, PostgreSQL, Docker, and Git.\nBuilt automated RESTful APIs."
    files = {"file": ("resume.txt", sample_text, "text/plain")}
    data = {"consent_to_store": "true"}
    response = client.post("/api/resumes/upload", files=files, data=data)
    assert response.status_code == 200
    res_data = response.json()
    assert res_data["filename"] == "resume.txt"
    assert res_data["word_count"] > 5
    assert res_data["consent_stored"] is True

def test_analyze_with_text():
    payload = {
        "resume_text": "Experienced Frontend Developer with 4 years building reactive applications in React, TypeScript, HTML, CSS, and Redux. Led performance optimizations.",
        "job_title": "Frontend Engineer",
        "job_description": "We need a Frontend Developer proficient in React, TypeScript, GraphQL, and Docker."
    }
    response = client.post("/api/analyze", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["mode"] == "rule-based"
    assert "React" in data["matched_skills"]
    assert data["explainable_match_estimate"] > 0
    assert "skill_coverage" in data["rubric_breakdown"]
    assert len(data["findings"]) > 0

def test_bullet_rewrite():
    payload = {
        "bullet_text": "Worked on backend APIs using Express.",
        "style": "achievement-focused"
    }
    response = client.post("/api/resumes/rewrite", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "rewritten" in data
    assert data["source"] == "rule-based"
    assert data["metric_question"] is not None

def test_careers_list_and_detail():
    response = client.get("/api/careers")
    assert response.status_code == 200
    careers = response.json()
    assert len(careers) >= 8
    
    # Test specific career
    first_id = careers[0]["id"]
    res_detail = client.get(f"/api/careers/{first_id}")
    assert res_detail.status_code == 200
    detail = res_detail.json()
    assert "core_skills" in detail
    assert "skill_graph" in detail

def test_learning_progress_get_and_put():
    # GET
    res_get = client.get("/api/learning/progress")
    assert res_get.status_code == 200
    
    # PUT
    payload = {
        "skill_name": "Docker",
        "career_id": "full-stack",
        "status": "In progress",
        "proof_url": "https://github.com/user/demo-repo",
        "proof_text": "Containerized multi-service app"
    }
    res_put = client.put("/api/learning/progress", json=payload)
    assert res_put.status_code == 200
    updated = res_put.json()
    assert updated["skill_name"] == "Docker"
    assert updated["status"] == "In progress"

def test_interview_generate_and_evaluate():
    payload = {"role": "Full-Stack Engineer"}
    res_gen = client.post("/api/interviews/generate", json=payload)
    assert res_gen.status_code == 200
    gen_data = res_gen.json()
    assert len(gen_data["questions"]) >= 3
    session_id = gen_data["session_id"]
    first_q = gen_data["questions"][0]["question"]

    # Evaluate
    eval_payload = {
        "session_id": session_id,
        "question": first_q,
        "answer": "I monitored PostgreSQL connection pool exhaustion by inspecting pg_stat_activity and reduced idle timeouts, cutting connection backlog by 45%."
    }
    res_eval = client.post("/api/interviews/evaluate", json=eval_payload)
    assert res_eval.status_code == 200
    eval_data = res_eval.json()
    assert eval_data["clarity_score"] > 50
    assert eval_data["evidence_score"] > 50
    assert "feedback" in eval_data

def test_resume_versioning_flow():
    # 1. Create a version
    payload = {
        "title": "Full-Stack v1",
        "target_role": "Full-Stack Engineer",
        "style": "achievement-focused",
        "content": "- Built reactive dashboard in React and FastAPI.\n- Improved response times by 35% using Redis caching.",
        "change_notes": "Initial version tailored to Senior Full-Stack role"
    }
    res_create = client.post("/api/versions", json=payload)
    assert res_create.status_code == 200
    v_data = res_create.json()
    assert v_data["title"] == "Full-Stack v1"
    version_id = v_data["id"]

    # 2. List versions
    res_list = client.get("/api/versions")
    assert res_list.status_code == 200
    assert len(res_list.json()) >= 1

    # 3. Duplicate version
    res_dup = client.post(f"/api/versions/{version_id}/duplicate")
    assert res_dup.status_code == 200
    assert "(Copy)" in res_dup.json()["title"]

    # 4. Update version
    res_update = client.put(f"/api/versions/{version_id}", json={"title": "Full-Stack v1.1 Renamed"})
    assert res_update.status_code == 200
    assert res_update.json()["title"] == "Full-Stack v1.1 Renamed"

    # 5. Delete version
    res_del = client.delete(f"/api/versions/{version_id}")
    assert res_del.status_code == 200

def test_career_digital_twin_profile():
    # 1. Get profile
    res = client.get("/api/profile")
    assert res.status_code == 200
    data = res.json()
    assert "full_name" in data
    assert "skills" in data

    # 2. Update profile
    update_payload = {
        "full_name": "Alex Vance",
        "career_goal": "AI & Machine Learning Engineer",
        "skills": ["Python", "PyTorch", "FastAPI", "Docker"]
    }
    res_upd = client.put("/api/profile", json=update_payload)
    assert res_upd.status_code == 200
    assert res_upd.json()["full_name"] == "Alex Vance"

def test_what_if_simulation():
    form_data = {
        "current_score": 75,
        "added_skills": "AWS, Docker, Kubernetes",
        "target_role": "Cloud Architect"
    }
    res = client.post("/api/simulate", data=form_data)
    assert res.status_code == 200
    sim = res.json()
    assert sim["simulated_score"] > 75
    assert sim["gain"] > 0
    assert "SIMULATION ONLY" in sim["disclaimer"]


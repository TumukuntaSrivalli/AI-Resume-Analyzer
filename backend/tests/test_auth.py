import time
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_signup_valid_names():
    valid_names = [
        "Srivalli",
        "Tumukunta Srivalli",
        "Mary Jane",
        "Anne-Marie",
        "O'Connor",
        "José Silva"
    ]
    ts = int(time.time())
    for idx, name in enumerate(valid_names):
        email = f"user_valid_{idx}_{ts}@careerpath.ai"
        res = client.post("/api/auth/signup", json={
            "full_name": name,
            "email": email,
            "password": "SecurePassword123!",
            "confirm_password": "SecurePassword123!",
            "terms_accepted": True
        })
        assert res.status_code == 201, f"Failed for valid name: {name}, res: {res.text}"
        data = res.json()
        assert data["user"]["full_name"] == name
        assert data["access_token"] is not None

def test_signup_invalid_names():
    invalid_names = [
        "Srivalli123",
        "John@123",
        "12345",
        "@#$%",
        "   ",
        "A"
    ]
    ts = int(time.time())
    for idx, name in enumerate(invalid_names):
        res = client.post("/api/auth/signup", json={
            "full_name": name,
            "email": f"invalid_{idx}_{ts}@careerpath.ai",
            "password": "SecurePassword123!",
            "confirm_password": "SecurePassword123!",
            "terms_accepted": True
        })
        assert res.status_code == 422, f"Should have rejected name: {name}"

def test_signup_duplicate_email():
    email = f"dup_{int(time.time())}@careerpath.ai"
    # First signup
    res1 = client.post("/api/auth/signup", json={
        "full_name": "Original User",
        "email": email,
        "password": "SecurePassword123!",
        "confirm_password": "SecurePassword123!",
        "terms_accepted": True
    })
    assert res1.status_code == 201

    # Second signup with same email
    res2 = client.post("/api/auth/signup", json={
        "full_name": "Duplicate User",
        "email": email,
        "password": "SecurePassword123!",
        "confirm_password": "SecurePassword123!",
        "terms_accepted": True
    })
    assert res2.status_code == 409
    assert "already exists" in res2.json()["detail"]

def test_signup_password_complexity():
    # Less than 8 chars
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass1@careerpath.ai",
        "password": "Pass1!",
        "confirm_password": "Pass1!",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # No uppercase
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass2@careerpath.ai",
        "password": "securepassword123!",
        "confirm_password": "securepassword123!",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # No lowercase
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass3@careerpath.ai",
        "password": "SECUREPASSWORD123!",
        "confirm_password": "SECUREPASSWORD123!",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # No number
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass4@careerpath.ai",
        "password": "SecurePassword!",
        "confirm_password": "SecurePassword!",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # No special char
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass5@careerpath.ai",
        "password": "SecurePassword123",
        "confirm_password": "SecurePassword123",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # Password mismatch
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass6@careerpath.ai",
        "password": "SecurePassword123!",
        "confirm_password": "DifferentPassword123!",
        "terms_accepted": True
    })
    assert res.status_code == 422

    # Unchecked terms
    res = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Test",
        "email": "pass7@careerpath.ai",
        "password": "SecurePassword123!",
        "confirm_password": "SecurePassword123!",
        "terms_accepted": False
    })
    assert res.status_code == 422

def test_login_and_auth_me():
    ts = int(time.time())
    email = f"login.test.{ts}@careerpath.ai"
    password = "CorrectPassword123!"

    # Create account
    client.post("/api/auth/signup", json={
        "full_name": "Login Tester",
        "email": email,
        "password": password,
        "confirm_password": password,
        "terms_accepted": True
    })

    # Test invalid login
    res_bad = client.post("/api/auth/login", json={
        "email": email,
        "password": "WrongPassword123!"
    })
    assert res_bad.status_code == 401

    # Test valid login
    res_good = client.post("/api/auth/login", json={
        "email": email,
        "password": password
    })
    assert res_good.status_code == 200
    token = res_good.json()["access_token"]
    assert token is not None

    # Test /api/auth/me with Bearer token
    res_me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res_me.status_code == 200
    assert res_me.json()["email"] == email

def test_forgot_and_reset_password_flow():
    ts = int(time.time())
    email = f"reset.flow.{ts}@careerpath.ai"
    old_pass = "OldPassword123!"
    new_pass = "NewPassword456!"

    # Signup
    client.post("/api/auth/signup", json={
        "full_name": "Reset Tester",
        "email": email,
        "password": old_pass,
        "confirm_password": old_pass,
        "terms_accepted": True
    })

    # Forgot password
    res_forgot = client.post("/api/auth/forgot-password", json={"email": email})
    assert res_forgot.status_code == 200
    reset_token = res_forgot.json()["demo_reset_token"]
    assert reset_token is not None

    # Test reset with invalid token
    res_invalid = client.post("/api/auth/reset-password", json={
        "token": "completely_bogus_token",
        "password": new_pass,
        "confirm_password": new_pass
    })
    assert res_invalid.status_code == 400

    # Test reset with valid token
    res_reset = client.post("/api/auth/reset-password", json={
        "token": reset_token,
        "password": new_pass,
        "confirm_password": new_pass
    })
    assert res_reset.status_code == 200

    # Verify old password fails
    res_login_old = client.post("/api/auth/login", json={
        "email": email,
        "password": old_pass
    })
    assert res_login_old.status_code == 401

    # Verify new password succeeds
    res_login_new = client.post("/api/auth/login", json={
        "email": email,
        "password": new_pass
    })
    assert res_login_new.status_code == 200

def test_career_onboarding_wizard():
    ts = int(time.time())
    email = f"onboard.tester.{ts}@careerpath.ai"
    pwd = "OnboardPassword123!"

    # Signup
    res_signup = client.post("/api/auth/signup", json={
        "full_name": "Srivalli Tumukunta",
        "email": email,
        "password": pwd,
        "confirm_password": pwd,
        "terms_accepted": True
    })
    token = res_signup.json()["access_token"]

    # Post Onboarding
    onboarding_data = {
        "full_name": "Srivalli Tumukunta",
        "education_level": "Bachelor's Degree",
        "college": "Stanford University",
        "grad_year": 2025,
        "skills": ["React", "TypeScript", "Python", "FastAPI", "SQL"],
        "career_interests": ["Full-Stack Developer", "AI/ML Engineer"],
        "experience_level": "Intermediate",
        "target_role": "AI Full-Stack Engineer",
        "preferred_learning_areas": ["Large Language Models", "System Design"],
        "career_objective": "Aspiring AI engineer eager to architect intelligent web platforms."
    }

    res_onboard = client.post(
        "/api/auth/onboarding",
        json=onboarding_data,
        headers={"Authorization": f"Bearer {token}"}
    )
    assert res_onboard.status_code == 200
    assert res_onboard.json()["success"] is True

    # Verify user profile state
    res_me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res_me.status_code == 200
    user_data = res_me.json()
    assert user_data["is_onboarded"] is True
    assert user_data["onboarding_data"]["target_role"] == "AI Full-Stack Engineer"


def test_expired_reset_token():
    from app.database import SessionLocal
    from app.models import User
    import datetime

    ts = int(time.time())
    email = f"expired.token.{ts}@careerpath.ai"
    client.post("/api/auth/signup", json={
        "full_name": "Expired Tester",
        "email": email,
        "password": "ValidPassword123!",
        "confirm_password": "ValidPassword123!",
        "terms_accepted": True
    })

    # Trigger forgot-password
    res = client.post("/api/auth/forgot-password", json={"email": email})
    token = res.json()["demo_reset_token"]

    # Manually expire the token in database
    db = SessionLocal()
    user = db.query(User).filter(User.email == email).first()
    assert user is not None
    user.reset_token_expires_at = datetime.datetime.utcnow() - datetime.timedelta(hours=2)
    db.commit()
    db.close()

    # Try resetting password
    res_reset = client.post("/api/auth/reset-password", json={
        "token": token,
        "password": "NewValidPassword123!",
        "confirm_password": "NewValidPassword123!"
    })
    assert res_reset.status_code == 400
    assert "expired" in res_reset.json()["detail"].lower()


def test_onboarding_field_validations():
    # 1. Invalid grad year
    res1 = client.post("/api/auth/onboarding", json={
        "full_name": "Srivalli Test",
        "education_level": "Bachelor's",
        "college": "Stanford",
        "grad_year": 1960,  # Invalid
        "skills": ["Python"],
        "career_interests": ["Full-Stack Developer"],
        "experience_level": "Fresher",
        "target_role": "Full-Stack Developer"
    })
    assert res1.status_code == 422

    # 2. College consisting only of digits
    res2 = client.post("/api/auth/onboarding", json={
        "full_name": "Srivalli Test",
        "education_level": "Bachelor's",
        "college": "123456",  # Invalid
        "grad_year": 2024,
        "skills": ["Python"],
        "career_interests": ["Full-Stack Developer"],
        "experience_level": "Fresher",
        "target_role": "Full-Stack Developer"
    })
    assert res2.status_code == 422

    # 3. Empty career interests
    res3 = client.post("/api/auth/onboarding", json={
        "full_name": "Srivalli Test",
        "education_level": "Bachelor's",
        "college": "Stanford",
        "grad_year": 2024,
        "skills": ["Python"],
        "career_interests": [],  # Invalid
        "experience_level": "Fresher",
        "target_role": "Full-Stack Developer"
    })
    assert res3.status_code == 422

    # 4. Invalid experience level
    res4 = client.post("/api/auth/onboarding", json={
        "full_name": "Srivalli Test",
        "education_level": "Bachelor's",
        "college": "Stanford",
        "grad_year": 2024,
        "skills": ["Python"],
        "career_interests": ["AI/ML Engineer"],
        "experience_level": "Astronaut",  # Invalid
        "target_role": "AI Engineer"
    })
    assert res4.status_code == 422


def test_logout_session_invalidation():
    ts = int(time.time())
    email = f"logout.{ts}@careerpath.ai"
    res_sign = client.post("/api/auth/signup", json={
        "full_name": "Logout Tester",
        "email": email,
        "password": "Password123!",
        "confirm_password": "Password123!",
        "terms_accepted": True
    })
    token = res_sign.json()["access_token"]

    # Verify authenticated
    res_me1 = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res_me1.status_code == 200

    # Logout
    res_logout = client.post("/api/auth/logout", headers={"Authorization": f"Bearer {token}"})
    assert res_logout.status_code == 200

    # Verify session revoked
    res_me2 = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res_me2.status_code == 401

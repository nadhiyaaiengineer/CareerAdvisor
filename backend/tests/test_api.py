from fastapi.testclient import TestClient
import sys
import os

# Add backend directory to python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import app

client = TestClient(app)

# Standard mock profile for testing
MOCK_PROFILE = {
    "name": "Jane Doe",
    "country": "United States",
    "years_experience": "5",
    "current_title": "Software Developer",
    "industry": "Technology",
    "responsibilities": "Writing backend web services in Python and Go, writing database migrations, writing unit tests.",
    "salary_range": "$100,000 - $120,000",
    "skills": ["Python", "Go", "SQL", "Git", "Docker"],
    "work_style": {
        "role_type": "Individual contributor",
        "team_size": 6,
        "location_type": "Remote"
    },
    "goals": {
        "leadership": "Yes",
        "entrepreneurship": "No",
        "technical_specialization": "Yes",
        "preferred_industries": ["Finance", "Healthcare"]
    }
}

def test_health_check():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_analyze_career():
    response = client.post("/api/analyze", json=MOCK_PROFILE)
    assert response.status_code == 200
    data = response.json()
    assert "risk_score" in data
    assert "risk_level" in data
    assert "recommendations" in data
    assert len(data["recommendations"]) > 0

def test_generate_roadmap():
    payload = {
        "profile": MOCK_PROFILE,
        "target_role": "AI Engineer"
    }
    response = client.post("/api/roadmap", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "roadmap" in data
    assert len(data["roadmap"]) == 6
    assert "skills_to_learn" in data

def test_search_jobs():
    response = client.get("/api/jobs?query=AI+Engineer")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert any("AI" in job["title"] for job in data)

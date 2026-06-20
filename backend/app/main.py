from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import uvicorn

from app.openai_client import analyze_career_impact, generate_roadmap_and_skills
from app.jobs import search_matched_jobs
from app.config import settings

app = FastAPI(
    title="AI Career Future Navigator API",
    description="Stateless Backend for the AI Career Advisor",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development; restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Schemas for Input Validation
class WorkStyle(BaseModel):
    role_type: str  # Individual contributor or manager
    team_size: int
    location_type: str  # Remote or onsite

class FutureGoals(BaseModel):
    leadership: str
    entrepreneurship: str
    technical_specialization: str
    preferred_industries: List[str]

class CareerProfile(BaseModel):
    name: str
    country: str
    years_experience: str
    current_title: str
    industry: str
    responsibilities: str
    salary_range: Optional[str] = None
    skills: List[str]
    work_style: WorkStyle
    goals: FutureGoals

class RoadmapRequest(BaseModel):
    profile: CareerProfile
    target_role: str

@app.get("/")
def read_root():
    return {
        "status": "healthy",
        "service": "AI Career Future Navigator API",
        "sandbox_mode": settings.OPENAI_API_KEY is None
    }

@app.post("/api/analyze")
def api_analyze_career(profile: CareerProfile):
    try:
        profile_dict = profile.model_dump()
        result = analyze_career_impact(profile_dict)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/roadmap")
def api_generate_roadmap(req: RoadmapRequest):
    try:
        profile_dict = req.profile.model_dump()
        result = generate_roadmap_and_skills(profile_dict, req.target_role)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/jobs")
def api_search_jobs(query: str = Query("", description="Query keyword to filter jobs")):
    try:
        jobs = search_matched_jobs(query)
        return jobs
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host=settings.HOST, port=settings.PORT, reload=True)

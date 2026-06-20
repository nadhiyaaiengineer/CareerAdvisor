import { CareerProfile, AssessmentResult, RoadmapResult, JobItem } from "./storage";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function analyzeProfile(profile: CareerProfile): Promise<AssessmentResult> {
  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profile),
  });
  
  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: "Failed to analyze career" }));
    throw new Error(err.detail || "Server error analyzing career profile");
  }
  
  return response.json();
}

export async function generateRoadmap(profile: CareerProfile, targetRole: string): Promise<RoadmapResult> {
  const response = await fetch(`${API_BASE_URL}/api/roadmap`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ profile, target_role: targetRole }),
  });
  
  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: "Failed to generate learning roadmap" }));
    throw new Error(err.detail || "Server error generating roadmap");
  }
  
  return response.json();
}

export async function searchJobs(query: string): Promise<JobItem[]> {
  const response = await fetch(`${API_BASE_URL}/api/jobs?query=${encodeURIComponent(query)}`);
  
  if (!response.ok) {
    throw new Error("Failed to search jobs feed");
  }
  
  return response.json();
}

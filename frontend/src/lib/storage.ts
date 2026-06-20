// Helper functions to manage localStorage data for AI Career Future Navigator

export interface UserSession {
  email: string;
  name: string;
  isLoggedIn: boolean;
}

export interface CareerProfile {
  name: string;
  country: string;
  years_experience: string;
  current_title: string;
  industry: string;
  responsibilities: string;
  salary_range?: string;
  skills: string[];
  work_style: {
    role_type: string;
    team_size: number;
    location_type: string;
  };
  goals: {
    leadership: string;
    entrepreneurship: string;
    technical_specialization: string;
    preferred_industries: string[];
  };
}

export interface TaskAutomated {
  task: string;
  likelihood: string;
  impact: string;
}

export interface TaskValuable {
  task: string;
  reason: string;
}

export interface Recommendation {
  title: string;
  why_fits: string;
  transferable_skills: string[];
  skills_gap: string[];
  difficulty: string;
  timeline: string;
}

export interface SimulationYear {
  salary: string;
  demand: string;
  ai_impact: string;
  growth: string;
}

export interface AssessmentResult {
  risk_score: number;
  risk_level: string;
  growth_potential: string;
  demand_forecast: string;
  recommended_actions: string[];
  tasks_automated: TaskAutomated[];
  tasks_valuable: TaskValuable[];
  transition_recommended: boolean;
  transition_advice?: string;
  recommendations: Recommendation[];
  simulation: {
    year_1: SimulationYear;
    year_3: SimulationYear;
    year_5: SimulationYear;
  };
}

export interface RoadmapResource {
  title: string;
  url: string;
}

export interface RoadmapMonth {
  month: number;
  focus: string;
  topics: string[];
  resources: RoadmapResource[];
  certifications: string[];
  projects: string[];
}

export interface RoadmapResult {
  skills_have: string[];
  skills_to_learn: string[];
  priority_order: string[];
  roadmap: RoadmapMonth[];
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  experience: string;
  url: string;
  source: string;
  keywords: string[];
}

const KEYS = {
  USER_SESSION: "career_nav_session",
  USERS_DB: "career_nav_users",
  USER_PROFILE: "career_nav_profile",
  ASSESSMENT_RESULT: "career_nav_assessment",
  ROADMAP_RESULT: "career_nav_roadmap",
  ROADMAP_PROGRESS: "career_nav_progress",
  SAVED_JOBS: "career_nav_saved_jobs",
};

export const storage = {
  // Authentication & Users
  getUsers: (): any[] => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(KEYS.USERS_DB) || "[]");
  },
  
  saveUser: (user: any): void => {
    if (typeof window === "undefined") return;
    const users = storage.getUsers();
    if (!users.some((u) => u.email === user.email)) {
      users.push(user);
      localStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
    }
  },

  getSession: (): UserSession | null => {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(KEYS.USER_SESSION);
    return data ? JSON.parse(data) : null;
  },

  setSession: (session: UserSession): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEYS.USER_SESSION, JSON.stringify(session));
  },

  clearSession: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(KEYS.USER_SESSION);
    // Optionally clear other keys to fully log out and reset state
    localStorage.removeItem(KEYS.USER_PROFILE);
    localStorage.removeItem(KEYS.ASSESSMENT_RESULT);
    localStorage.removeItem(KEYS.ROADMAP_RESULT);
    localStorage.removeItem(KEYS.ROADMAP_PROGRESS);
    localStorage.removeItem(KEYS.SAVED_JOBS);
  },

  // Career Profile
  getProfile: (): CareerProfile | null => {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  },

  setProfile: (profile: CareerProfile): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  // Assessment Results
  getAssessment: (): AssessmentResult | null => {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(KEYS.ASSESSMENT_RESULT);
    return data ? JSON.parse(data) : null;
  },

  setAssessment: (result: AssessmentResult): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEYS.ASSESSMENT_RESULT, JSON.stringify(result));
  },

  // Roadmap Results
  getRoadmap: (): RoadmapResult | null => {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(KEYS.ROADMAP_RESULT);
    return data ? JSON.parse(data) : null;
  },

  setRoadmap: (result: RoadmapResult): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEYS.ROADMAP_RESULT, JSON.stringify(result));
  },

  // Roadmap Progress Tracker
  getProgress: (): Record<string, boolean> => {
    if (typeof window === "undefined") return {};
    const data = localStorage.getItem(KEYS.ROADMAP_PROGRESS);
    return data ? JSON.parse(data) : {};
  },

  toggleProgressItem: (itemId: string): Record<string, boolean> => {
    if (typeof window === "undefined") return {};
    const progress = storage.getProgress();
    progress[itemId] = !progress[itemId];
    localStorage.setItem(KEYS.ROADMAP_PROGRESS, JSON.stringify(progress));
    return progress;
  },

  // Saved Jobs
  getSavedJobs: (): JobItem[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(KEYS.SAVED_JOBS);
    return data ? JSON.parse(data) : [];
  },

  toggleSaveJob: (job: JobItem): JobItem[] => {
    if (typeof window === "undefined") return [];
    const saved = storage.getSavedJobs();
    const idx = saved.findIndex((j) => j.id === job.id);
    if (idx >= 0) {
      saved.splice(idx, 1);
    } else {
      saved.push(job);
    }
    localStorage.setItem(KEYS.SAVED_JOBS, JSON.stringify(saved));
    return saved;
  },
  
  isJobSaved: (jobId: string): boolean => {
    if (typeof window === "undefined") return false;
    const saved = storage.getSavedJobs();
    return saved.some((j) => j.id === jobId);
  }
};

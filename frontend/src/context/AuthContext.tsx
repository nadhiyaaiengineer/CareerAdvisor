"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  storage, 
  UserSession, 
  CareerProfile, 
  AssessmentResult, 
  RoadmapResult, 
  JobItem 
} from "../lib/storage";
import { analyzeProfile, generateRoadmap as fetchRoadmap } from "../lib/api";

interface AuthContextType {
  user: UserSession | null;
  profile: CareerProfile | null;
  assessment: AssessmentResult | null;
  roadmap: RoadmapResult | null;
  progress: Record<string, boolean>;
  savedJobs: JobItem[];
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  submitAssessment: (profileData: CareerProfile) => Promise<void>;
  selectTargetRole: (role: string) => Promise<void>;
  toggleJobSave: (job: JobItem) => void;
  toggleProgress: (itemId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [profile, setProfile] = useState<CareerProfile | null>(null);
  const [assessment, setAssessment] = useState<AssessmentResult | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapResult | null>(null);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [savedJobs, setSavedJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();

  useEffect(() => {
    // Load initial states from local storage on mount
    const session = storage.getSession();
    if (session && session.isLoggedIn) {
      setUser(session);
      setProfile(storage.getProfile());
      setAssessment(storage.getAssessment());
      setRoadmap(storage.getRoadmap());
      setProgress(storage.getProgress());
      setSavedJobs(storage.getSavedJobs());
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setError(null);
    const users = storage.getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    
    if (found) {
      const session = { email: found.email, name: found.name, isLoggedIn: true };
      storage.setSession(session);
      setUser(session);
      
      // Load any existing profile data for this user
      setProfile(storage.getProfile());
      setAssessment(storage.getAssessment());
      setRoadmap(storage.getRoadmap());
      setProgress(storage.getProgress());
      setSavedJobs(storage.getSavedJobs());
      
      return true;
    }
    setError("Invalid email or password");
    return false;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    setError(null);
    const users = storage.getUsers();
    
    if (users.some((u) => u.email === email)) {
      setError("User with this email already exists");
      return false;
    }
    
    const newUser = { email, password, name };
    storage.saveUser(newUser);
    
    // Automatically log in
    const session = { email, name, isLoggedIn: true };
    storage.setSession(session);
    setUser(session);
    
    // Reset state for new user
    setProfile(null);
    setAssessment(null);
    setRoadmap(null);
    setProgress({});
    setSavedJobs([]);
    
    return true;
  };

  const loginWithGoogle = async () => {
    setError(null);
    // Simulate Google Sign-In by logging in a default user
    const defaultEmail = "google.user@gmail.com";
    const name = "Google Sandbox User";
    
    // Ensure default user is in our registry
    storage.saveUser({ email: defaultEmail, password: "google-oauth-simulated", name });
    
    const session = { email: defaultEmail, name, isLoggedIn: true };
    storage.setSession(session);
    setUser(session);
    
    setProfile(storage.getProfile());
    setAssessment(storage.getAssessment());
    setRoadmap(storage.getRoadmap());
    setProgress(storage.getProgress());
    setSavedJobs(storage.getSavedJobs());
  };

  const logout = () => {
    storage.clearSession();
    setUser(null);
    setProfile(null);
    setAssessment(null);
    setRoadmap(null);
    setProgress({});
    setSavedJobs([]);
    router.push("/");
  };

  const submitAssessment = async (profileData: CareerProfile) => {
    setLoading(true);
    setError(null);
    try {
      // 1. Send data to FastAPI to analyze impact
      const result = await analyzeProfile(profileData);
      
      // 2. Save results
      storage.setProfile(profileData);
      storage.setAssessment(result);
      
      // Clear old roadmap since career assessment changed
      localStorage.removeItem("career_nav_roadmap");
      localStorage.removeItem("career_nav_progress");
      
      setProfile(profileData);
      setAssessment(result);
      setRoadmap(null);
      setProgress({});
    } catch (e: any) {
      setError(e.message || "Something went wrong during assessment.");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const selectTargetRole = async (role: string) => {
    if (!profile) {
      throw new Error("No career profile found. Please complete the assessment first.");
    }
    setLoading(true);
    setError(null);
    try {
      const result = await fetchRoadmap(profile, role);
      storage.setRoadmap(result);
      setRoadmap(result);
      // Reset progress tracker
      localStorage.removeItem("career_nav_progress");
      setProgress({});
    } catch (e: any) {
      setError(e.message || "Failed to generate roadmap.");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const toggleJobSave = (job: JobItem) => {
    const updated = storage.toggleSaveJob(job);
    setSavedJobs(updated);
  };

  const toggleProgress = (itemId: string) => {
    const updated = storage.toggleProgressItem(itemId);
    setProgress(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        assessment,
        roadmap,
        progress,
        savedJobs,
        loading,
        error,
        login,
        register,
        loginWithGoogle,
        logout,
        submitAssessment,
        selectTargetRole,
        toggleJobSave,
        toggleProgress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

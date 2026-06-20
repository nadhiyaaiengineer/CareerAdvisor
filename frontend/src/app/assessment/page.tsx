"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  User, 
  Briefcase, 
  Settings, 
  Network, 
  Target, 
  ArrowLeft, 
  ArrowRight, 
  Plus, 
  X, 
  Compass,
  AlertCircle
} from "lucide-react";

export default function AssessmentPage() {
  const { submitAssessment, profile, error } = useAuth();
  const router = useRouter();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  
  const [currentTitle, setCurrentTitle] = useState("");
  const [industry, setIndustry] = useState("");
  const [responsibilities, setResponsibilities] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  
  // Technical Skills - dynamic tags
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  
  // Work Style
  const [roleType, setRoleType] = useState("Individual contributor"); // or Manager
  const [teamSize, setTeamSize] = useState(1);
  const [locationType, setLocationType] = useState("Remote"); // or Onsite
  
  // Future Goals
  const [leadership, setLeadership] = useState("No");
  const [entrepreneurship, setEntrepreneurship] = useState("No");
  const [technicalSpecialization, setTechnicalSpecialization] = useState("No");
  const [preferredIndustries, setPreferredIndustries] = useState<string[]>([]);
  const [prefIndustryInput, setPrefIndustryInput] = useState("");

  // Set default form values if profile already exists (re-assessment)
  useEffect(() => {
    if (profile) {
      setName(profile.name || "");
      setCountry(profile.country || "");
      setYearsExperience(profile.years_experience || "");
      setCurrentTitle(profile.current_title || "");
      setIndustry(profile.industry || "");
      setResponsibilities(profile.responsibilities || "");
      setSalaryRange(profile.salary_range || "");
      setSkills(profile.skills || []);
      setRoleType(profile.work_style?.role_type || "Individual contributor");
      setTeamSize(profile.work_style?.team_size || 1);
      setLocationType(profile.work_style?.location_type || "Remote");
      setLeadership(profile.goals?.leadership || "No");
      setEntrepreneurship(profile.goals?.entrepreneurship || "No");
      setTechnicalSpecialization(profile.goals?.technical_specialization || "No");
      setPreferredIndustries(profile.goals?.preferred_industries || []);
    }
  }, [profile]);

  // Loading Screen Messages Cycle
  useEffect(() => {
    if (!loading) return;
    
    const messages = [
      "AI Career Assessment Agent initializing...",
      "Analyzing AI job disruption parameters...",
      "Evaluating automation risks for current responsibilities...",
      "Matching skills against future high-growth roles...",
      "Simulating 5-year outlook models...",
      "Compiling final diagnostic analysis..."
    ];
    
    setLoadingMessage(messages[0]);
    let index = 0;
    
    const interval = setInterval(() => {
      index = (index + 1) % messages.length;
      setLoadingMessage(messages[index]);
    }, 2500);
    
    return () => clearInterval(interval);
  }, [loading]);

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (tag: string) => {
    setSkills(skills.filter((s) => s !== tag));
  };

  const handleAddIndustry = (e: React.FormEvent) => {
    e.preventDefault();
    if (prefIndustryInput.trim() && !preferredIndustries.includes(prefIndustryInput.trim())) {
      setPreferredIndustries([...preferredIndustries, prefIndustryInput.trim()]);
      setPrefIndustryInput("");
    }
  };

  const handleRemoveIndustry = (tag: string) => {
    setPreferredIndustries(preferredIndustries.filter((i) => i !== tag));
  };

  const nextStep = () => {
    // Basic validation per step
    if (step === 1 && (!name || !country || !yearsExperience)) {
      setSubmitError("Please fill out all personal details");
      return;
    }
    if (step === 2 && (!currentTitle || !industry || !responsibilities)) {
      setSubmitError("Please fill out current career details");
      return;
    }
    if (step === 3 && skills.length === 0) {
      setSubmitError("Please add at least one technical skill or tool");
      return;
    }
    setSubmitError(null);
    setStep(step + 1);
  };

  const prevStep = () => {
    setSubmitError(null);
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setSubmitError(null);
    
    const profileData = {
      name,
      country,
      years_experience: yearsExperience,
      current_title: currentTitle,
      industry,
      responsibilities,
      salary_range: salaryRange || undefined,
      skills,
      work_style: {
        role_type: roleType,
        team_size: teamSize,
        location_type: locationType
      },
      goals: {
        leadership,
        entrepreneurship,
        technical_specialization: technicalSpecialization,
        preferred_industries: preferredIndustries
      }
    };

    try {
      await submitAssessment(profileData);
      router.push("/dashboard");
    } catch (e: any) {
      setSubmitError(e.message || "Failed to analyze profile. Ensure the backend server is running.");
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
        <div className="relative flex items-center justify-center h-24 w-24">
          <div className="absolute animate-ping h-12 w-12 rounded-full bg-indigo-500 opacity-75"></div>
          <Compass className="h-12 w-12 text-indigo-500 animate-spin" />
        </div>
        <h3 className="mt-6 text-lg font-bold text-white">Analyzing Career Profile</h3>
        <p className="mt-2 text-sm text-zinc-400 max-w-sm text-center leading-relaxed h-12">
          {loadingMessage}
        </p>
      </div>
    );
  }

  const stepsMeta = [
    { title: "Personal Details", icon: User },
    { title: "Current Career", icon: Briefcase },
    { title: "Skills & Tools", icon: Settings },
    { title: "Work Style", icon: Network },
    { title: "Future Goals", icon: Target },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto py-4">
        {/* Step Progress Indicators */}
        <div className="flex items-center justify-between mb-8 no-print">
          {stepsMeta.map((item, idx) => {
            const Icon = item.icon;
            const stepNum = idx + 1;
            const isCompleted = step > stepNum;
            const isActive = step === stepNum;
            return (
              <React.Fragment key={idx}>
                <div className="flex flex-col items-center gap-1.5 z-10">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 ${
                    isCompleted 
                      ? "bg-indigo-600 border-indigo-600 text-white" 
                      : isActive 
                        ? "border-indigo-500 text-indigo-400 bg-indigo-950/20 shadow-md shadow-indigo-600/10" 
                        : "border-zinc-800 text-zinc-500 bg-zinc-900"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`hidden sm:inline text-[10px] font-semibold uppercase tracking-wider ${
                    isActive ? "text-indigo-400" : "text-zinc-500"
                  }`}>
                    {item.title}
                  </span>
                </div>
                {idx < stepsMeta.length - 1 && (
                  <div className={`flex-1 h-[2px] transition-all duration-300 ${
                    isCompleted ? "bg-indigo-600" : "bg-zinc-800"
                  }`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {submitError && (
          <div className="flex items-center gap-2 rounded-xl bg-red-950/60 border border-red-900/50 p-4 text-sm text-red-400 mb-6">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Form Container */}
        <div className="rounded-2xl glass-panel p-6 sm:p-8">
          
          {/* STEP 1: Personal Details */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Personal Information</h2>
                <p className="text-zinc-400 text-xs">Let's start with your baseline information.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alice Smith"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Country</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. Germany"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Years of Experience</label>
                    <input
                      type="number"
                      value={yearsExperience}
                      onChange={(e) => setYearsExperience(e.target.value)}
                      placeholder="e.g. 5"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Current Career */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Current Role & Outlook</h2>
                <p className="text-zinc-400 text-xs">Help us understand what your career currently looks like.</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Current Job Title</label>
                    <input
                      type="text"
                      value={currentTitle}
                      onChange={(e) => setCurrentTitle(e.target.value)}
                      placeholder="e.g. Business Analyst"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Industry</label>
                    <input
                      type="text"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. Finance"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Daily Responsibilities</label>
                  <textarea
                    rows={4}
                    value={responsibilities}
                    onChange={(e) => setResponsibilities(e.target.value)}
                    placeholder="Describe your core daily tasks. What parts of your job take the most time? e.g. Gathering client requirements, drafting PRDs, checking SQL database logs, writing project updates..."
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none text-sm leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Salary Range (Optional)</label>
                  <input
                    type="text"
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    placeholder="e.g. $80,000 - $100,000"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Technical Skills */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Skills, Languages & Tooling</h2>
                <p className="text-zinc-400 text-xs">Add the programming languages, software, cloud platforms, and AI tools you use.</p>
              </div>

              <div className="space-y-4">
                <form onSubmit={handleAddSkill} className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="e.g. Python, SQL, Salesforce, Git, Copilot"
                    className="flex-1 px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center p-3.5 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-colors"
                  >
                    <Plus className="h-5 w-5 text-white" />
                  </button>
                </form>

                <div className="flex flex-wrap gap-2 pt-2 min-h-24 p-4 rounded-xl border border-zinc-900 bg-zinc-950/40">
                  {skills.length === 0 ? (
                    <span className="text-zinc-600 text-xs font-semibold self-center mx-auto uppercase tracking-wider">No tags added yet. Type and press +</span>
                  ) : (
                    skills.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 font-medium"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(tag)}
                          className="text-zinc-500 hover:text-red-400 transition-colors"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Work Style */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Work Style & Coordination</h2>
                <p className="text-zinc-400 text-xs">Help us gauge your day-to-day organizational footprint.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">Role Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setRoleType("Individual contributor")}
                      className={`p-4 rounded-xl border text-sm font-semibold transition-all ${
                        roleType === "Individual contributor"
                          ? "border-indigo-500 bg-indigo-950/20 text-indigo-400"
                          : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white"
                      }`}
                    >
                      Individual Contributor
                    </button>
                    <button
                      type="button"
                      onClick={() => setRoleType("Manager")}
                      className={`p-4 rounded-xl border text-sm font-semibold transition-all ${
                        roleType === "Manager"
                          ? "border-indigo-500 bg-indigo-950/20 text-indigo-400"
                          : "border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white"
                      }`}
                    >
                      Manager / Lead
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Team Size</label>
                    <input
                      type="number"
                      value={teamSize}
                      onChange={(e) => setTeamSize(parseInt(e.target.value) || 1)}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Location Preference</label>
                    <select
                      value={locationType}
                      onChange={(e) => setLocationType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="Remote">Remote</option>
                      <option value="Onsite">Onsite</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Future Goals */}
          {step === 5 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">Career & Future Ambitions</h2>
                <p className="text-zinc-400 text-xs">Where would you like to steer your career next?</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Interest in Leadership?</label>
                    <select
                      value={leadership}
                      onChange={(e) => setLeadership(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-300 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Maybe">Maybe</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Entrepreneurship?</label>
                    <select
                      value={entrepreneurship}
                      onChange={(e) => setEntrepreneurship(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-300 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Maybe">Maybe</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Technical Specialization?</label>
                    <select
                      value={technicalSpecialization}
                      onChange={(e) => setTechnicalSpecialization(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-300 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                      <option value="Maybe">Maybe</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Preferred Industries</label>
                  <form onSubmit={handleAddIndustry} className="flex gap-2">
                    <input
                      type="text"
                      value={prefIndustryInput}
                      onChange={(e) => setPrefIndustryInput(e.target.value)}
                      placeholder="e.g. AI Product Development, Cyber Security, EdTech"
                      className="flex-1 px-4 py-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="flex items-center justify-center p-3.5 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-colors"
                    >
                      <Plus className="h-5 w-5 text-white" />
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-2 pt-2 min-h-20 p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 mt-3">
                    {preferredIndustries.length === 0 ? (
                      <span className="text-zinc-600 text-xs font-semibold self-center mx-auto uppercase tracking-wider">No preferred industries added yet</span>
                    ) : (
                      preferredIndustries.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-300 font-medium"
                        >
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveIndustry(tag)}
                            className="text-zinc-500 hover:text-red-400 transition-colors"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-zinc-900 no-print">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-800 text-sm font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div></div>
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors shadow-md"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors shadow-md shadow-emerald-600/10"
              >
                <span>Analyze Career</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

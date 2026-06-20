"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  TrendingUp, 
  AlertTriangle, 
  Cpu, 
  Map, 
  ArrowRight, 
  DollarSign, 
  LineChart, 
  Brain,
  Sparkles,
  CheckCircle2
} from "lucide-react";

export default function DashboardPage() {
  const { assessment, roadmap, progress, selectTargetRole, loading } = useAuth();
  const router = useRouter();
  const [selectingRole, setSelectingRole] = useState<string | null>(null);

  if (!assessment) {
    return null; // DashboardLayout redirects to /assessment
  }

  // Calculate Scores
  const aiRiskScore = assessment.risk_score;
  const careerHealthScore = 100 - aiRiskScore;
  
  // Calculate Roadmap Progress
  let futureReadinessScore = 20; // baseline if no roadmap selected
  let progressPercentage = 0;
  if (roadmap) {
    const totalItems = roadmap.roadmap.reduce((acc, curr) => {
      // items = topics + projects + certifications
      return acc + curr.topics.length + curr.projects.length + curr.certifications.length;
    }, 0);
    
    const completedItems = Object.values(progress).filter(Boolean).length;
    progressPercentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    
    // readiness ranges from 20% to 100% depending on learning completion
    futureReadinessScore = Math.min(100, 20 + Math.round(progressPercentage * 0.8));
  }

  const handleSelectPath = async (roleTitle: string) => {
    setSelectingRole(roleTitle);
    try {
      await selectTargetRole(roleTitle);
      router.push("/roadmap");
    } catch (e) {
      alert("Failed to generate learning roadmap. Ensure backend is running.");
    } finally {
      setSelectingRole(null);
    }
  };

  const getRiskColor = (level: string) => {
    if (level === "High") return "text-red-500 border-red-500/20 bg-red-950/20";
    if (level === "Medium") return "text-amber-500 border-amber-500/20 bg-amber-950/20";
    return "text-emerald-500 border-emerald-500/20 bg-emerald-950/20";
  };

  const getDialColor = (score: number, type: "risk" | "health" | "readiness") => {
    if (type === "risk") {
      if (score > 70) return "stroke-red-500";
      if (score > 40) return "stroke-amber-500";
      return "stroke-emerald-500";
    } else {
      if (score > 70) return "stroke-emerald-500";
      if (score > 40) return "stroke-indigo-500";
      return "stroke-zinc-700";
    }
  };

  // Helper for Circular progress dial
  const ScoreDial = ({ score, label, type }: { score: number; label: string; type: "risk" | "health" | "readiness" }) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className="flex flex-col items-center p-5 rounded-2xl glass-panel relative overflow-hidden group">
        <svg className="h-28 w-28 transform -rotate-90">
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="stroke-zinc-800"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="56"
            cy="56"
            r={radius}
            className={`transition-all duration-1000 ease-out ${getDialColor(score, type)}`}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute top-[38px] flex flex-col items-center">
          <span className="text-xl font-extrabold text-white">{score}%</span>
        </div>
        <span className="mt-3 text-xs font-semibold text-zinc-400 uppercase tracking-widest text-center">{label}</span>
      </div>
    );
  };

  return (
    <DashboardLayout>
      {selectingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="p-6 rounded-2xl glass-panel text-center max-w-sm">
            <Brain className="h-10 w-10 text-indigo-500 animate-pulse mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Analyzing Skill Gaps</h3>
            <p className="text-sm text-zinc-400">
              Generating your personalized 6-month learning curriculum for <span className="text-indigo-400 font-semibold">{selectingRole}</span>...
            </p>
          </div>
        </div>
      )}

      <div className="space-y-8">
        
        {/* Welcome and Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Career Insights</h1>
            <p className="text-sm text-zinc-400">Real-time analysis of your professional resilience.</p>
          </div>
          {assessment.transition_advice && !assessment.transition_recommended && (
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-950/20 text-emerald-400 text-xs font-semibold">
              <Sparkles className="h-4.5 w-4.5 shrink-0" />
              <span>{assessment.transition_advice}</span>
            </div>
          )}
        </div>

        {/* Scores Overview Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <ScoreDial score={careerHealthScore} label="Career Health" type="health" />
          <ScoreDial score={aiRiskScore} label="AI Risk Index" type="risk" />
          <ScoreDial score={futureReadinessScore} label="Future Readiness" type="readiness" />
        </div>

        {/* Risk & Action Analysis Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Outlook Box */}
          <div className="rounded-2xl glass-panel p-6 space-y-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
              <TrendingUp className="h-5 w-5 text-indigo-400" />
              <span>Career Outlook Details</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Growth Potential</span>
                <span className="text-lg font-bold text-white">{assessment.growth_potential}</span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">AI Disruption Risk</span>
                <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold border mt-0.5 ${getRiskColor(assessment.risk_level)}`}>
                  {assessment.risk_level}
                </span>
              </div>
            </div>
            
            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Demand Forecast</span>
              <p className="text-zinc-300 text-sm leading-relaxed">{assessment.demand_forecast}</p>
            </div>

            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Recommended Actions</span>
              <ul className="space-y-2">
                {assessment.recommended_actions.map((act, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Task Automation breakdown */}
          <div className="rounded-2xl glass-panel p-6 space-y-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
              <Cpu className="h-5 w-5 text-indigo-400" />
              <span>Automation Susceptibility</span>
            </h2>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Tasks Prone to Automation</span>
                <div className="space-y-2">
                  {assessment.tasks_automated.map((t, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-900 flex justify-between items-start gap-3">
                      <div>
                        <span className="text-xs font-semibold text-white block">{t.task}</span>
                        <span className="text-[10px] text-zinc-500 leading-relaxed block mt-0.5">{t.impact}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border capitalize shrink-0 ${
                        t.likelihood === "High" ? "text-red-400 border-red-900/40 bg-red-950/20" : "text-amber-400 border-amber-900/40 bg-amber-950/20"
                      }`}>
                        {t.likelihood} Risk
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-2">Resilient Human-Centric Tasks</span>
                <div className="space-y-2">
                  {assessment.tasks_valuable.map((t, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-900">
                      <span className="text-xs font-semibold text-white block">{t.task}</span>
                      <span className="text-[10px] text-zinc-400 leading-relaxed block mt-0.5">{t.reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transition Recommendations Section */}
        {assessment.recommendations && assessment.recommendations.length > 0 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <Brain className="h-5 w-5 text-indigo-400" />
                <span>Recommended Future Pathways</span>
              </h2>
              <p className="text-xs text-zinc-400">Based on your skills, we suggest targeting the following roles.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assessment.recommendations.map((role) => (
                <div key={role.title} className="rounded-2xl glass-panel p-6 flex flex-col justify-between glass-panel-hover">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h3 className="text-lg font-bold text-white">{role.title}</h3>
                      <div className="flex gap-2 shrink-0">
                        <span className="text-[10px] font-bold text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                          {role.timeline}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          role.difficulty === "Hard" ? "text-red-400 border-red-950/20 bg-red-950/20" :
                          role.difficulty === "Medium" ? "text-amber-400 border-amber-950/20 bg-amber-950/20" :
                          "text-emerald-400 border-emerald-950/20 bg-emerald-950/20"
                        }`}>
                          {role.difficulty}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-zinc-400 mb-4">{role.why_fits}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1.5">Transferable Skills</span>
                        <div className="flex flex-wrap gap-1">
                          {role.transferable_skills.map((s) => (
                            <span key={s} className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-900 text-zinc-300">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1.5">Skills Gap</span>
                        <div className="flex flex-wrap gap-1">
                          {role.skills_gap.map((s) => (
                            <span key={s} className="px-2 py-0.5 rounded text-[10px] font-medium bg-red-950/20 text-red-400 border border-red-900/30">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectPath(role.title)}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500 hover:bg-indigo-950/20 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:text-indigo-400 transition-all duration-200"
                  >
                    <span>Generate Learning Roadmap</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5 Year Outlook Simulation */}
        <div className="rounded-2xl glass-panel p-6 space-y-5">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
            <LineChart className="h-5 w-5 text-indigo-400" />
            <span>5-Year Career Simulation</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900 relative">
              <div className="absolute top-4 right-4 text-[10px] font-semibold text-zinc-500">Year 1</div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-indigo-400" />
                <span className="text-lg font-extrabold text-white">{assessment.simulation.year_1.salary}</span>
              </div>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div><span className="font-semibold text-zinc-500">Market Demand:</span> {assessment.simulation.year_1.demand}</div>
                <div><span className="font-semibold text-zinc-500">AI Impact:</span> {assessment.simulation.year_1.ai_impact}</div>
                <div><span className="font-semibold text-zinc-500">Growth Index:</span> {assessment.simulation.year_1.growth}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900 relative">
              <div className="absolute top-4 right-4 text-[10px] font-semibold text-zinc-500">Year 3</div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-indigo-400" />
                <span className="text-lg font-extrabold text-white">{assessment.simulation.year_3.salary}</span>
              </div>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div><span className="font-semibold text-zinc-500">Market Demand:</span> {assessment.simulation.year_3.demand}</div>
                <div><span className="font-semibold text-zinc-500">AI Impact:</span> {assessment.simulation.year_3.ai_impact}</div>
                <div><span className="font-semibold text-zinc-500">Growth Index:</span> {assessment.simulation.year_3.growth}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900 relative">
              <div className="absolute top-4 right-4 text-[10px] font-semibold text-zinc-500">Year 5</div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-5 w-5 text-indigo-400" />
                <span className="text-lg font-extrabold text-white">{assessment.simulation.year_5.salary}</span>
              </div>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div><span className="font-semibold text-zinc-500">Market Demand:</span> {assessment.simulation.year_5.demand}</div>
                <div><span className="font-semibold text-zinc-500">AI Impact:</span> {assessment.simulation.year_5.ai_impact}</div>
                <div><span className="font-semibold text-zinc-500">Growth Index:</span> {assessment.simulation.year_5.growth}</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

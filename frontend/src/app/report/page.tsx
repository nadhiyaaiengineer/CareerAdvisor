"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Printer, 
  Compass, 
  ShieldAlert, 
  Map, 
  Briefcase, 
  FileText, 
  Award,
  Calendar,
  CheckCircle,
  HelpCircle
} from "lucide-react";

export default function ReportPage() {
  const { profile, assessment, roadmap, savedJobs } = useAuth();

  if (!profile || !assessment) {
    return null; // DashboardLayout handles redirecting/error
  }

  const handlePrint = () => {
    window.print();
  };

  const aiRiskScore = assessment.risk_score;
  const careerHealthScore = 100 - aiRiskScore;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        
        {/* Actions header (hidden when printing) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-5 no-print">
          <div>
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block mb-1">Career Intelligence</span>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Career Diagnostics Report</h1>
            <p className="text-sm text-zinc-400">Generate a print-ready PDF containing your complete career resilience assessment.</p>
          </div>
          
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-sm text-white hover:bg-indigo-500 transition-all duration-200 shadow-md shadow-indigo-600/10 shrink-0"
          >
            <Printer className="h-4.5 w-4.5" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Printable Report Layout Container */}
        <div className="print-container space-y-10 bg-zinc-950 p-4 sm:p-8 rounded-2xl border border-zinc-900 shadow-xl max-w-4xl mx-auto text-zinc-300">
          
          {/* Header page 1: Branding and User Context */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-800 pb-6 gap-4">
            <div className="flex items-center gap-2.5">
              <Compass className="h-7 w-7 text-indigo-500" />
              <div className="text-lg font-bold text-white tracking-tight">
                Career<span className="text-indigo-500">Navigator</span>
              </div>
            </div>
            <div className="text-right text-xs text-zinc-500 font-semibold uppercase tracking-wider">
              Confidential Diagnostic Report
            </div>
          </div>

          {/* Title & Metadata */}
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              AI Career Assessment Report
            </h1>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <div>
                <span className="block text-[10px] text-zinc-600">Candidate</span>
                <span className="text-zinc-300 normal-case font-bold">{profile.name}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-600">Current Role</span>
                <span className="text-zinc-300 normal-case font-bold">{profile.current_title}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-600">Country</span>
                <span className="text-zinc-300 normal-case font-bold">{profile.country}</span>
              </div>
              <div>
                <span className="block text-[10px] text-zinc-600">Created Date</span>
                <span className="text-zinc-300 normal-case font-bold">
                  {new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
            </div>
          </div>

          {/* 1. EXECUTIVE SUMMARY */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-2">
              <FileText className="h-4.5 w-4.5 text-indigo-400" />
              <span>1. Executive Summary</span>
            </h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              This intelligence report evaluates the automation vulnerability and future resilience of the 
              <strong> {profile.current_title}</strong> role in the <strong>{profile.industry}</strong> industry.
              Based on the candidate's {profile.years_experience} years of experience and core skills, our AI Agent Orchestrator 
              recommends strategic specialization to counter disruption.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 text-center">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Career Health</span>
                <span className="text-2xl font-extrabold text-white">{careerHealthScore}%</span>
              </div>
              <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 text-center">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">AI Risk Index</span>
                <span className={`text-2xl font-extrabold ${aiRiskScore > 60 ? "text-red-400" : "text-emerald-400"}`}>{aiRiskScore}%</span>
              </div>
              <div className="p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 text-center">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">Growth Index</span>
                <span className="text-2xl font-extrabold text-white">{assessment.growth_potential}</span>
              </div>
            </div>
          </section>

          {/* 2. CURRENT CAREER ANALYSIS & AI RISK */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-2">
              <ShieldAlert className="h-4.5 w-4.5 text-indigo-400" />
              <span>2. Current Career AI Impact Analysis</span>
            </h2>
            
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">Automation Risk Scoping</span>
              <p className="text-xs leading-relaxed text-zinc-400">{assessment.demand_forecast}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <span className="text-xs font-bold text-zinc-500 block mb-2">Automated Tasks</span>
                  <div className="space-y-2">
                    {assessment.tasks_automated.map((t, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-zinc-900 bg-zinc-950 text-xs">
                        <span className="font-semibold text-white block">{t.task}</span>
                        <span className="text-[10px] text-zinc-500 leading-normal block mt-1">{t.impact}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-zinc-500 block mb-2">Resilient Resiliences</span>
                  <div className="space-y-2">
                    {assessment.tasks_valuable.map((t, idx) => (
                      <div key={idx} className="p-3 rounded-lg border border-zinc-900 bg-zinc-950 text-xs">
                        <span className="font-semibold text-white block">{t.task}</span>
                        <span className="text-[10px] text-zinc-500 leading-normal block mt-1">{t.reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Page Break for print */}
          <div className="print-page-break"></div>

          {/* 3. FUTURE RECOMMENDATIONS & SKILL GAP */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-2">
              <Compass className="h-4.5 w-4.5 text-indigo-400" />
              <span>3. Career Transition Recommendations</span>
            </h2>

            <div className="space-y-4">
              {assessment.recommendations.map((role) => (
                <div key={role.title} className="p-4 rounded-xl border border-zinc-900 bg-zinc-950 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-sm font-bold text-white">{role.title}</h3>
                    <div className="text-[10px] font-semibold text-zinc-500">
                      Timeline: {role.timeline} | Difficulty: {role.difficulty}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{role.why_fits}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="font-semibold text-zinc-500 block mb-1">Transferable Skills</span>
                      <span className="text-zinc-400">{role.transferable_skills.join(", ")}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-500 block mb-1">Skills Gap to Close</span>
                      <span className="text-red-400">{role.skills_gap.join(", ")}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. LEARNING ROADMAP */}
          {roadmap && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-2">
                <Map className="h-4.5 w-4.5 text-indigo-400" />
                <span>4. Personalized 6-Month Learning Roadmap</span>
              </h2>

              <div className="space-y-3">
                {roadmap.roadmap.map((m) => (
                  <div key={m.month} className="p-4 rounded-xl border border-zinc-900 bg-zinc-950 text-xs flex gap-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-indigo-950 text-indigo-400 font-bold border border-indigo-900">
                      {m.month}
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="font-bold text-white">{m.focus}</div>
                      <div className="text-zinc-500"><span className="font-semibold text-zinc-400">Topics:</span> {m.topics.join(", ")}</div>
                      <div className="text-zinc-500"><span className="font-semibold text-zinc-400">Project:</span> {m.projects.join(", ")}</div>
                      <div className="text-zinc-500"><span className="font-semibold text-zinc-400">Cert:</span> {m.certifications.join(", ")}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Page Break for print */}
          <div className="print-page-break"></div>

          {/* 5. JOB OPPORTUNITIES & ACTION PLAN */}
          <section className="space-y-5">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-2">
              <Briefcase className="h-4.5 w-4.5 text-indigo-400" />
              <span>5. Job Opportunities & Action Plan</span>
            </h2>

            {/* Saved Jobs in Report */}
            <div>
              <span className="text-xs font-bold text-zinc-500 block mb-2">Selected Job Listings</span>
              {savedJobs.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No job listings saved in feed to attach. Add jobs from Job Intelligence tab.</p>
              ) : (
                <div className="space-y-2">
                  {savedJobs.map((j) => (
                    <div key={j.id} className="p-3 rounded-lg border border-zinc-900 bg-zinc-950/40 text-xs flex justify-between items-center gap-4">
                      <div>
                        <span className="font-semibold text-white">{j.title}</span>
                        <span className="text-[10px] text-zinc-500 block">{j.company} - {j.location}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-indigo-400 border border-indigo-900/30 px-2 py-0.5 rounded uppercase">
                        {j.source}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Plan */}
            <div className="p-5 rounded-xl border border-zinc-900 bg-zinc-950 space-y-4">
              <span className="text-xs font-bold text-white block">Execution Action Plan</span>
              <ul className="space-y-3 text-xs leading-relaxed text-zinc-400">
                <li className="flex gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                  <div>
                    <span className="font-semibold text-zinc-300">Phase 1: Foundation (Month 1-2):</span> Focus 100% on closing foundational skills gap using prompt engineering and core programming scripts.
                  </div>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                  <div>
                    <span className="font-semibold text-zinc-300">Phase 2: Project Building (Month 3-5):</span> Commit weekly to building functional open-source portfolio repositories.
                  </div>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                  <div>
                    <span className="font-semibold text-zinc-300">Phase 3: Placement (Month 6):</span> Optimize LinkedIn profiles with certification tags, target saved jobs, and start mock interviews.
                  </div>
                </li>
              </ul>
            </div>

          </section>

          {/* Footer Branding */}
          <div className="border-t border-zinc-900 pt-6 text-center text-[10px] text-zinc-600 font-semibold uppercase tracking-wider">
            Diagnostic generated by AI Career Future Navigator. Secure your professional path.
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}

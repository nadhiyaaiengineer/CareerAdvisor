"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  CheckCircle, 
  MapPin, 
  FolderPlus, 
  BookOpen, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Compass, 
  ChevronRight,
  TrendingUp,
  FileCheck2
} from "lucide-react";

export default function RoadmapPage() {
  const { roadmap, progress, toggleProgress, assessment } = useAuth();
  const [expandedMonth, setExpandedMonth] = useState<number | null>(1);

  if (!roadmap) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center p-8 text-center min-h-[60vh]">
          <div className="max-w-md p-8 rounded-2xl glass-panel glow-indigo">
            <Compass className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold tracking-tight mb-2">No Roadmap Generated</h2>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              Please go back to the Overview Dashboard and click "Generate Learning Roadmap" on one of your recommended transition paths.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-500 transition-colors shadow-md"
            >
              <span>Go to Dashboard</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Calculate stats
  const totalTopics = roadmap.roadmap.reduce((acc, curr) => acc + curr.topics.length, 0);
  const totalProjects = roadmap.roadmap.reduce((acc, curr) => acc + curr.projects.length, 0);
  const totalCerts = roadmap.roadmap.reduce((acc, curr) => acc + curr.certifications.length, 0);
  const totalItems = totalTopics + totalProjects + totalCerts;
  
  const completedItems = Object.values(progress).filter(Boolean).length;
  const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  const toggleMonth = (monthNum: number) => {
    setExpandedMonth(expandedMonth === monthNum ? null : monthNum);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div>
          <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block mb-1">Target Curriculum</span>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Learning Roadmap</h1>
          <p className="text-sm text-zinc-400">
            A comprehensive 6-month study guide to help you transition into an AI-ready role.
          </p>
        </div>

        {/* Skill Gap Analysis Widget */}
        <div className="rounded-2xl glass-panel p-6 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-zinc-900 pb-3">
            <FileCheck2 className="h-5 w-5 text-indigo-400" />
            <span>Skill Gap Analysis</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">Skills Already Transferable</span>
              <div className="flex flex-wrap gap-1.5 min-h-[50px] p-3 rounded-xl bg-zinc-900/40 border border-zinc-900">
                {roadmap.skills_have.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-950/20 text-emerald-400 border border-emerald-900/20">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">Target Skills to Learn</span>
              <div className="flex flex-wrap gap-1.5 min-h-[50px] p-3 rounded-xl bg-zinc-900/40 border border-zinc-900">
                {roadmap.skills_to_learn.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-950/20 text-indigo-400 border border-indigo-900/20">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-3">Skill Acquisition Priority Order</span>
            <div className="space-y-2">
              {roadmap.priority_order.map((pri, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-950/40 p-2.5 rounded-xl border border-zinc-900">
                  <TrendingUp className="h-4 w-4 text-indigo-500" />
                  <span>{pri}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Progress Metrics */}
        <div className="rounded-2xl glass-panel p-6 space-y-4">
          <div className="flex justify-between items-center text-sm font-semibold">
            <span className="text-zinc-300">Overall Course Progress</span>
            <span className="text-indigo-400">{progressPercent}% Completed</span>
          </div>
          
          <div className="w-full bg-zinc-900 rounded-full h-3 overflow-hidden border border-zinc-800/80">
            <div 
              className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2 text-center text-xs text-zinc-500 font-semibold">
            <div>Completed: {completedItems} / {totalItems} items</div>
            <div>Projects: {totalProjects} built</div>
            <div>Certificates: {totalCerts} available</div>
          </div>
        </div>

        {/* 6 Month Roadmap Accordions */}
        <div className="space-y-4">
          {roadmap.roadmap.map((m) => {
            const isExpanded = expandedMonth === m.month;
            
            // Check progress per month
            const monthItemCount = m.topics.length + m.projects.length + m.certifications.length;
            const completedInMonth = [
              ...m.topics.map(t => `m${m.month}-topic-${t}`),
              ...m.projects.map(p => `m${m.month}-project-${p}`),
              ...m.certifications.map(c => `m${m.month}-cert-${c}`)
            ].filter(id => progress[id]).length;
            
            const isMonthDone = monthItemCount > 0 && completedInMonth === monthItemCount;

            return (
              <div 
                key={m.month} 
                className={`rounded-2xl border transition-all duration-300 ${
                  isExpanded ? "glass-panel border-indigo-500/20" : "bg-zinc-900/30 border-zinc-800/80"
                }`}
              >
                {/* Header Accordion Clickable */}
                <button
                  onClick={() => toggleMonth(m.month)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold border ${
                      isMonthDone 
                        ? "bg-emerald-600 border-emerald-600 text-white" 
                        : isExpanded 
                          ? "bg-indigo-950/40 border-indigo-500/30 text-indigo-400" 
                          : "bg-zinc-900 border-zinc-800 text-zinc-400"
                    }`}>
                      {m.month}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-white block">{m.focus}</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">Month {m.month} Curriculum</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-xs font-semibold text-zinc-500">
                      {completedInMonth} / {monthItemCount} steps completed
                    </span>
                    {isExpanded ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
                  </div>
                </button>

                {/* Collapsible Body */}
                {isExpanded && (
                  <div className="p-5 border-t border-zinc-900 space-y-6 animate-slide-down">
                    
                    {/* Topics Checkbox List */}
                    <div>
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                        <Layers className="h-4 w-4 text-indigo-400" />
                        <span>Core Topics to Learn</span>
                      </span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {m.topics.map((topic) => {
                          const topicId = `m${m.month}-topic-${topic}`;
                          const isDone = !!progress[topicId];
                          
                          return (
                            <label 
                              key={topic} 
                              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer select-none transition-colors ${
                                isDone 
                                  ? "bg-zinc-900/60 border-indigo-500/10 text-zinc-400" 
                                  : "bg-zinc-950/40 border-zinc-900 text-zinc-300 hover:bg-zinc-900/30"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => toggleProgress(topicId)}
                                className="h-4.5 w-4.5 rounded border-zinc-800 text-indigo-600 bg-zinc-900 focus:ring-indigo-500 mt-0.5 shrink-0"
                              />
                              <span className="text-xs leading-relaxed font-medium">{topic}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Resources */}
                    {m.resources && m.resources.length > 0 && (
                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                          <BookOpen className="h-4 w-4 text-indigo-400" />
                          <span>Recommended Learning Resources</span>
                        </span>
                        
                        <div className="space-y-2">
                          {m.resources.map((res, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/20 border border-zinc-900 gap-4">
                              <span className="text-xs font-semibold text-zinc-300 truncate">{res.title}</span>
                              <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold text-indigo-400 hover:text-indigo-300 shrink-0 inline-flex items-center gap-1 hover:underline"
                              >
                                <span>Go to Course</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Projects & Certifications */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Projects to Build */}
                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                          <FolderPlus className="h-4 w-4 text-indigo-400" />
                          <span>Monthly Hands-On Projects</span>
                        </span>
                        
                        <div className="space-y-2">
                          {m.projects.map((proj) => {
                            const projId = `m${m.month}-project-${proj}`;
                            const isDone = !!progress[projId];
                            
                            return (
                              <label 
                                key={proj} 
                                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                                  isDone 
                                    ? "bg-zinc-900/60 border-indigo-500/10 text-zinc-500" 
                                    : "bg-zinc-950/40 border-zinc-900 text-zinc-300 hover:bg-zinc-900/30"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={() => toggleProgress(projId)}
                                  className="h-4.5 w-4.5 rounded border-zinc-800 text-indigo-600 bg-zinc-900 focus:ring-indigo-500 mt-0.5 shrink-0"
                                />
                                <div className="text-xs leading-relaxed font-semibold">{proj}</div>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      {/* Certifications */}
                      <div>
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                          <Award className="h-4 w-4 text-indigo-400" />
                          <span>Recommended Certifications</span>
                        </span>
                        
                        <div className="space-y-2">
                          {m.certifications.map((cert) => {
                            const certId = `m${m.month}-cert-${cert}`;
                            const isDone = !!progress[certId];
                            
                            return (
                              <label 
                                key={cert} 
                                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                                  isDone 
                                    ? "bg-zinc-900/60 border-indigo-500/10 text-zinc-500" 
                                    : "bg-zinc-950/40 border-zinc-900 text-zinc-300 hover:bg-zinc-900/30"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={() => toggleProgress(certId)}
                                  className="h-4.5 w-4.5 rounded border-zinc-800 text-indigo-600 bg-zinc-900 focus:ring-indigo-500 mt-0.5 shrink-0"
                                />
                                <div className="text-xs leading-relaxed font-semibold">{cert}</div>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </DashboardLayout>
  );
}

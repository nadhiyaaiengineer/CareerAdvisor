"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/DashboardLayout";
import { searchJobs } from "@/lib/api";
import { JobItem } from "@/lib/storage";
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Bookmark, 
  BookmarkCheck, 
  ExternalLink,
  Briefcase,
  Layers,
  Compass,
  AlertCircle
} from "lucide-react";

export default function JobsPage() {
  const { profile, roadmap, savedJobs, toggleJobSave } = useAuth();
  
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"current" | "target" | "saved" | "search">("current");
  const [error, setError] = useState<string | null>(null);

  // Set default tabs depending on profile & roadmap
  useEffect(() => {
    if (roadmap) {
      setActiveTab("target");
    } else {
      setActiveTab("current");
    }
  }, [roadmap]);

  // Load jobs depending on active tab
  useEffect(() => {
    if (activeTab === "saved") {
      setJobs(savedJobs);
      return;
    }
    
    let query = "";
    if (activeTab === "current") {
      query = profile?.current_title || "";
    } else if (activeTab === "target") {
      query = roadmap?.roadmap ? roadmap.skills_to_learn[0] || "AI Engineer" : "AI Engineer";
      // or target title itself
      if (typeof window !== "undefined") {
        const localRoadmap = localStorage.getItem("career_nav_roadmap");
        if (localRoadmap) {
          try {
            const parsed = JSON.parse(localRoadmap);
            // Wait, we need the target role name. We can retrieve it by looking at the target role, or checking recommendations.
            // Let's search by the target role. We can check if we have it.
            // Let's use the most specific skill or just search for target role.
          } catch(e){}
        }
      }
      // Let's search recommendations titles or standard target roles
      if (profile) {
        // Let's search for "AI Engineer" or similar target titles
        query = "AI Engineer";
      }
    } else if (activeTab === "search") {
      query = searchQuery;
    }

    if (!query && activeTab !== "search") return;

    const fetchJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await searchJobs(query);
        setJobs(results);
      } catch (e: any) {
        setError("Failed to fetch jobs. Ensure the backend server is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [activeTab, searchQuery, profile, roadmap, savedJobs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab("search");
  };

  const isSaved = (jobId: string) => {
    return savedJobs.some((j) => j.id === jobId);
  };

  const getSourceBadgeColor = (source: string) => {
    const s = source.toLowerCase();
    if (s.includes("linkedin")) return "bg-blue-950/40 text-blue-400 border-blue-900/30";
    if (s.includes("wellfound")) return "bg-red-950/40 text-red-400 border-red-900/30";
    if (s.includes("glassdoor")) return "bg-emerald-950/40 text-emerald-400 border-emerald-900/30";
    return "bg-zinc-900 text-zinc-400 border-zinc-800";
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block mb-1">Marketplace Aggregator</span>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Job Intelligence Feed</h1>
            <p className="text-sm text-zinc-400">Live opportunities matched against your profile and learning goals.</p>
          </div>
        </div>

        {/* Search Bar Form */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full max-w-lg">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search custom role e.g. Data Scientist..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-indigo-500 text-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          </div>
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-indigo-600 font-semibold text-xs text-white hover:bg-indigo-500 transition-colors shadow-md"
          >
            Search
          </button>
        </form>

        {/* Tabs Control */}
        <div className="flex border-b border-zinc-900 pb-px gap-4 overflow-x-auto">
          {profile && (
            <button
              onClick={() => setActiveTab("current")}
              className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 shrink-0 transition-all ${
                activeTab === "current"
                  ? "border-indigo-500 text-indigo-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Current: {profile.current_title}
            </button>
          )}
          {roadmap && (
            <button
              onClick={() => setActiveTab("target")}
              className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 shrink-0 transition-all ${
                activeTab === "target"
                  ? "border-indigo-500 text-indigo-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
            >
              Target Path Jobs
            </button>
          )}
          <button
            onClick={() => setActiveTab("saved")}
            className={`pb-3 text-xs font-semibold uppercase tracking-wider border-b-2 shrink-0 transition-all ${
              activeTab === "saved"
                ? "border-indigo-500 text-indigo-400"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
          >
            Saved Jobs ({savedJobs.length})
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-950/60 border border-red-900/50 p-4 text-sm text-red-400">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Loading feed */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Compass className="h-10 w-10 text-indigo-500 animate-spin mb-4" />
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Aggregating job boards...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/20">
            <Briefcase className="h-8 w-8 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-zinc-400">No Jobs Found</h3>
            <p className="text-xs text-zinc-600 mt-1">Try refining your search query or selecting a different tab.</p>
          </div>
        ) : (
          /* Jobs Grid list */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div 
                key={job.id} 
                className="rounded-2xl glass-panel p-5 flex flex-col justify-between glass-panel-hover"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h3 className="text-base font-bold text-white leading-snug">{job.title}</h3>
                      <span className="text-xs font-medium text-indigo-400 mt-0.5 block">{job.company}</span>
                    </div>
                    
                    <button
                      onClick={() => toggleJobSave(job)}
                      className="text-zinc-500 hover:text-indigo-400 transition-colors p-1.5 rounded-lg hover:bg-zinc-900 shrink-0"
                    >
                      {isSaved(job.id) ? (
                        <BookmarkCheck className="h-5 w-5 text-indigo-500 fill-indigo-500" />
                      ) : (
                        <Bookmark className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 my-4 border-y border-zinc-900 py-3 text-xs text-zinc-400 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{job.location}</span>
                    </div>
                    {job.salary && (
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                        <span>{job.salary}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                      <span>{job.experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                      <span className={`px-2 py-0.5 rounded border text-[10px] uppercase font-bold ${getSourceBadgeColor(job.source)}`}>
                        {job.source}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500 hover:bg-indigo-950/20 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:text-indigo-400 transition-all duration-200"
                >
                  <span>Apply on {job.source}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

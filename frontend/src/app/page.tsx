"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import { 
  Compass, 
  ShieldAlert, 
  Map, 
  Briefcase, 
  LineChart, 
  FileCheck2,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  const features = [
    {
      title: "AI Impact Analyzer",
      description: "Analyze the exact automation risk of your current job title and responsibilities.",
      icon: ShieldAlert,
      color: "text-red-400"
    },
    {
      title: "Career Transition Pathing",
      description: "Get 3-5 personalized future career paths mapped to your transferable skills.",
      icon: Compass,
      color: "text-indigo-400"
    },
    {
      title: "Personalized Learning Roadmaps",
      description: "Access a detailed 6-month timeline with projects, resources, and certifications.",
      icon: Map,
      color: "text-emerald-400"
    },
    {
      title: "Job Market Intelligence",
      description: "Find real jobs aggregated from LinkedIn, Glassdoor, and Indeed matched to your target role.",
      icon: Briefcase,
      color: "text-cyan-400"
    },
    {
      title: "Skill Gap & Priority Scoping",
      description: "Visually compare your current skills against your future target requirements.",
      icon: FileCheck2,
      color: "text-amber-400"
    },
    {
      title: "5-Year Career Simulator",
      description: "Simulate your salary growth, job market demand, and AI disruption level over 1, 3, and 5 years.",
      icon: LineChart,
      color: "text-purple-400"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-32">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-[120px]"></div>
        <div className="absolute top-1/3 left-1/3 -z-10 h-96 w-96 rounded-full bg-cyan-600/10 blur-[150px]"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs font-semibold text-zinc-400 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            Navigate the Generative AI Revolution
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-4xl mx-auto bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-none">
            Secure Your Professional Future in the Age of AI
          </h1>
          
          <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Understand how AI automation affects your current job, analyze your skill gaps, and get personalized 6-month learning roadmaps to transition into high-growth roles.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={user?.isLoggedIn ? "/dashboard" : "/login?tab=register"}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg hover:bg-indigo-500 shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all duration-200"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
            <Link
              href="#features"
              className="w-full sm:w-auto flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/40 px-6 py-3.5 font-semibold text-zinc-300 hover:bg-zinc-900 hover:text-white transition-all duration-200"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="py-20 bg-zinc-900/20 border-t border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Complete AI Career Suite</h2>
            <p className="mt-4 text-zinc-400">
              Our 7 specialized AI agents analyze your profile to give actionable, data-backed career paths and roadmap solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="rounded-2xl glass-panel p-6 glass-panel-hover flex flex-col justify-between"
                >
                  <div>
                    <div className={`p-3 rounded-xl bg-zinc-900 border border-zinc-800 w-fit ${feature.color} mb-5`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-400">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 py-8 no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-xs">
          <div>© 2026 AI Career Future Navigator. Built with Advanced Agentic AI.</div>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-zinc-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

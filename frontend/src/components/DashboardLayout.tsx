"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Navbar from "./Navbar";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Map, 
  Briefcase, 
  FileText,
  Compass,
  ArrowRight
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user?.isLoggedIn) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // If loading or not logged in, show loading screen
  if (loading || !user?.isLoggedIn) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
        <div className="relative flex items-center justify-center h-20 w-20">
          <div className="absolute animate-ping h-8 w-8 rounded-full bg-indigo-500 opacity-75"></div>
          <Compass className="h-10 w-10 text-indigo-500 animate-spin" />
        </div>
        <p className="mt-4 text-sm font-medium text-zinc-400">Loading career insights...</p>
      </div>
    );
  }

  // If logged in but no profile complete, force assessment unless already on /assessment
  const needsAssessment = !profile;
  const isAssessmentPage = pathname === "/assessment";

  if (needsAssessment && !isAssessmentPage) {
    return (
      <div className="flex min-h-screen flex-col bg-zinc-950">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 rounded-2xl glass-panel glow-indigo text-zinc-100">
            <ClipboardList className="h-12 w-12 text-indigo-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold tracking-tight mb-2">Complete Assessment</h2>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
              Before accessing the dashboard, roadmap, or job matches, you must complete your Career Assessment Interview.
            </p>
            <button
              onClick={() => router.push("/assessment")}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all duration-200"
            >
              <span>Start Assessment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </main>
      </div>
    );
  }

  const menuItems = [
    { name: "Overview Dashboard", href: "/dashboard", icon: LayoutDashboard, disabled: needsAssessment },
    { name: "Career Assessment", href: "/assessment", icon: ClipboardList, disabled: false },
    { name: "Learning Roadmap", href: "/roadmap", icon: Map, disabled: needsAssessment },
    { name: "Job Intelligence", href: "/jobs", icon: Briefcase, disabled: needsAssessment },
    { name: "Diagnostic Report", href: "/report", icon: FileText, disabled: needsAssessment },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950">
      <Navbar />
      <div className="flex flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8">
        {/* Sidebar Nav */}
        <aside className="hidden md:block w-64 shrink-0 no-print">
          <nav className="flex flex-col gap-1.5 p-4 rounded-2xl glass-panel sticky top-24">
            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 mb-2">Navigation</div>
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              if (item.disabled) {
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-600 cursor-not-allowed text-sm font-medium"
                    title="Complete assessment to unlock"
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </div>
                );
              }
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          {/* Mobile Bottom/Top Navigation Helper */}
          <div className="md:hidden flex overflow-x-auto gap-2 pb-4 mb-4 border-b border-zinc-800 no-print">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              if (item.disabled) return null;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2 shrink-0 rounded-xl text-xs font-semibold transition-all ${
                    isActive 
                      ? "bg-indigo-600 text-white" 
                      : "bg-zinc-900 text-zinc-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name.split(" ")[0]}</span>
                </Link>
              );
            })}
          </div>

          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

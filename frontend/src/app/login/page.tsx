"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import { Compass, AlertCircle, Eye, EyeOff } from "lucide-react";

// Inner Content Component to safely useSearchParams inside Suspense
function LoginContent() {
  const { login, register, loginWithGoogle, user, profile, error, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab === "register") {
      setIsRegister(true);
    } else {
      setIsRegister(false);
    }
  }, [searchParams]);

  useEffect(() => {
    // If user is already logged in, redirect to dashboard or assessment
    if (user?.isLoggedIn) {
      if (profile) {
        router.push("/dashboard");
      } else {
        router.push("/assessment");
      }
    }
  }, [user, profile, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    
    if (!email || !password || (isRegister && !name)) {
      setValidationError("Please fill out all fields");
      return;
    }
    
    if (password.length < 6) {
      setValidationError("Password must be at least 6 characters");
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        const ok = await register(email, password, name);
        if (ok) router.push("/assessment");
      } else {
        const ok = await login(email, password);
        if (ok) {
          router.push(profile ? "/dashboard" : "/assessment");
        }
      }
    } catch (e) {
      // Error is already set in context
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setValidationError(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
      // Router redirection is handled in useEffect
    } catch (e) {
      // Error handled in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl glass-panel glow-indigo">
      <div className="text-center mb-8">
        <Compass className="h-10 w-10 text-indigo-500 mx-auto mb-2" />
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {isRegister ? "Create your account" : "Sign in to your account"}
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          {isRegister ? "Already have an account? " : "New to CareerNavigator? "}
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setValidationError(null);
            }}
            className="text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            {isRegister ? "Sign In" : "Register Free"}
          </button>
        </p>
      </div>

      {(error || validationError) && (
        <div className="flex items-center gap-2 rounded-xl bg-red-950/60 border border-red-900/50 p-4 text-sm text-red-400 mb-6">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{validationError || error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-500 transition-all duration-200 shadow-md shadow-indigo-600/20 mt-4 disabled:opacity-50"
        >
          {submitting ? "Processing..." : isRegister ? "Sign Up" : "Sign In"}
        </button>
      </form>

      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-800"></div>
        </div>
        <span className="relative bg-zinc-950 px-3 text-xs text-zinc-500 uppercase tracking-widest">
          Or Continue With
        </span>
      </div>

      <button
        onClick={handleGoogleLogin}
        disabled={submitting}
        className="w-full flex items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 font-semibold text-zinc-300 hover:bg-zinc-900 hover:text-white transition-all duration-200 disabled:opacity-50"
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        <span>Continue with Google</span>
      </button>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-6">
        <Suspense fallback={
          <div className="text-center text-zinc-400 text-sm">
            Loading...
          </div>
        }>
          <LoginContent />
        </Suspense>
      </main>
    </div>
  );
}

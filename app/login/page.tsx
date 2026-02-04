"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Mail,
  Lock,
  LogIn,
  CheckCircle,
  Loader2,
  Leaf,
  Sparkles,
  Shield,
  Zap,
  TreeDeciduous,
} from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setSuccessMessage("Account created successfully! Please sign in.");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Login failed. Please try again.");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Unexpected error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 shadow-lg shadow-emerald-500/20">
          <Leaf className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Sign in to your Terravive workspace
        </p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 backdrop-blur-sm">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="text-sm font-medium text-emerald-300">{successMessage}</p>
        </div>
      )}

      {/* Form Card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Email Address
            </label>
            <div
              className={`group flex items-center gap-3 rounded-xl border bg-slate-800/50 px-4 py-3 transition-all duration-200 ${
                focusedField === "email"
                  ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                  : "border-slate-700 hover:border-slate-600"
              }`}
            >
              <Mail
                className={`h-5 w-5 transition-colors ${
                  focusedField === "email" ? "text-[var(--terravive-green)]" : "text-slate-500"
                }`}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Password
            </label>
            <div
              className={`group flex items-center gap-3 rounded-xl border bg-slate-800/50 px-4 py-3 transition-all duration-200 ${
                focusedField === "password"
                  ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                  : "border-slate-700 hover:border-slate-600"
              }`}
            >
              <Lock
                className={`h-5 w-5 transition-colors ${
                  focusedField === "password" ? "text-[var(--terravive-green)]" : "text-slate-500"
                }`}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
                className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="Enter your password"
                required
                minLength={8}
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[var(--terravive-green)] to-emerald-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-[var(--terravive-green)] opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative flex items-center gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {loading ? "Signing in..." : "Sign in"}
            </span>
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
          <span className="text-xs text-slate-500">or</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/signup")}
            className="font-semibold text-[var(--terravive-green)] transition-colors hover:text-emerald-400"
          >
            Create one now
          </button>
        </p>
      </div>
    </div>
  );
}

function LoginFallback() {
  return (
    <div className="flex h-full w-full max-w-md items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[var(--terravive-green)]" />
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    </div>
  );
}

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Design",
    description: "Intelligent recommendations for ecological landscapes",
  },
  {
    icon: Shield,
    title: "Science-Backed",
    description: "Built on peer-reviewed ecological research",
  },
  {
    icon: Zap,
    title: "Rapid Analysis",
    description: "Get instant insights on plant compatibility",
  },
  {
    icon: TreeDeciduous,
    title: "Native First",
    description: "Prioritize native species for ecosystem health",
  },
];

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Left Panel - Branding */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-[var(--terravive-green)]/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-600/5 blur-2xl" />
        </div>

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Content */}
        <div className="relative flex h-full flex-col justify-between p-12">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--terravive-green)]/20">
              <Leaf className="h-5 w-5 text-[var(--terravive-green)]" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Terravive</span>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold leading-tight text-white">
                Ecological Intelligence
                <br />
                <span className="bg-gradient-to-r from-[var(--terravive-green)] to-emerald-400 bg-clip-text text-transparent">
                  for Living Systems
                </span>
              </h2>
              <p className="mt-4 max-w-md text-lg text-slate-400">
                Design regenerative landscapes with AI-powered plant guilds, carbon tracking, and expert ecological guidance.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-slate-800/50 bg-slate-900/30 p-4 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:bg-slate-900/50"
                >
                  <feature.icon className="mb-2 h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-xs text-slate-600">
            Feeding All Life &bull; Accelerating restoration and protection of living systems
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <Suspense fallback={<LoginFallback />}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}


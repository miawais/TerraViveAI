"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  Lock,
  UserPlus,
  Loader2,
  Leaf,
  User,
  Check,
  Globe,
  BarChart3,
  Users,
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Signup failed. Please try again.");
        setLoading(false);
        return;
      }
      router.push("/login?registered=true");
    } catch (err) {
      console.error(err);
      setError("Unexpected error. Please try again.");
      setLoading(false);
    }
  };

  const passwordStrength = password.length >= 12 ? "strong" : password.length >= 8 ? "good" : "weak";

  const benefits = [
    { icon: Globe, text: "Access to 500+ native plant species" },
    { icon: BarChart3, text: "Carbon sequestration tracking" },
    { icon: Users, text: "AI-powered ecological oracles" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Left Panel - Branding */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-900" />

        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[var(--terravive-green)]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        {/* Decorative Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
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
                Join the
                <br />
                <span className="bg-gradient-to-r from-[var(--terravive-green)] to-emerald-400 bg-clip-text text-transparent">
                  Regenerative Movement
                </span>
              </h2>
              <p className="mt-4 max-w-md text-lg text-slate-400">
                Create your free account and start designing landscapes that restore ecosystems and sequester carbon.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                What you&apos;ll get
              </p>
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                    <benefit.icon className="h-5 w-5 text-[var(--terravive-green)]" />
                  </div>
                  <span className="text-sm text-slate-300">{benefit.text}</span>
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

      {/* Right Panel - Signup Form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 shadow-lg shadow-emerald-500/20">
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Create your account</h1>
            <p className="mt-2 text-sm text-slate-400">
              Start your ecological design journey today
            </p>
          </div>

          {/* Form Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Full Name <span className="font-normal text-slate-600">(optional)</span>
                </label>
                <div
                  className={`group flex items-center gap-3 rounded-xl border bg-slate-800/50 px-4 py-3 transition-all duration-200 ${
                    focusedField === "name"
                      ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                      : "border-slate-700 hover:border-slate-600"
                  }`}
                >
                  <User
                    className={`h-5 w-5 transition-colors ${
                      focusedField === "name" ? "text-[var(--terravive-green)]" : "text-slate-500"
                    }`}
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                    placeholder="John Doe"
                  />
                </div>
              </div>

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
                    placeholder="At least 8 characters"
                    required
                    minLength={8}
                  />
                </div>
                {/* Password Strength Indicator */}
                {password.length > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex flex-1 gap-1">
                      <div
                        className={`h-1 flex-1 rounded-full ${
                          password.length >= 8 ? "bg-[var(--terravive-green)]" : "bg-slate-700"
                        }`}
                      />
                      <div
                        className={`h-1 flex-1 rounded-full ${
                          password.length >= 10 ? "bg-[var(--terravive-green)]" : "bg-slate-700"
                        }`}
                      />
                      <div
                        className={`h-1 flex-1 rounded-full ${
                          password.length >= 12 ? "bg-[var(--terravive-green)]" : "bg-slate-700"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-xs ${
                        passwordStrength === "strong"
                          ? "text-[var(--terravive-green)]"
                          : passwordStrength === "good"
                          ? "text-yellow-500"
                          : "text-slate-500"
                      }`}
                    >
                      {passwordStrength === "strong"
                        ? "Strong"
                        : passwordStrength === "good"
                        ? "Good"
                        : "Weak"}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Confirm Password
                </label>
                <div
                  className={`group flex items-center gap-3 rounded-xl border bg-slate-800/50 px-4 py-3 transition-all duration-200 ${
                    focusedField === "confirm"
                      ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                      : "border-slate-700 hover:border-slate-600"
                  }`}
                >
                  <Lock
                    className={`h-5 w-5 transition-colors ${
                      focusedField === "confirm" ? "text-[var(--terravive-green)]" : "text-slate-500"
                    }`}
                  />
                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    onFocus={() => setFocusedField("confirm")}
                    onBlur={() => setFocusedField(null)}
                    className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                    placeholder="Repeat your password"
                    required
                    minLength={8}
                  />
                  {confirm.length > 0 && password === confirm && (
                    <Check className="h-5 w-5 text-[var(--terravive-green)]" />
                  )}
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
                    <UserPlus className="h-4 w-4" />
                  )}
                  {loading ? "Creating account..." : "Create account"}
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
              <span className="text-xs text-slate-500">or</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>

            {/* Sign In Link */}
            <p className="text-center text-sm text-slate-400">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="font-semibold text-[var(--terravive-green)] transition-colors hover:text-emerald-400"
              >
                Sign in
              </button>
            </p>
          </div>

          {/* Terms */}
          <p className="mt-6 text-center text-xs text-slate-600">
            By creating an account, you agree to our{" "}
            <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Terms of Service</span>
            {" "}and{" "}
            <span className="text-slate-500 hover:text-slate-400 cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}


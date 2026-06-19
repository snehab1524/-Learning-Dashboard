"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useProfile } from "@/components/context/ProfileContext";
import { Sparkles, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function SignupPage() {
  const { login, updateProfile } = useProfile();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    setLoading(true);

    // Mock network lag
    setTimeout(() => {
      login(email);
      updateProfile(name, 1); // Set entered name, start with 1 day streak
      setLoading(false);
      router.replace("/dashboard");
    }, 1000);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#08090c] px-4 py-12 text-white overflow-hidden">
      {/* Background Glows */}
      <div className="absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full bg-[var(--accent-primary)]/5 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-[var(--accent-secondary)]/5 blur-[100px] pointer-events-none" />

      {/* Floating Back Button */}
      <Link
        href="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full border border-white/[0.04] bg-white/[0.01] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-white hover:bg-white/[0.03] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="w-full max-w-md">
        {/* Logo and Greeting */}
        <div className="mb-8 text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl overflow-hidden shadow-md shadow-[var(--accent-primary)]/10">
            <img
              src="https://img.magnific.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg?semt=ais_hybrid&w=740&q=80"
              alt="AI4Education logo"
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-black uppercase tracking-widest text-white mt-4">
            CREATE ACCOUNT
          </h2>
          <p className="text-xs text-[var(--text-muted)] font-medium">
            Join AI4Education to build and track your learning paths
          </p>
        </div>

        {/* Glassmorphic Card */}
        <div className="rounded-3xl border border-white/[0.04] bg-[#0f111a]/70 backdrop-blur-xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-3 text-xs font-medium text-rose-400">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Sneha Dev"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="sneha@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] py-3 pl-4 pr-11 text-sm text-white placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-[var(--text-muted)] hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-[var(--accent-primary)]/10 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all mt-2"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          {/* Quick links */}
          <div className="mt-6 text-center text-xs text-[var(--text-muted)] font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-[var(--accent-secondary)] hover:underline">
              Log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

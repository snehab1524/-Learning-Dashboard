"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  Flame,
  Award,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Cpu,
  Database,
  Lock,
  ChevronDown,
  CheckCircle,
  Clock,
  Terminal,
  Calendar,
  Activity,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type SubjectType = "cs" | "math" | "design";

export default function DeveloperPortfolioLanding() {
  const [activeSubject, setActiveSubject] = useState<SubjectType>("cs");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const [miniTab, setMiniTab] = useState<"trends" | "grid">("trends");
  const [miniMounted, setMiniMounted] = useState(false);

  useEffect(() => {
    setMiniMounted(true);
  }, []);

  const miniActivity = useMemo(() => {
    if (!miniMounted) {
      return Array.from({ length: 91 }, (_, i) => ({
        date: `placeholder-${i}`,
        count: 0,
      }));
    }
    const data = [];
    const today = new Date();
    const seedCounts = [
      0, 2, 1, 0, 3, 0, 4, 1, 0, 2, 0, 0, 1, 3, 2, 0, 4, 1, 2, 0, 0, 1, 2, 3, 0, 4, 1, 0, 2, 0,
      1, 0, 3, 0, 4, 1, 0, 2, 0, 0, 1, 3, 2, 0, 4, 1, 2, 0, 0, 1, 2, 3, 0, 4, 1, 0, 2, 0, 1, 0,
      3, 0, 4, 1, 0, 2, 0, 0, 1, 3, 2, 0, 4, 1, 2, 0, 0, 1, 2, 3, 0, 4, 1, 0, 2, 0, 1, 0, 3, 4, 2
    ];
    for (let i = 90; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split("T")[0],
        count: seedCounts[i % seedCounts.length],
      });
    }
    return data;
  }, [miniMounted]);

  const miniTotalSessions = useMemo(() => {
    return miniActivity.reduce((sum, d) => sum + d.count, 0);
  }, [miniActivity]);

  const miniChartPoints = useMemo(() => {
    if (!miniMounted) return [];
    const interval = 9;
    const points: number[] = [];
    for (let i = 0; i < 90; i += interval) {
      const chunk = miniActivity.slice(i, i + interval);
      const sum = chunk.reduce((s, c) => s + c.count, 0);
      points.push(sum);
    }
    return points;
  }, [miniActivity, miniMounted]);

  const miniWidth = 300;
  const miniHeight = 85;
  const miniPadding = 10;

  const miniSvgPath = useMemo(() => {
    if (miniChartPoints.length === 0) return "";
    const maxVal = Math.max(...miniChartPoints, 5);
    const stepX = (miniWidth - miniPadding * 2) / (miniChartPoints.length - 1);
    
    return miniChartPoints.reduce((path, val, idx) => {
      const x = miniPadding + idx * stepX;
      const y = miniHeight - miniPadding - (val / maxVal) * (miniHeight - miniPadding * 2);
      return path + `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    }, "");
  }, [miniChartPoints]);

  const miniSvgAreaPath = useMemo(() => {
    if (miniChartPoints.length === 0) return "";
    const maxVal = Math.max(...miniChartPoints, 5);
    const stepX = (miniWidth - miniPadding * 2) / (miniChartPoints.length - 1);
    
    let path = miniSvgPath;
    if (path) {
      const lastX = miniPadding + (miniChartPoints.length - 1) * stepX;
      const bottomY = miniHeight - miniPadding;
      path += ` L ${lastX} ${bottomY} L ${miniPadding} ${bottomY} Z`;
    }
    return path;
  }, [miniChartPoints, miniSvgPath]);

  function miniIntensityClass(count: number) {
    if (count === 0) return "bg-white/[0.03] hover:bg-white/[0.08]";
    if (count === 1) return "bg-[var(--accent-primary)]/20 hover:bg-[var(--accent-primary)]/30";
    if (count === 2) return "bg-[var(--accent-primary)]/45 hover:bg-[var(--accent-primary)]/55";
    if (count === 3) return "bg-[var(--accent-primary)]/70 hover:bg-[var(--accent-primary)]/80";
    return "bg-[var(--accent-primary)] hover:brightness-110";
  }

  const subjectData = {
    cs: {
      title: "Computer Science",
      metric: "78% Concept Mastery",
      milestone: "Next: Data Structures & Algorithms",
      points: [50, 80, 45, 95, 60, 110, 85, 120],
      accent: "var(--accent-primary)",
      timeline: "Est. Mastery: 18 Days",
    },
    math: {
      title: "Advanced Calculus",
      metric: "92% Concept Mastery",
      milestone: "Next: Vector Space Derivatives",
      points: [30, 45, 70, 60, 90, 85, 110, 140],
      accent: "var(--accent-secondary)",
      timeline: "Est. Mastery: 12 Days",
    },
    design: {
      title: "UI/UX Engineering",
      metric: "64% Concept Mastery",
      milestone: "Next: Typography & Grid Systems",
      points: [40, 50, 85, 70, 75, 95, 125, 115],
      accent: "#ec4899",
      timeline: "Est. Mastery: 22 Days",
    },
  };

  const currentSubject = subjectData[activeSubject];

  const faqs = [
    {
      q: "What technologies power this website?",
      a: "This dashboard is built using modern, fast web technologies including React, Next.js, and Tailwind CSS. We use Supabase to securely save your learning progress and Framer Motion for smooth animations.",
    },
    {
      q: "How does course tracking stay updated?",
      a: "When you add, edit, or remove courses, the updates are instantly displayed on your screen first, then securely saved in the background. This ensures a fast experience without any loading delays.",
    },
    {
      q: "Will my progress be saved if I close the app?",
      a: "Yes! Your user profile name and daily study streak are automatically saved to your browser's local memory, so your progress is preserved whenever you return.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090c] text-white selection:bg-[var(--accent-primary)] selection:text-white overflow-x-hidden font-sans">
      {/* Background neon ambient mesh */}
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[var(--accent-primary)]/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[300px] right-1/4 h-[650px] w-[650px] rounded-full bg-[var(--accent-secondary)]/5 blur-[140px] pointer-events-none" />

      {/* Header / Nav */}
      <header className="sticky top-0 z-50 border-b border-white/[0.04] bg-[#08090c]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg overflow-hidden shadow-lg shadow-[var(--accent-primary)]/10 transition-transform group-hover:scale-105">
              <img
                src="https://img.magnific.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg?semt=ais_hybrid&w=740&q=80"
                alt="AI4Education logo"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-sm font-black uppercase tracking-widest text-white group-hover:text-[var(--accent-primary)] transition-colors">
              AI4Education
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] md:flex">
            <a href="#tech-stack" className="hover:text-white transition-colors">Tech Stack</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#faq" className="hover:text-white transition-colors">Architecture</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-white transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-[var(--accent-primary)]/20 transition-all hover:scale-[1.03]"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Hero Left Content */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.02] border border-white/[0.05] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              <Terminal className="h-3.5 w-3.5" />
              Developer Portfolio Project
            </div>
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl leading-[0.9]">
              AI4<span className="bg-gradient-to-r from-[var(--accent-primary)] via-[#d946ef] to-[var(--accent-secondary)] bg-clip-text text-transparent">Education</span>
            </h1>
            <p className="text-sm text-[var(--text-secondary)] max-w-lg leading-relaxed font-medium">
              A bespoke student workspace application built to demonstrate state management, database CRUD operations, and responsive web design. Features glassmorphism components and custom SVG charts.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-xl shadow-[var(--accent-primary)]/20 transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                Launch Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-white/[0.08] bg-white/[0.01] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/[0.04] hover:border-white/[0.15]"
              >
                Sandbox Login
              </Link>
            </div>
          </div>

          {/* Hero Right: Interactive Dashboard Widget */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-primary)]/10 to-[var(--accent-secondary)]/10 rounded-3xl blur-2xl pointer-events-none" />
            <div className="relative rounded-3xl border border-white/[0.06] bg-[#0f111a]/70 backdrop-blur-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.04] pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Subject Path previewer</span>
              </div>

              {/* Subject Tabs */}
              <div className="flex items-center gap-2 mb-6 bg-white/[0.02] border border-white/[0.04] p-1 rounded-xl">
                {(["cs", "math", "design"] as SubjectType[]).map((subj) => (
                  <button
                    key={subj}
                    onClick={() => setActiveSubject(subj)}
                    className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all ${
                      activeSubject === subj
                        ? "bg-white/[0.04] text-white border border-white/[0.06] shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-white"
                    }`}
                  >
                    {subjectData[subj].title.split(" ")[0]}
                  </button>
                ))}
              </div>

              {/* Stats Grid inside Mockup */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-xl border border-white/[0.03] bg-white/[0.01] p-3">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Current Mastery</span>
                  <span className="block text-sm font-black mt-1 text-white">{currentSubject.metric}</span>
                </div>
                <div className="rounded-xl border border-white/[0.03] bg-white/[0.01] p-3">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Timeline</span>
                  <span className="block text-sm font-black mt-1 text-emerald-400">{currentSubject.timeline}</span>
                </div>
              </div>

              {/* Dynamic Waveform SVG */}
              <div className="h-[120px] w-full relative">
                <AnimatePresence mode="wait">
                  <motion.svg
                    key={activeSubject}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    viewBox="0 0 400 120"
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="widgetGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={currentSubject.accent} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={currentSubject.accent} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d={`M 0 ${120 - currentSubject.points[0]} 
                          Q 50 ${120 - currentSubject.points[1]} 100 ${120 - currentSubject.points[2]} 
                          T 200 ${120 - currentSubject.points[4]} 
                          T 300 ${120 - currentSubject.points[6]} 
                          T 400 ${120 - currentSubject.points[7]}`}
                      fill="none"
                      stroke={currentSubject.accent}
                      strokeWidth={3}
                      className="transition-all duration-500"
                    />
                    <path
                      d={`M 0 ${120 - currentSubject.points[0]} 
                          Q 50 ${120 - currentSubject.points[1]} 100 ${120 - currentSubject.points[2]} 
                          T 200 ${120 - currentSubject.points[4]} 
                          T 300 ${120 - currentSubject.points[6]} 
                          T 400 ${120 - currentSubject.points[7]} 
                          L 400 120 L 0 120 Z`}
                      fill="url(#widgetGrad)"
                      className="transition-all duration-500"
                    />
                    <circle cx="300" cy={120 - currentSubject.points[6]} r="5" fill="white" />
                  </motion.svg>
                </AnimatePresence>
              </div>

              {/* Footer text inside mockup */}
              <div className="mt-4 flex items-center justify-between text-[9px] font-semibold text-[var(--text-muted)] border-t border-white/[0.04] pt-3">
                <span>{currentSubject.milestone}</span>
                <span className="text-[var(--accent-secondary)]">Mock View</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Integrations */}
      <section id="tech-stack" className="border-y border-white/[0.03] bg-[#08090c]/40 py-10">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
            Technology Stack & Libraries
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-10 opacity-60 text-xs font-bold tracking-wider uppercase text-[var(--text-secondary)]">
            <span className="hover:text-white transition-colors">Next.js 14</span>
            <span className="hover:text-white transition-colors">React 18</span>
            <span className="hover:text-white transition-colors">Tailwind CSS</span>
            <span className="hover:text-white transition-colors">Supabase DB</span>
            <span className="hover:text-white transition-colors">Framer Motion</span>
            <span className="hover:text-white transition-colors">TypeScript</span>
          </div>
        </div>
      </section>

      {/* Codebase Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-primary)]">Core Implementations</span>
          <h2 className="text-3xl font-black tracking-tight text-white uppercase">
            Feature Showcase
          </h2>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            Detailed modular implementations built with custom styling patterns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Supabase CRUD */}
          <div className="rounded-3xl border border-white/[0.04] bg-[#0f111a]/50 p-6 flex flex-col justify-between hover:border-[var(--accent-primary)]/20 transition-colors">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Course Organizer</span>
                <h3 className="text-base font-black text-white uppercase">Manage Your Courses</h3>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <Database className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="my-6 text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
              Update your course list instantly. Your edits, additions, and deletions are saved directly to the database without slowing you down.
            </p>
            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Saves Instantly
            </span>
          </div>

          {/* Card 2: Interactive SVG Graphs */}
          <div className="rounded-3xl border border-white/[0.04] bg-[#0f111a]/50 p-6 flex flex-col justify-between hover:border-[var(--accent-secondary)]/20 transition-colors">
            <div>
              {/* Header and Toggle */}
              <div className="flex items-start justify-between mb-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Progress Tracker</span>
                  <h3 className="text-base font-black text-white uppercase leading-none">Interactive Progress Charts</h3>
                </div>
                {/* Mini tab selector */}
                <div className="flex items-center gap-1 rounded-lg bg-[#08090c]/80 p-0.5 border border-white/[0.03]">
                  <button
                    onClick={() => setMiniTab("trends")}
                    className={cn(
                      "flex h-5 items-center gap-1 rounded-md px-2 text-[9px] font-bold tracking-wider uppercase transition-all",
                      miniTab === "trends"
                        ? "bg-white/[0.04] text-white border border-white/[0.06] shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-white"
                    )}
                  >
                    Trends
                  </button>
                  <button
                    onClick={() => setMiniTab("grid")}
                    className={cn(
                      "flex h-5 items-center gap-1 rounded-md px-2 text-[9px] font-bold tracking-wider uppercase transition-all",
                      miniTab === "grid"
                        ? "bg-white/[0.04] text-white border border-white/[0.06] shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-white"
                    )}
                  >
                    Grid
                  </button>
                </div>
              </div>

              {/* Graphic area */}
              <div className="relative min-h-[95px] flex flex-col justify-center my-4 bg-[#08090c]/30 rounded-xl p-2 border border-white/[0.01]">
                <AnimatePresence mode="wait">
                  {miniTab === "trends" ? (
                    <motion.div
                      key="mini-trends"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      {miniChartPoints.length > 0 ? (
                        <div className="relative w-full">
                          <svg viewBox={`0 0 ${miniWidth} ${miniHeight}`} className="w-full overflow-visible">
                            <defs>
                              <linearGradient id="miniAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                              </linearGradient>
                              <linearGradient id="miniLineGrad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="var(--accent-primary)" />
                                <stop offset="100%" stopColor="var(--accent-secondary)" />
                              </linearGradient>
                            </defs>
                            <line x1={miniPadding} y1={miniHeight/2} x2={miniWidth-miniPadding} y2={miniHeight/2} stroke="rgba(255,255,255,0.02)" strokeDasharray="3 3" />
                            <path d={miniSvgAreaPath} fill="url(#miniAreaGrad)" />
                            <motion.path
                              d={miniSvgPath}
                              fill="none"
                              stroke="url(#miniLineGrad)"
                              strokeWidth={2}
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                            />
                          </svg>
                          <div className="mt-1 flex items-center justify-between text-[8px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                            <span>90d Ago</span>
                            <span>Today</span>
                          </div>
                        </div>
                      ) : (
                        <div className="skeleton h-[75px] w-full rounded-lg" />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="mini-heatmap"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1 overflow-hidden">
                        {miniActivity.map((day, idx) => (
                          <div
                            key={idx}
                            className={cn("aspect-square w-full rounded-sm transition-colors duration-200", miniIntensityClass(day.count))}
                            title={`${day.date}: ${day.count} sessions`}
                          />
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[8px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        <span>Activity Heatmap</span>
                        <div className="flex items-center gap-0.5">
                          <div className="h-1.5 w-1.5 rounded-sm bg-white/[0.03]" />
                          <div className="h-1.5 w-1.5 rounded-sm bg-[var(--accent-primary)]/20" />
                          <div className="h-1.5 w-1.5 rounded-sm bg-[var(--accent-primary)]/70" />
                          <div className="h-1.5 w-1.5 rounded-sm bg-[var(--accent-primary)]" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom info */}
            <div className="flex items-center justify-between pt-2 border-t border-white/[0.03]">
              <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent-secondary)] flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                Live Demo Widget
              </span>
              <span className="text-[9px] font-semibold text-[var(--text-muted)]">
                {miniTotalSessions} total sessions
              </span>
            </div>
          </div>

          {/* Card 3: Streak Multipliers */}
          <div className="rounded-3xl border border-white/[0.04] bg-[#0f111a]/50 p-6 flex flex-col justify-between hover:border-[var(--accent-primary)]/20 transition-colors">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Learning Streaks</span>
                <h3 className="text-base font-black text-white uppercase">Daily Learning Streak</h3>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                <Flame className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="my-6 text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
              Track your daily learning progress. Keep your streak alive and earn an animated 3D streak coin as you study.
            </p>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Saves Progress Automatically</span>
          </div>

          {/* Card 4: Session Route Guard */}
          <div className="md:col-span-2 rounded-3xl border border-white/[0.04] bg-[#0f111a]/50 p-6 flex flex-col justify-between hover:border-[var(--accent-primary)]/20 transition-colors">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Security & Privacy</span>
                <h3 className="text-base font-black text-white uppercase">Secure Access Control</h3>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                <Lock className="h-4.5 w-4.5" />
              </div>
            </div>
            <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
                Keeps your study space secure. Only signed-in users can view the learning dashboard, redirecting guests to the login page automatically.
              </p>
              <div className="flex items-center gap-3 bg-[#08090c] p-3 rounded-xl border border-white/[0.03]">
                <CheckCircle className="h-5 w-5 text-emerald-400" />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Route Protected</span>
                  <span className="text-[9px] text-[var(--text-muted)]">Redirects to login automatically</span>
                </div>
              </div>
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Safe & Secure Access</span>
          </div>

          {/* Card 5: Settings Console */}
          <div className="rounded-3xl border border-white/[0.04] bg-[#0f111a]/50 p-6 flex flex-col justify-between hover:border-[var(--accent-secondary)]/20 transition-colors">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-muted)]">Settings Panel</span>
                <h3 className="text-base font-black text-white uppercase">Customized Preferences</h3>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-secondary)]/10 text-[var(--accent-secondary)]">
                <Cpu className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="my-6 text-xs text-[var(--text-secondary)] leading-relaxed font-medium">
              Personalize your learning space. Update your profile name, change your password, set study goals, and manage your account details easily.
            </p>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">User Controls</span>
          </div>
        </div>
      </section>

      {/* Interactive Architecture FAQ Accordion */}
      <section id="faq" className="mx-auto max-w-4xl px-6 py-24 border-t border-white/[0.03]">
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-secondary)]">General FAQ</span>
          <h2 className="text-3xl font-black tracking-tight text-white uppercase">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = faqOpen === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/[0.04] bg-[#0f111a]/40 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setFaqOpen(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-xs font-bold uppercase tracking-wider text-white hover:bg-white/[0.01]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4.5 w-4.5 text-[var(--text-muted)] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[var(--accent-primary)]" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-[var(--text-secondary)] leading-relaxed border-t border-white/[0.02]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call-to-action Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative rounded-3xl border border-[var(--accent-primary)]/15 bg-gradient-to-br from-[#0f111a]/90 to-[#08090c]/90 px-8 py-16 text-center overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[var(--accent-primary)]/2 opacity-5 pointer-events-none blur-3xl" />
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Explore the Developer Workspace
          </h2>
          <p className="mx-auto mt-3 text-xs text-[var(--text-secondary)] max-w-md leading-relaxed font-medium">
            Launch the interactive student dashboard to review active React layout components, global Context parameters, and live database syncs.
          </p>
          <div className="mt-8 flex items-center justify-center">
            <Link
              href="/signup"
              className="rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-xl shadow-[var(--accent-primary)]/20 hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              Sign Up for Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.03] bg-[#070709] py-16 text-xs text-[var(--text-muted)] font-medium">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <span className="block font-bold uppercase tracking-widest text-white mb-4">Quick Links</span>
            <ul className="space-y-2.5">
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Overview</Link></li>
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Access Console</Link></li>
            </ul>
          </div>
          <div>
            <span className="block font-bold uppercase tracking-widest text-white mb-4">Integrations</span>
            <ul className="space-y-2.5">
              <li>Next.js 14</li>
              <li>Supabase Client</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
          <div>
            <span className="block font-bold uppercase tracking-widest text-white mb-4">Contact Info</span>
            <ul className="space-y-2.5">
              <li>info@ai4education.ai</li>
              <li>Silicon Valley, CA</li>
            </ul>
          </div>
          <div>
            <span className="block font-bold uppercase tracking-widest text-white mb-4">Repository Details</span>
            <ul className="space-y-2.5">
              <li>Portfolio Showcase</li>
              <li>Open Source MIT License</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 mt-16 pt-8 border-t border-white/[0.02] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright © 2026 AI4Education. All rights reserved.</span>
          <span>Privacy & Terms</span>
        </div>
      </footer>
    </div>
  );
}

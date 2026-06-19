"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Award, ShieldAlert, Sparkles, BookOpen, Crown, Zap, CheckCircle2, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useProfile } from "@/components/context/ProfileContext";
import type { Course } from "@/types";

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  requirement: string;
  isUnlocked: boolean;
  colorClass: string;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
};

export default function AchievementsPage() {
  const supabase = createClient();
  const { streak } = useProfile();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data, error } = await supabase.from("courses").select("*");
        if (error) throw error;
        setCourses(data || []);
      } catch (err: any) {
        console.error("Error fetching courses for stats:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Compute Stats
  const totalCourses = courses.length;
  const completedCourses = courses.filter((c) => c.progress === 100).length;
  const averageProgress = totalCourses
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / totalCourses)
    : 0;

  // Badge Logic
  const badges: Badge[] = [
    {
      id: "first_steps",
      title: "First Steps",
      description: "Enrolled in your first learning course.",
      icon: BookOpen,
      requirement: "Enroll in at least 1 course",
      isUnlocked: totalCourses >= 1,
      colorClass: "from-blue-500/20 to-indigo-500/20 border-indigo-500/30 text-indigo-400",
    },
    {
      id: "deep_diver",
      title: "Deep Diver",
      description: "Completed at least one course at 100%.",
      icon: Trophy,
      requirement: "Reach 100% progress in 1 course",
      isUnlocked: completedCourses >= 1,
      colorClass: "from-amber-500/20 to-yellow-500/20 border-amber-500/30 text-amber-400",
    },
    {
      id: "polymath",
      title: "Polymath",
      description: "Registered in 4 or more courses concurrently.",
      icon: Crown,
      requirement: "Enroll in 4 or more courses",
      isUnlocked: totalCourses >= 4,
      colorClass: "from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400",
    },
    {
      id: "subject_master",
      title: "Subject Master",
      description: "Achieved an overall progress of 75% or higher.",
      icon: Award,
      requirement: "Average progress of 75% or higher",
      isUnlocked: totalCourses > 0 && averageProgress >= 75,
      colorClass: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400",
    },
    {
      id: "committed_learner",
      title: "Committed Learner",
      description: "Maintained a learning streak of 7 or more days.",
      icon: Zap,
      requirement: "Maintain a 7+ day streak",
      isUnlocked: streak >= 7,
      colorClass: "from-rose-500/20 to-orange-500/20 border-rose-500/30 text-rose-400",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
          Achievements
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Earn badges and track your statistics as you progress through your courses.
        </p>
      </div>

      {/* Stats Cards Row */}
      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-[90px] rounded-2xl border border-[var(--border-subtle)]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* Card 1 */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Courses
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[var(--text-primary)]">{totalCourses}</span>
              <span className="text-xs text-[var(--text-secondary)]">enrolled</span>
            </div>
          </div>
          {/* Card 2 */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Completed
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[var(--text-primary)]">{completedCourses}</span>
              <span className="text-xs text-[var(--text-secondary)]">courses</span>
            </div>
          </div>
          {/* Card 3 */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Avg Progress
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[var(--text-primary)]">{averageProgress}%</span>
            </div>
          </div>
          {/* Card 4 */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Active Streak
            </span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-bold text-[var(--text-primary)]">{streak}</span>
              <span className="text-xs text-[var(--text-secondary)]">days</span>
            </div>
          </div>
        </div>
      )}

      {/* Badges Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Badges</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-[140px] rounded-2xl border border-[var(--border-subtle)]" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {badges.map((badge) => {
              const BadgeIcon = badge.icon;
              return (
                <motion.article
                  key={badge.id}
                  variants={item}
                  whileHover={badge.isUnlocked ? { scale: 1.02 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                    badge.isUnlocked
                      ? `bg-gradient-to-br ${badge.colorClass}`
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 opacity-50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        badge.isUnlocked
                          ? "bg-[var(--bg-surface)]/80 shadow-md"
                          : "bg-[var(--bg-elevated)]"
                      }`}
                    >
                      <BadgeIcon
                        className={`h-5 w-5 ${badge.isUnlocked ? "" : "text-[var(--text-muted)]"}`}
                        strokeWidth={2}
                      />
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase">
                      {badge.isUnlocked ? (
                        <>
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Unlocked</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3 w-3 text-[var(--text-muted)]" />
                          <span className="text-[var(--text-muted)]">Locked</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3
                      className={`text-sm font-semibold tracking-tight ${
                        badge.isUnlocked ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {badge.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {badge.description}
                    </p>
                  </div>

                  {!badge.isUnlocked && (
                    <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5">
                      <span className="text-[10px] font-medium text-[var(--text-muted)]">
                        Requires: {badge.requirement}
                      </span>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import type { Course } from "@/types";
import { resolveIcon } from "@/lib/icon-map";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Sparkles } from "lucide-react";

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function CourseCard({ course }: { course: Course }) {
  const Icon = resolveIcon(course.icon_name);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  // Generate dynamic premium pill tag
  const tags = ["Development", "AI & Design", "Systems", "Specialist", "Core Path"];
  const tag = tags[course.title.charCodeAt(0) % tags.length];

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.015, y: -2 }}
      onMouseMove={handleMouseMove}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group hover-glow-card relative isolate h-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 backdrop-blur-xl p-5 transition-all duration-300 hover:border-[var(--accent-primary)]/20"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="relative z-10 flex h-full flex-col justify-between gap-4">
        {/* Top bar info */}
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[var(--bg-elevated)] to-[var(--bg-surface)] border border-white/[0.03] transition-colors group-hover:border-[var(--accent-primary)]/20">
            <Icon className="h-5 w-5 text-[var(--accent-primary)]" strokeWidth={2} />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="rounded-full bg-white/[0.02] border border-white/[0.04] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[var(--accent-secondary)]">
              {tag}
            </span>
            <span className="text-[10px] font-semibold text-[var(--text-muted)]">
              {course.progress}% Complete
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="my-1">
          <h3 className="text-sm font-bold leading-snug text-[var(--text-primary)] group-hover:text-white transition-colors">
            {course.title}
          </h3>
        </div>

        {/* Custom Progress Bar */}
        <div className="space-y-1">
          <ProgressBar value={course.progress} />
          {course.progress === 100 && (
            <div className="flex items-center gap-1 text-[9px] font-semibold text-emerald-400 mt-1">
              <Sparkles className="h-2.5 w-2.5 animate-pulse" />
              Completed Path
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

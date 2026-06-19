"use client";

import { motion } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import { useProfile } from "@/components/context/ProfileContext";

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroTile() {
  const { name, streak } = useProfile();

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.005, y: -2 }}
      className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-base)] p-6 md:p-8 shadow-2xl shadow-black/45"
    >
      {/* Decorative Neon Mesh Glow */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full opacity-40 blur-3xl transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, var(--accent-primary) 0%, var(--accent-secondary) 50%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full gap-8 sm:flex-row sm:items-center">
        {/* Left Welcome details */}
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.05] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-[var(--accent-primary)]" />
            Personalised Space
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">
              Hello, <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">{name}</span> 👋
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Your command center is connected. You're doing excellent work this week—keep pushing boundaries!
            </p>
          </div>
        </div>

        {/* Right 3D Learning Streak Coin */}
        <div className="relative flex items-center justify-center shrink-0">
          <div className="coin-spin-hover cursor-pointer relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-amber)] via-[var(--accent-primary)] to-[var(--accent-secondary)] p-1 shadow-xl shadow-[var(--accent-primary)]/20 transition-all duration-500 hover:scale-110">
            {/* Inner Ring */}
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#08090c] border border-white/5">
              <Flame className="h-6 w-6 text-[var(--accent-amber)] animate-bounce fill-[var(--accent-amber)]/20" />
              <span className="text-lg font-black tracking-tighter text-white mt-1 leading-none">
                {streak}
              </span>
              <span className="text-[8px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mt-0.5">
                Streak
              </span>
            </div>
            {/* Spinning external particles or lights */}
            <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-spin" style={{ animationDuration: '12s' }} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

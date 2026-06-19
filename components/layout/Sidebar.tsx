"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  BookOpen,
  Trophy,
  Settings,
  ChevronLeft,
  Sparkles,
  User,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useProfile } from "@/components/context/ProfileContext";
import { useRouter } from "next/navigation";

const NAV_ITEMS = [
  { label: "Overview", icon: LayoutGrid, href: "/dashboard" },
  { label: "Courses", icon: BookOpen, href: "/dashboard/courses" },
  { label: "Achievements", icon: Trophy, href: "/dashboard/achievements" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { name, logout } = useProfile();
  const router = useRouter();

  return (
    <aside
      className={cn(
        "relative hidden flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 backdrop-blur-xl py-6 transition-[width] duration-300 md:flex",
        collapsed ? "w-[76px] px-3" : "w-[240px] px-4"
      )}
    >
      <div>
        {/* Brand mark */}
        <div className={cn("mb-8 flex items-center gap-3 px-2", collapsed && "justify-center px-0")}>
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg overflow-hidden shadow-md shadow-[var(--accent-primary)]/20">
            <img
              src="https://img.magnific.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg?semt=ais_hybrid&w=740&q=80"
              alt="AI4Education logo"
              className="h-full w-full object-cover"
            />
            {/* Ambient indicator */}
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-primary)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-primary)]"></span>
            </span>
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                AI4<span className="text-[var(--accent-primary)]">Education</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Student Hub
              </span>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300",
                  collapsed && "justify-center px-0 py-3",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.02]"
                )}
              >
                {isActive && (
                  <>
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[var(--accent-primary)]/10 to-transparent border border-l-2 border-y-0 border-r-0 border-[var(--accent-primary)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  </>
                )}
                <Icon
                  className={cn(
                    "z-10 h-[18px] w-[18px] shrink-0 transition-colors duration-300",
                    isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"
                  )}
                  strokeWidth={2}
                />
                {!collapsed && <span className="z-10">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Profile Card + Toggle */}
      <div className="flex flex-col gap-4">
        {/* Profile Card */}
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-white/[0.01] p-2.5 transition-all",
            collapsed ? "justify-center px-2" : "px-3"
          )}
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] p-0.5 shadow-md shadow-[var(--accent-primary)]/10">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] uppercase">
              {name.substring(0, 2)}
            </div>
            {/* Status dot */}
            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]" />
          </div>
          {!collapsed && (
            <div className="flex flex-1 items-center justify-between min-w-0">
              <div className="flex flex-col min-w-0">
                <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  {name}
                </span>
                <span className="text-[10px] text-[var(--text-muted)]">Premium Student</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  router.replace("/");
                }}
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-rose-400 hover:bg-white/[0.04] transition-all"
                title="Log Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex h-9 w-9 items-center justify-center self-end rounded-lg border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            className={cn("h-4 w-4 transition-transform duration-300", collapsed && "rotate-180")}
            strokeWidth={1.75}
          />
        </button>
      </div>
    </aside>
  );
}

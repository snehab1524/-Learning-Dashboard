"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, BookOpen, Trophy, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Overview", icon: LayoutGrid, href: "/dashboard" },
  { label: "Courses", icon: BookOpen, href: "/dashboard/courses" },
  { label: "Achievements", icon: Trophy, href: "/dashboard/achievements" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-2 py-2 backdrop-blur-lg md:hidden">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className="relative flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium"
          >
            {isActive && (
              <motion.div
                layoutId="active-pill-mobile"
                className="absolute inset-x-2 inset-y-0 rounded-lg bg-[var(--bg-elevated)]"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <Icon
              className={cn(
                "z-10 h-5 w-5",
                isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"
              )}
              strokeWidth={1.75}
            />
            <span className={cn("z-10", isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]")}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

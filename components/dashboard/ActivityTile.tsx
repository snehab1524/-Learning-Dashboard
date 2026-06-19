"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import { TrendingUp, Calendar, Activity } from "lucide-react";
import { generateActivityData, cn } from "@/lib/utils";

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function intensityClass(count: number) {
  if (count === 0) return "bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)]";
  if (count === 1) return "bg-[var(--accent-primary)]/20 hover:bg-[var(--accent-primary)]/30";
  if (count === 2) return "bg-[var(--accent-primary)]/45 hover:bg-[var(--accent-primary)]/55";
  if (count === 3) return "bg-[var(--accent-primary)]/70 hover:bg-[var(--accent-primary)]/80";
  return "bg-[var(--accent-primary)] hover:brightness-110";
}

export function ActivityTile() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"heatmap" | "trends">("trends");

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use stable placeholder data on server-render to avoid hydration mismatch
  const activity = useMemo(() => {
    if (!mounted) {
      return Array.from({ length: 91 }, (_, i) => ({
        date: `placeholder-${i}`,
        count: 0,
      }));
    }
    return generateActivityData();
  }, [mounted]);

  const totalSessions = activity.reduce((sum, d) => sum + d.count, 0);

  // SVG Line Chart coordinates calculation
  // Let's take the last 12 values from activity and aggregate them into 12 points
  const chartPoints = useMemo(() => {
    if (!mounted) return [];
    // Aggregate 90 days into 10 intervals
    const interval = 9;
    const points: number[] = [];
    for (let i = 0; i < 90; i += interval) {
      const chunk = activity.slice(i, i + interval);
      const sum = chunk.reduce((s, c) => s + c.count, 0);
      points.push(sum);
    }
    return points;
  }, [activity, mounted]);

  // SVG dimensions
  const width = 500;
  const height = 110;
  const padding = 15;

  const svgPath = useMemo(() => {
    if (chartPoints.length === 0) return "";
    const maxVal = Math.max(...chartPoints, 5);
    const stepX = (width - padding * 2) / (chartPoints.length - 1);
    
    return chartPoints.reduce((path, val, idx) => {
      const x = padding + idx * stepX;
      // Invert Y because SVG coordinates start from top
      const y = height - padding - (val / maxVal) * (height - padding * 2);
      return path + `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    }, "");
  }, [chartPoints]);

  const svgAreaPath = useMemo(() => {
    if (chartPoints.length === 0) return "";
    const maxVal = Math.max(...chartPoints, 5);
    const stepX = (width - padding * 2) / (chartPoints.length - 1);
    
    let path = svgPath;
    if (path) {
      // Connect to the bottom right and bottom left to close the area
      const lastX = padding + (chartPoints.length - 1) * stepX;
      const bottomY = height - padding;
      path += ` L ${lastX} ${bottomY} L ${padding} ${bottomY} Z`;
    }
    return path;
  }, [chartPoints, svgPath]);

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.005, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative h-full overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 backdrop-blur-xl p-5 lg:p-6"
    >
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-1/4 h-24 w-48 rounded-full bg-gradient-to-r from-[var(--accent-primary)]/5 to-[var(--accent-secondary)]/5 blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.02] border border-white/[0.04] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Activity className="h-3 w-3 text-[var(--accent-primary)]" />
            Learning Activity
          </div>
          <p className="text-lg font-black text-white leading-none">
            {totalSessions} sessions
            <span className="ml-1.5 text-xs font-medium text-[var(--text-muted)]">
              last 90 days
            </span>
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex items-center gap-1 rounded-xl bg-[var(--bg-elevated)] p-1 border border-white/[0.02]">
          <button
            onClick={() => setActiveTab("trends")}
            className={cn(
              "flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold tracking-tight transition-all",
              activeTab === "trends"
                ? "bg-[var(--bg-hover)] text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-white"
            )}
          >
            <TrendingUp className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            Trends
          </button>
          <button
            onClick={() => setActiveTab("heatmap")}
            className={cn(
              "flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold tracking-tight transition-all",
              activeTab === "heatmap"
                ? "bg-[var(--bg-hover)] text-white shadow-sm"
                : "text-[var(--text-secondary)] hover:text-white"
            )}
          >
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            Grid
          </button>
        </div>
      </div>

      <div className="relative mt-5 min-h-[120px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {activeTab === "trends" ? (
            <motion.div
              key="trends"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {chartPoints.length > 0 ? (
                <div className="relative w-full">
                  {/* Glowing SVG line */}
                  <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="var(--accent-primary)" />
                        <stop offset="100%" stopColor="var(--accent-secondary)" />
                      </linearGradient>
                    </defs>

                    {/* Faint horizontal lines */}
                    <line x1={padding} y1={height/2} x2={width-padding} y2={height/2} stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />
                    <line x1={padding} y1={height - padding} x2={width-padding} y2={height - padding} stroke="rgba(255,255,255,0.05)" />

                    {/* Area path */}
                    <path d={svgAreaPath} fill="url(#areaGrad)" />

                    {/* Neon glowing line path */}
                    <motion.path
                      d={svgPath}
                      fill="none"
                      stroke="url(#lineGrad)"
                      strokeWidth={3}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </svg>
                  {/* Floating labels */}
                  <div className="mt-2 flex items-center justify-between text-[9px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <span>90d Ago</span>
                    <span>45d Ago</span>
                    <span>Today</span>
                  </div>
                </div>
              ) : (
                <div className="skeleton h-[110px] w-full rounded-xl" />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="heatmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {/* Contribution grid */}
              <div className="grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1.5 overflow-hidden">
                {activity.map((day) => (
                  <div
                    key={day.date}
                    className={cn("aspect-square w-full rounded-md transition-colors duration-200", intensityClass(day.count))}
                    title={`${day.date}: ${day.count} sessions`}
                  />
                ))}
              </div>

              {/* Grid legend */}
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.03] pt-3 text-[9px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span>Last Quarter Activity</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="h-2.5 w-2.5 rounded-sm bg-[var(--bg-elevated)]" />
                  <div className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-primary)]/20" />
                  <div className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-primary)]/45" />
                  <div className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-primary)]/70" />
                  <div className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-primary)]" />
                  <span>More</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

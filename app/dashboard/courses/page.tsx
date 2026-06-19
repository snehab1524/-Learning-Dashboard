"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Trash2, ChevronUp, ChevronDown, Check, X, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { resolveIcon } from "@/lib/icon-map";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Course } from "@/types";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
};

const AVAILABLE_ICONS = ["Layers", "Network", "Code2", "Sparkles", "BookOpen", "Brain", "Database", "Palette", "Rocket", "Globe"];

export default function CoursesPage() {
  const supabase = createClient();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search and Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "in-progress" | "completed">("all");
  
  // Add Modal State
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newProgress, setNewProgress] = useState(0);
  const [newIcon, setNewIcon] = useState("BookOpen");
  const [submitting, setSubmitting] = useState(false);

  // Load courses from Supabase
  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) throw error;
      setCourses(data || []);
    } catch (err: any) {
      console.error("Error fetching courses:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Mutate Progress
  const handleProgressChange = async (id: string, current: number, delta: number) => {
    const nextProgress = Math.min(100, Math.max(0, current + delta));
    // Optimistic UI Update
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, progress: nextProgress } : c))
    );

    try {
      const { error } = await supabase
        .from("courses")
        .update({ progress: nextProgress })
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      console.error("Error updating progress:", err.message);
      fetchCourses(); // rollback on error
    }
  };

  // Complete Course
  const handleCompleteCourse = async (id: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, progress: 100 } : c))
    );

    try {
      const { error } = await supabase
        .from("courses")
        .update({ progress: 100 })
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      console.error("Error completing course:", err.message);
      fetchCourses();
    }
  };

  // Delete Course
  const handleDeleteCourse = async (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));

    try {
      const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      console.error("Error deleting course:", err.message);
      fetchCourses();
    }
  };

  // Add Course Submit
  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("courses")
        .insert([
          {
            title: newTitle.trim(),
            progress: newProgress,
            icon_name: newIcon,
          },
        ])
        .select();

      if (error) throw error;

      if (data) {
        setCourses((prev) => [...prev, data[0]]);
      }
      setIsAddOpen(false);
      setNewTitle("");
      setNewProgress(0);
      setNewIcon("BookOpen");
    } catch (err: any) {
      console.error("Error adding course:", err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Filtered courses listing
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "in-progress" && course.progress < 100) ||
      (filter === "completed" && course.progress === 100);
    return matchesSearch && matchesFilter;
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const getCourseTag = (title: string) => {
    const tags = ["Development", "AI & Design", "Systems", "Specialist", "Core Path"];
    return tags[title.charCodeAt(0) % tags.length];
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
            My Courses
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage your learning journey, track progress, and enroll in new paths.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Add Course
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pr-4 pl-11 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          {(["all", "in-progress", "completed"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                filter === type
                  ? "bg-[var(--bg-elevated)] text-[var(--accent-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {type === "in-progress" ? "In Progress" : type}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Display Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="skeleton h-[180px] rounded-2xl border border-[var(--border-subtle)]" />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-muted)] bg-[var(--bg-surface)] p-12 text-center"
        >
          <p className="text-sm text-[var(--text-secondary)]">
            No courses found matching your query.
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => {
              const Icon = resolveIcon(course.icon_name);
              return (
                <motion.article
                  key={course.id}
                  variants={item}
                  layout
                  onMouseMove={handleMouseMove}
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  className="group hover-glow-card relative flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 backdrop-blur-xl p-5 transition-all duration-300 hover:border-[var(--accent-primary)]/20"
                >
                  {/* Header metadata */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[var(--bg-elevated)] to-[var(--bg-surface)] border border-white/[0.03]">
                      <Icon className="h-5 w-5 text-[var(--accent-primary)]" />
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full bg-white/[0.02] border border-white/[0.04] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[var(--accent-secondary)]">
                        {getCourseTag(course.title)}
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] font-bold text-[var(--text-secondary)]">
                          {course.progress}%
                        </span>
                        {course.progress === 100 && (
                          <div className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20">
                            <Check className="h-2.5 w-2.5 text-emerald-400" strokeWidth={3} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <div className="relative z-10 my-4">
                    <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] group-hover:text-white transition-colors">
                      {course.title}
                    </h3>
                  </div>

                  {/* Progress Slider */}
                  <div className="relative z-10 space-y-4">
                    <ProgressBar value={course.progress} />

                    {/* Card Actions bar */}
                    <div className="flex items-center justify-between border-t border-white/[0.04] pt-3 mt-1">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleProgressChange(course.id, course.progress, -10)}
                          disabled={course.progress <= 0}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-white disabled:opacity-40"
                          title="Decrease 10%"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleProgressChange(course.id, course.progress, 10)}
                          disabled={course.progress >= 100}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-white disabled:opacity-40"
                          title="Increase 10%"
                        >
                          <ChevronUp className="h-4 w-4" />
                        </button>
                        {course.progress < 100 && (
                          <button
                            onClick={() => handleCompleteCourse(course.id)}
                            className="flex h-7 px-2.5 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-white"
                          >
                            Complete
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-rose-500 transition-colors hover:bg-rose-500/10"
                        title="Delete Course"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Add Course Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            >
              <button
                onClick={() => setIsAddOpen(false)}
                className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)]/10">
                  <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">Add New Course</h3>
              </div>

              <form onSubmit={handleAddCourse} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Course Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mastering Next.js Server Components"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Initial Progress ({newProgress}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={newProgress}
                      onChange={(e) => setNewProgress(parseInt(e.target.value))}
                      className="mt-3.5 w-full accent-[var(--accent-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Card Icon
                    </label>
                    <select
                      value={newIcon}
                      onChange={(e) => setNewIcon(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                    >
                      {AVAILABLE_ICONS.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-50"
                  >
                    {submitting ? "Adding..." : "Add Course"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

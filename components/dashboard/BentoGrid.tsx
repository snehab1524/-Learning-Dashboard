"use client";

import { motion } from "framer-motion";
import type { Course } from "@/types";
import { HeroTile } from "./HeroTile";
import { CourseCard } from "./CourseCard";
import { ActivityTile } from "./ActivityTile";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export function BentoGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
    >
      {/* Hero — spans full width on tablet, 2 cols on desktop */}
      <div className="md:col-span-2 lg:col-span-2">
        <HeroTile />
      </div>

      {/* Activity tile — fills remaining hero row on desktop */}
      <div className="md:col-span-2 lg:col-span-2">
        <ActivityTile />
      </div>

      {/* Course tiles — dynamic from Supabase */}
      {courses.length === 0 ? (
        <div className="col-span-full rounded-2xl border border-dashed border-[var(--border-muted)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No courses yet. Add a row to your Supabase{" "}
            <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">courses</code> table to see it here.
          </p>
        </div>
      ) : (
        courses.map((course) => (
          <div key={course.id} className="lg:col-span-1 md:col-span-1">
            <CourseCard course={course} />
          </div>
        ))
      )}
    </motion.div>
  );
}

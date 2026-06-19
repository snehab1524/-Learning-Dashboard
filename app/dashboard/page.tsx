import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { BentoGridSkeleton } from "@/components/dashboard/BentoGridSkeleton";
import type { Course } from "@/types";

// Fetch courses server-side — credentials never leave the server
async function getCourses(): Promise<Course[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[Supabase] courses fetch error:", error.message);
    return [];
  }

  return data ?? [];
}

// A thin async wrapper so Suspense can catch the loading state
async function DashboardContent() {
  const courses = await getCourses();
  return <BentoGrid courses={courses} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<BentoGridSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

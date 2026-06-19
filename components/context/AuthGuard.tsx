"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/components/context/ProfileContext";
import { Sparkles } from "lucide-react";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useProfile();
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if user is authenticated from local storage fallback
    const savedAuth = localStorage.getItem("student_auth");
    if (!isAuthenticated && savedAuth !== "true") {
      router.replace("/login");
    } else {
      setChecking(false);
    }
  }, [isAuthenticated, router]);

  if (checking) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#08090c] text-white">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--accent-primary)] to-[var(--accent-secondary)] p-0.5 animate-spin">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#08090c]">
            <Sparkles className="h-5 w-5 text-[var(--accent-primary)] animate-pulse" />
          </div>
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] animate-pulse">
          Securing session...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}

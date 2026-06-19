"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Dashboard Error]", error);
  }, [error]);

  return (
    <div className="flex h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-rose)]/10">
        <AlertTriangle className="h-6 w-6 text-[var(--accent-rose)]" strokeWidth={1.75} />
      </div>
      <div className="space-y-1">
        <h2 className="text-lg font-medium text-[var(--text-primary)]">
          Couldn&apos;t load your courses
        </h2>
        <p className="max-w-sm text-sm text-[var(--text-secondary)]">
          The connection to the database failed. Check your Supabase credentials in{" "}
          <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">.env.local</code>.
        </p>
      </div>
      <button
        onClick={reset}
        className="mt-2 flex items-center gap-2 rounded-full border border-[var(--border-muted)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)]"
      >
        <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
        Try again
      </button>
    </div>
  );
}

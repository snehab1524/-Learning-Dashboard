"use client";

import { motion } from "framer-motion";

export function ProgressBar({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
      <motion.div
        className="h-full rounded-full"
        style={{
          background:
            "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
        }}
        initial={{ width: "0%" }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      />
    </div>
  );
}
